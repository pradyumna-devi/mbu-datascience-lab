const COMPILER_MAP = {
  c: { compiler: 'gcc-13.2.0-c', options: 'warning', engine: 'GCC 13.2 (C)' },
  cpp: { compiler: 'gcc-13.2.0', options: 'warning,c++17', engine: 'GCC 13.2 (C++17)' },
  java: { compiler: 'openjdk-jdk-22+36', options: '', engine: 'OpenJDK 22' },
  python: { compiler: 'cpython-3.15.2', options: '', engine: 'CPython' },
};

function prepareCode(language, code) {
  if (language === 'java') {
    // Wandbox compiles default file as prog.java; dropping top-level `public` on class lets `public class Main` run seamlessly.
    return code.replace(/^(\s*)public\s+(class\s+)/m, '$1$2');
  }
  return code;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, stderr: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, stderr: 'Invalid JSON body' });
    }
  }

  const language = String(body?.language || '').toLowerCase();
  const rawCode = typeof body?.code === 'string' ? body.code : '';
  const stdin = typeof body?.stdin === 'string' ? body.stdin : '';

  const target = COMPILER_MAP[language];
  if (!target || !rawCode.trim()) {
    return res.status(400).json({ ok: false, stderr: 'Unsupported language or empty source code.' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 14000);

  try {
    const response = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: target.compiler,
        code: prepareCode(language, rawCode),
        stdin,
        options: target.options,
        'compiler-option-raw': '',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        engine: target.engine,
        stderr: `Upstream compiler returned HTTP ${response.status}.`,
      });
    }

    const data = await response.json();
    const compileError = (data.compiler_error || '').trim();
    const stderr = (data.program_error || '').trim();
    const stdout = data.program_output || '';
    const exitOk = data.status === '0' || (compileError === '' && stderr === '' && stdout.length > 0);

    return res.status(200).json({
      ok: exitOk && compileError === '',
      engine: target.engine,
      stdout,
      stderr,
      compileError,
      status: data.status ?? '0',
    });
  } catch (err) {
    const message = err?.name === 'AbortError'
      ? 'Compiler request timed out after 14s.'
      : (err?.message || 'Compiler backend unreachable.');
    return res.status(504).json({ ok: false, engine: target.engine, stderr: message });
  } finally {
    clearTimeout(timeoutId);
  }
}
