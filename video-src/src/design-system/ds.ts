// Le Temps design system components.
//
// The component bundle (public/ds/letempsdesignsystem_96fa2c/components/bundle.js) is the
// design system's own build: a classic script that reads the global `React` and registers
// its components on `window.LeTempsDesignSystem_96fa2c`. Tokens and fonts come from
// tokens.css / bundle.css, linked in index.html.
import React from 'react';
import type { ComponentType } from 'react';

const NAMESPACE = 'LeTempsDesignSystem_96fa2c';
const BUNDLE_DIR = `${import.meta.env.BASE_URL}ds/letempsdesignsystem_96fa2c/components/`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>;

declare global {
  interface Window {
    React?: typeof React;
    [NAMESPACE]?: Record<string, AnyComponent>;
  }
}

let loading: Promise<void> | null = null;

/**
 * Loads the design-system bundle once; resolves when its components are registered.
 * `file` names the bundle in components/: each iteration keeps the bundle it was built with.
 */
export function loadDesignSystem(file = 'bundle.js'): Promise<void> {
  if (loading) return loading;
  const BUNDLE_URL = BUNDLE_DIR + file;
  window.React = React;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = BUNDLE_URL;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${BUNDLE_URL}`));
    document.head.appendChild(script);
  });
  return loading;
}

/** `DS.Button`, `DS.Glyph`, … — available once loadDesignSystem() has resolved. */
export const DS = new Proxy({} as Record<string, AnyComponent>, {
  get(_, name: string) {
    const component = window[NAMESPACE]?.[name];
    if (!component) throw new Error(`Design system component "${name}" is not loaded`);
    return component;
  },
});
