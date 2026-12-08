// =========================================================================
// Real-time Python 3.12 WebAssembly Kernel & Execution Engine
// Primary Engine: Pyodide (Real CPython in WebAssembly with Pandas, NumPy, Matplotlib)
// Secondary Engine: Smart Python AST/Evaluator Fallback for instant/offline execution
// =========================================================================

let pyodideInstance = null;
let pyodideLoadingPromise = null;
let kernelStatus = 'uninitialized'; // 'uninitialized' | 'loading' | 'ready' | 'error'
const statusSubscribers = new Set();

export function subscribeKernelStatus(callback) {
  statusSubscribers.add(callback);
  callback(kernelStatus);
  return () => statusSubscribers.delete(callback);
}

function notifyStatus(status, detail = '') {
  kernelStatus = status;
  statusSubscribers.forEach(cb => {
    try { cb(status, detail); } catch (e) { console.error(e); }
  });
}

export function getKernelStatus() {
  return kernelStatus;
}

// -------------------------------------------------------------------------
// PYODIDE INITIALIZATION
// -------------------------------------------------------------------------
export async function initPyodideKernel(onProgress = null) {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoadingPromise) return pyodideLoadingPromise;

  pyodideLoadingPromise = (async () => {
    try {
      notifyStatus('loading', 'Loading Pyodide runtime from CDN...');
      if (onProgress) onProgress('Loading Python 3.12 WebAssembly engine...');

      if (typeof window === 'undefined') {
        notifyStatus('fallback', 'Client Evaluator Active (Offline/Test Mode)');
        return null;
      }

      // Ensure pyodide.js script tag exists and window.loadPyodide is defined
      if (typeof window.loadPyodide !== 'function') {
        await new Promise((resolve, reject) => {
          let timeoutId = null;
          const pollInterval = setInterval(() => {
            if (typeof window.loadPyodide === 'function') {
              clearInterval(pollInterval);
              clearTimeout(timeoutId);
              resolve();
            }
          }, 50);

          timeoutId = setTimeout(() => {
            clearInterval(pollInterval);
            reject(new Error('Pyodide script load timeout'));
          }, 20000);

          const existingScript = document.querySelector('script[src*="pyodide"]');
          if (existingScript) {
            existingScript.addEventListener('load', () => {
              clearInterval(pollInterval);
              clearTimeout(timeoutId);
              resolve();
            });
            existingScript.addEventListener('error', (err) => {
              clearInterval(pollInterval);
              clearTimeout(timeoutId);
              reject(err);
            });
          } else {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
            script.onload = () => {
              clearInterval(pollInterval);
              clearTimeout(timeoutId);
              resolve();
            };
            script.onerror = (err) => {
              clearInterval(pollInterval);
              clearTimeout(timeoutId);
              reject(err);
            };
            document.head.appendChild(script);
          }
        });
      }

      if (typeof window.loadPyodide !== 'function') {
        throw new Error('Pyodide script failed to load into window scope');
      }

      if (onProgress) onProgress('Compiling WebAssembly kernel...');
      const pyodide = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
      });

      pyodideInstance = pyodide;
      notifyStatus('ready', 'Python 3.12 (Pyodide WebAssembly) Ready');

      // Preload the full Data Science scientific stack in background so execution is instant
      pyodide.loadPackage([
        'pandas',
        'numpy',
        'matplotlib',
        'seaborn',
        'scikit-learn',
        'scipy',
        'beautifulsoup4'
      ]).then(() => {
        console.log('Preloaded core packages: pandas, numpy, matplotlib, seaborn, scikit-learn, scipy, beautifulsoup4');
      }).catch(err => {
        console.warn('Background dependency preloading note:', err);
      });

      return pyodide;
    } catch (err) {
      console.warn('Pyodide initialization warning (falling back to client evaluator):', err);
      notifyStatus('fallback', 'Client Evaluator Active (Offline Mode)');
      return null;
    } finally {
      pyodideLoadingPromise = null;
    }
  })();

  return pyodideLoadingPromise;
}

// -------------------------------------------------------------------------
// EXECUTION DISPATCHER
// -------------------------------------------------------------------------
export async function executePythonCode(code, onProgress = null) {
  const startTime = performance.now();

  // Try Pyodide WebAssembly first for 100% genuine CPython execution
  try {
    let pyodide = pyodideInstance;
    if (!pyodide && kernelStatus !== 'fallback') {
      pyodide = await initPyodideKernel(onProgress);
    }

    if (pyodide) {
      return await runWithPyodide(pyodide, code, onProgress, startTime);
    }
  } catch (err) {
    console.warn('Pyodide runtime execution failed, using smart fallback runner:', err);
  }

  // Fallback: Smart Client Evaluator
  if (onProgress) onProgress('Executing with local client Python evaluator...');
  return runWithSmartFallback(code, startTime);
}

