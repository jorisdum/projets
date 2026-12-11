// Generated from the design canvas (PlaceVideo.dc.html): state and behaviour for PlaceVideo.
import React from 'react';
import { DCLogic } from '../../../lib/dc';
import PlaceVideoView from './PlaceVideo.view';
import styles from './PlaceVideo.css?inline';

const IMG = {
  glacier: 'media/b1e939d80df68ceb26630ec945c6888d.jpg',
  finance: 'media/184fbb6fe272bfdf6531d8a5eb06655f.jpg',
  lake: 'media/fab4ded07030c93dc6efd6ef2bfded0a.jpg',
  lights: 'media/e7280d0de0ce3292c702e98040071a69.jpg',
  lights1: 'media/b627999963c6df8ba8b9a866a32ecec8.jpg',
  pylons: 'media/b395bac1bfc10e3726d8608a683e4e29.jpg',
  vines: 'media/78fea5d67f7f180712c952fd05ca9af2.jpg',
  train: 'media/c0dd326f944dbbec919b180ea119066e.jpg',
  train1: 'media/be162eb8fb790be0a8ab2e5748ae7c29.jpg',
  port: 'media/fafd1e1e2674613510314864f4bf9f7d.jpg',
  street: 'media/f4d6c783bbfee5781f97ef2911e0bf86.jpg',
  building: 'media/a0b9cb1c3b50b9429f5e94abebf9acf0.jpg',
  runway: 'media/c893846c54fa5617d21a87e712b170b6.jpg',
  snow: 'media/c8cacd765b4f0956e9cc9b34456a1e41.jpg',
};
const VIDEOS = [
  {
    id: 'glacier',
    rub: 'SUISSE',
    fmt: 'COURT',
    dur: '0:58',
    min: 1,
    img: IMG.glacier,
    title: 'Les glaciers suisses ont encore reculé cet été',
    subs: [
      'Sur l’Aletsch, la langue glaciaire a reculé de plusieurs dizaines de mètres.',
      'Les relevés de septembre confirment la tendance des dernières années.',
      '« Chaque été, nous mesurons un peu moins de glace », résume une glaciologue.',
    ],
  },
  {
    id: 'bns',
    rub: 'ÉCONOMIE',
    fmt: 'EXPLAINER',
    dur: '3:12',
    min: 3,
    img: IMG.finance,
    title: 'Taux directeur : ce que la décision de la BNS change pour vous',
    subs: [
      'La Banque nationale suisse a maintenu son taux directeur.',
      'Pour les ménages, l’effet passe d’abord par les hypothèques.',
      'Trois minutes pour comprendre la décision.',
    ],
  },
  {
    id: 'geneve',
    rub: 'INTERNATIONAL',
    fmt: 'COURT',
    dur: '1:04',
    min: 1,
    img: IMG.lake,
    title: 'À Genève, les organisations internationales se préparent à des budgets réduits',
    subs: [
      'Plusieurs agences basées à Genève revoient leurs effectifs.',
      'La Genève internationale cherche de nouveaux équilibres.',
      'Le canton et la Confédération suivent la situation de près.',
    ],
  },
  {
    id: 'lumiere',
    rub: 'CULTURE',
    fmt: 'COURT',
    dur: '0:45',
    min: 1,
    img: IMG.lights,
    title: 'À Lausanne, un festival de lumière investit les quais d’Ouchy',
    subs: [
      'Une vingtaine d’installations lumineuses jalonnent les quais.',
      'Le parcours est gratuit et se visite à la tombée de la nuit.',
    ],
  },
  {
    id: 'energie',
    rub: 'ÉCONOMIE',
    fmt: 'COURT',
    dur: '1:10',
    min: 1,
    img: IMG.pylons,
    title: 'Électricité : la Suisse aborde l’hiver avec des barrages bien remplis',
    subs: [
      'Les lacs d’accumulation sont proches de leur niveau maximal.',
      'Les gestionnaires de réseau restent prudents pour la fin de l’hiver.',
      'Le point sur l’approvisionnement en une minute.',
    ],
  },
];

