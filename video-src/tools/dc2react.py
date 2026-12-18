"""Regenerate a screen from a design-canvas board (.dc.html).

Usage (from the repo root), for the iteration being worked on (here it3):
  python3 tools/dc2react.py path/to/Main.dc.html src/iterations/it3/VideoPrototype VideoPrototype tools/dc2react_main_pre.py
  npx prettier --print-width 120 --single-quote --write src/iterations/it3/VideoPrototype/VideoPrototype.jsx src/iterations/it3/VideoPrototype/VideoPrototype.view.jsx

Imports are written relative to src/ from OUT, and the page styles are loaded with ?inline so that
each screen adds its own styles when it opens (see src/lib/dc.js).

/_blob/<hash> references become media/<hash>.<ext>: add any new media file to public/media first.
"""
import re, html, json, os, sys
SRC = sys.argv[1]; OUT = sys.argv[2]; NAME = sys.argv[3]  # e.g. VideoPrototype
s = open(SRC).read()
if len(sys.argv) > 4:
    exec(open(sys.argv[4]).read())
SRCDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
UP = os.path.relpath(SRCDIR, os.path.abspath(OUT)).replace(os.sep, '/')
media = {f.split('.')[0]: f for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'media'))}
def fixblob(t):
    return re.sub(r'/_blob/([0-9a-f]{32})', lambda m: 'media/' + media.get(m.group(1), m.group(1) + '.jpg'), t)
x = re.search(r'<x-dc>(.*?)</x-dc>', s, re.S).group(1)
helm = re.search(r'<helmet>\s*<style>(.*?)</style>\s*</helmet>', x, re.S)
cssText = helm.group(1) if helm else ''
x = re.sub(r'<helmet>.*?</helmet>', '', x, flags=re.S)
x = re.sub(r'<div data-lt-assets.*?</div>', '', x, count=1, flags=re.S)
x = re.sub(r'<!--.*?-->', '', x, flags=re.S)
x = fixblob(x)
# ---------- tokenize ----------
TAG = re.compile(r'<(/?)([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>"\']+))?)*)\s*(/?)>', re.S)
ATTR = re.compile(r'([^\s=/>]+)(?:\s*=\s*("([^"]*)"|\'([^\']*)\'|([^\s>"\']+)))?')
VOID = {'img', 'br', 'input', 'source', 'hr', 'meta', 'link', 'wbr'}
root = {'tag': '#root', 'attrs': [], 'kids': []}
stack = [root]; pos = 0
for m in TAG.finditer(x):
    if m.start() > pos: stack[-1]['kids'].append(x[pos:m.start()])
    pos = m.end()
    close, tag, ats, selfc = m.group(1), m.group(2), m.group(3), m.group(4)
    if close:
        while stack[-1]['tag'] != tag:
            raise Exception('mismatch %s vs %s at %d' % (stack[-1]['tag'], tag, m.start()))
        stack.pop(); continue
    attrs = []
    for a in ATTR.finditer(ats):
        v = a.group(3) if a.group(3) is not None else a.group(4) if a.group(4) is not None else a.group(5)
        attrs.append((a.group(1), None if v is None else html.unescape(v)))
    node = {'tag': tag, 'attrs': attrs, 'kids': []}
    stack[-1]['kids'].append(node)
    if not selfc and tag not in VOID: stack.append(node)
if pos < len(x): stack[-1]['kids'].append(x[pos:])
assert len(stack) == 1, [n['tag'] for n in stack]
# ---------- emit ----------
HOLE = re.compile(r'\{\{\s*(.*?)\s*\}\}')
def camel(k): return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
def expr(e, scope):
    parts = e.split('.')
    if parts[0] in ('true', 'false', 'null') or re.fullmatch(r'-?\d+(\.\d+)?', parts[0]): return e
    if parts[0] in scope: base = scope[parts[0]]
    else: base = 'v.' + parts[0]
    return base + ''.join('?.' + p for p in parts[1:])
