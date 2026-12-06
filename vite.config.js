import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'path'
import { execFile } from 'node:child_process'

function runProcess(command, args, cwd, stdin, timeout) {
  return new Promise((resolve, reject) => {
    const child = execFile(command, args, {
      cwd, timeout, killSignal: 'SIGKILL', maxBuffer: 1024 * 1024,
      env: { PATH: process.env.PATH, LANG: 'en_US.UTF-8', JAVA_HOME: process.env.JAVA_HOME }
    }, (error, stdout, stderr) => {
      if (error?.code === 'ENOENT') return reject(new Error(`Install ${command} to run this exercise locally.`));
      if (error?.killed) return resolve({ code: 124, stdout, stderr: 'Time limit exceeded.' });
      resolve({ code: error ? Number(error.code) || 1 : 0, stdout, stderr: stderr || error?.message || '' });
    });
    // A program may finish without consuming all of its input.
    child.stdin.on('error', error => { if (error.code !== 'EPIPE') reject(error); });
    child.stdin.end(stdin);
  });
}

function localExecutorPlugin() {
  return {
    name: 'local-executor',
    configureServer(server) {
      server.middlewares.use('/api/execute', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        function send(status, payload) {
          res.statusCode = status;
          res.end(JSON.stringify(payload));
        }
        if (req.method !== 'POST') return send(405, { message: 'Method not allowed' });
        const { extractToken, verifySignedToken } = await import('./api/_auth.js');
        if (!verifySignedToken(extractToken(req))) return send(401, { message: 'Please log in again.' });

        let dir;
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const { language, code, stdin = '' } = JSON.parse(Buffer.concat(chunks).toString());
          if (!['java', 'python'].includes(language) || typeof code !== 'string' || typeof stdin !== 'string') {
            return send(400, { message: 'Invalid execution request.' });
          }
          dir = await fs.mkdtemp(path.join(os.tmpdir(), 'examcode-'));
          if (language === 'python') {
            await fs.writeFile(path.join(dir, 'script.py'), code);
            return send(200, { compile: { code: 0 }, run: await runProcess('python3', ['script.py'], dir, stdin, 5000) });
          }

          const className = code.match(/public\s+class\s+([A-Za-z_$][\w$]*)/)?.[1] || 'Main';
          const filename = className + '.java';
          await fs.writeFile(path.join(dir, filename), code);
          const compile = await runProcess('javac', ['-encoding', 'UTF-8', filename], dir, '', 10000);
          if (compile.code !== 0) return send(200, { compile });
          const run = await runProcess('java', ['-cp', dir, className], dir, stdin, 5000);
          return send(200, { compile, run });
        } catch (error) {
          return send(error instanceof SyntaxError ? 400 : 500, { message: error.message });
        } finally {
          if (dir) await fs.rm(dir, { recursive: true, force: true });
        }
      });

      server.middlewares.use('/api/auth', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end(JSON.stringify({ error: 'Method not allowed' }));
        }

        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', async () => {
          try {
            const { password } = JSON.parse(body || '{}');
            const crypto = await import('crypto');
            const { createSignedToken } = await import('./api/_auth.js');

            const serverPass = process.env.APP_PASSWORD || process.env.VITE_APP_PASSWORD;
            let isValid = false;
            if (serverPass && password) {
              const passBuf = Buffer.from(String(password).trim());
              const srvBuf = Buffer.from(String(serverPass).trim());
              isValid = (passBuf.length === srvBuf.length) && crypto.timingSafeEqual(passBuf, srvBuf);
            }

            res.setHeader('Content-Type', 'application/json');
            if (isValid) {
              const token = createSignedToken();
              res.setHeader('Set-Cookie', `examcode_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 3600}`);
              return res.end(JSON.stringify({ success: true, token }));
            } else {
              res.statusCode = 401;
              return res.end(JSON.stringify({ success: false, error: 'Invalid password. Access denied.' }));
            }
          } catch (e) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: e.message }));
          }
        });
      });

      server.middlewares.use('/api/verify', async (req, res) => {
        const { extractToken, verifySignedToken } = await import('./api/_auth.js');
        const token = extractToken(req);
        const isValid = token ? verifySignedToken(token) : false;

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

        if (isValid) {
          return res.end(JSON.stringify({ authenticated: true, timestamp: Date.now() }));
        }

        res.statusCode = 401;
        res.setHeader('Set-Cookie', 'examcode_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
        return res.end(JSON.stringify({ authenticated: false, error: 'Invalid or expired session' }));
      });

      server.middlewares.use('/api/logout', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Set-Cookie', 'examcode_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
        return res.end(JSON.stringify({ success: true }));
      });

      server.middlewares.use('/api/session-status', async (req, res) => {
        const { extractToken, verifySignedToken } = await import('./api/_auth.js');
        const token = extractToken(req);
        const valid = token ? verifySignedToken(token) : false;

        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ epoch: 'v5', valid, serverTime: Date.now() }));
      });

      server.middlewares.use('/api/track', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ success: true, local: true }));
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  process.env = { ...process.env, ...env };
  return {
    plugins: [react(), localExecutorPlugin()],
  };
});