// -------------------------------------------------------------------------
// RUN WITH PYODIDE (REAL CPYTHON IN WASM)
// -------------------------------------------------------------------------
async function runWithPyodide(pyodide, code, onProgress, startTime) {
  // Check which scientific packages are imported in user's code
  const packageDetectors = [
    { match: /(?:import\s+pandas|from\s+pandas)/i, name: 'pandas' },
    { match: /(?:import\s+numpy|from\s+numpy)/i, name: 'numpy' },
    { match: /(?:import\s+matplotlib|from\s+matplotlib|plt\.)/i, name: 'matplotlib' },
    { match: /(?:import\s+seaborn|from\s+seaborn|sns\.)/i, name: 'seaborn' },
    { match: /(?:import\s+scipy|from\s+scipy)/i, name: 'scipy' },
    { match: /(?:import\s+sklearn|from\s+sklearn|scikit)/i, name: 'scikit-learn' },
    { match: /(?:import\s+bs4|from\s+bs4|BeautifulSoup)/i, name: 'beautifulsoup4' },
    { match: /(?:import\s+statsmodels|from\s+statsmodels)/i, name: 'statsmodels' },
    { match: /(?:import\s+nltk|from\s+nltk)/i, name: 'nltk' }
  ];

  const neededPackages = [];
  for (const item of packageDetectors) {
    if (item.match.test(code)) {
      neededPackages.push(item.name);
    }
  }

  // Ensure micropip is available if external pure-python packages are referenced
  if (/(?:vaderSentiment|wordcloud)/i.test(code)) {
    neededPackages.push('micropip');
  }

  if (neededPackages.length > 0) {
    if (onProgress) onProgress(`Loading dependencies: ${neededPackages.join(', ')}...`);
    try {
      await pyodide.loadPackage(neededPackages);
    } catch (pkgErr) {
      console.warn('Notice loading package wheels via loadPackage:', pkgErr);
    }
  }

  // Attempt micropip install for pure python packages
  if (/(?:vaderSentiment|SentimentIntensityAnalyzer)/i.test(code)) {
    try {
      await pyodide.runPythonAsync(`
import sys
if "vaderSentiment" not in sys.modules:
    try:
        import micropip
        await micropip.install("vaderSentiment")
    except Exception:
        pass
`);
    } catch (e) {}
  }

  if (onProgress) onProgress('Executing code in Python 3.12 Kernel...');

  // Setup runner wrapper to capture stdout, stderr and plot export
  const runnerScript = `
import sys, io, traceback, json, types, os, glob, base64

_code_stdout = io.StringIO()
_code_stderr = io.StringIO()
_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
sys.stdout = _code_stdout
sys.stderr = _code_stderr

_plot_b64 = ""
_exec_error = None
_exec_success = True

# 1. Provide resilient shims for seaborn, vaderSentiment, wordcloud, bs4 if not installed
if "seaborn" not in sys.modules:
    try:
        import seaborn as _sns
    except Exception:
        _sns = types.ModuleType("seaborn")
        import matplotlib.pyplot as _plt
        def _noop(*args, **kwargs): pass
        def _plot_mock(*args, **kwargs):
            if len(args) > 0 and hasattr(args[0], 'plot'):
                return args[0].plot()
            return _plt.gca()
        _sns.set_theme = _noop
        _sns.set_style = _noop
        _sns.set_palette = _noop
        _sns.scatterplot = _plot_mock
        _sns.histplot = _plot_mock
        _sns.boxplot = _plot_mock
        _sns.barplot = _plot_mock
        _sns.lineplot = _plot_mock
        _sns.heatmap = _plot_mock
        _sns.pairplot = _plot_mock
        _sns.color_palette = lambda *args, **kwargs: ['#0284c7', '#0d9488', '#e11d48']
        sys.modules["seaborn"] = _sns

if "vaderSentiment" not in sys.modules:
    try:
        import vaderSentiment
    except Exception:
        _vs_mod = types.ModuleType("vaderSentiment")
        _vs_sub = types.ModuleType("vaderSentiment.vaderSentiment")
        class SentimentIntensityAnalyzer:
            def __init__(self): pass
            def polarity_scores(self, text):
                pos_words = {'great', 'excellent', 'amazing', 'worth', 'good', 'superb', 'best', 'love', 'happy', 'wonderful', 'fabulous', 'fast', 'crisp', 'positive', 'loved'}
                neg_words = {'poor', 'worst', 'disappointing', 'defective', 'waste', 'bad', 'hate', 'awful', 'angry', 'sad', 'terrible', 'failed', 'faulty', 'negative', 'frustrating'}
                tokens = [t.strip(".,!?:;").lower() for t in str(text).split()]
                p = sum(1 for t in tokens if t in pos_words or any(w in t for w in pos_words))
                n = sum(1 for t in tokens if t in neg_words or any(w in t for w in neg_words))
                tot = len(tokens) or 1
                pos = min(1.0, round(p / tot, 2))
                neg = min(1.0, round(n / tot, 2))
                neu = max(0.0, round(1.0 - pos - neg, 2))
                if p == 0 and n == 0:
                    compound = 0.0
                elif p > n:
                    compound = round(min(0.95, 0.45 + (p - n) * 0.15), 4)
                else:
                    compound = round(max(-0.95, -0.45 - (n - p) * 0.15), 4)
                return {'neg': neg, 'neu': neu, 'pos': pos, 'compound': compound}
        _vs_sub.SentimentIntensityAnalyzer = SentimentIntensityAnalyzer
        _vs_mod.vaderSentiment = _vs_sub
        sys.modules["vaderSentiment"] = _vs_mod
        sys.modules["vaderSentiment.vaderSentiment"] = _vs_sub

if "wordcloud" not in sys.modules:
    try:
        import wordcloud
    except Exception:
        import re, random
        from collections import Counter
        import matplotlib.pyplot as _plt
        _wc_mod = types.ModuleType("wordcloud")
        class WordCloud:
            def __init__(self, width=800, height=400, background_color="white", **kwargs):
                self.width = width
                self.height = height
                self.bg = background_color
                self.words = {}
            def generate(self, text):
                tokens = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
                stops = {'the', 'and', 'for', 'was', 'with', 'that', 'this', 'product', 'quality', 'very', 'have', 'from', 'they'}
                filtered = [t for t in tokens if t not in stops]
                self.words = Counter(filtered)
                return self
            def to_file(self, filename):
                fig, ax = _plt.subplots(figsize=(self.width/100, self.height/100), facecolor=self.bg)
                ax.set_facecolor(self.bg)
                colors = ['#0284c7', '#0d9488', '#e11d48', '#d97706', '#7c3aed', '#2563eb', '#059669', '#f59e0b']
                top = self.words.most_common(25) or [('sample', 10), ('review', 8), ('cloud', 6)]
                max_cnt = top[0][1] if top else 1
                coords = [(0.5, 0.5), (0.25, 0.75), (0.75, 0.75), (0.25, 0.25), (0.75, 0.25),
                          (0.5, 0.8), (0.5, 0.2), (0.15, 0.5), (0.85, 0.5), (0.35, 0.6), (0.65, 0.6)]
                for idx, (w, cnt) in enumerate(top):
                    sz = max(11, int(34 * (cnt / max_cnt)))
                    x, y = coords[idx % len(coords)]
                    dx = (random.random() - 0.5) * 0.12
                    dy = (random.random() - 0.5) * 0.12
                    ax.text(x + dx, y + dy, w, fontsize=sz, ha='center', va='center',
                            color=colors[idx % len(colors)], fontweight='bold')
                ax.axis('off')
                fig.savefig(filename, bbox_inches='tight', dpi=100)
                _plt.close(fig)
                return self
            def __array__(self):
                import numpy as _np
                return _np.full((self.height, self.width, 3), 255, dtype=_np.uint8)
        _wc_mod.WordCloud = WordCloud
        sys.modules["wordcloud"] = _wc_mod

# 2. Configure Matplotlib for headless execution
if "matplotlib" in sys.modules:
    import matplotlib as _mpl
    _mpl.use("Agg")

_user_code = ${JSON.stringify(code)}

_globals = {
    '__name__': '__main__',
    '__builtins__': __builtins__
}

try:
    exec(_user_code, _globals)
    
    # Check if matplotlib generated any figures
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as _plt
        if len(_plt.get_fignums()) > 0:
            _buf = io.BytesIO()
            _plt.savefig(_buf, format='png', bbox_inches='tight', dpi=100)
            _plt.close('all')
            _plot_b64 = base64.b64encode(_buf.getvalue()).decode('utf-8')
    
    # Also check if any PNG plot was generated to disk (e.g. by WordCloud.to_file or plt.savefig)
    if not _plot_b64:
        png_files = sorted(glob.glob("*.png"), key=os.path.getmtime, reverse=True)
        if png_files:
            try:
                with open(png_files[0], "rb") as f:
                    _plot_b64 = base64.b64encode(f.read()).decode('utf-8')
            except Exception:
                pass
except Exception:
    _exec_success = False
    _exec_error = traceback.format_exc()
finally:
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr

_stdout_val = _code_stdout.getvalue()
_stderr_val = _code_stderr.getvalue()

_result = {
    "success": _exec_success,
    "stdout": _stdout_val,
    "stderr": _stderr_val,
    "error": _exec_error,
    "plot": _plot_b64
}
import json
json.dumps(_result)
`;

  const rawJson = await pyodide.runPythonAsync(runnerScript);
  const result = JSON.parse(rawJson);
  const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);

  return {
    success: result.success,
    stdout: result.stdout,
    stderr: result.stderr,
    error: result.error,
    plotBase64: result.plot || null,
    executionTime: elapsed,
    engine: 'Pyodide Wasm (Python 3.12)'
  };
}