def jsstr(t): return json.dumps(t, ensure_ascii=False)
def tmpl(val, scope, wrap='s'):
    # returns JS expression for an attribute value with holes
    hs = list(HOLE.finditer(val))
    if not hs: return None
    if len(hs) == 1 and hs[0].span() == (0, len(val)): return expr(hs[0].group(1), scope)
    out = '`'; p = 0
    for h in hs:
        out += val[p:h.start()].replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        out += '${' + wrap + '(' + expr(h.group(1), scope) + ')}'; p = h.end()
    out += val[p:].replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${') + '`'
    return out
def style_obj(val):
    out = []
    for d in val.split(';'):
        if ':' not in d: continue
        k, v = d.split(':', 1); k = k.strip(); v = v.strip()
        if not k: continue
        if k.startswith('--'): key = k
        elif k.startswith('-webkit-'): c = camel(k[len('-webkit-'):]); key = 'Webkit' + c[0].upper() + c[1:]
        else: key = camel(k)
        out.append('%s: %s' % (jsstr(key) if not re.fullmatch(r'[A-Za-z_$][\w$]*', key) else key, jsstr(v)))
    return '{{ ' + ', '.join(out) + ' }}'
RENAME = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'playsinline': 'playsInline', 'autoplay': 'autoPlay',
          'readonly': 'readOnly', 'maxlength': 'maxLength', 'contenteditable': 'contentEditable', 'srcset': 'srcSet', 'crossorigin': 'crossOrigin'}
BOOL = {'muted', 'loop', 'playsinline', 'autoplay', 'disabled', 'hidden', 'controls', 'checked', 'readonly'}
SVGCAMEL = re.compile(r'^(stroke|fill|clip|font|text|stop|color|dominant|alignment|baseline|enable|flood|glyph|image|letter|lighting|marker|overline|paint|pointer|shape|strikethrough|underline|unicode|vector|word|writing)-')
def attrs_jsx(node, scope, ds=False):
    out = []
    for k, v in node['attrs']:
        if k.startswith('hint-'): continue
        if k == 'component-from-global-scope': continue
        if k == 'style':
            if v is None: continue
            t = tmpl(v, scope)
            out.append('style={css(%s)}' % t if t else 'style=' + style_obj(v))
            continue
        if ds:
            name = camel(k[3:]) if k.startswith('on-') else camel(k)
            if k.startswith('on-'): name = 'on' + name[0].upper() + name[1:]
        elif k.startswith('on') and len(k) > 2 and k[2].isupper(): name = k
        elif k.startswith('aria-') or k.startswith('data-'): name = k
        elif k in RENAME: name = RENAME[k]
        elif SVGCAMEL.match(k): name = camel(k)
        elif k == 'xlink:href': name = 'xlinkHref'
        else: name = k
        if v is None or (v == '' and k in BOOL):
            out.append(name); continue
        t = tmpl(v, scope)
        if t: out.append('%s={%s}' % (name, t))
        else: out.append('%s=%s' % (name, jsstr(v) if ('"' in v or '\\' in v or '\n' in v) and False else ('{' + jsstr(v) + '}' if ('"' in v or '\n' in v or '\\' in v) else '"' + v + '"')))
    return out
cnt = [0]
def emit(node, scope, ind):
    pad = '  ' * ind
    if isinstance(node, str):
        t = html.unescape(node)
        if not t.strip():
            return [pad + '{" "}'] if ('\n' not in t and t) else []
        res = []; p = 0
        for h in HOLE.finditer(t):
            if h.start() > p: res.append(pad + '{' + jsstr(t[p:h.start()]) + '}')
            res.append(pad + '{t(' + expr(h.group(1), scope) + ')}'); p = h.end()
        if p < len(t): res.append(pad + '{' + jsstr(t[p:]) + '}')
        # collapse whitespace-only-with-newline pieces at edges
        return [r for r in res if r.strip() not in ('{"\\n"}',)]
    tag = node['tag']; A = dict(node['attrs'])
    if tag == 'sc-if':
        e = expr(HOLE.search(A['value']).group(1), scope)
        kids = [l for k in node['kids'] for l in emit(k, scope, ind + 2)]
        if not kids: return []
        return [pad + '{' + e + ' ? (', pad + '  <>'] + kids + [pad + '  </>', pad + ') : null}']
    if tag == 'sc-for':
        cnt[0] += 1; n = cnt[0]
        e = expr(HOLE.search(A['list']).group(1), scope)
        var = A.get('as', 'item'); vn = '%s%d' % (re.sub(r'\W', '_', var), n)
        sc = dict(scope); sc[var] = vn
        kids = [l for k in node['kids'] for l in emit(k, sc, ind + 2)]
        return [pad + '{(%s || []).map((%s, i%d) => (' % (e, vn, n), pad + '  <Fragment key={i%d}>' % n] + kids + [pad + '  </Fragment>', pad + '))}']
    if tag == 'x-import':
        comp = A['component-from-global-scope'].split('.')[-1]
        at = attrs_jsx({'attrs': [(k, v) for k, v in node['attrs'] if k != 'style']}, scope, ds=True)
        kids = [l for k in node['kids'] for l in emit(k, scope, ind + 1)]
        open_ = '<DS.%s%s' % (comp, (' ' + ' '.join(at)) if at else '')
        el = [pad + open_ + ' />'] if not kids else [pad + open_ + '>'] + kids + [pad + '</DS.%s>' % comp]
        st = A.get('style')
        if st:
            t = tmpl(st, scope)
            wrap = 'hostStyle(css(%s))' % (t if t else jsstr(st))
            return [pad + '<div style={%s}>' % wrap] + ['  ' + l for l in el] + [pad + '</div>']
        return el
    at = attrs_jsx(node, scope)
    open_ = '<%s%s' % (tag, (' ' + ' '.join(at)) if at else '')
    if tag in VOID: return [pad + open_ + ' />']
    if tag == 'style':
        return [pad + open_ + '>{' + jsstr(''.join(k for k in node['kids'] if isinstance(k, str))) + '}</style>']
    kids = [l for k in node['kids'] for l in emit(k, scope, ind + 1)]
    if not kids: return [pad + open_ + '></%s>' % tag]
    return [pad + open_ + '>'] + kids + [pad + '</%s>' % tag]
body = [l for k in root['kids'] for l in emit(k, {}, 3)]
view = ("// Generated from the design canvas (Main.dc.html): markup for %s.\n"
        "// The state/behaviour lives in ./%s.jsx; `v` is what its renderVals() returns.\n"
        "import { Fragment } from 'react';\nimport { DS } from '%s/design-system/ds';\nimport { css, hostStyle, s, t } from '%s/lib/dc';\n\n"
        "export default function %sView(v) {\n  return (\n    <>\n" % (NAME, NAME, UP, UP, NAME)) + '\n'.join(body) + "\n    </>\n  );\n}\n"
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, NAME + '.view.jsx'), 'w').write(view)
open(os.path.join(OUT, NAME + '.css'), 'w').write('/* Generated from the design canvas (Main.dc.html): page-level styles. */\n' + fixblob(cssText).strip() + '\n')
js = [y for y in re.findall(r'<script[^>]*>(.*?)</script>', s, re.S) if 'class Component' in y][0]
js = fixblob(js)
# Code that tells the canvas's own media apart by their /_blob/ prefix must also accept media/ paths,
# or they get the design system's image folder put in front of them.
js = js.replace(r'/^\/_blob\//.test(', r'/^(?:\/_blob\/|media\/)/.test(')
# The device: the ?screen= route gives it (props.device); recent canvases can also switch it
# inside the board (Component.DEV = d), which is kept per instance until the route changes.
js = re.sub(r'\bComponent\.DEV\s*=(?!=)\s*([^;]+);', r'this.setDev(\1);', js)
js = re.sub(r'\bComponent\.DEV\b', 'this.curDev()', js)
js = js.replace("  static DEV = 'phone';\n", '')
js = re.sub(r'\bComponent\.(?=[a-zA-Z_])', NAME + '.', js)
assert js.strip().startswith('class Component extends DCLogic {'), js[:80]
js = js.strip().replace('class Component extends DCLogic {', "// Generated from the design canvas (Main.dc.html): state and behaviour for %s.\nimport React from 'react';\nimport { DCLogic } from '%s/lib/dc';\nimport %sView from './%s.view';\nimport styles from './%s.css?inline';\n\nexport default class %s extends DCLogic {\n  static View = %sView;\n  static styles = styles;\n  curDev() {\n    return (this.devFor === this.props.device && this.dev) || this.props.device || 'phone';\n  }\n  setDev(d) {\n    this.dev = d;\n    this.devFor = this.props.device;\n  }" % (NAME, UP, NAME, NAME, NAME, NAME, NAME), 1)
open(os.path.join(OUT, NAME + '.jsx'), 'w').write(js + '\n')
print('ok', len(view), len(js))
