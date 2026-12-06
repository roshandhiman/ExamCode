import { getStoredToken } from './security';

export async function executeCode(language, code, stdin = '') {
  const token = getStoredToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch('/api/execute', {
      method: 'POST',
      headers,
      credentials: 'include',
      body: JSON.stringify({ language, code, stdin }),
      signal: controller.signal
    });
    const result = await res.json();
    if (!res.ok || !(result.run || result.compile)) {
      throw new Error(result.message || 'The Java runner is unavailable. Try again.');
    }
    return result;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The Java runner timed out. Try again.');
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
