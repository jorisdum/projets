import { useEffect, useRef, useState } from 'react';
import { ITERATIONS, LATEST } from './iterations';
import type { Iteration } from './iterations';
import type { Screen } from './screens';
import './IterationMenu.css';

/** Which iteration of the prototype is shown, the others, and what changed in each. */
export default function IterationMenu({ current, screen }: { current: Iteration; screen: Screen }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close, true);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close, true);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const newestFirst = [...ITERATIONS].reverse();
  const withChanges = newestFirst.filter((it) => it.changes && it.n <= current.n);
  return (
    <div className="lt-itmenu" ref={root}>
      <button type="button" className="lt-itmenu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        Itération {current.n}
        {current !== LATEST && <span className="lt-itmenu-old">ancienne</span>}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <div className="lt-itmenu-panel" role="dialog" aria-label="Itérations du prototype">
          <p className="lt-itmenu-h">Itérations du prototype · {ITERATIONS.length}</p>
          <ul className="lt-itmenu-list">
            {newestFirst.map((it) => (
              <li key={it.n}>
                <a
                  href={`?it=${it.n}&screen=${screen.id}`}
                  aria-current={it === current ? 'page' : undefined}
                  className="lt-itmenu-it"
                >
                  <span>
                    Itération {it.n}
                    {it === LATEST && <em> · actuelle</em>}
                  </span>
                  <span className="lt-itmenu-date">{it.date}</span>
                </a>
              </li>
            ))}
          </ul>
          {withChanges.map((it) => (
            <section key={it.n} className="lt-itmenu-changes">
              <p className="lt-itmenu-h">
                Changements de l’itération {it.n - 1} à {it.n}
              </p>
              {it.intro && (
                <p className="lt-itmenu-intro">
                  {it.intro.text}
                  {it.intro.link && (
                    <>
                      {' '}
                      (
                      <a href={it.intro.link.href} target="_blank" rel="noreferrer">
                        {it.intro.link.label}
                      </a>
                      )
                    </>
                  )}
                </p>
              )}
              {it.changes!.map((c) => (
                <div key={c.screen}>
                  <p className="lt-itmenu-scr">{c.screen}</p>
                  <ul>
                    {c.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {it.notes?.map((nt) => (
                <div key={nt.title}>
                  <p className="lt-itmenu-h lt-itmenu-note">{nt.title}</p>
                  <ul>
                    {nt.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
