// Small runtime shared by the screens ported from the design canvas.
//
// Each screen is a class component (state + behaviour) whose `renderVals()` returns the
// values its view needs; the view is a plain function of those values.
import React from 'react';

const addedStyles = new Set();

export class DCLogic extends React.Component {
  constructor(props) {
    super(props);
    // Page-level styles are added when the screen opens, so screens never share a page's styles.
    const css = this.constructor.styles;
    if (css && !addedStyles.has(css)) {
      addedStyles.add(css);
      const el = document.createElement('style');
      el.dataset.screen = this.constructor.name;
      el.textContent = css;
      document.head.appendChild(el);
    }
  }

  render() {
    const View = this.constructor.View;
    // `$props` lets the markup read the component's props (e.g. the device) directly.
    return View({ ...(this.renderVals ? this.renderVals() : {}), $props: this.props });
  }
}

const kebabToCamel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

/** Inline style given as a CSS string ("a: b; c: d") or an object -> React style object. */
export function css(value) {
  if (value == null || value === false || value === '') return undefined;
  if (typeof value === 'object') return value;
  const out = {};
  for (const decl of String(value).split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    out[k.startsWith('--') ? k : kebabToCamel(k)] = decl.slice(i + 1).trim();
  }
  return out;
}

const HOST_KEYS = new Set(['position', 'left', 'right', 'top', 'bottom', 'inset', 'width', 'height', 'zIndex', 'transform']);

/** Wrapper style for a positioned design-system component: keeps only layout keys. */
export function hostStyle(style) {
  const out = {};
  for (const [k, v] of Object.entries(style || {})) if (HOST_KEYS.has(k)) out[k] = v;
  return Object.keys(out).length ? out : { display: 'contents' };
}

/** A value interpolated into an attribute string. */
export const s = (v) => (v == null ? '' : v);

/** A value rendered as text content. */
export function t(v) {
  if (v == null || typeof v === 'boolean') return null;
  if (React.isValidElement(v) || Array.isArray(v)) return v;
  return String(v);
}