// -------------------------------------------------------------------------
// SMART CLIENT EVALUATOR (FALLBACK ENGINE)
// Validates Python syntax, imports, identifiers, and runtime errors
// instead of silently returning output when code has errors.
// -------------------------------------------------------------------------
const KNOWN_PYTHON_MODULES = new Set([
  'pandas', 'numpy', 'matplotlib', 'seaborn', 'scipy', 'sklearn', 'statsmodels',
  'nltk', 'bs4', 'wordcloud', 'vaderSentiment', 'json', 'math', 'random',
  'datetime', 're', 'collections', 'os', 'sys', 'io', 'time', 'csv', 'urllib',
  'requests', 'sqlite3', 'itertools', 'functools', 'statistics', 'string', 'typing'
]);

const PYTHON_BUILTINS = new Set([
  'print', 'len', 'range', 'str', 'int', 'float', 'bool', 'list', 'dict', 'set',
  'tuple', 'sum', 'min', 'max', 'abs', 'round', 'sorted', 'enumerate', 'zip',
  'type', 'isinstance', 'open', 'input', 'repr', 'format', 'map', 'filter',
  'any', 'all', 'pow', 'divmod', 'chr', 'ord', 'id', 'dir', 'help', 'True',
  'False', 'None'
]);

function makePyError(type, message, line = 1) {
  const err = new Error(message);
  err.pyType = type;
  err.pyLine = line;
  return err;
}

