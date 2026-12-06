import { extractToken, verifySignedToken } from './_auth.js';

async function runViaPaiza(code, stdin) {
  const signal = AbortSignal.timeout(10000);
  const created = await fetch('https://api.paiza.io/runners/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source_code: code, language: 'java', input: stdin, api_key: 'guest' }),
    signal
  });
  if (!created.ok) return null;
  const { id } = await created.json();
  if (!id) return null;

  while (!signal.aborted) {
    await new Promise(resolve => setTimeout(resolve, 350));
    const url = new URL('https://api.paiza.io/runners/get_details');
    url.search = new URLSearchParams({ id, api_key: 'guest' });
    const poll = await fetch(url, { signal });
    if (!poll.ok) return null;
    const data = await poll.json();
    if (data.status !== 'completed') continue;
    if (data.build_result && data.build_result !== 'success') {
      return { compile: { code: 1, stderr: data.build_stderr || data.build_result } };
    }
    if (!data.result) return null;
    return {
      compile: { code: 0 },
      run: {
        code: data.result === 'success' ? Number(data.exit_code ?? 0) : Number(data.exit_code) || 1,
        stdout: data.stdout || '',
        stderr: data.stderr || (data.result === 'success' ? '' : data.result)
      }
    };
  }
  return null;
}

async function runViaWandbox(code, stdin) {
  const response = await fetch('https://wandbox.org/api/compile.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Wandbox assigns its own filename to the primary source.
    body: JSON.stringify({
      code: code.replace(/^([ \t]*)public\s+class\s+Main\b/m, '$1class Main'),
      compiler: 'openjdk-jdk-21+35',
      stdin
    }),
    signal: AbortSignal.timeout(14000)
  });
  if (!response.ok) return null;
  const data = await response.json();
  if (data.status == null && !data.signal) return null;
  const status = Number(data.status) || (data.signal ? 1 : 0);
  if (status && /OCI runtime error|Resource temporarily unavailable/i.test(data.compiler_error)) return null;
  if (status && data.compiler_error && !data.program_error && !data.signal) {
    return { compile: { code: 1, stderr: data.compiler_error } };
  }
  return {
    compile: { code: 0 },
    run: { code: status, stdout: data.program_output || '', stderr: data.program_error || data.signal || '' }
  };
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  if (!verifySignedToken(extractToken(req))) {
    return res.status(401).json({ message: 'Session expired. Please log in again.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const { language, code, stdin = '' } = body || {};
  if (language !== 'java' || typeof code !== 'string' || !code.trim() || typeof stdin !== 'string') {
    return res.status(400).json({ message: 'Invalid Java execution request.' });
  }
  for (const run of [runViaPaiza, runViaWandbox]) {
    const result = await run(code, stdin).catch(() => null);
    if (result) return res.status(200).json(result);
  }
  return res.status(503).json({ message: 'The Java runners are busy. Please try again.' });
}
