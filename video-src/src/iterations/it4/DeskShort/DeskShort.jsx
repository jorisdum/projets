// Generated from the design canvas (DeskShort.dc.html): state and behaviour for DeskShort.
import React from 'react';
import { DCLogic } from '../../../lib/dc';
import DeskShortView from './DeskShort.view';
import styles from './DeskShort.css?inline';

const P = (f) => DeskShort.dsBase() + 'assets/images/' + f;
const PHOTOS = [
  ['kiev-abri.png', 'Abri antiaérien, Kiev', ['Ukraine', 'Guerre']],
  ['moscou.png', 'Attaque de drones, région de Moscou', ['Ukraine', 'Guerre', 'Drones']],
  ['estonie.png', 'Usine en feu, Estonie', ['Guerre']],
  ['crimee.png', 'Dépôt touché, Crimée', ['Ukraine', 'Guerre', 'Drones']],
  ['suisse-4.jpg', 'Chantier, canton de Vaud', ['Suisse', 'Travail']],
  ['suisse-2.jpg', 'Palais fédéral, Berne', ['Suisse', 'Politique']],
  ['eco-3.jpg', 'Montagne en automne', ['Tourisme', 'Suisse']],
  ['sci-cop31.jpg', 'Littoral du Pacifique', ['Climat']],
  ['sport-morat.jpg', 'Course Morat-Fribourg', ['Sport']],
  ['sport-cyclisme.jpg', 'Peloton', ['Sport']],
  ['monde-3.jpg', 'Bureau de vote', ['Politique']],
  ['spectacles-automne.png', 'Scène de théâtre', ['Culture']],
];
const BANK = [
  {
    id: 'g1',
    title: 'Kiev, nuit d’alerte',
    tags: ['Ukraine', 'Guerre'],
    src: ['kiev-abri.png', 'moscou.png', 'estonie.png'],
    fx: 'war',
    uses: 14,
    by: 'Desk International · IA',
  },
  {
    id: 'g2',
    title: 'Frappes de drones',
    tags: ['Ukraine', 'Guerre', 'Drones'],
    src: ['crimee.png', 'moscou.png', 'estonie.png'],
    fx: 'war',
    uses: 9,
    by: 'Desk International · IA',
  },
  {
    id: 'g3',
    title: 'Abri et sirènes',
    tags: ['Ukraine', 'Guerre'],
    src: ['kiev-abri.png', 'kiev-abri.png', 'crimee.png'],
    fx: 'war',
    uses: 6,
    by: 'Desk Monde · IA',
  },
  {
    id: 'g4',
    title: 'Chantier sous la pluie',
    tags: ['Suisse', 'Travail'],
    src: ['suisse-4.jpg', 'suisse-4.jpg', 'suisse-4.jpg'],
    fx: 'rain',
    uses: 4,
    by: 'Desk Suisse · IA',
  },
  {
    id: 'g5',
    title: 'Automne en montagne',
    tags: ['Tourisme', 'Suisse'],
    src: ['eco-3.jpg', 'eco-3.jpg', 'eco-3.jpg'],
    fx: 'sun',
    uses: 7,
    by: 'Desk Économie · IA',
  },
  {
    id: 'g6',
    title: 'Pacifique, montée des eaux',
    tags: ['Climat'],
    src: ['sci-cop31.jpg', 'sci-cop31.jpg', 'sci-cop31.jpg'],
    fx: 'sun',
    uses: 11,
    by: 'Desk Sciences · IA',
  },
  {
    id: 'g7',
    title: 'Course populaire',
    tags: ['Sport'],
    src: ['sport-morat.jpg', 'sport-morat.jpg', 'sport-morat.jpg'],
    fx: 'none',
    uses: 3,
    by: 'Desk Sport · IA',
  },
  {
    id: 'g8',
    title: 'Peloton',
    tags: ['Sport'],
    src: ['sport-cyclisme.jpg', 'sport-cyclisme.jpg', 'sport-cyclisme.jpg'],
    fx: 'none',
    uses: 5,
    by: 'Desk Sport · IA',
  },
  {
    id: 'g9',
    title: 'Jour de vote',
    tags: ['Politique'],
    src: ['monde-3.jpg', 'monde-3.jpg', 'suisse-2.jpg'],
    fx: 'none',
    uses: 8,
    by: 'Desk Monde · IA',
  },
  {
    id: 'g10',
    title: 'Lever de rideau',
    tags: ['Culture'],
    src: ['spectacles-automne.png', 'spectacles-automne.png', 'spectacles-automne.png'],
    fx: 'sun',
    uses: 2,
    by: 'Desk Culture · IA',
  },
];
const ARTS = [
  {
    id: 'kiev',
    rub: 'Monde',
    time: '06:00',
    title: 'Rester ? Partir ? À Kiev, sous les frappes russes, une atmosphère de guerre permanente',
    img: 'kiev-abri.png',
    rt: 6,
    tags: ['Ukraine', 'Guerre'],
    fx: 'war',
    prompt:
      'Une nuit d’alerte à Kiev : abri antiaérien, projecteurs dans le ciel, lueurs lointaines, ambiance tendue. Plans larges et serrés, aucun visage reconnaissable.',
    srcs: ['kiev-abri.png', 'moscou.png', 'estonie.png'],
  },
  {
    id: 'macons',
    rub: 'Suisse',
    time: '07:20',
    title: 'Les maçons vaudois obtiennent davantage de vacances pour les apprentis',
    img: 'suisse-4.jpg',
    rt: 5,
    tags: ['Suisse', 'Travail'],
    fx: 'rain',
    prompt: 'Un chantier vaudois sous la pluie : grue, briques, apprentis au travail vus de loin, ambiance d’automne.',
    srcs: ['suisse-4.jpg'],
  },
  {
    id: 'cop',
    rub: 'Sciences',
    time: '08:05',
    title: 'Un sommet avant la COP31 aux Fidji pour alerter sur le Pacifique',
    img: 'sci-cop31.jpg',
    rt: 4,
    tags: ['Climat'],
    fx: 'sun',
    prompt: 'Le littoral du Pacifique, vagues qui montent, lumière rasante, sensation de fragilité.',
    srcs: ['sci-cop31.jpg'],
  },
  {
    id: 'morat',
    rub: 'Sport',
    time: '09:40',
    title: 'A Morat-Fribourg, un monde qui court',
    img: 'sport-morat.jpg',
    rt: 4,
    tags: ['Sport'],
    fx: 'none',
    prompt: 'Coureurs de Morat-Fribourg dans la montée, foule qui encourage, rythme soutenu.',
    srcs: ['sport-morat.jpg'],
  },
];
const mont = (srcs, fx) => {
  const s = srcs.map(P);
  while (s.length < 3) s.push(s[s.length - 1]);
  return { s1: s[0], s2: s[1], s3: s[2], fx: 'lt-fx-' + (fx || 'none') };
};
export default class DeskShort extends DCLogic {
  static View = DeskShortView;
  static styles = styles;
  // Export autonome : résout images, polices et liens entre artboards quand le canvas est exporté en un seul fichier HTML.
  static {
    try {
      if (typeof window !== 'undefined' && !window.__ltX) {
        window.__ltX = true;
        const BOARD = 'DeskShort.dc.html';
        const blobish = (v) => /^(blob|data):/.test(v || '');
        let AM = null;
        const amap = () => {
          if (AM) return AM;
          const m = {};
          let n = 0;
          try {
            document.querySelectorAll('img[data-lt-k]').forEach((i) => {
              const v = i.getAttribute('src');
              if (blobish(v)) {
                m[i.getAttribute('data-lt-k')] = v;
                n++;
              }
            });
          } catch (e) {}
          if (n) AM = m;
          return m;
        };
        const key = (s) => {
          let m = s.match(/\/_blob\/[0-9a-f]{32}/);
          if (m) return m[0];
          m = s.match(/(assets\/images\/[^?#\/]+|components\/data-display-kit\/assets\/[^?#\/]+)$/);
          return m ? m[1] : null;
        };
        window.__ltRes = (s) => {
          if (!s || typeof s !== 'string' || blobish(s)) return null;
          const k = key(s);
          const v = k ? amap()[k] : null;
          return v && v !== s ? v : null;
        };
        window.__ltExport = typeof window.__resources !== 'undefined' || /^(blob|file):$/.test(location.protocol);
        if (window.__ltExport) {
          const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
          Object.defineProperty(HTMLImageElement.prototype, 'src', {
            configurable: true,
            enumerable: d.enumerable,
            get() {
              return d.get.call(this);
            },
            set(v) {
              const r = window.__ltRes(String(v));
              d.set.call(this, r || v);
            },
          });
          const sa = Element.prototype.setAttribute;
          Element.prototype.setAttribute = function (n, v) {
            if (n === 'src' && this.tagName === 'IMG') {
              const r = window.__ltRes(String(v));
              if (r) v = r;
            }
            return sa.call(this, n, v);
          };
          const repair = () => {
            if (!Object.keys(amap()).length) return false;
            document.querySelectorAll('img').forEach((i) => {
              const r = window.__ltRes(i.getAttribute('src'));
              if (r) sa.call(i, 'src', r);
            });
            document.querySelectorAll('[style*="url("]').forEach((el) => {
              const bg = el.style.backgroundImage;
              const mm = bg && bg.match(/url\(["']?([^"')]+)["']?\)/);
              const r = mm && window.__ltRes(mm[1]);
              if (r) el.style.backgroundImage = 'url("' + r + '")';
            });
            return true;
          };
          const fonts = () => {
            try {
              document.querySelectorAll('img[data-lt-font]').forEach((i) => {
                const v = i.getAttribute('src');
                if (!blobish(v)) return;
                const [fam, w] = i.getAttribute('data-lt-font').split('|');
                new FontFace(fam, 'url("' + v + '")', { weight: w || '400', style: 'normal' })
                  .load()
                  .then((f) => document.fonts.add(f))
                  .catch(() => {});
              });
            } catch (e) {}
          };
          let tries = 0;
          const tick = () => {
            if (repair()) {
              fonts();
              let q = 0;
              new MutationObserver(() => {
                if (q) return;
                q = requestAnimationFrame(() => {
                  q = 0;
                  repair();
                });
              }).observe(document.documentElement, {
                subtree: true,
                childList: true,
                attributes: true,
                attributeFilter: ['src', 'style'],
              });
            } else if (tries++ < 150) setTimeout(tick, 100);
          };
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
          else setTimeout(tick, 0);
          document.addEventListener(
            'click',
            (e) => {
              const a = e.target && e.target.closest && e.target.closest('a[href$=".dc.html"]');
              if (!a) return;
              e.preventDefault();
              const to = a.getAttribute('href').split('/').pop();
              setTimeout(() => {
                const msg = { __lt: 'goto', board: to, from: BOARD, key: window.__ltGoKey || null };
                window.__ltGoKey = null;
                let fs = null;
                try {
                  fs = window.parent !== window ? window.parent.frames : null;
                } catch (err) {}
                if (!fs) return;
                for (let i = 0; i < fs.length; i++) {
                  try {
                    fs[i].postMessage(msg, '*');
                  } catch (err) {}
                }
              }, 0);
            },
            true,
          );
          window.addEventListener('message', (e) => {
            const m = e.data;
            if (!m || m.__lt !== 'goto' || m.board !== BOARD) return;
            if (m.key && window.__ltRunGo) window.__ltRunGo(m.key);
            if (m.from !== BOARD) {
              try {
                document.documentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } catch (err) {}
            }
          });
        }
      }
    } catch (e) {}
  }
  state = {
    step: 1,
    art: 'kiev',
    kind: 'gif',
    tab: 'bank',
    q: '',
    tag: null,
    choice: null,
    prompt: null,
    srcSel: null,
    gen: 'idle',
    genI: 0,
    variant: 0,
    saveBank: true,
    published: false,
  };
  static dsBase() {
    if (DeskShort._base) return DeskShort._base;
    const NS = 'letempsdesignsystem_96fa2c/';
    let c = [];
    try {
      c = Array.from(document.querySelectorAll('link[href],script[src]')).map((e) => e.href || e.src);
    } catch (e) {}
    try {
      c = c.concat(performance.getEntriesByType('resource').map((e) => e.name));
    } catch (e) {}
    const hit = c.find((u) => u && u.indexOf(NS) >= 0 && !/^(blob|data):/.test(u));
    if (hit) {
      DeskShort._base = hit.slice(0, hit.indexOf(NS) + NS.length);
      return DeskShort._base;
    }
    return 'ds/' + NS;
  }
  componentDidMount() {
    {
      let d = null;
      const findSc = (el) => {
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          if (n.hasAttribute && n.hasAttribute('data-ownscroll')) return null;
          const cs = getComputedStyle(n);
          if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 2) return n;
        }
        return null;
      };
      this.dsDown = (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        const t = e.target;
        if (!t || !t.closest || !t.closest('.lt-phone') || t.closest('input, textarea, select, [contenteditable]'))
          return;
        const sc = findSc(t);
        if (!sc) return;
        if (sc._raf) cancelAnimationFrame(sc._raf);
        d = { sc, y: e.clientY, top: sc.scrollTop, moved: false, v: 0, t: performance.now(), py: e.clientY };
      };
      this.dsMove = (e) => {
        if (!d) return;
        const dy = e.clientY - d.y;
        if (Math.abs(dy) > 4) d.moved = true;
        if (!d.moved) return;
        d.sc.scrollTop = d.top - dy;
        const now = performance.now();
        if (now > d.t) {
          d.v = (e.clientY - d.py) / (now - d.t);
          d.t = now;
          d.py = e.clientY;
        }
        const sel = window.getSelection && window.getSelection();
        if (sel && sel.removeAllRanges) sel.removeAllRanges();
        e.preventDefault();
      };
      this.dsUp = () => {
        if (!d) return;
        const x = d;
        d = null;
        if (x.moved) {
          const sw = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            window.removeEventListener('click', sw, true);
          };
          window.addEventListener('click', sw, true);
          setTimeout(() => window.removeEventListener('click', sw, true), 300);
          let v = x.v,
            last = performance.now();
          if (Math.abs(v) > 0.1) {
            const step = (now) => {
              const dt = Math.min(now - last, 32);
              last = now;
              x.sc.scrollTop -= v * dt;
              v *= Math.pow(0.996, dt);
              if (Math.abs(v) > 0.03) x.sc._raf = requestAnimationFrame(step);
            };
            x.sc._raf = requestAnimationFrame(step);
          }
        }
      };
      window.addEventListener('pointerdown', this.dsDown, true);
      window.addEventListener('pointermove', this.dsMove, true);
      window.addEventListener('pointerup', this.dsUp, true);
      window.addEventListener('pointercancel', this.dsUp, true);
    }

    this.timer = setInterval(() => {
      const s = this.state;
      const patch = { tick: s.tick + 1 };
      if (s.gen === 'run') {
        const g = s.genT + 1;
        patch.genT = g;
        if (g >= 12) {
          patch.gen = 'done';
          Object.assign(patch, this.build(s.sel, s.article, s.fmt));
          patch.maxStep = Math.max(s.maxStep, 3);
        }
      }
      this.setState(patch);
    }, 250);
  }
  componentWillUnmount() {
    clearTimeout(this.gt);
  }
  art() {
    return ARTS.find((a) => a.id === this.state.art) || ARTS[0];
  }
  renderVals() {
    const s = this.state;
    const A = this.art();
    const pill = (on) =>
      'height: 36px; padding: 0 16px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: 14px; font-weight: 600; cursor: pointer; ' +
      (on
        ? 'background: var(--background-base-enable); color: var(--content-base-enable); box-shadow: var(--shadow-base);'
        : 'background: transparent; color: var(--content-secondary-enable);');
    const chip = (on) =>
      'height: 30px; padding: 0 12px; border-radius: 9999px; font-family: var(--font-sans); font-size: 13px; cursor: pointer; ' +
      (on
        ? 'border: 1px solid var(--background-invert-enable); background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
        : 'border: 1px solid var(--border-base-enable); background: transparent; color: var(--content-base-enable); font-weight: 500;');
    const ring = (on) => (on ? '3px solid var(--background-primary-enable)' : 'none');
    const srcSel = s.srcSel || A.srcs;
    const prompt = s.prompt != null ? s.prompt : A.prompt;
    const STEPS = [
      ['Article', 1],
      ['Image d’appel', 2],
      ['Publication', 3],
    ];
    const steps = STEPS.map(([label, n]) => ({
      label,
      n: n < s.step || (n === 3 && s.published) ? '✓' : String(n),
      cur: n === s.step ? 'step' : 'false',
      style:
        'height: 40px; padding: 0 16px 0 6px; border: 0; border-radius: 9999px; display: flex; align-items: center; gap: 10px; font-family: var(--font-sans); font-size: 14px; cursor: pointer; ' +
        (n === s.step
          ? 'background: var(--background-base-enable); color: var(--content-base-enable); font-weight: 600; box-shadow: var(--shadow-base);'
          : 'background: transparent; color: var(--content-secondary-enable); font-weight: 500;'),
      badge:
        'width: 28px; height: 28px; border-radius: 9999px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; ' +
        (n === s.step
          ? 'background: var(--background-primary-enable); color: var(--content-static-light);'
          : 'background: var(--background-base-enable); color: var(--content-base-enable);'),
      go: () => {
        if (n < 3 || s.choice) this.setState({ step: n });
      },
    }));
    const arts = ARTS.map((a) => ({
      title: a.title,
      rub: a.rub,
      time: a.time,
      img: P(a.img),
      on: a.id === s.art ? 'true' : 'false',
      ring: ring(a.id === s.art),
      cur: 'photo fixe',
      pick: () =>
        this.setState({
          art: a.id,
          choice: null,
          prompt: null,
          srcSel: null,
          gen: 'idle',
          tag: null,
          q: '',
          published: false,
        }),
    }));
    const tagsAll = [
      'Ukraine',
      'Guerre',
      'Drones',
      'Suisse',
      'Travail',
      'Politique',
      'Climat',
      'Tourisme',
      'Sport',
      'Culture',
    ];
    const activeTags = s.tag ? [s.tag] : null;
    const q = (s.q || '').toLowerCase();
    const bankAll = BANK.concat(s.saved || []);
    const match = (g) =>
      (activeTags ? g.tags.some((t) => activeTags.indexOf(t) >= 0) : true) &&
      (!q || (g.title + ' ' + g.tags.join(' ')).toLowerCase().indexOf(q) >= 0);
    const sugg = (g) => g.tags.some((t) => A.tags.indexOf(t) >= 0);
    const bankList = bankAll.filter(match).sort((x, y) => (sugg(y) ? 1 : 0) - (sugg(x) ? 1 : 0));
    const choice = s.choice;
    const pvM = choice
      ? choice.kind === 'still'
        ? Object.assign(mont([choice.src]), { anim: false, still: true })
        : Object.assign(mont(choice.src, choice.fx), { anim: true, still: false })
      : Object.assign(mont([A.img]), { anim: false, still: true });
    const variants = [0, 1, 2].map((i) => {
      const src = srcSel.length ? srcSel.slice(i).concat(srcSel.slice(0, i)) : [A.img];
      const fx = i === 2 && A.fx !== 'war' ? 'sun' : A.fx;
      return Object.assign(mont(src, fx), {
        src,
        fxName: fx,
        label: ['Proposition 1 · montage serré', 'Proposition 2 · plans larges', 'Proposition 3 · lumière travaillée'][
          i
        ],
      });
    });
    const GSTEPS = [
      'Analyse des images sources…',
      'Génération des plans par l’IA…',
      'Assemblage de la boucle de 20 s…',
    ];
    return {
      protoMenu: [
        ['Home', 'home'],
        ['Vidéo', 'video'],
        ['Push', 'push'],
      ].map(([label, key]) => ({
        label,
        cur: 'false',
        style:
          'height: 32px; padding: 0 12px; border-radius: 9999px; display: flex; align-items: center; font-size: 14px; text-decoration: none; font-family: var(--font-sans); background: transparent; color: var(--content-base-enable); font-weight: 500;',
        go: () => {
          window.__ltGoKey = key;
          try {
            localStorage.setItem('ltGo', key + '|' + Date.now());
          } catch (err) {
            /* ignore */
          }
        },
      })),
      steps,
      arts,
      isS1: s.step === 1,
      isS2: s.step === 2,
      isS3: s.step === 3,
      toS2: () => this.setState({ step: 2 }),
      toS3: () => {
        if (this.state.choice) this.setState({ step: 3 });
      },
      noChoice: !choice,
      s3Op: choice ? 1 : 0.45,
      artShort: A.title.length > 60 ? A.title.slice(0, 58) + '…' : A.title,
      artTitle: A.title,
      artRt: A.rt,
      kinds: [
        ['still', 'Image fixe'],
        ['gif', 'Vidéo'],
      ].map(([k, l]) => ({
        label: l,
        on: s.kind === k ? 'true' : 'false',
        style: pill(s.kind === k),
        go: () => this.setState({ kind: k }),
      })),
      isGif: s.kind === 'gif',
      isStill: s.kind === 'still',
      isBank: s.kind === 'gif' && s.tab === 'bank',
      isCreate: s.kind === 'gif' && s.tab === 'create',
      tabs: [
        ['bank', 'Banque de vidéos'],
        ['create', 'Créer une vidéo avec l’IA'],
      ].map(([k, l]) => ({
        label: l,
        on: s.tab === k ? 'true' : 'false',
        go: () => this.setState({ tab: k }),
        style:
          'height: 40px; padding: 0 2px; border: 0; border-bottom: 2px solid ' +
          (s.tab === k ? 'var(--background-primary-enable)' : 'transparent') +
          '; background: transparent; font-family: var(--font-sans); font-size: 14px; font-weight: 600; cursor: pointer; color: ' +
          (s.tab === k ? 'var(--content-base-enable)' : 'var(--content-secondary-enable)') +
          ';',
      })),
      photos: PHOTOS.map(([f, cap]) => ({
        img: P(f),
        cap,
        ring: ring(choice && choice.kind === 'still' && choice.src === f),
        pick: () => this.setState({ choice: { kind: 'still', src: f, label: 'Photo fixe · ' + cap } }),
      })),
      q: s.q,
      onQ: (e) => this.setState({ q: e.target.value }),
      bankCount: bankList.length + ' vidéos dans la banque',
      tags: [{ label: 'Tous', on: !s.tag, style: chip(!s.tag), go: () => this.setState({ tag: null }) }].concat(
        tagsAll.map((t) => ({
          label: t,
          on: s.tag === t,
          style: chip(s.tag === t),
          go: () => this.setState({ tag: s.tag === t ? null : t }),
        })),
      ),
      suggestNote:
        'Suggestions en tête : vidéos déjà créées avec les tags ' +
        A.tags.join(', ') +
        '. Aucune ne convient ? Créez-en une nouvelle avec l’IA.',
      bank: bankList.map((g) =>
        Object.assign(mont(g.src, g.fx), {
          title: g.title,
          suggest: sugg(g),
          meta: g.tags.join(' · ') + ' · utilisé ' + g.uses + ' fois · ' + g.by,
          ring: ring(choice && choice.id === g.id),
          pick: () =>
            this.setState({
              choice: {
                kind: 'gif',
                id: g.id,
                src: g.src,
                fx: g.fx,
                label: 'Vidéo de la banque · « ' + g.title + ' »',
                fromBank: true,
              },
            }),
        }),
      ),
      prompt,
      onPrompt: (e) => this.setState({ prompt: e.target.value }),
      srcCount: srcSel.length ? srcSel.length + ' sélectionnée(s)' : 'aucune : l’IA génère à partir du texte',
      sources: PHOTOS.map(([f, cap]) => {
        const k = srcSel.indexOf(f);
        return {
          img: P(f),
          cap,
          on: k >= 0,
          n: String(k + 1),
          ring: ring(k >= 0),
          toggle: () =>
            this.setState({
              srcSel: k >= 0 ? srcSel.filter((x) => x !== f) : srcSel.concat([f]).slice(0, 4),
              gen: 'idle',
            }),
        };
      }),
      generate: () => {
        clearTimeout(this.gt);
        this.setState({ gen: 'run', genI: 0 });
        const tickG = (i) => {
          this.gt = setTimeout(() => {
            if (i < 2) {
              this.setState({ genI: i + 1 });
              tickG(i + 1);
            } else this.setState({ gen: 'done', variant: 0 });
          }, 900);
        };
        tickG(0);
      },
      genLabel: s.gen === 'done' ? 'Générer à nouveau' : 'Générer avec l’IA',
      genRunning: s.gen === 'run',
      genDone: s.gen === 'done',
      genStep: GSTEPS[s.genI] || GSTEPS[0],
      variants: variants.map((v, i) =>
        Object.assign(v, {
          ring: ring(choice && choice.gen && choice.vi === i),
          pick: () =>
            this.setState({
              choice: {
                kind: 'gif',
                gen: true,
                vi: i,
                src: v.src,
                fx: v.fxName,
                label: 'Nouvelle vidéo générée par l’IA · ' + v.label,
              },
            }),
        }),
      ),
      saveBank: s.saveBank,
      toggleSave: () => this.setState({ saveBank: !s.saveBank }),
      newTags: A.tags.join(', '),
      ...(() => {
        const w = String(A.title)
          .replace(/[«»“”"]/g, '')
          .split(/\s+/)
          .filter(Boolean);
        const n = Math.ceil(w.length / 3);
        return {
          pvSub1: w.slice(0, n).join(' '),
          pvSub2: w.slice(n, 2 * n).join(' '),
          pvSub3: w.slice(2 * n).join(' '),
        };
      })(),
      pv: pvM,
      pvNote: choice
        ? choice.kind === 'still'
          ? 'Photo fixe : le teaser garde une image classique.'
          : 'Vidéo : elle tourne en boucle, sans son, sur le teaser et en tête de l’article. Un clic ouvre l’article.'
        : 'Choisissez une photo, une vidéo de la banque ou créez-en une avec l’IA.',
      choiceLabel: choice ? choice.label : '—',
      bankLabel:
        choice && choice.gen
          ? s.saveBank
            ? 'Ajouté à la banque (tags : ' + A.tags.join(', ') + '), réutilisable par toute la rédaction'
            : 'Non enregistré'
          : choice && choice.fromBank
            ? 'Vidéo existante réutilisée'
            : '—',
      notPublished: !s.published,
      published: s.published,
      publish: () => {
        const c = this.state.choice;
        const add =
          c && c.gen && this.state.saveBank
            ? [
                {
                  id: 'n' + Date.now(),
                  title: 'Nouveau · ' + A.title.slice(0, 32) + '…',
                  tags: A.tags,
                  src: c.src,
                  fx: c.fx,
                  uses: 1,
                  by: 'Vous · IA',
                },
              ]
            : [];
        this.setState({ published: true, saved: (this.state.saved || []).concat(add) });
      },
      pubNote: 'L’image d’appel est en ligne sur la home, dans la rubrique et en tête de l’article.',
      seeHome: () => {
        try {
          localStorage.setItem('ltGo', 'gif|' + Date.now());
        } catch (err) {
          /* ignore */
        }
      },
      restart: () =>
        this.setState({ step: 1, choice: null, gen: 'idle', published: false, prompt: null, srcSel: null }),
    };
  }
}