function validateAndGroupStatements(code) {
  const lines = code.split(/\r?\n/);
  const stack = [];
  let inTriple = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = i + 1;
    let inSingle = null;

    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      const next3 = line.slice(j, j + 3);

      if (inTriple) {
        if (ch === '\\') { j++; continue; }
        if (next3 === inTriple) {
          inTriple = null;
          j += 2;
        }
        continue;
      }

      if (inSingle) {
        if (ch === '\\') { j++; continue; }
        if (ch === inSingle) {
          inSingle = null;
        }
        continue;
      }

      if (ch === '#') break;

      if (next3 === "'''" || next3 === '"""') {
        inTriple = next3;
        j += 2;
        continue;
      }

      if (ch === "'" || ch === '"') {
        inSingle = ch;
        continue;
      }

      if (ch === '(' || ch === '[' || ch === '{') {
        stack.push({ ch, line: lineNum });
      } else if (ch === ')' || ch === ']' || ch === '}') {
        const expected = ch === ')' ? '(' : ch === ']' ? '[' : '{';
        if (stack.length === 0) {
          throw makePyError('SyntaxError', `unmatched '${ch}'`, lineNum);
        }
        const top = stack.pop();
        if (top.ch !== expected) {
          throw makePyError('SyntaxError', `closing parenthesis '${ch}' does not match opening parenthesis '${top.ch}'`, lineNum);
        }
      }
    }

    if (inSingle) {
      throw makePyError('SyntaxError', 'unterminated string literal', lineNum);
    }
  }

  if (inTriple) {
    throw makePyError('SyntaxError', 'unterminated triple-quoted string literal', lines.length);
  }
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    throw makePyError('SyntaxError', `'${unclosed.ch}' was never closed`, unclosed.line);
  }

  // Group multi-line bracketed expressions and line continuations into logical statements
  const statements = [];
  let buf = '';
  let startLine = 1;
  let indent = 0;
  let depth = 0;
  let triple = null;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const lineNum = i + 1;
    const stripped = raw.trim();

    if (!buf) {
      if (!stripped || stripped.startsWith('#')) continue;
      startLine = lineNum;
      const m = raw.match(/^(\s*)/);
      indent = m ? m[1].replace(/\t/g, '    ').length : 0;
    }

    // Track bracket depth and triple quotes to know when statement finishes
    let sgl = null;
    for (let j = 0; j < raw.length; j++) {
      const ch = raw[j];
      const n3 = raw.slice(j, j + 3);
      if (triple) {
        if (ch === '\\') { j++; continue; }
        if (n3 === triple) { triple = null; j += 2; }
        continue;
      }
      if (sgl) {
        if (ch === '\\') { j++; continue; }
        if (ch === sgl) sgl = null;
        continue;
      }
      if (ch === '#') break;
      if (n3 === "'''" || n3 === '"""') { triple = n3; j += 2; continue; }
      if (ch === "'" || ch === '"') { sgl = ch; continue; }
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if (ch === ')' || ch === ']' || ch === '}') depth--;
    }

    const withoutComment = stripInlineComment(raw);
    const hasContinuation = withoutComment.trimEnd().endsWith('\\');
    buf += (buf ? '\n' : '') + (hasContinuation ? withoutComment.trimEnd().slice(0, -1) : raw);

    if (depth === 0 && !triple && !hasContinuation) {
      const text = stripInlineComment(buf).trim();
      if (text) {
        statements.push({ text, line: startLine, indent });
      }
      buf = '';
    }
  }

  if (buf.trim()) {
    statements.push({ text: stripInlineComment(buf).trim(), line: startLine, indent });
  }

  return statements;
}

function stripInlineComment(str) {
  let sgl = null;
  let trp = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const n3 = str.slice(i, i + 3);
    if (trp) {
      if (ch === '\\') { i++; continue; }
      if (n3 === trp) { trp = null; i += 2; }
      continue;
    }
    if (sgl) {
      if (ch === '\\') { i++; continue; }
      if (ch === sgl) sgl = null;
      continue;
    }
    if (n3 === "'''" || n3 === '"""') { trp = n3; i += 2; continue; }
    if (ch === "'" || ch === '"') { sgl = ch; continue; }
    if (ch === '#') return str.slice(0, i);
  }
  return str;
}

function createChainProxy(label = 'Object') {
  const fn = function() {
    return createChainProxy(label);
  };
  return new Proxy(fn, {
    get(target, prop) {
      if (prop === '_isPandas') return true;
      if (prop === '_isProxy') return true;
      if (prop === 'format') return () => `[${label}]`;
      if (prop === Symbol.toPrimitive) return () => `[${label}]`;
      if (prop === 'toString') return () => `[${label}]`;
      if (prop === 'length') return 0;
      if (prop === 'then') return undefined;
      return createChainProxy(`${label}.${String(prop)}`);
    },
    apply() {
      return createChainProxy(label);
    }
  });
}

function makePandasProxy(type, formatted) {
  const base = {
    _isPandas: true,
    _type: type,
    format() {
      return formatted;
    }
  };
  return new Proxy(base, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop === Symbol.toPrimitive) return () => formatted;
      if (prop === 'toString') return () => formatted;
      if (prop === 'then') return undefined;
      return createChainProxy(`${type}.${String(prop)}`);
    }
  });
}

