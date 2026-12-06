// Vercel Serverless Function: Fast Same-Origin Java Code Execution Proxy
// Eliminates browser CORS / Brave Shields blocks and uses fast polling (~1.5s-2.5s).

import { extractToken, verifySignedToken } from './_auth.js';

const PAIZA_CREATE_URL = 'https://api.paiza.io/runners/create';
const PAIZA_DETAILS_URL = 'https://api.paiza.io/runners/get_details';
const WANDBOX_URL = 'https://wandbox.org/api/compile.json';

async function runViaPaiza(code, stdin) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 14000);

  try {
    const fixedCode = code.replace(/\bpublic\s+class\b/g, 'class');
    const createRes = await fetch(PAIZA_CREATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source_code: fixedCode,
        language: 'java',
        input: stdin || '',
        api_key: 'guest'
      }),
      signal: controller.signal
    });

    if (!createRes.ok) {
      clearTimeout(timeout);
      return null;
    }

    const createData = await createRes.json();
    const runId = createData?.id;
    if (!runId) {
      clearTimeout(timeout);
      return null;
    }

    for (let i = 0; i < 36; i++) {
      await new Promise(r => setTimeout(r, 250));
      const pollRes = await fetch(`${PAIZA_DETAILS_URL}?id=${runId}&api_key=guest`, {
        signal: controller.signal
      });
      if (!pollRes.ok) continue;

      const data = await pollRes.json();
      if (data.status === 'completed') {
        clearTimeout(timeout);
        const buildError = (data.build_stderr || data.build_stdout || '').trim();
        if (buildError || data.build_result === 'failure') {
          return {
            compile: { code: 1, stderr: buildError || 'Compilation Error' }
          };
        }
        return {
          compile: { code: 0 },
          run: {
            code: data.exit_code ?? 0,
            stdout: data.stdout || '',
            stderr: (data.stderr || '').trim()
          }
        };
      }
    }

    clearTimeout(timeout);
    return null;
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

async function runViaWandbox(code, stdin) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const fixedCode = code.replace(/\bpublic\s+class\b/g, 'class');
    const res = await fetch(WANDBOX_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: fixedCode,
        compiler: 'openjdk-jdk-21+35',
        stdin: stdin || ''
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);
    if (!res.ok) return null;

    const data = await res.json();
    const compileErr = (data.compiler_error || data.compiler_message || '').trim();
    if (compileErr) {
      return { compile: { code: 1, stderr: compileErr } };
    }

    const exitCode = Number(data.status || 0);
    return {
      compile: { code: 0 },
      run: {
        code: exitCode,
        stdout: data.program_output || '',
        stderr: (data.program_error || '').trim()
      }
    };
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

export default async function handler(req, res) {
  const origin = req.headers.origin || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const token = extractToken(req);
  if (!token || !verifySignedToken(token)) {
    return res.status(401).json({ message: 'Session expired. Please log in again.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const { language, code, stdin = '' } = body || {};
  if (language !== 'java' || !code) {
    return res.status(400).json({ message: 'Invalid execution payload' });
  }

  // Primary: Paiza (fast 250ms poll) + 1 brief retry
  let result = await runViaPaiza(code, stdin);
  if (!result) {
    await new Promise(r => setTimeout(r, 250));
    result = await runViaPaiza(code, stdin);
  }
  // Fallback: Wandbox JDK 21
  if (!result) {
    result = await runViaWandbox(code, stdin);
  }

  if (result) {
    return res.status(200).json(result);
  }

  return res.status(503).json({ message: 'Execution server is busy. Please click Run again in a few seconds.' });
}