export default class PlaceVideo extends DCLogic {
  static View = PlaceVideoView;
  static styles = styles;
  // Export autonome : résout images, polices et liens entre artboards quand le canvas est exporté en un seul fichier HTML.
  static {
    try {
      if (typeof window !== 'undefined' && !window.__ltX) {
        window.__ltX = true;
        const BOARD = 'PlaceVideo.dc.html';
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
    screen: 'onboarding',
    pref: 'equilibree',
    idx: 0,
    prog: 0,
    ended: false,
    toast: false,
    snack: null,
    autoplay: true,
    subsOn: true,
    moved: 0,
    tick: 0,
    muted: true,
    key: 'onb',
  };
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
      if (s.screen === 'reader' && !s.ended) {
        const p = s.prog + 2.5;
        if (p >= 100) {
          patch.prog = 100;
          patch.ended = true;
          patch.toast = true;
        } else patch.prog = p;
      }
      if (s.snack && this.snackAt && Date.now() - this.snackAt > 4500) patch.snack = null;
      this.setState(patch);
    }, 250);
  }
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  keyStyle(on) {
    return (
      'height: 34px; padding: 0 12px; border: 0; border-radius: 9999px; text-align: left; font-family: var(--font-sans); font-size: 13px; cursor: pointer; ' +
      (on
        ? 'background: var(--background-base-enable); color: var(--content-base-enable); font-weight: 600; box-shadow: var(--shadow-base);'
        : 'background: transparent; color: var(--content-secondary-enable); font-weight: 500;')
    );
  }

  buildTabs(cur, onHome, onVideo, dot) {
    const defs = [
      ['À la une', 'Home', 'home'],
      ['Vidéo', null, 'video'],
      ['Mes contenus', 'Bookmark', 'mes'],
      ['E-Paper', 'EPaper', 'epaper'],
      ['Explorer', 'Search', 'explore'],
    ];
    return defs.map(([label, icon, key]) => {
      const on = key === cur;
      return {
        label,
        icon: icon || 'Home',
        isVideo: !icon,
        isGlyph: !!icon,
        current: on ? 'page' : 'false',
        dot: key === 'video' && !!dot,
        pill:
          'position: relative; width: 56px; height: 32px; border-radius: 16px; display: flex; align-items: center; justify-content: center;' +
          (on ? ' background: var(--background-invert-enable); color: var(--content-invert-enable);' : ''),
        labelStyle: 'font-size: 12px; line-height: 16px; ' + (on ? 'font-weight: 600;' : 'font-weight: 500;'),
        go: key === 'home' ? onHome : key === 'video' ? onVideo : () => {},
      };
    });
  }

  readerHandlers(n, onStep) {
    return {
      onDown: (e) => {
        this.y0 = e.clientY;
      },
      onUp: (e) => {
        if (this.y0 == null) return;
        const dy = e.clientY - this.y0;
        this.y0 = null;
        if (dy < -40) onStep(1);
        else if (dy > 40) onStep(-1);
      },
      onWheel: (e) => {
        const now = Date.now();
        if (this.wl && now - this.wl < 650) return;
        if (Math.abs(e.deltaY) < 20) return;
        this.wl = now;
        onStep(e.deltaY > 0 ? 1 : -1);
      },
    };
  }

  setPref(p, msg) {
    this.snackAt = Date.now();
    this.setState((s) => ({ pref: p, moved: s.moved + 1, toast: false, snack: msg || null }));
  }
  openReader(i) {
    this.setState({ screen: 'reader', idx: i, prog: 0, ended: false, toast: false, key: 'reader' });
  }
  renderVals() {
    const s = this.state;
    const NAMES = { discrete: 'Discrète', equilibree: 'Équilibrée', avant: 'Mise en avant' };
    const ORDERS = {
      discrete: ['articles', 'choix', 'more', 'videos'],
      equilibree: ['articles', 'videos', 'choix', 'more'],
      avant: ['videos', 'articles', 'choix', 'more'],
    };
    const animCls = s.moved % 2 ? 'lt-inA' : 'lt-inB';
    const blocks = ORDERS[s.pref].map((b) => ({
      isVideos: b === 'videos',
      isArticles: b === 'articles',
      isChoix: b === 'choix',
      isMore: b === 'more',
      cls: b === 'videos' && s.moved ? animCls : '',
    }));
    const carIdx = s.pref === 'avant' ? [0, 1, 2, 3, 4] : s.pref === 'discrete' ? [1, 2, 3] : [1, 2, 3, 4];
    const carItems = carIdx.map((i) => ({
      title: VIDEOS[i].title,
      dur: VIDEOS[i].dur,
      img: VIDEOS[i].img,
      aria: 'Regarder la vidéo : ' + VIDEOS[i].title,
      open: () => this.openReader(i),
    }));
    const slides = VIDEOS.map((v, i) => ({
      img: v.img,
      rub: v.rub,
      fmt: v.fmt,
      dur: v.dur,
      title: v.title,
      kb: i === s.idx && !s.ended ? 'lt-kb' : '',
      prog: s.prog + '%',
      active: i === s.idx,
      subOn: i === s.idx && s.subsOn,
      sub: v.subs[Math.floor(s.tick / 9) % v.subs.length],
    }));
    const segs = VIDEOS.map((v, i) => ({ w: i < s.idx ? '100%' : i === s.idx ? s.prog + '%' : '0%' }));
    const step = (d) => {
      const i = Math.max(0, Math.min(VIDEOS.length - 1, this.state.idx + d));
      if (i !== this.state.idx) this.setState({ idx: i, prog: 0, ended: false, toast: false });
    };
    const schemaFor = (p) => {
      const g = 'var(--border-secondary-enable)',
        v = 'var(--background-primary-enable)',
        u = 'var(--content-base-enable)';
      return p === 'avant' ? [u, v, g, g, g] : p === 'equilibree' ? [u, g, v, g, g] : [u, g, g, g, v];
    };
    const levels = [
      ['discrete', 'Discrète', 'Surtout des articles. Les vidéos restent en bas de page.'],
      ['equilibree', 'Équilibrée', 'La home telle que la rédaction l’a composée.'],
      ['avant', 'Mise en avant', 'Le bloc vidéo remonte juste sous la une, avec davantage de vidéos.'],
    ].map(([k, name, desc]) => ({
      name,
      desc,
      on: s.pref === k,
      schema: schemaFor(k),
      pick: () => this.setPref(k, 'Place de la vidéo : ' + NAMES[k] + '.'),
    }));
    const keyDefs = [
      ['Onboarding (1er lancement)', 'onb', () => this.setState({ screen: 'onboarding', key: 'onb', toast: false })],
      ['Home', 'home', () => this.setState({ screen: 'home', key: 'home', toast: false })],
      ['Lecteur vertical', 'reader', () => this.openReader(0)],
      [
        'Fin de vidéo + toast',
        'end',
        () => this.setState({ screen: 'reader', idx: 0, prog: 85, ended: false, toast: false, key: 'end' }),
      ],
      ['Paramètres', 'settings', () => this.setState({ screen: 'settings', key: 'settings', toast: false })],
    ];
    const navShown = s.screen === 'home';
    return Object.assign(
      {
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
        keys: keyDefs.map(([label, key, go]) => ({
          label,
          go,
          on: s.key === key,
          style: this.keyStyle(s.key === key),
        })),
        prefName: NAMES[s.pref],
        prefNoteOn: s.pref !== 'equilibree',
        yes: true,
        resetAll: () =>
          this.setState({ screen: 'onboarding', pref: 'equilibree', moved: 0, toast: false, snack: null, key: 'onb' }),
        isHome: s.screen === 'home',
        isOnb: s.screen === 'onboarding',
        isReader: s.screen === 'reader',
        isSettings: s.screen === 'settings',
        uneSub: VIDEOS[0].subs[Math.floor(s.tick / 9) % VIDEOS[0].subs.length],
        openUne: () => this.openReader(0),
        openVideoTab: () => this.openReader(0),
        goSettings: () => this.setState({ screen: 'settings', key: 'settings' }),
        goHome: () => this.setState({ screen: 'home', key: 'home', toast: false }),
        blocks,
        carItems,
        cardW: s.pref === 'discrete' ? 160 : 240,
        navTheme: 'light',
        tabs: this.buildTabs(
          'home',
          () => this.setState({ screen: 'home', key: 'home' }),
          () => this.openReader(0),
          s.pref === 'avant',
        ),
        onbYes: () => {
          this.setPref('avant', 'Votre home fera plus de place à la vidéo.');
          this.setState({ screen: 'home', key: 'home' });
        },
        onbNo: () => {
          this.setPref('equilibree', null);
          this.setState({ screen: 'home', key: 'home' });
        },
        onbLess: () => {
          this.setPref('discrete', 'Moins de vidéos sur votre home.');
          this.setState({ screen: 'home', key: 'home' });
        },
        slides,
        segs,
        stackY: -s.idx * 100 + '%',
        textBottom: 56,
        railBottom: 150,
        hasChip: false,
        noChip: true,
        readerChip: '',
        muted: s.muted,
        unmuted: !s.muted,
        muteLabel: s.muted ? 'Activer le son' : 'Couper le son',
        toggleMute: () => this.setState({ muted: !s.muted }),
        closeReader: () => this.setState({ screen: 'home', key: 'home', toast: false }),
        ended: s.ended,
        replay: () => this.setState({ prog: 0, ended: false, toast: false }),
        toast: s.toast,
        toastBottom: 40,
        toastYes: () => this.setPref('avant', 'C’est noté : plus de vidéos sur votre home.'),
        toastNo: () =>
          this.setPref(s.pref === 'avant' ? 'equilibree' : s.pref, 'C’est noté. Modifiable dans les paramètres.'),
        toastClose: () => this.setState({ toast: false }),
        levels,
        autoplay: s.autoplay,
        subsOn: s.subsOn,
        toggleAutoplay: (v) => this.setState({ autoplay: typeof v === 'boolean' ? v : !s.autoplay }),
        toggleSubs: (v) => this.setState({ subsOn: typeof v === 'boolean' ? v : !s.subsOn }),
        snackOn: !!s.snack,
        snack: s.snack || '',
        snackBottom: navShown ? 100 : 40,
      },
      this.readerHandlers(VIDEOS.length, step),
    );
  }
}