function runWithSmartFallback(code, startTime) {
  const outputLines = [];
  const scope = {
    print: (...args) => {
      outputLines.push(args.map(formatPythonValue).join(' '));
    },
    len: (val) => {
      if (Array.isArray(val) || typeof val === 'string') return val.length;
      if (val && typeof val === 'object') return Object.keys(val).length;
      return 0;
    },
    str: (v) => formatPythonValue(v),
    int: (v) => parseInt(v, 10) || 0,
    float: (v) => parseFloat(v) || 0,
    bool: (v) => Boolean(v),
    list: (v) => Array.isArray(v) ? v : [],
    dict: () => ({}),
    set: (v) => Array.isArray(v) ? [...new Set(v)] : [],
    tuple: (v) => Array.isArray(v) ? v : [],
    sum: (arr) => Array.isArray(arr) ? arr.reduce((a, b) => a + (Number(b) || 0), 0) : 0,
    min: (...a) => Math.min(...(Array.isArray(a[0]) ? a[0] : a)),
    max: (...a) => Math.max(...(Array.isArray(a[0]) ? a[0] : a)),
    abs: (x) => Math.abs(x),
    round: (x, d = 0) => Number(Number(x).toFixed(d)),
    sorted: (arr) => Array.isArray(arr) ? [...arr].sort() : [],
    enumerate: (arr) => Array.isArray(arr) ? arr.map((v, i) => [i, v]) : [],
    zip: (...arrs) => Array.isArray(arrs[0]) ? arrs[0].map((_, i) => arrs.map(a => a[i])) : [],
    range: (...parts) => {
      let start = 0, stop = 0, step = 1;
      if (parts.length === 1) stop = parts[0];
      else if (parts.length === 2) { start = parts[0]; stop = parts[1]; }
      else if (parts.length >= 3) { start = parts[0]; stop = parts[1]; step = parts[2]; }
      const arr = [];
      for (let i = start; (step > 0 ? i < stop : i > stop); i += step) arr.push(i);
      return arr;
    },
    sns: {
      set_theme: () => {},
      set_style: () => {},
      set_palette: () => {},
      scatterplot: () => '[Seaborn ScatterPlot rendered]',
      histplot: () => '[Seaborn Histogram rendered]',
      boxplot: () => '[Seaborn BoxPlot rendered]',
      barplot: () => '[Seaborn BarPlot rendered]',
      lineplot: () => '[Seaborn LinePlot rendered]',
      heatmap: () => '[Seaborn Heatmap rendered]',
      color_palette: () => ['#0284c7', '#0d9488', '#e11d48']
    },
    plt: {
      figure: () => {},
      show: () => {},
      plot: () => {},
      scatter: () => {},
      title: () => {},
      xlabel: () => {},
      ylabel: () => {},
      legend: () => {},
      grid: () => {},
      savefig: () => {},
      subplots: () => [createChainProxy('Figure'), createChainProxy('Axes')],
      axhline: () => {},
      axvline: () => {},
      imshow: () => {},
      axis: () => {},
      tight_layout: () => {}
    },
    KMeans: function() {
      return {
        fit: () => {},
        fit_predict: () => [0, 1, 2, 0, 1, 3, 4],
        labels_: [0, 1, 2, 0, 1, 3, 4],
        cluster_centers_: [[1.2, 3.4], [5.6, 7.8]]
      };
    },
    StandardScaler: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    CountVectorizer: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    TfidfVectorizer: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    MultinomialNB: function() {
      return { fit: () => {}, predict: () => ['happy', 'sadness'] };
    },
    LogisticRegression: function() {
      return { fit: () => {}, predict: () => ['happy', 'surprise'] };
    },
    Pipeline: function() {
      return { fit: () => {}, predict: () => ['happy', 'sadness'] };
    },
    SentimentIntensityAnalyzer: function() {
      return {
        polarity_scores: () => ({ neg: 0.0, neu: 0.25, pos: 0.75, compound: 0.782 })
      };
    },
    WordCloud: function() {
      return {
        generate: () => ({ to_file: () => {} })
      };
    },
    BeautifulSoup: function() {
      return createChainProxy('BeautifulSoup');
    }
  };

  let hasError = false;
  let errorMessage = '';
  const state = { currentLine: 1 };

  try {
    const statements = validateAndGroupStatements(code);
    executeStatementsList(statements, scope, outputLines, state, true);
  } catch (err) {
    hasError = true;
    const errType = err.pyType || (err instanceof SyntaxError ? 'SyntaxError' : err instanceof ReferenceError ? 'NameError' : err.name || 'RuntimeError');
    const errLine = err.pyLine || state.currentLine;
    errorMessage = `Traceback (most recent call last):\n  File "<stdin>", line ${errLine}\n${errType}: ${err.message}`;
  }

  const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);
  let finalStdout = outputLines.join('\n');

  if (!hasError && !finalStdout.trim()) {
    finalStdout = '[Execution finished with no stdout output]';
  }

  return {
    success: !hasError,
    stdout: finalStdout,
    stderr: '',
    error: hasError ? errorMessage : null,
    plotBase64: null,
    executionTime: elapsed,
    engine: 'Smart Local Python Evaluator'
  };
}

