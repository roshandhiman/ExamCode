// High-Speed Code Execution Engine
// 1. Same-origin /api/execute (Local javac ~150ms in dev, Serverless proxy ~1.6s on Vercel — bypasses Brave Shields/CORS)
// 2. Direct Paiza.io + Wandbox fallback if /api/execute is unavailable

import { getStoredToken } from './security';

const PAIZA_CREATE_URL = 'https://api.paiza.io/runners/create';
const PAIZA_DETAILS_URL = 'https://api.paiza.io/runners/get_details';
const WANDBOX_URL = 'https://wandbox.org/api/compile.json';

export const executeCode = async (language, code, stdin = "") => {
  const token = typeof window !== 'undefined' ? getStoredToken() : null;
  if (typeof window !== 'undefined' && !token) {
    return { message: "Session expired. Please log in again." };
  }

  if (language !== 'java') {
    return { message: `Language "${language}" is not supported.` };
  }

  // Attempt 1: Same-origin /api/execute (fastest, avoids CORS/Brave blocks)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch('/api/execute', {
      method: 'POST',
      headers,
      credentials: 'include',
      body: JSON.stringify({ language, code, stdin }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      if (data && (data.compile || data.run)) {
        return data;
      }
    } else if (res.status === 401) {
      return { message: "Session expired. Please log in again." };
    }
  } catch (e) {
    console.warn("Same-origin /api/execute fallback:", e?.message);
  }

  // Attempt 2: Direct Paiza.io (250ms fast poll)
  try {
    const paizaResult = await executeViaPaiza(code, stdin);
    if (paizaResult && !paizaResult.shouldFallback) {
      return paizaResult;
    }
  } catch (e) {
    console.warn("Paiza fallback error:", e);
  }

  // Attempt 3: Direct Wandbox JDK 21
  try {
    const wandboxResult = await executeViaWandbox(code, stdin);
    if (wandboxResult && !wandboxResult.shouldFallback) {
      return wandboxResult;
    }
  } catch (e) {
    console.warn("Wandbox fallback error:", e);
  }

  return { message: 'Execution server is busy. Please click Run again in a few seconds.' };
};

export const executeCodeParallel = async (language, code, stdinList) => {
  return await Promise.all(
    stdinList.map(stdin => executeCode(language, code, stdin))
  );
};

async function executeViaPaiza(code, stdin) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 16000);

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
      return { shouldFallback: true };
    }

    const createData = await createRes.json();
    const runId = createData.id;
    if (!runId) {
      clearTimeout(timeout);
      return { shouldFallback: true };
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
          return { compile: { code: 1, stderr: buildError || 'Compilation Error' } };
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
    return { shouldFallback: true };
  } catch {
    clearTimeout(timeout);
    return { shouldFallback: true };
  }
}

async function executeViaWandbox(code, stdin) {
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
    if (!res.ok) return { shouldFallback: true };

    const data = await res.json();
    const compileErr = (data.compiler_error || data.compiler_message || '').trim();
    if (compileErr) {
      return { compile: { code: 1, stderr: compileErr } };
    }

    return {
      compile: { code: 0 },
      run: {
        code: Number(data.status || 0),
        stdout: data.program_output || '',
        stderr: (data.program_error || '').trim()
      }
    };
  } catch {
    clearTimeout(timeout);
    return { shouldFallback: true };
  }
}