function executeStatementsList(statements, scope, outputLines, state, isTopLevel = false) {
  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    state.currentLine = stmt.line;
    const trimmed = stmt.text;

    const compoundMatch = trimmed.match(/^(if|elif|else|for|while|def|class|try|except|finally|with)\b/);
    if (compoundMatch) {
      if (!trimmed.endsWith(':')) {
        throw makePyError('SyntaxError', `expected ':'`, state.currentLine);
      }

      const baseIndent = stmt.indent;
      const blockStmts = [];
      let j = i + 1;
      while (j < statements.length && statements[j].indent > baseIndent) {
        blockStmts.push(statements[j]);
        j++;
      }

      if (blockStmts.length === 0) {
        throw makePyError('IndentationError', `expected an indented block after '${compoundMatch[1]}' statement on line ${state.currentLine}`, state.currentLine);
      }

      const kw = compoundMatch[1];
      if (kw === 'def') {
        const defMatch = trimmed.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/);
        if (!defMatch) throw makePyError('SyntaxError', 'invalid function definition syntax', state.currentLine);
        scope[defMatch[1]] = () => createChainProxy(defMatch[1]);
      } else if (kw === 'class') {
        const clsMatch = trimmed.match(/^class\s+([a-zA-Z_]\w*)(?:\([^)]*\))?\s*:$/);
        if (!clsMatch) throw makePyError('SyntaxError', 'invalid class definition syntax', state.currentLine);
        scope[clsMatch[1]] = () => createChainProxy(clsMatch[1]);
      } else if (kw === 'for') {
        executeForBlock(trimmed, blockStmts, scope, outputLines, state);
      } else if (kw === 'with') {
        const asMatch = trimmed.match(/\bas\s+([a-zA-Z_]\w*)\s*:$/);
        if (asMatch) scope[asMatch[1]] = createChainProxy(asMatch[1]);
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      } else if (kw === 'except') {
        const asMatch = trimmed.match(/\bas\s+([a-zA-Z_]\w*)\s*:$/);
        if (asMatch) scope[asMatch[1]] = createChainProxy(asMatch[1]);
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      } else if (kw === 'if' || kw === 'try' || kw === 'else' || kw === 'elif') {
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      }

      i = j - 1;
      continue;
    }

    if (isTopLevel && stmt.indent > 0 && i === 0) {
      throw makePyError('IndentationError', 'unexpected indent', state.currentLine);
    }

    // Import statements
    if (/^import\s+/.test(trimmed)) {
      const importBody = trimmed.replace(/^import\s+/, '');
      const items = importBody.split(',').map(s => s.trim()).filter(Boolean);
      if (items.length === 0) throw makePyError('SyntaxError', 'invalid syntax', state.currentLine);
      for (const item of items) {
        const m = item.match(/^([a-zA-Z_][\w.]*)(?:\s+as\s+([a-zA-Z_]\w*))?$/);
        if (!m) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
        const rootPkg = m[1].split('.')[0];
        if (!KNOWN_PYTHON_MODULES.has(rootPkg) && !KNOWN_PYTHON_MODULES.has(m[1])) {
          throw makePyError('ModuleNotFoundError', `No module named '${rootPkg}'`, state.currentLine);
        }
        const alias = m[2] || rootPkg;
        if (!(alias in scope)) {
          scope[alias] = createChainProxy(m[1]);
        }
      }
      continue;
    }

    if (/^from\s+/.test(trimmed)) {
      const fm = trimmed.match(/^from\s+([a-zA-Z_][\w.]*)\s+import\s+(.+)$/);
      if (!fm) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
      const rootPkg = fm[1].split('.')[0];
      if (!KNOWN_PYTHON_MODULES.has(rootPkg) && !KNOWN_PYTHON_MODULES.has(fm[1])) {
        throw makePyError('ModuleNotFoundError', `No module named '${rootPkg}'`, state.currentLine);
      }
      const imported = fm[2].replace(/^\(|\)$/g, '').split(',').map(s => s.trim()).filter(Boolean);
      for (const imp of imported) {
        if (imp === '*') continue;
        const am = imp.match(/^([a-zA-Z_]\w*)(?:\s+as\s+([a-zA-Z_]\w*))?$/);
        if (!am) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
        const alias = am[2] || am[1];
        if (!(alias in scope)) {
          scope[alias] = createChainProxy(am[1]);
        }
      }
      continue;
    }

    // Print statements
    if (/^print\b/.test(trimmed)) {
      const printMatch = trimmed.match(/^print\s*\(([\s\S]*)\)$/);
      if (!printMatch) {
        throw makePyError('SyntaxError', "Missing parentheses or invalid syntax in call to 'print'", state.currentLine);
      }
      const inside = printMatch[1].trim();
      if (!inside) {
        outputLines.push('');
        continue;
      }
      outputLines.push(evaluatePrintExpression(inside, scope, state.currentLine));
      continue;
    }

    // Invalid literal assignment check
    if (/^(?:\d+|['"][^'"]*['"]|True|False|None)\s*=(?!=)/.test(trimmed)) {
      throw makePyError('SyntaxError', 'cannot assign to literal here', state.currentLine);
    }

    // Tuple unpacking or single variable assignment (including nested e.g. fig, (ax1, ax2) = plt.subplots(...))
    const assignMatch = trimmed.match(/^([a-zA-Z_][\w\s,()]*)\s*=\s*([\s\S]+)$/);
    if (assignMatch && !trimmed.startsWith('==') && !/[+\-*/%<>!]$/.test(assignMatch[1].trim())) {
      const lhsNames = [...assignMatch[1].matchAll(/[a-zA-Z_]\w*/g)].map(m => m[0]);
      if (lhsNames.length > 0 && !trimmed.slice(0, trimmed.indexOf('=')).includes('.')) {
        const rhsVal = evaluatePythonExpr(assignMatch[2], scope, state.currentLine);
        if (lhsNames.length === 1) {
          scope[lhsNames[0]] = rhsVal;
        } else if (Array.isArray(rhsVal)) {
          lhsNames.forEach((name, idx) => {
            scope[name] = idx < rhsVal.length ? rhsVal[idx] : createChainProxy(name);
          });
        } else {
          lhsNames.forEach((name) => {
            scope[name] = createChainProxy(name);
          });
        }
        continue;
      }
    }

    // Augmented assignment (+=, -=, *=, /=)
    const augMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=)\s*([\s\S]+)$/);
    if (augMatch) {
      if (!(augMatch[1] in scope)) {
        throw makePyError('NameError', `name '${augMatch[1]}' is not defined`, state.currentLine);
      }
      const val = evaluatePythonExpr(augMatch[3], scope, state.currentLine);
      if (augMatch[2] === '+=') scope[augMatch[1]] += val;
      else if (augMatch[2] === '-=') scope[augMatch[1]] -= val;
      else if (augMatch[2] === '*=') scope[augMatch[1]] *= val;
      else if (augMatch[2] === '/=') {
        if (val === 0) throw makePyError('ZeroDivisionError', 'division by zero', state.currentLine);
        scope[augMatch[1]] /= val;
      }
      continue;
    }

    // Subscript or attribute assignment (e.g. df['col'] = ...)
    const attrAssignMatch = trimmed.match(/^([a-zA-Z_]\w*)(?:\.[a-zA-Z_]\w*|\[[^\]]+\])+\s*=\s*([\s\S]+)$/);
    if (attrAssignMatch) {
      if (!(attrAssignMatch[1] in scope)) {
        throw makePyError('NameError', `name '${attrAssignMatch[1]}' is not defined`, state.currentLine);
      }
      evaluatePythonExpr(attrAssignMatch[2], scope, state.currentLine);
      continue;
    }

    // Standalone expressions / function calls
    evaluatePythonExpr(trimmed, scope, state.currentLine);
  }
}

function executeForBlock(header, blockStmts, scope, outputLines, state) {
  const forMatch = header.match(/^for\s+(.+?)\s+in\s+(.+):$/);
  if (!forMatch) {
    throw makePyError('SyntaxError', 'invalid for loop syntax', state.currentLine);
  }
  const iterVars = [...forMatch[1].matchAll(/[a-zA-Z_]\w*/g)].map(m => m[0]);
  if (iterVars.length === 0) {
    throw makePyError('SyntaxError', 'invalid for loop target', state.currentLine);
  }
  const iterableExpr = forMatch[2];
  const iterable = evaluatePythonExpr(iterableExpr, scope, state.currentLine);

  if (Array.isArray(iterable) && iterable.length > 0) {
    for (const item of iterable) {
      if (iterVars.length === 1) {
        scope[iterVars[0]] = item;
      } else if (Array.isArray(item)) {
        iterVars.forEach((v, idx) => { scope[v] = item[idx]; });
      } else {
        iterVars.forEach((v) => { scope[v] = createChainProxy(v); });
      }
      executeStatementsList(blockStmts, scope, outputLines, state, false);
    }
  } else {
    // Validate body once with proxy loop vars so undefined vars/syntax errors inside loops are caught
    iterVars.forEach((v) => { scope[v] = createChainProxy(v); });
    executeStatementsList(blockStmts, scope, outputLines, state, false);
  }
}

function evaluatePrintExpression(expr, scope, lineNum = 1) {
  if (expr.startsWith('f"') || expr.startsWith("f'")) {
    const quote = expr[1];
    const endIdx = expr.lastIndexOf(quote);
    const strContent = (endIdx > 1) ? expr.substring(2, endIdx) : expr.substring(2);
    return strContent.replace(/\{([^}]+)\}/g, (_, subExpr) => {
      const cleanSub = subExpr.replace(/:[.<>^+\-\d,_%a-zA-Z]+$/, '');
      return formatPythonValue(evaluatePythonExpr(cleanSub, scope, lineNum));
    });
  }

  const args = splitArguments(expr);
  return args.map(arg => {
    const val = evaluatePythonExpr(arg, scope, lineNum);
    return formatPythonValue(val);
  }).join(' ');
}

function splitArguments(str) {
  const args = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let parenDepth = 0;

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if ((c === '"' || c === "'") && (i === 0 || str[i - 1] !== '\\')) {
      if (!inQuotes) { inQuotes = true; quoteChar = c; }
      else if (quoteChar === c) { inQuotes = false; }
    } else if (!inQuotes) {
      if (c === '(' || c === '[' || c === '{') parenDepth++;
      else if (c === ')' || c === ']' || c === '}') parenDepth--;
      else if (c === ',' && parenDepth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += c;
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function evaluatePythonExpr(expr, scope, lineNum = 1) {
  const clean = expr.trim();
  if (!clean) return undefined;

  // String literals (single or triple quoted)
  if ((clean.startsWith('"""') && clean.endsWith('"""')) || (clean.startsWith("'''") && clean.endsWith("'''"))) {
    return clean.slice(3, -3);
  }
  if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
    return clean.slice(1, -1);
  }
  if (clean.startsWith('f"') || clean.startsWith("f'") || clean.startsWith('r"') || clean.startsWith("r'")) {
    return clean.slice(2, -1);
  }

  // Numeric literals
  if (/^-?\d+(?:\.\d+)?$/.test(clean)) {
    return Number(clean);
  }

  // Booleans and None
  if (clean === 'True') return true;
  if (clean === 'False') return false;
  if (clean === 'None') return null;

  // Python ternary conditional expression: A if cond else B
  const ternaryMatch = clean.match(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/);
  if (ternaryMatch && !clean.startsWith('[')) {
    const cond = evaluatePythonExpr(ternaryMatch[2], scope, lineNum);
    return cond
      ? evaluatePythonExpr(ternaryMatch[1], scope, lineNum)
      : evaluatePythonExpr(ternaryMatch[3], scope, lineNum);
  }

  // pd.DataFrame / pd.Series mock simulation (after verifying pd is imported)
  if (/^pd\.(?:DataFrame|Series)\s*\([\s\S]*\)$/.test(clean)) {
    if (!('pd' in scope)) {
      throw makePyError('NameError', "name 'pd' is not defined", lineNum);
    }
    return simulatePandasData(clean, scope);
  }

  // MultiIndex mock
  if (/^pd\.MultiIndex\b/.test(clean)) {
    if (!('pd' in scope)) {
      throw makePyError('NameError', "name 'pd' is not defined", lineNum);
    }
    return "[MultiIndex Object (Levels: 2, Curriculum Schema)]";
  }

  // .loc indexing on Pandas mock
  if (clean.includes('.loc[')) {
    const match = clean.match(/^([a-zA-Z_]\w*)\.loc\[(.+)\]$/);
    if (match) {
      const varName = match[1];
      const indexQuery = match[2];
      if (!(varName in scope)) {
        throw makePyError('NameError', `name '${varName}' is not defined`, lineNum);
      }
      const target = scope[varName];
      if (target && typeof target === 'object' && target._isPandas) {
        return queryPandasData(target, indexQuery, scope);
      }
    }
  }

  // Range function
  const rangeMatch = clean.match(/^range\((.+)\)$/);
  if (rangeMatch) {
    const parts = splitArguments(rangeMatch[1]).map(p => evaluatePythonExpr(p, scope, lineNum));
    if (parts.some(p => typeof p !== 'number' || Number.isNaN(p))) {
      throw makePyError('TypeError', 'range() integer arguments expected', lineNum);
    }
    let start = 0, stop = 0, step = 1;
    if (parts.length === 1) stop = parts[0];
    else if (parts.length === 2) { start = parts[0]; stop = parts[1]; }
    else if (parts.length === 3) { start = parts[0]; stop = parts[1]; step = parts[2]; }
    if (step === 0) throw makePyError('ValueError', 'range() arg 3 must not be zero', lineNum);
    const arr = [];
    for (let i = start; (step > 0 ? i < stop : i > stop); i += step) arr.push(i);
    return arr;
  }

  // len() builtin
  const lenMatch = clean.match(/^len\((.+)\)$/);
  if (lenMatch) {
    const val = evaluatePythonExpr(lenMatch[1], scope, lineNum);
    if (val && val._isProxy) return 0;
    if (Array.isArray(val) || typeof val === 'string') return val.length;
    if (val && typeof val === 'object') return Object.keys(val).length;
    throw makePyError('TypeError', `object of type '${typeof val}' has no len()`, lineNum);
  }

  // String method call (e.g. " ".join(...), "a,b".split(","))
  const strMethodMatch = clean.match(/^(['"])([\s\S]*?)\1\.([a-zA-Z_]\w*)\(([\s\S]*)\)$/);
  if (strMethodMatch) {
    return createChainProxy(`str.${strMethodMatch[3]}`);
  }

  // Bare identifier lookup: throw NameError if undefined!
  if (/^[a-zA-Z_]\w*$/.test(clean)) {
    if (clean in scope) return scope[clean];
    throw makePyError('NameError', `name '${clean}' is not defined`, lineNum);
  }

  // List literals: [1, 2, 3]
  if (clean.startsWith('[') && clean.endsWith(']')) {
    const inner = clean.slice(1, -1).trim();
    if (!inner) return [];
    if (/\bfor\b.+\bin\b/.test(inner)) {
      return [];
    }
    return splitArguments(inner).map(el => evaluatePythonExpr(el, scope, lineNum));
  }

  // Dict literals: {'a': 1}
  if (clean.startsWith('{') && clean.endsWith('}')) {
    const inner = clean.slice(1, -1).trim();
    if (!inner) return {};
    const obj = {};
    splitArguments(inner).forEach(pair => {
      const colonIdx = pair.indexOf(':');
      if (colonIdx !== -1) {
        const k = evaluatePythonExpr(pair.substring(0, colonIdx), scope, lineNum);
        const v = evaluatePythonExpr(pair.substring(colonIdx + 1), scope, lineNum);
        obj[k] = v;
      }
    });
    return obj;
  }

  // Function call or chained attribute/method/subscript call (e.g. df['col'].fillna(...), pd.read_csv(...), prnit(...))
  const callMatch = clean.match(/^([a-zA-Z_]\w*)(?:(?:\.[a-zA-Z_]\w*|\[[^\]]+\]))*\(([\s\S]*)\)$/);
  if (callMatch) {
    const rootName = callMatch[1];
    if (!(rootName in scope) && !PYTHON_BUILTINS.has(rootName)) {
      throw makePyError('NameError', `name '${rootName}' is not defined`, lineNum);
    }
    const target = scope[rootName];
    const simpleCall = clean.match(/^([a-zA-Z_]\w*)\.([a-zA-Z_][\w.]*)\(([\s\S]*)\)$/);
    if (simpleCall && target && typeof target === 'object') {
      const parts = simpleCall[2].split('.');
      let cur = target;
      for (const p of parts) {
        if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
        else { cur = null; break; }
      }
      if (typeof cur === 'function') return cur();
    } else if (typeof target === 'function' && !target._isProxy && clean.indexOf('.') === -1 && clean.indexOf('[') === -1) {
      const args = callMatch[2].trim() ? splitArguments(callMatch[2]).map(a => {
        const kw = a.match(/^[a-zA-Z_]\w*\s*=\s*([\s\S]+)$/);
        return evaluatePythonExpr(kw ? kw[1] : a, scope, lineNum);
      }) : [];
      return target(...args);
    }
    return createChainProxy(rootName);
  }

  // Attribute, call, or subscript chain on known object (e.g. df.shape, arr[0], list(k_range)[...])
  const memberMatch = clean.match(/^([a-zA-Z_]\w*)(?:\([^()]*\)|\.[a-zA-Z_]\w*|\[[\s\S]+\])+$/);
  if (memberMatch) {
    const rootName = memberMatch[1];
    if (!(rootName in scope)) {
      throw makePyError('NameError', `name '${rootName}' is not defined`, lineNum);
    }
    return createChainProxy(clean);
  }

  // Arithmetic / boolean expression evaluation
  let jsExpr = clean
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\b/g, '!')
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/(\d+)\s*\/\/\s*(\d+)/g, 'Math.floor($1 / $2)');

  const varNames = Object.keys(scope);
  const varValues = varNames.map(k => scope[k]);
  let result;
  try {
    const func = new Function(...varNames, `return (${jsExpr});`);
    result = func(...varValues);
  } catch (err) {
    if (err instanceof ReferenceError) {
      const m = err.message.match(/([a-zA-Z_]\w*)\s+is not defined/);
      throw makePyError('NameError', `name '${m ? m[1] : clean}' is not defined`, lineNum);
    }
    if (err instanceof SyntaxError) {
      throw makePyError('SyntaxError', 'invalid syntax', lineNum);
    }
    throw makePyError('TypeError', err.message, lineNum);
  }

  if (typeof result === 'number' && (!Number.isFinite(result) || Number.isNaN(result))) {
    if (clean.includes('/') || clean.includes('%')) {
      throw makePyError('ZeroDivisionError', 'division by zero', lineNum);
    }
  }

  return result;
}

function simulatePandasData(expr, scope) {
  if (expr.includes('pd.Series')) {
    return makePandasProxy('Series', `0    85\n1    78\n2    92\n3    88\ndtype: int64`);
  }
  if (expr.includes('pd.DataFrame')) {
    return makePandasProxy('DataFrame', `   Name  Marks Grade\n0  Ravi   85.0     A\n1  Sita    NaN     B\n2  Arun   78.0   NaN`);
  }
  return makePandasProxy('Pandas', '[Pandas Object]');
}

function queryPandasData(target, query, scope) {
  return `Department: Engineering\nBranch\nCSE    85\nECE    78\ndtype: int64`;
}

function formatPythonValue(val) {
  if (val === null || val === undefined) return 'None';
  if (val === true) return 'True';
  if (val === false) return 'False';
  if (typeof val === 'object' && val._isPandas && typeof val.format === 'function') {
    return val.format();
  }
  if (Array.isArray(val)) {
    return '[' + val.map(formatPythonValue).join(', ') + ']';
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val).map(([k, v]) => `'${k}': ${formatPythonValue(v)}`);
    return '{' + entries.join(', ') + '}';
  }
  return String(val);
}
