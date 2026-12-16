// Generated from the design canvas (Main.dc.html): state and behaviour for VideoPrototype.
import React from 'react';
import { DCLogic } from '../../../lib/dc';
import VideoPrototypeView from './VideoPrototype.view';
import styles from './VideoPrototype.css?inline';

export default class VideoPrototype extends DCLogic {
  static View = VideoPrototypeView;
  static styles = styles;
  curDev() {
    return (this.devFor === this.props.device && this.dev) || this.props.device || 'phone';
  }
  setDev(d) {
    this.dev = d;
    this.devFor = this.props.device;
  }
  // Export autonome : résout images, polices et liens entre artboards quand le canvas est exporté en un seul fichier HTML.
  static {
    try {
      if (typeof window !== 'undefined' && !window.__ltX) {
        window.__ltX = true;
        const BOARD = 'Main.dc.html';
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
            if (n === 'src' && (this.tagName === 'IMG' || this.tagName === 'VIDEO')) {
              const r = window.__ltRes(String(v));
              if (r) v = r;
            }
            return sa.call(this, n, v);
          };
          const repair = () => {
            if (!Object.keys(amap()).length) return false;
            document.querySelectorAll('img, video').forEach((i) => {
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
  static vChrome(m) {
    m.insertAdjacentHTML(
      'beforeend',
      '<span class="lt-vprog" aria-hidden="true"><span></span></span><button type="button" class="lt-vbtn" aria-label="Activer le son"><svg class="lt-ic-off" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h3l5-4v14l-5-4H4z"></path><path d="M16 9l5 6M21 9l-5 6"></path></svg><svg class="lt-ic-on" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h3l5-4v14l-5-4H4z"></path><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"></path></svg></button>',
    );
  }
  static dsBase() {
    if (VideoPrototype._base) return VideoPrototype._base;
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
      VideoPrototype._base = hit.slice(0, hit.indexOf(NS) + NS.length);
      return VideoPrototype._base;
    }
    return 'ds/' + NS;
  }
  // Vidéos sans article associé (formats nativement vidéo) : pas de bouton « Lire l’article ».
  static hasArt(v) {
    return !!v && ['muse', 'pogo', 'ladyo', 'nuc26', 'ue21'].indexOf(v.key) < 0 && !v.event;
  }
  static fixSrc(src) {
    if (!src || typeof src !== 'string') return null;
    const base = VideoPrototype.dsBase();
    if (src.indexOf(base) === 0) return null;
    let m = src.match(/assets\/images\/([^?#]+)$/);
    if (m && src.indexOf('/_blob/') < 0) return base + 'assets/images/' + m[1];
    m = src.match(/components\/data-display-kit\/assets\/([^?#]+)$/);
    if (m) return base + 'components/data-display-kit/assets/' + m[1];
    if (src.indexOf('ds/letempsdesignsystem_96fa2c/') === 0)
      return base + src.slice('ds/letempsdesignsystem_96fa2c/'.length);
    if (/^https?:\/\/(images\.unsplash\.com|picsum\.photos)/.test(src)) {
      const F = [
        'media/b1e939d80df68ceb26630ec945c6888d.jpg',
        'media/fab4ded07030c93dc6efd6ef2bfded0a.jpg',
        'media/78fea5d67f7f180712c952fd05ca9af2.jpg',
        'media/c0dd326f944dbbec919b180ea119066e.jpg',
        'media/b395bac1bfc10e3726d8608a683e4e29.jpg',
      ];
      let h = 0;
      for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) | 0;
      return F[Math.abs(h) % F.length];
    }
    return null;
  }
  static {
    try {
      if (typeof window !== 'undefined' && !window.__ltImgFix) {
        window.__ltImgFix = true;
        const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
        Object.defineProperty(HTMLImageElement.prototype, 'src', {
          configurable: true,
          enumerable: d.enumerable,
          get() {
            return d.get.call(this);
          },
          set(v) {
            const f = VideoPrototype.fixSrc(String(v));
            d.set.call(this, f || v);
          },
        });
        const sa = Element.prototype.setAttribute;
        Element.prototype.setAttribute = function (n, v) {
          if (n === 'src' && this.tagName === 'IMG') {
            const f = VideoPrototype.fixSrc(String(v));
            if (f) v = f;
          }
          return sa.call(this, n, v);
        };
      }
    } catch (e) {}
  }
  d() {
    if (this._d) return this._d;
    const IMG = {
      glacier: 'media/b1e939d80df68ceb26630ec945c6888d.jpg',
      finance: 'media/184fbb6fe272bfdf6531d8a5eb06655f.jpg',
      lake: 'media/fab4ded07030c93dc6efd6ef2bfded0a.jpg',
      lights: 'media/e7280d0de0ce3292c702e98040071a69.jpg',
      pylons: 'media/b395bac1bfc10e3726d8608a683e4e29.jpg',
      vines: 'media/78fea5d67f7f180712c952fd05ca9af2.jpg',
      train: 'media/c0dd326f944dbbec919b180ea119066e.jpg',
      port: 'media/fafd1e1e2674613510314864f4bf9f7d.jpg',
    };
    const VIDEOS = [
      {
        rub: 'INTERNATIONAL',
        fmt: 'COURT',
        dur: '1:12',
        img: VideoPrototype.dsBase() + 'assets/images/kiev-abri.jpg',
        long: null,
        title: 'Rester ? Partir ? À Kiev, sous les frappes russes, une atmosphère de guerre permanente',
        subs: [
          'À Kiev, les alertes aériennes rythment désormais les nuits.',
          'Dans les abris, les habitants s’organisent pour tenir.',
          '« On ne s’habitue pas, on s’adapte », confie une habitante.',
        ],
      },
      {
        rub: 'SUISSE',
        fmt: 'COURT',
        dur: '0:58',
        img: IMG.glacier,
        long: 'glacier',
        title: 'Les glaciers suisses ont encore reculé cet été',
        subs: [
          'Sur l’Aletsch, la langue glaciaire a reculé de plusieurs dizaines de mètres.',
          'Les relevés de septembre confirment la tendance des dernières années.',
          '« Chaque été, nous mesurons un peu moins de glace », résume une glaciologue.',
        ],
      },
      {
        rub: 'ÉCONOMIE',
        fmt: 'EXPLAINER',
        dur: '3:12',
        img: IMG.finance,
        long: null,
        title: 'Taux directeur : ce que la décision de la BNS change pour vous',
        subs: [
          'La Banque nationale suisse a maintenu son taux directeur.',
          'Pour les ménages, l’effet passe d’abord par les hypothèques.',
          'Trois minutes pour comprendre la décision.',
        ],
      },
      {
        rub: 'INTERNATIONAL',
        fmt: 'COURT',
        dur: '1:04',
        img: IMG.lake,
        long: 'geneve',
        title: 'À Genève, les organisations internationales se préparent à des budgets réduits',
        subs: [
          'Plusieurs agences basées à Genève revoient leurs effectifs.',
          'La Genève internationale cherche de nouveaux équilibres.',
          'Le canton et la Confédération suivent la situation de près.',
        ],
      },
      {
        rub: 'CULTURE',
        fmt: 'COURT',
        dur: '0:45',
        img: IMG.lights,
        long: null,
        title: 'À Lausanne, un festival de lumière investit les quais d’Ouchy',
        subs: [
          'Une vingtaine d’installations lumineuses jalonnent les quais.',
          'Le parcours est gratuit et se visite à la tombée de la nuit.',
        ],
      },
      {
        rub: 'ÉCONOMIE',
        fmt: 'COURT',
        dur: '1:10',
        img: IMG.pylons,
        long: 'energie',
        title: 'Électricité : la Suisse aborde l’hiver avec des barrages bien remplis',
        subs: [
          'Les lacs d’accumulation sont proches de leur niveau maximal.',
          'Les gestionnaires de réseau restent prudents pour la fin de l’hiver.',
          'Le point sur l’approvisionnement en une minute.',
        ],
      },
      {
        rub: 'ALIMENTATION',
        fmt: 'VIDÉO',
        dur: '4:50',
        img: 'media/9bc7727cf744200f7dd64635cc6d0bab.jpg',
        long: null,
        title: 'De Weight Watchers à l’Antiquité, histoire des injonctions alimentaires',
        subs: [],
      },
    ];
    const LONGS = {
      glacier: {
        title: 'Glaciers, la mémoire qui fond',
        rub: 'SUISSE',
        dur: '24 MIN.',
        total: '24:00',
        secs: 1440,
        img: IMG.glacier,
        desc: 'Une saison sur l’Aletsch avec les glaciologues qui mesurent, mètre après mètre, le recul de la glace et ce qu’il raconte du climat alpin.',
        chapters: [
          { t: '00:00', label: 'Le relevé de juin' },
          { t: '07:40', label: 'Sous la glace, l’eau' },
          { t: '16:10', label: 'Ce que disent les archives' },
        ],
        subs: [
          'Au petit matin, l’équipe installe les balises de mesure.',
          'Le glacier a perdu plusieurs mètres d’épaisseur ici depuis 2010.',
          'Il faut deux heures de marche pour atteindre le front.',
        ],
      },
      geneve: {
        title: 'Genève internationale, l’heure des choix',
        rub: 'INTERNATIONAL',
        dur: '18 MIN.',
        total: '18:00',
        secs: 1080,
        img: IMG.lake,
        desc: 'Restrictions budgétaires, déménagements, nouvelles alliances : enquête sur une place diplomatique qui se réinvente.',
        chapters: [
          { t: '00:00', label: 'Le Palais des Nations' },
          { t: '06:20', label: 'Les ONG en première ligne' },
          { t: '12:45', label: 'Quel avenir pour la place ?' },
        ],
        subs: [
          'Dans les couloirs, on parle surtout de budgets.',
          'Certaines agences regroupent leurs bureaux.',
          'La Genève internationale emploie des milliers de personnes.',
        ],
      },
      energie: {
        title: 'L’hiver électrique',
        rub: 'ÉCONOMIE',
        dur: '21 MIN.',
        total: '21:00',
        secs: 1260,
        img: IMG.pylons,
        desc: 'Des barrages valaisans au centre de pilotage du réseau : comment la Suisse prépare ses mois les plus gourmands en électricité.',
        chapters: [
          { t: '00:00', label: 'Au pied du barrage' },
          { t: '08:05', label: 'Le centre de pilotage' },
          { t: '15:30', label: 'Importer ou produire ?' },
        ],
        subs: [
          'Le lac atteint presque sa cote maximale.',
          'Chaque mégawattheure stocké compte pour février.',
          'Les opérateurs surveillent la météo heure par heure.',
        ],
      },
    };
    const CAR = [2, 3, 4, 5];
    const B = (id) => '/_blob/' + id;
    const P = [
      [
        'diet',
        'Histoire',
        'Alimentation',
        'Injonctions alimentaires',
        'De Weight Watchers à l’Antiquité, histoire des injonctions alimentaires',
        '4:50',
        '3,4 k',
        'il y a 3 h',
        0,
        [],
      ],
      [
        'ladyo',
        'Concert',
        'Musique',
        'Lady O au Forum des 100',
        '«Il y a de très bons artistes en Suisse» – Concert de Lady O au Forum des 100',
        '0:36',
        '5,8 k',
        'il y a 9 h',
        0,
        [],
      ],
      [
        'india',
        'Décryptage',
        'Europe',
        'L’Estonie ferme sa frontière',
        'Pourquoi l’Estonie ferme sa frontière avec la Russie',
        '3:17',
        '2,7 k',
        'il y a 1 j',
        0,
        [],
      ],
      [
        'gta',
        'Décryptage',
        'Suisse',
        'Romands vs Alémaniques',
        'Romands vs Alémaniques: ce qui divise vraiment les Suisses',
        '4:01',
        '4,1 k',
        'il y a 2 j',
        0,
        [],
      ],
      [
        'chiesa',
        'Politique',
        'Conseil fédéral',
        'Les coulisses d’une élection',
        'Dans les coulisses de l’élection de Marco Chiesa, nouveau conseiller fédéral',
        '9:28',
        '8,7 k',
        'il y a 5 h',
        0,
        [],
      ],
      [
        'cfcand',
        'Politique',
        'Conseil fédéral',
        'Qui rejoindra le Conseil fédéral?',
        'Qui rejoindra le Conseil fédéral? Profils politiques des candidats',
        '5:38',
        '6,2 k',
        'il y a 1 j',
        0,
        [],
      ],
      [
        'spacedc',
        'Décryptage',
        'Tech',
        'La guerre des satellites',
        'Datacenters et intelligence artificielle dans l’espace: la guerre des satellites',
        '4:32',
        '1,9 k',
        'il y a 3 j',
        0,
        [],
      ],
    ];
    const SDUR = {
      diet: '2:55',
      ladyo: '0:36',
      india: '3:00',
      gta: '2:59',
      chiesa: '2:31',
      cfcand: '3:00',
      spacedc: '3:00',
    };
    const CLIP = {
      diet: {
        h: 'media/a036f9c6d0e9c64906f35c11dcf8055d.mp4',
        v: 'media/a278f7daef63172ae008ef29fc96d055.mp4',
        hi: 'media/9bc7727cf744200f7dd64635cc6d0bab.jpg',
        vi: 'media/88f860731d05cefed180d5339673f43c.jpg',
      },
      ladyo: {
        h: 'media/390515d3797cc77dea3c8ce599017b74.mp4',
        v: 'media/e96eda73dca7004fec62a8ba387bb2ed.mp4',
        hi: 'media/3c6763180f1c3c8c7848df0b4f410d84.jpg',
        vi: 'media/f40dfad972c9ed2b73edac947f9fa1d8.jpg',
      },
      india: {
        h: 'media/6e46402215c364c1b2bc630ebb2fce1e.mp4',
        v: 'media/66dd0e4d2d8f95a2115bf6f47cd41a20.mp4',
        hi: 'media/f51df3fbef5ea616cdffab689d39593b.jpg',
        vi: 'media/366a22cad304f897a0ef3016561b51bf.jpg',
      },
      chiesa: {
        h: 'media/9502c34230b846a653a74f38935e2604.mp4',
        v: 'media/a5dc2226846bd24ea5dcc4a0a8c888fe.mp4',
        hi: 'media/b6d82b085cba4a44610a9e7271400f3c.jpg',
        vi: 'media/cf3f7815b7145ed2da71915858ef999c.jpg',
      },
      cfcand: {
        h: 'media/216708f85bd6b696c7113165cd51f6f7.mp4',
        v: 'media/ebbf4b12f123c47e0e0ea5843e352fd7.mp4',
        hi: 'media/aa63ffe3575e1ddf50c8d36f526d7f1d.jpg',
        vi: 'media/5283078834c46afc06e5cb0f8cc690b5.jpg',
      },
      spacedc: {
        h: 'media/f22d22460d2dd9c861f57c97490441fe.mp4',
        v: 'media/e73d282e68e1f224ed06f51de32e1ac4.mp4',
        hi: 'media/4f9ca7c3a15c40fdf61bc562d532ec97.jpg',
        vi: 'media/d3d02930e6424e301996b87f90acdf36.jpg',
      },
      gta: {
        h: 'media/6b802f057d87a4e5bf7137d331919d41.mp4',
        v: 'media/7c9a4b6cb56304d0e3862ac778a32f9c.mp4',
        hi: 'media/668cd32c0808aa4196071d8c734408d1.jpg',
        vi: 'media/5155142ecbb4ddfa621bbdd948ef8ce8.jpg',
      },
    };
    const CATDATA = [
      [
        'Actualité',
        [
          [
            'En vidéo - «GTA VI»: Pourquoi l’industrie du jeu vidéo vit une crise sans précédent',
            '03:04',
            'Il y a 37 min',
            '',
            0,
            0,
            null,
          ],
          [
            'En vidéo - En Inde, ils filment leur travail pour entraîner les robots qui les remplaceront',
            '03:04',
            'Hier à 15h54',
            '',
            1,
            0,
            null,
          ],
          ['En vidéo - Ces armes produites en Suisse', '04:22', 'Lundi à 08h38', '', 2, 0, null],
          [
            'En vidéo - «Ce n’est pas une vie!»: sous les pluies torrentielles, le calvaire sans fin des Gazaouis',
            '02:44',
            '11 nov. 2026',
            '',
            -1,
            -1,
            'finance',
          ],
        ],
      ],
      [
        'Décryptages',
        [
          ['En vidéo - Chic, la rue du Rhône?', '04:12', 'Samedi à 10h13', '', 3, 0, null],
          [
            'En vidéo - Ce qu’attendent les Suisses de leur retraite en 2026',
            '02:35',
            '3 sept. 2026',
            'Avec le soutien du Groupe Mutuel',
            4,
            0,
            null,
          ],
          [
            'En vidéo - Forum Prévoyance: la retraite à 40 ans, une utopie ?',
            '04:04',
            '25 août 2026',
            'Avec le soutien du Groupe Mutuel',
            5,
            0,
            null,
          ],
          [
            'Interview en vidéo - Francesca Albanese évoque son nouveau rapport onusien sur la torture',
            '35:09',
            '1 avr. 2026',
            '',
            -1,
            -1,
            'lake',
          ],
        ],
      ],
      [
        'Little Sister',
        [
          [
            'En vidéo - Pourquoi Mark Zuckerberg lance-t-il Muse, son agent IA?',
            '02:47',
            '28 sept. 2026',
            '',
            -1,
            -1,
            'building',
          ],
          [
            'En vidéo - Vous avez joué à «Pokémon Go»? Vous avez peut-être entraîné des drones militaires sans le savoir',
            '02:33',
            '28 juin 2026',
            '',
            6,
            0,
            null,
          ],
          [
            'En vidéo - Tinder va utiliser encore plus d’IA pour vous faire «matcher» et cela pose des risques pour votre vie privée',
            '02:36',
            '7 avr. 2026',
            '',
            7,
            0,
            null,
          ],
          [
            'En vidéo - Que font les Ray Ban Meta de nos données personnelles?',
            '02:30',
            '9 mars 2026',
            '',
            -1,
            -1,
            'street',
          ],
        ],
      ],
      [
        'Deux tonnes',
        [
          [
            'En vidéo - Pourquoi les émissions des géants de la tech vont exploser',
            '03:49',
            '1 août 2026',
            '',
            0,
            1,
            null,
          ],
          ['En vidéo - Combien coûtent les canicules?', '03:07', '25 juin 2026', '', 1, 1, null],
          [
            'En vidéo - Coupe du monde 2026, Tour de France... Les compétitions sportives vont-elles survivre au changement climatique?',
            '03:31',
            '10 juin 2026',
            '',
            2,
            1,
            null,
          ],
          [
            'En vidéo - Le Léman mesuré à 23,6 °C en mai, pourquoi c’est alarmant',
            '02:10',
            '6 juin 2026',
            '',
            3,
            1,
            null,
          ],
        ],
      ],
      [
        'Contenu partenaire',
        [
          [
            'Time Journey – Une immersion au sein de l’univers horloger',
            '01:45',
            '18 nov. 2025',
            'Contenu partenaire',
            4,
            1,
            null,
          ],
          [
            'En vidéo – Marie Robert, une cheffe suisse en pleine lumière',
            '05:21',
            '11 mars 2024',
            'Contenu partenaire',
            -1,
            -1,
            'runway',
          ],
          [
            'Marie Robert, une femme au tempérament de feu',
            '06:41',
            '12 févr. 2024',
            'Contenu partenaire',
            -1,
            -1,
            'vines',
          ],
          [
            'Sofia de Meyer, dans la peau d’une entrepreneuse',
            '06:22',
            '4 déc. 2023',
            'Contenu partenaire',
            -1,
            -1,
            'train',
          ],
        ],
      ],
      [
        'Les rendez-vous économiques',
        [
          [
            'En vidéo - Comment éviter que le divorce vire au casse-tête immobilier',
            '',
            '5 sept. 2025',
            'Avec le soutien de la Banque Bonhôte',
            -1,
            -1,
            'port',
          ],
          [
            'En vidéo - Pourquoi l’or vaut de plus en plus cher',
            '03:37',
            '20 jan. 2025',
            'Avec le soutien de la Banque Bonhôte',
            5,
            1,
            null,
          ],
          [
            'En vidéo: La course à l’intelligence artificielle générale',
            '03:26',
            '11 avr. 2024',
            'Avec le soutien de la Banque Bonhôte',
            6,
            1,
            null,
          ],
          [
            'En vidéo: pourquoi l’immobilier est devenu fou',
            '03:58',
            '23 sept. 2023',
            'Avec le soutien de la Banque Bonhôte',
            7,
            1,
            null,
          ],
        ],
      ],
      [
        'Events',
        [
          [
            'En vidéo - Le Prix de la Start-up durable compte sur vous',
            '04:51',
            '15 avr. 2025',
            'Avec le soutien de Romande Energie',
            0,
            2,
            null,
          ],
          [
            'En vidéo: Face aux lecteurs du «Temps», Alain Berset parle de son amitié avec Emmanuel Macron',
            '04:34',
            '5 déc. 2023',
            '',
            -1,
            -1,
            'snow',
          ],
          [
            'En vidéo: La pharmacie peut-elle devenir durable?',
            '06:18',
            '14 nov. 2023',
            'Avec le soutien de Santésuisse',
            1,
            2,
            null,
          ],
          [
            'Un projet pilote pour faire baisser les coûts de la santé',
            '05:34',
            '12 nov. 2023',
            'Avec le soutien de Santésuisse',
            2,
            2,
            null,
          ],
        ],
      ],
      [
        'Popsciences',
        [
          [
            'En vidéo - Plus durable, l’agroforesterie fait son grand retour dans la production de cacao',
            '04:55',
            '10 jan. 2025',
            '',
            3,
            2,
            null,
          ],
          [
            'En vidéo - Comment les intelligences artificielles génératives nous comprennent-elles?',
            '05:10',
            '11 déc. 2024',
            '',
            4,
            2,
            null,
          ],
          [
            'En vidéo - Un indice pour mieux valoriser la seconde main dans le secteur de la construction',
            '05:43',
            '14 oct. 2024',
            '',
            5,
            2,
            null,
          ],
          [
            'En vidéo - AlgorithmWatch envoie une pétition au Conseil fédéral pour appeler à réglementer l’intelligence artificielle',
            '05:36',
            '24 sept. 2024',
            '',
            6,
            2,
            null,
          ],
        ],
      ],
      [
        'Versus',
        [
          ['En vidéo - Pour ou contre la loi sur l’énergie?', '', '26 mai 2024', '', -1, -1, 'pylons'],
          [
            'En vidéo - Versus: pour ou contre l’augmentation de l’âge de la retraite?',
            '',
            '23 févr. 2024',
            '',
            -1,
            -1,
            'glacier',
          ],
          ['En vidéo - Versus: pour ou contre une 13e rente AVS?', '03:44', '23 févr. 2024', '', -1, -1, 'lights'],
          ['Loi covid: Le Centre versus l’UDC', '03:05', '9 juin 2023', '', -1, -1, 'finance'],
        ],
      ],
      [
        'En 60 secondes',
        [
          ['En vidéo - Que se passe-t-il en Nouvelle-Calédonie?', '01:00', '17 mai 2024', '', 7, 2, null],
          [
            'En vidéo - Plantes sauvages menacées: bonnes pratiques pour une cueillette raisonnée',
            '01:01',
            '16 mai 2024',
            '',
            0,
            3,
            null,
          ],
          ['En vidéo - Lausanne remporte le Prix de l’infrastructure cyclable', '01:00', '15 mai 2024', '', 1, 3, null],
          [
            'En vidéo - «From the river to the sea...», l’histoire derrière le slogan',
            '01:00',
            '8 mai 2024',
            '',
            2,
            3,
            null,
          ],
        ],
      ],
      [
        'Le dessous des textes',
        [
          ['En vidéo - Eddy de Pretto raconte le dessous de ses textes', '04:45', '21 avr. 2024', '', -1, -1, 'lake'],
          [
            'En vidéo - Maxime Le Forestier nous livre le dessous des textes',
            '03:19',
            '24 mars 2024',
            '',
            -1,
            -1,
            'building',
          ],
          ['En vidéo - Ibeyi raconte ses textes', '04:56', '10 mars 2024', '', -1, -1, 'street'],
          ['En vidéo: Oete raconte ses textes', '04:25', '26 févr. 2024', '', -1, -1, 'runway'],
        ],
      ],
      [
        'Dans les chambres de l’OCL',
        [
          [
            'Dans les chambres de l’OCL: le temps dans la vie des musiciens',
            '03:19',
            '18 mars 2024',
            'Contenu partenaire',
            3,
            3,
            null,
          ],
          [
            'Dans les chambres de l’OCL: l’image dans la musique classique',
            '03:25',
            '11 mars 2024',
            'Contenu partenaire',
            4,
            3,
            null,
          ],
          [
            'Dans les chambres de l’OCL: les relations au sein d’un orchestre',
            '03:43',
            '4 mars 2024',
            'Contenu partenaire',
            5,
            3,
            null,
          ],
          [
            'Dans les chambres de l’OCL: la santé des musiciens',
            '03:32',
            '26 févr. 2024',
            'Contenu partenaire',
            6,
            3,
            null,
          ],
        ],
      ],
      [
        'Emploi du temps',
        [
          ['En vidéo: Transparence salariale, pourquoi (pas)?', '02:23', '15 jan. 2024', '', 7, 3, null],
          ['Le temps partiel: pour qui, pour quoi?', '01:55', '2 jan. 2024', '', 0, 4, null],
          ['En vidéo: le Congé menstruel, pourquoi (pas)?', '02:06', '18 déc. 2023', '', 1, 4, null],
          ['ChatGPT et lettre de motivation: le faux pas?', '02:07', '4 déc. 2023', '', 2, 4, null],
        ],
      ],
      [
        'Chroniques afghanes',
        [
          [
            'En vidéo - Chroniques afghanes: «Nous, les femmes, nous sommes en vie sans pouvoir vivre»',
            '06:15',
            '30 déc. 2023',
            '',
            3,
            4,
            null,
          ],
          [
            "En vidéo - Chroniques afghanes: «Tenir tête aux talibans c'est tout ce que je peux faire»",
            '07:26',
            '25 nov. 2023',
            '',
            4,
            4,
            null,
          ],
          [
            'En vidéo - Chroniques afghanes: «Quand ils nous ont forcées à rester à la maison, je me suis sentie perdue»',
            '06:46',
            '27 oct. 2023',
            '',
            5,
            4,
            null,
          ],
          ['Chroniques afghanes: une série illustrée', '01:30', '15 août 2023', '', 6, 4, null],
        ],
      ],
      [
        'Cohabiter avec le loup',
        [
          [
            'En vidéo: cohabiter avec le loup en Suisse et en Italie, la confrontation',
            '04:37',
            '16 nov. 2023',
            '',
            7,
            4,
            null,
          ],
          ['En vidéo: Dans les Abruzzes, ces touristes sur les pas du loup', '03:29', '9 nov. 2023', '', 0, 5, null],
          ['En vidéo: Derrière les polémiques, qui est le loup?', '04:31', '2 nov. 2023', '', 1, 5, null],
          [
            'En vidéo: Dans les Abruzzes, les éleveurs ménagent la chèvre et le loup',
            '05:11',
            '26 oct. 2023',
            '',
            2,
            5,
            null,
          ],
        ],
      ],
      [
        'La genèse des festivals',
        [
          ['La genèse du Paléo Festival', '08:59', '20 juil. 2023', '', 3, 5, null],
          ['La genèse du Festival Les Georges', '07:07', '15 juil. 2023', '', 4, 5, null],
          ['La genèse du Montreux Jazz Festival', '07:24', '8 juil. 2023', '', 5, 5, null],
          ['La genèse de Festi’neuch', '06:50', '17 juin 2023', '', 6, 5, null],
        ],
      ],
      [
        'Mode à tout prix',
        [
          ['Mode à tout prix (4/4): alternatives et lois', '08:33', '7 juil. 2023', '', 7, 5, null],
          ['Mode à tout prix (3/4): le parcours des habits', '06:12', '30 juin 2023', '', 0, 6, null],
          ['Mode à tout prix (2/4): l’exploitation animale', '08:28', '23 juin 2023', '', 1, 6, null],
          ['Mode à tout prix (1/4): la fast fashion', '08:01', '16 juin 2023', '', 2, 6, null],
        ],
      ],
      [
        'Entretemps',
        [
          ['Genève, cité des squats', '10:38', '7 mai 2023', '', 3, 6, null],
          ['La pauvreté en Suisse: histoire et évolution', '08:54', '18 déc. 2021', '', 4, 6, null],
          ['La désobéissance civile en Suisse: une histoire en archives', '06:47', '6 nov. 2021', '', 5, 6, null],
          ['Droit de vote: le long combat des Suissesses', '06:46', '6 févr. 2021', '', 6, 6, null],
        ],
      ],
      [
        'Une Suisse, deux époques',
        [
          ['Une Suisse, deux époques: Bois des frères', '13:12', '8 mai 2021', '', 7, 6, null],
          ['Une Suisse, deux époques: «Femmes de foot»', '13:24', '2 mai 2021', '', 0, 7, null],
          ['Une Suisse, deux époques: «Pays natals»', '13:21', '24 avr. 2021', '', 1, 7, null],
          ['Une Suisse, deux époques: «Qui a peur de l’homme noir?»', '13:12', '27 déc. 2020', '', 2, 7, null],
        ],
      ],
      [
        'Silence, ça tourne',
        [
          ['Un film historique doit-il être réaliste?', '', '17 déc. 2020', '', -1, -1, 'vines'],
          ["Christopher Nolan et l'obsession du temps", '05:48', '22 août 2020', '', -1, -1, 'train'],
          ['Hollywood avait-il prédit la pandémie?', '05:26', '19 avr. 2020', '', -1, -1, 'port'],
          ['Le secret des musiques de James Bond', '06:19', '6 mars 2020', '', -1, -1, 'snow'],
        ],
      ],
    ];
    const HZ = [
      'media/3d09cd2da986ad044690850398d38208.jpg',
      'media/c484d98df38dd22252a908816d6bbb64.jpg',
      'media/f67e85913da66756eb8884418267c3b7.jpg',
      'media/e1d3d77aaeaa9d1ac722f91ca8a6fddc.jpg',
      'media/f86c805f94d6de21b9ce6a225fdf2d74.jpg',
      'media/bffedb67235c807c1650f9985722885c.jpg',
      'media/830d271f6a4b2f86b1d19349191c9e02.jpg',
      'media/716c0e16c01bd47aafef8fe44c536661.jpg',
      'media/e872c9a78673836a9117a3e5a754a7da.jpg',
      'media/feb4f8c87371bab10332cfd13e1f68a5.jpg',
    ];
    const VERT = [
      'media/dab2fa6d6eeb42d00dc3c2996106bd0b.jpg',
      'media/f41e500d67d9f45997d62b222ac8732c.jpg',
      'media/3464acc152190ccf485ef1d3b3b20f73.jpg',
      'media/dc3f7a21541996cc7dfdbc3d9241a942.jpg',
      'media/79b9ef420d7f72e74c521b3401d779d4.jpg',
      'media/78ec6c324ca9a7e52b3cd8ba60c300f6.jpg',
      'media/7a3ae72f9e6afaef6f295cad6759df33.jpg',
      'media/d4fe9fdd914fc498effbdcc416271c6a.jpg',
      'media/03665bef974a15c3abdd0a2de539acbd.jpg',
      'media/2b0e267b782fb712fbcf44e514e0bcfe.jpg',
      'media/9c5a112e6a9fcbda18458aab89f2ae6c.jpg',
      'media/d104cfc9980693bf8445bb28f82ed2f5.jpg',
      'media/86600aec60136cda068a03b4001283b1.jpg',
      'media/ef485d7e6a36a6bf7d680aef8a512ba7.jpg',
      'media/42a589f398c76936dfdf19d5760b84df.jpg',
      'media/f6ec60c867ab6d52d97a158b0e28fa9b.jpg',
      'media/b0691594aa569d3aa5bf61ae2bed65ed.jpg',
      'media/680a87b680d239382b71ea6bb9b085bc.jpg',
      'media/ffae9ef9e4e7e180e6f3c5dcd3ebb6f7.jpg',
      'media/2028a2fa5d31928179a4d61f9cfc8dc3.jpg',
    ];
    LONGS.peace = {
      title: 'The Peacemakers',
      rub: 'INTERNATIONAL',
      dur: '47 MIN.',
      total: '47:37',
      secs: 2857,
      img: 'media/7a3ae72f9e6afaef6f295cad6759df33.jpg',
      desc: 'Un documentaire au cœur des négociations de paix en Colombie : faut-il discuter avec les héritiers des cartels pour sortir de la violence ?',
      chapters: [
        { t: '00:00', label: 'Medellín, trente ans après' },
        { t: '14:20', label: 'Autour de la table' },
        { t: '31:05', label: 'Le prix de la paix' },
      ],
      subs: [
        'Dans les collines, la violence n’a jamais vraiment cessé.',
        'Les médiateurs avancent pas à pas.',
        'Chaque accord se négocie mot par mot.',
      ],
    };
    LONGS.ladyo = {
      title: '«Il y a de très bons artistes en Suisse»: Lady O en concert au Forum des 100',
      rub: 'MUSIQUE',
      dur: '19 MIN.',
      total: '18:43',
      secs: 1123,
      img: 'media/3c6763180f1c3c8c7848df0b4f410d84.jpg',
      clip: 'media/390515d3797cc77dea3c8ce599017b74.mp4',
      desc: 'La chanteuse lausannoise était l’invitée du Forum des 100 : trois chansons sur scène avec ses musiciens et deux entretiens, sur son parcours depuis The Voice et sur la scène musicale suisse.',
      chapters: [
        { t: '00:00', label: 'Première chanson, sur scène' },
        { t: '04:55', label: 'Entretien : de The Voice à la scène' },
        { t: '10:10', label: 'Deuxième chanson, avec ses musiciens' },
        { t: '12:00', label: 'Entretien : les artistes suisses' },
        { t: '14:05', label: 'Dernière chanson' },
        { t: '17:05', label: 'Le mot de la fin' },
      ],
      subs: [],
    };
    LONGS.nasse = {
      title: 'No-G7 : retour sur la nasse',
      rub: 'GENÈVE',
      dur: '13 MIN.',
      total: '12:46',
      secs: 766,
      img: 'media/680a87b680d239382b71ea6bb9b085bc.jpg',
      desc: 'Images inédites, témoignages et reconstitution : comment des centaines de manifestants se sont retrouvés encerclés pendant des heures.',
      chapters: [
        { t: '00:00', label: 'Le cortège' },
        { t: '04:10', label: 'L’encerclement' },
        { t: '09:30', label: 'Les questions qui restent' },
      ],
      subs: [
        'La rue est bouclée en quelques minutes.',
        'Les images montrent plusieurs centaines de personnes.',
        'La police défend une mesure proportionnée.',
      ],
    };
    const PAGE = P.map(([key, tag1, tag2, th, title, dur, views, ago, prog, subs]) => ({
      img: CLIP[key].vi,
      thumb: CLIP[key].hi,
      drawn: false,
      tag1,
      tag2,
      th,
      title,
      dur,
      views,
      ago,
      prog,
      subs,
      rub: (tag2 || 'VIDÉO').toUpperCase(),
      fmt: 'VIDÉO',
      long: key === 'ladyo' ? 'ladyo' : null,
      wide: false,
      himg: CLIP[key].hi,
      clipH: key === 'ladyo' ? null : CLIP[key].h,
      clipV: CLIP[key].v,
      key,
      sdur: SDUR[key],
      typo: true,
      sameLen: key === 'india',
    }));
    const fmtT = (s) => {
      const m = Math.floor(s / 60),
        r = s % 60;
      return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
    };
    const SPRITE = 'media/ae99020f1aa1bc7801dcf366024d9de2.jpg';
    const CVERT = [
      [
        'media/dab2fa6d6eeb42d00dc3c2996106bd0b.jpg',
        'media/f41e500d67d9f45997d62b222ac8732c.jpg',
        'media/3464acc152190ccf485ef1d3b3b20f73.jpg',
        'media/79b9ef420d7f72e74c521b3401d779d4.jpg',
      ],
      [
        'media/dc3f7a21541996cc7dfdbc3d9241a942.jpg',
        'media/a5a5e7cf6a20feadb41baef5381972c2.jpg',
        'media/3280ebe7923599f503acaabcb875a664.jpg',
        'media/e076bf605b514fc745e799f22a9d4961.jpg',
      ],
      [
        'media/f6ec60c867ab6d52d97a158b0e28fa9b.jpg',
        'media/73bd7c58c3a810e469a29b0f932aec6a.jpg',
        'media/78f7aedbbba191a6dd9051ec2206132c.jpg',
        'media/d13c78d616e0bacc363981b7231d8e88.jpg',
      ],
      [
        'media/2f8454340e87f4a7675a6164ef177eea.jpg',
        'media/d310b14a51d8c843906f1b3bbd9a8cce.jpg',
        'media/51ade081f37ee79bcc68023df68e4455.jpg',
        'media/844a0ecff358a8fbd6b4906aacea48b6.jpg',
      ],
      [
        'media/7bb73044cc49fd717cea2d74aeca0e3b.jpg',
        'media/4bc3e46c9ae23876755607fc5208b198.jpg',
        'media/05c888c9d20109e4b9ff37316813fbaf.jpg',
        'media/eae396167e36bab4cb6319ec7c0159d5.jpg',
      ],
      [
        'media/ae0df7b7e42457265a97d3415933ea4d.jpg',
        'media/510c5a1301969717900217269515d630.jpg',
        'media/9b54bba07a1c8f4ec02593f97ebe5806.jpg',
        'media/90d04c6657fa4da7f7ea774cb8e2538c.jpg',
      ],
      [
        'media/c7816ceb9c1319b703c69e5d080ac167.jpg',
        'media/b8352a373cbeb33be9e9d3cea991a135.jpg',
        'media/59b612761ffdb262e964e7f57a478dc8.jpg',
        'media/340d25bb20193235f2d2d7e437f90494.jpg',
      ],
      [
        'media/c765cc362659e730843b0ca6c8d531c7.jpg',
        'media/eff4ea526fd5ae5783bd2f7e354b0de2.jpg',
        'media/b4f9cee8082df53f920f9639cc89d013.jpg',
        'media/16c124f411e50e1df2a6e93c60d1b04d.jpg',
      ],
      [
        'media/d289dfcc64d3170e6d29d79c715ae75a.jpg',
        'media/808ab54b5b4b9a557d01a92a35a8a2fd.jpg',
        'media/007e2724282758cc334eab0521f6777d.jpg',
        'media/bd7980cf0d50de4aa3cc12fa8b2ddc82.jpg',
      ],
      [
        'media/e5ccb375d93c4da13f06ff946cdb4337.jpg',
        'media/a638b93d1f8140c7530450c697c66270.jpg',
        'media/4e55cb287eb81733709241bca3f9e075.jpg',
        'media/c72928911a5fc820110ec5118101e923.jpg',
      ],
      [
        'media/0645ed8721ac34bb03e67b347ddc0d36.jpg',
        'media/dc11d4ee9ded84b1a6cfaf4e30257cec.jpg',
        'media/d5b7248699de65feeaad048e1e2d69fd.jpg',
        'media/2d417419f18723e95e39a5ba8659e985.jpg',
      ],
      [
        'media/831d227610759a44e81ca0d53c3e630a.jpg',
        'media/db4c088785237fa2a8d56f680fb9851b.jpg',
        'media/19129d015b4ca06e6f41f290ff37cd89.jpg',
        'media/c37676def80eba91ecb8d9870c384892.jpg',
      ],
      [
        'media/22c079faa7de5de3d98e2d7c456027de.jpg',
        'media/2f5075466e2eb9b20602035fb0d642d5.jpg',
        'media/2cc60adb1499f28109d0ad10d30498bc.jpg',
        'media/0ba3be058e54732f129a6acf63c05b38.jpg',
      ],
      [
        'media/fce202b7701334c7cb5804600aee4f3f.jpg',
        'media/6ba57b80d6e09448a938b7e6786a0592.jpg',
        'media/8789e9b01d734ca873e75339703c5921.jpg',
        'media/995266347aae478c11cf27cee9185751.jpg',
      ],
      [
        'media/c1f9f985107f6098dcf8a77a715a50df.jpg',
        'media/2e59beea9798c735a8fb11c26edd7b2d.jpg',
        'media/bd87de96f06491b4fc13bb15b7b8fdbe.jpg',
        'media/3c190c17a27a28726aa5da75031b209c.jpg',
      ],
      [
        'media/8b7e76a9bc2306b629a58fa165bab739.jpg',
        'media/4fb128702dbdc6a4b64a824451a69cee.jpg',
        'media/a87c7a17e7903980fdc959ec516d4fa3.jpg',
        'media/a4f3266f6472fa9255cd64a847c51bd7.jpg',
      ],
      [
        'media/0df122c1838bb5e79820f3ed940ea0e7.jpg',
        'media/068abc0fc491823f347759b5805cbcc4.jpg',
        'media/a546e55048780c10f5df5b7fcc02da6e.jpg',
        'media/056b53d642b534a9c164ea3243f8dc20.jpg',
      ],
      [
        'media/3be6daa5f6a3fa266aa7008e21b042cd.jpg',
        'media/c431440edbf8382071a9e67a64aa2ef9.jpg',
        'media/796850685fcd663b4eb7ef6fb9df95ab.jpg',
        'media/b9418f5fd7310212aa80339aa042d20f.jpg',
      ],
      [
        'media/a6db18cc4affaed9f4d756b1d62d1a23.jpg',
        'media/c6afa2c56006247feed42fa4fad88650.jpg',
        'media/8c89fdcb0843db0df13e270b8e0ae9c1.jpg',
        'media/c2e9a56d85fb44f0d9a2117a98143b06.jpg',
      ],
      [
        'media/61a69d413f055ad02b28d2a2287c7347.jpg',
        'media/8b3dde225c968f2e4a2e13ab7032e4cd.jpg',
        'media/c14b2f1b0f44d5c104e020aaedca8b03.jpg',
        'media/b5dc06bfb7229f0d655f055312e69dcc.jpg',
      ],
    ];
    const CATS = [{ id: 'latest', name: 'Nos dernières vidéos', items: PAGE }].concat(
      CATDATA.map(([name, vids], ci) => ({
        id: 'c' + ci,
        name,
        items: vids.map(([title, dur, date, sponsor, col, row, ill], vi) => ({
          vimg: CVERT[ci][vi],
          long: ci === 3 && vi === 3 ? 'glacier' : null,
          title,
          dur,
          date,
          sponsor,
          sprite: col >= 0,
          sx: -col * 100 + '%',
          sy: -row * 100 + '%',
          img: col >= 0 ? SPRITE : IMG[ill],
          wide: true,
          rub: name.toUpperCase(),
          fmt: 'VIDÉO',
          subs: [],
        })),
      })),
    );
    {
      const pk = (k) =>
        Object.assign(
          {},
          PAGE.find((x) => x.key === k),
        );
      const ca = CATS.find((c) => c.name === 'Actualité');
      if (ca) ca.items = [pk('diet'), pk('india')].map((x) => Object.assign(x, { rub: 'ACTUALITÉ' }));
      const cd = CATS.find((c) => c.name === 'Décryptages');
      const ret = {
        img: 'media/1a6afd13d6242ca310d2c4cdf96a4ce8.jpg',
        thumb: 'media/0aeb404b7d13bf3e4c375c6b084ed7fc.jpg',
        himg: 'media/0aeb404b7d13bf3e4c375c6b084ed7fc.jpg',
        drawn: false,
        tag1: 'Sondage',
        tag2: 'Prévoyance',
        th: 'Retraite anticipée : rêve et réalité',
        title: 'Retraite anticipée : 71% des Suisses en rêvent, 26% y parviennent',
        dur: '2:34',
        views: '1,9 k',
        ago: 'il y a 1 j',
        prog: 0,
        subs: [
          '71 % des Suisses rêvent de partir avant l’âge légal.',
          'Seuls 26 % y parviennent vraiment.',
          'Le principal frein : le financement.',
        ],
        fmt: 'VIDÉO',
        long: null,
        wide: false,
        clipH: 'media/4c6d97533b51536ac6f8004fe5ba3c10.mp4',
        clipV: null,
        key: 'retraite',
      };
      if (cd) cd.items = [pk('ladyo'), ret].map((x) => Object.assign(x, { rub: 'DÉCRYPTAGES' }));
    }
    {
      const cl = CATS.find((c) => c.name === 'Little Sister');
      if (cl)
        cl.items = [
          {
            img: 'media/40248f1297428e70cdc6e9c3d7dd6527.jpg',
            typo: true,
            thumb: 'media/d83496fe0e560d57f7ccf3d649ec3111.jpg',
            himg: 'media/d83496fe0e560d57f7ccf3d649ec3111.jpg',
            drawn: false,
            tag1: 'Little Sister',
            tag2: 'Intelligence artificielle',
            th: 'Meta et les agents IA',
            sameLen: true,
            title: 'Pourquoi Meta se lance dans les agents IA',
            dur: '2:46',
            sdur: '2:42',
            views: '4,2 k',
            ago: 'il y a 2 j',
            prog: 0,
            subs: [
              'Meta veut des agents IA qui agissent à votre place.',
              'Réserver, acheter, répondre : l’assistant devient exécutant.',
              'Reste la question de vos données personnelles.',
            ],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/7f75b0d5272ccd67979206480d81e049.mp4',
            clipV: 'media/70d3efa75d877b82883c1679951f942e.mp4',
            key: 'muse',
            rub: 'LITTLE SISTER',
          },
          {
            img: 'media/510fc50454ad12cfc617ca3ae0a047d9.jpg',
            typo: true,
            thumb: 'media/28cf2125fe82dac8115a8be931eff894.jpg',
            himg: 'media/28cf2125fe82dac8115a8be931eff894.jpg',
            drawn: false,
            tag1: 'Little Sister',
            tag2: 'Données',
            th: 'Pokémon GO et l’IA',
            sameLen: true,
            title: 'Pokémon GO : nos parties ont-elles servi à entraîner une IA ?',
            dur: '2:33',
            views: '3,1 k',
            ago: 'il y a 4 j',
            prog: 0,
            subs: [
              'Pokémon GO a cartographié nos villes pendant des années.',
              'Ces images servent aujourd’hui à entraîner une IA.',
              'Les joueurs ont-ils vraiment donné leur accord ?',
            ],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/4204180b59feece82e26da49f30bd9f5.mp4',
            clipV: 'media/a82d51f1ae92bd520def6257ae12a0d4.mp4',
            key: 'pogo',
            rub: 'LITTLE SISTER',
          },
        ];
      {
        const cd = CATS.find((c) => c.name === 'Décryptages');
        const cl2 = CATS.find((c) => c.name === 'Little Sister');
        const XV = [
          {
            img: 'media/ecbff02bf57e5804e78cbe17fc301f3a.jpg',
            vimg: 'media/ecbff02bf57e5804e78cbe17fc301f3a.jpg',
            thumb: 'media/c289e290a8636676912b6ca25476b781.jpg',
            himg: 'media/c289e290a8636676912b6ca25476b781.jpg',
            drawn: false,
            tag1: 'Énergie',
            tag2: 'Énergie',
            th: 'Relancer le nucléaire',
            title: 'La Suisse va-t-elle relancer le nucléaire?',
            dur: '2:59',
            views: '17,1 k',
            ago: 'il y a 6 mois',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: null,
            clipV: 'media/f28761b7b576c4c784ee01deda3c8da1.mp4',
            key: 'nuc26',
            rub: 'ÉNERGIE',
            typo: true,
          },
          {
            img: 'media/b6add0bc8ba21471d3deee0903aec22d.jpg',
            vimg: 'media/b6add0bc8ba21471d3deee0903aec22d.jpg',
            thumb: 'media/c12e2df382da868dcee04df377b0dccb.jpg',
            himg: 'media/c12e2df382da868dcee04df377b0dccb.jpg',
            drawn: false,
            tag1: 'Suisse-UE',
            tag2: 'Europe',
            th: 'Suisse-UE',
            title: 'Suisse-UE : une relation compliquée',
            dur: '8:39',
            views: '745',
            ago: 'il y a 5 ans',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/98e8509f03ffa465dbda11c615f27084.mp4',
            clipV: null,
            key: 'ue21',
            rub: 'EUROPE',
            typo: true,
          },
        ];
        CATS[0].items = PAGE.slice().concat(XV);
        {
          const AG = (a) => {
            const m = /(\d+)\s*(mois|min|ans?|h|j)/.exec(a || '');
            return m ? +m[1] * { min: 1, h: 60, j: 1440, mois: 43200, an: 525600, ans: 525600 }[m[2]] : 1e6;
          };
          CATS[0].items.forEach((x, k) => {
            const g = AG(x.ago);
            x.ageMin = g + (g >= 1440 ? 95 + k * 47 : 0);
          });
          CATS[0].items = CATS[0].items.slice().sort((a, b) => a.ageMin - b.ageMin);
        }
        CATS[0].items = CATS[0].items.concat([
          {
            img: 'media/78a92999b622e63291a6a80ca6abe14e.jpg',
            vimg: 'media/78a92999b622e63291a6a80ca6abe14e.jpg',
            thumb: 'media/b43308d2f20ccd9a84ce1b329fbb274b.jpg',
            himg: 'media/b43308d2f20ccd9a84ce1b329fbb274b.jpg',
            drawn: false,
            tag1: 'Live',
            tag2: 'Live Finance',
            th: 'Spécial BNS',
            title: 'Live Finance, spécial BNS: la décision de la Banque nationale suisse',
            dur: '34:27',
            views: '',
            ago: 'il y a 3 j',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/15bdd099d79cc7dd41909a65e1a83e70.mp4',
            clipV: null,
            key: 'evbns',
            rub: 'LIVE',
            typo: true,
            event: true,
            badge: 'LIVE',
          },
          {
            img: 'media/29c0284702506195013ccc9c265751e8.jpg',
            vimg: 'media/29c0284702506195013ccc9c265751e8.jpg',
            thumb: 'media/5168c524adb6a8040f363761fc1ea38a.jpg',
            himg: 'media/5168c524adb6a8040f363761fc1ea38a.jpg',
            drawn: false,
            tag1: 'Événement',
            tag2: 'Forum des 100',
            th: 'Forum des 100',
            title: 'C’est quoi, la Suisse?',
            dur: '16:22',
            views: '',
            ago: 'il y a 1 sem.',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/b79cb3d8518a336cc5088764ce7704cf.mp4',
            clipV: null,
            key: 'evsuisse',
            rub: 'ÉVÉNEMENT',
            typo: true,
            event: true,
            badge: 'ÉVÉNEMENT',
          },
          {
            img: 'media/35130ba421e03b34f870aab07b637ed2.jpg',
            vimg: 'media/35130ba421e03b34f870aab07b637ed2.jpg',
            thumb: 'media/4cb99695132f537eb01bde53034307f5.jpg',
            himg: 'media/4cb99695132f537eb01bde53034307f5.jpg',
            drawn: false,
            tag1: 'Événement',
            tag2: 'Rencontre lecteurs',
            th: 'Rencontre lecteurs',
            title: 'Alain Berset face aux lecteurs du Temps: il raconte son amitié avec Emmanuel Macron',
            dur: '4:34',
            views: '',
            ago: 'il y a 2 sem.',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/a26a3be828e8c781e7dfd81d55b10a2c.mp4',
            clipV: null,
            key: 'evberset',
            rub: 'ÉVÉNEMENT',
            typo: true,
            event: true,
            badge: 'ÉVÉNEMENT',
          },
          {
            img: 'media/e57fc41906996f00171fb27b985bc36b.jpg',
            vimg: 'media/e57fc41906996f00171fb27b985bc36b.jpg',
            thumb: 'media/de69c86ee92e1755ca78e7d36b161a04.jpg',
            himg: 'media/de69c86ee92e1755ca78e7d36b161a04.jpg',
            drawn: false,
            tag1: 'Événement',
            tag2: 'Santé',
            th: 'Santé',
            title: 'Santé: faut-il s’inspirer du système danois?',
            dur: '3:24',
            views: '',
            ago: 'il y a 3 sem.',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/a34f1d371be8407cd8c9863af667201a.mp4',
            clipV: null,
            key: 'evsante',
            rub: 'ÉVÉNEMENT',
            typo: true,
            event: true,
            badge: 'ÉVÉNEMENT',
          },
          {
            img: 'media/3a45a9567e778024c89293795b6e4ca3.jpg',
            vimg: 'media/3a45a9567e778024c89293795b6e4ca3.jpg',
            thumb: 'media/8fe4ffcba3771201737e271387aca027.jpg',
            himg: 'media/8fe4ffcba3771201737e271387aca027.jpg',
            drawn: false,
            tag1: 'Événement',
            tag2: 'Prix SUD',
            th: 'Prix SUD',
            title: 'Découvrez les trois finalistes du Prix SUD!',
            dur: '4:50',
            views: '',
            ago: 'il y a 1 mois',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: null,
            clipV: 'media/7f00194a9f70402be9ba158aae504f81.mp4',
            key: 'evsud',
            rub: 'ÉVÉNEMENT',
            typo: true,
            event: true,
            badge: 'ÉVÉNEMENT',
          },
          {
            img: 'media/731444acb5a7e58ac70d3beb6ea5556f.jpg',
            vimg: 'media/731444acb5a7e58ac70d3beb6ea5556f.jpg',
            thumb: 'media/3c6846bd188314774fe652a66de8e0ab.jpg',
            himg: 'media/3c6846bd188314774fe652a66de8e0ab.jpg',
            drawn: false,
            tag1: 'Webinaire',
            tag2: 'Prévoyance',
            th: 'Prévoyance',
            title: 'Webinaire: Pour une prévoyance apaisée',
            dur: '53:56',
            views: '',
            ago: 'il y a 1 mois',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/aaa01f37f074c9e9c3c93082c1b1bf75.mp4',
            clipV: null,
            key: 'webprev1',
            rub: 'WEBINAIRE',
            typo: true,
            event: true,
            badge: 'WEBINAIRE',
          },
          {
            img: 'media/3c1ae56c8e956c449b6cc653dcd40bca.jpg',
            vimg: 'media/3c1ae56c8e956c449b6cc653dcd40bca.jpg',
            thumb: 'media/f41b386b8c2fd8ec2ccb657a9f918f99.jpg',
            himg: 'media/f41b386b8c2fd8ec2ccb657a9f918f99.jpg',
            drawn: false,
            tag1: 'Webinaire',
            tag2: 'Prévoyance',
            th: 'Prévoyance',
            title: 'Webinaire: Prévoyance professionnelle, vous avez aussi un rôle à jouer',
            dur: '49:48',
            views: '',
            ago: 'il y a 2 mois',
            prog: 0,
            subs: [],
            fmt: 'VIDÉO',
            long: null,
            wide: false,
            clipH: 'media/6f9691ccfc04bf6c631169503ce992ca.mp4',
            clipV: null,
            key: 'webprev2',
            rub: 'WEBINAIRE',
            typo: true,
            event: true,
            badge: 'WEBINAIRE',
          },
        ]);
      }
      {
        /* Meta et Pokémon GO aussi dans « Nos dernières vidéos », juste après l’Estonie */ const cl3 = CATS.find(
          (c) => c.name === 'Little Sister',
        );
        if (cl3) {
          const extra = cl3.items.filter((x) => x.sameLen).map((x) => Object.assign({}, x));
          const L = CATS[0].items.slice();
          const at = L.findIndex((x) => x.key === 'india') + 1;
          L.splice(at > 0 ? at : L.length, 0, ...extra);
          CATS[0].items = L;
        }
      }
      CATS.forEach((c) => {
        c.live = c.id === 'latest' || ['Actualité', 'Décryptages', 'Little Sister'].indexOf(c.name) >= 0;
      });
    }
    {
      /* En continu: realistic cadence, 4 videos per week (Mon, Tue, Thu, Fri), most recent first */
      const now = new Date();
      const HR = [
        [7, 30],
        [12, 15],
        [17, 45],
        [9, 0],
      ];
      const PUB = [1, 2, 4, 5];
      const its = CATS[0].items;
      let k = 0;
      for (let dd = 0; k < its.length && dd < 3650; dd++) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dd);
        if (PUB.indexOf(d.getDay()) < 0) continue;
        const h = HR[(k + dd) % HR.length];
        d.setHours(h[0], h[1], 0, 0);
        if (d > now) continue;
        its[k].ageMin = Math.max(1, Math.round((now - d) / 60000));
        its[k].pubDate = d;
        k++;
      }
      const AGO = (m) =>
        m < 60
          ? 'il y a ' + m + ' min'
          : m < 1440
            ? 'il y a ' + Math.floor(m / 60) + ' h'
            : m < 10080
              ? 'il y a ' + Math.floor(m / 1440) + ' j'
              : m < 43200
                ? 'il y a ' + Math.floor(m / 10080) + ' sem.'
                : 'il y a ' + Math.floor(m / 43200) + ' mois';
      its.forEach((x) => {
        if (x.ageMin) x.ago = AGO(x.ageMin);
      });
    }
    const A = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
    const SEC = {
      fort: [
        [
          'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
          'kiev-abri.jpg',
          '6',
          'Six mois de négociations, deux cantons et un fonds souverain: comment l’accord s’est noué loin des regards.',
        ],
        ['«La vulnérabilité de l’exclave de Kaliningrad est devenue un argument politique pour Moscou»', 'monde-2.jpg'],
        [
          'En direct, guerre contre l’Ukraine – Moscou visée par des centaines de drones dans la nuit, l’une des attaques les plus massives',
          'moscou.jpg',
          null,
          null,
          true,
        ],
        [
          'Élodie Emery: «Les violences ont traversé l’histoire du yoga. Autour d’elles, c’est l’omerta généralisée»',
          'yoga.jpg',
        ],
        [
          'A un mois des «midterms», les républicains transpirent et Donald Trump agite une possible contestation du résultat',
          'midterms.jpg',
        ],
      ],
      monde: [
        [
          'Donald Trump approuve une mise à mort par peloton d’exécution',
          'monde-1.jpg',
          '6',
          'Les Vingt-Sept financeront ensemble 150 milliards d’euros d’achats d’armement d’ici 2030.',
        ],
        ['En Éthiopie Abiy Ahmed reconduit au pouvoir alors que les frappes continuent au Tigré', 'monde-2.jpg', '4'],
        ['Aux élections québécoises ce lundi, les indépendantistes sont donnés favoris', 'monde-3.jpg', '5'],
        ['Frappée par une crise du logement sans précédent, l’Europe se rebelle contre ses élites', 'monde-4.jpg', '3'],
        [
          'Droit du sol ou droit du sang en France et Suisse: «l’étranger dissous» ou «l’étranger durable», un débat politique faussé en pleine campagne présidentielle',
          'monde-5.jpg',
          '4',
        ],
      ],
      suisse: [
        [
          'Après le Hamas, la Suisse s’apprête à interdire le Hezbollah',
          'suisse-1.jpg',
          '5',
          'Le projet doit supprimer la pénalité fiscale des couples mariés dès 2028, pour un coût estimé à un milliard.',
        ],
        ['Le Conseil fédéral veut relever la TVA de 0,4 point pour financer la 13e rente AVS', 'suisse-2.jpg', '4'],
        ['Une langue nationale dès le primaire? Les divisions s’étalent au grand jour', 'suisse-3.jpg', '3'],
        [
          'Les maçons vaudois obtiennent davantage de vacances pour les apprentis et une meilleure protection face aux conditions météorologiques',
          'suisse-4.jpg',
          '5',
        ],
        [
          'Dans les rangs de l’UDC, Marcel Dettling et Sylvain Freymond renoncent à succéder à Guy Parmelin, qui se dit favorable à une femme pour sa succession',
          'suisse-5.jpg',
          '4',
        ],
      ],
      economie: [
        [
          'Donald Trump autorise tous les Américains à acheter du diesel détaxé',
          'eco-1.jpg',
          '6',
          'Le groupe veveysan accélère sa restructuration après deux trimestres de ventes en recul.',
        ],
        [
          'Le géant français des équipements électriques Schneider Electric annonce un rachat record et s’effondre en bourse',
          'eco-2.jpg',
          '4',
        ],
        ['Le tourisme suisse veut faire de l’automne une nouvelle saison forte', 'eco-3.jpg', '3'],
        ['Chaleurs estivales: construisons-nous à partir de normes déjà dépassées?', 'eco-4.jpg', '5'],
        ['Tamedia supprime encore 34 postes dans ses rédactions', 'eco-5.jpg', '3'],
      ],
      sciences: [
        [
          'Le Prix Nobel de médecine couronne Karl Deisseroth, Peter Hegemann et Georg Nagel, pionniers de l’optogénétique',
          'sci-nobel.jpg',
          '5',
        ],
        [
          'Un sommet en amont de la COP31 aux Fidji pour attirer l’attention internationale sur le Pacifique',
          'sci-cop31.jpg',
          '4',
        ],
        ['A Fribourg, le confort thermique des piétons au cœur d’une étude scientifique', 'sci-fribourg.jpg', '4'],
        [
          'L’espérance de vie mondiale retrouve son niveau d’avant-Covid, mais les années en bonne santé stagnent',
          'sci-esperance.jpg',
          '5',
        ],
        [
          'Data centers dans l’espace: la physique ne s’y oppose pas, mais leur taille et leurs conséquences posent question',
          'sci-datacenters.jpg',
          '6',
        ],
      ],
      culture: [
        ['La pop à bout portant de Leila, la Bernoise aux millions de streams', 'cult-leila.jpg', '5'],
        ['L’écrivain britannique Jeffrey Archer est décédé', 'cult-archer.jpg', '3'],
        [
          'A Genève, on apprend comment les animaux, ces êtres malins, puissants et créatifs, nous dépassent en tout',
          'cult-animaux.jpg',
          '4',
        ],
        ['Klodin Erb, ou l’art de brouiller les frontières du vivant', 'cult-erb.jpg', '5'],
        [
          'Avec «Terres minuscules», Catarina Gomes signe un premier roman qui interroge ce que les générations précédentes nous transmettent',
          'cult-gomes.jpg',
          '4',
        ],
      ],
      regions: [
        ['Mort violente d’une jeune cycliste: la folie routière jugée à Genève', 'cycliste-geneve.jpg', '4'],
        [
          'La sœur du parrain de la mafia calabraise ’Ndrangheta conteste des accusations de blanchiment d’argent',
          'tribunal-penal.jpg',
          '6',
        ],
        [
          'En Suisse romande, notre sélection des spectacles de théâtre, de cirque et d’humour qui enchanteront l’automne',
          'spectacles-automne.jpg',
          '3',
        ],
      ],
      dossier: [
        [
          'En direct, guerre contre l’Ukraine – Deux navires attaqués par des drones en mer Noire, dont l’un a coulé',
          'kiev-abri.jpg',
          '8',
          null,
          true,
        ],
        [
          'L’Estonie accuse les services secrets russes d’être derrière l’incendie d’une usine de drones',
          'estonie.jpg',
          '5',
        ],
        [
          'A la source de spectaculaires pénuries en Crimée, l’utilisation tactique des drones par l’Ukraine',
          'crimee.jpg',
          '6',
        ],
      ],
      sport: [
        ['A Morat-Fribourg, un monde qui court', 'sport-morat.jpg', '4'],
        [
          'Rajeunie, renforcée, régénérée, la Nati a pleinement profité de son séjour dans la Ligue B des nations',
          'sport-nati.jpg',
          '5',
        ],
        ['Dans la douleur, l’équipe de Suisse bat la Slovénie et poursuit son sans-faute', 'sport-slovenie.jpg', '4'],
        [
          'Le sponsoring classique ne suffit plus: les stars du sport veulent s’impliquer dans les affaires',
          'sport-sponsoring.jpg',
          '6',
        ],
        [
          'Aux Championnats d’Europe de cyclisme, un peloton sans Tadej Pogačar, et sans oreillettes',
          'sport-cyclisme.jpg',
          '4',
        ],
      ],
    };
    const VPICK = {
      fort: [[0, '0:20', 1]],
      monde: [
        [2, '0:18'],
        [4, '0:22'],
        [0, '0:21', 1],
      ],
      suisse: [
        [3, '0:20'],
        [1, '0:17'],
        [0, '0:19', 1],
      ],
      economie: [
        [2, '0:21', 1],
        [4, '0:19'],
        [1, '0:16'],
      ],
      sciences: [
        [1, '0:20', 1],
        [4, '0:23'],
        [2, '0:18'],
      ],
      culture: [
        [2, '0:18'],
        [0, '0:22', 1],
        [4, '0:17'],
      ],
      sport: [
        [0, '0:20'],
        [4, '0:16'],
        [1, '0:20', 1],
      ],
      regions: [
        [2, '0:19'],
        [0, '0:18'],
      ],
      dossier: [[2, '0:22']],
    };
    const GSHOT = {
      vb_fort_0: [['kiev-abri.jpg', 'moscou.jpg', 'estonie.jpg'], 'war'],
      vb_dossier_0: [['crimee.jpg', 'estonie.jpg', 'moscou.jpg'], 'war'],
      vb_suisse_0: [['suisse-4.jpg'], 'rain'],
      vb_economie_0: [['eco-3.jpg'], 'sun'],
      vb_sciences_0: [['sci-cop31.jpg'], 'sun'],
      vb_sport_0: [['sport-morat.jpg'], 'none'],
      vb_sport_1: [['sport-cyclisme.jpg'], 'none'],
      vb_monde_2: [['monde-1.jpg'], 'none'],
      vb_suisse_2: [['suisse-1.jpg'], 'none'],
      vb_culture_1: [['cult-leila.jpg'], 'sun'],
      vb_sport_2: [['sport-nati.jpg'], 'sun'],
    };
    const GIFV = {
      vb_fort_0: 'media/1eab0d4e5f7fb33f4fa5611c48a12236.mp4',
      vb_monde_0: 'media/52a5b1f742a11be626a6cdbf303ffaeb.mp4',
      vb_monde_1: 'media/084ad9125c7523538db525df0fbb085a.mp4',
      vb_monde_2: 'media/58fd6e4e648a1b82d6094b594cb03281.mp4',
      vb_suisse_0: 'media/ebafbe57cb953c237d873f3f5ba5d837.mp4',
      vb_suisse_1: 'media/5658ed8850bc53e29e0639e91f673bd5.mp4',
      vb_suisse_2: 'media/c418b817164bc34b07eb2179f2a83c73.mp4',
      vb_economie_0: 'media/38ecd6498be5d4fce272f878fb0bb06f.mp4',
      vb_economie_1: 'media/fc1e99f07e480acf21b1b77e246c664a.mp4',
      vb_economie_2: 'media/b41f1f60da5e5824830865e592296d5e.mp4',
      vb_sciences_0: 'media/e248e9fb9da95a843f57332267c2894c.mp4',
      vb_sciences_1: 'media/1b26591ff6fe2cc30cca1069ff35faa0.mp4',
      vb_sciences_2: 'media/2508c2eee19bd40f5317810c134d4290.mp4',
      vb_culture_0: 'media/4b0b0ec440857321e354f3c98ae56e31.mp4',
      vb_culture_1: 'media/faa9080780a3688687ccd0c805ec63c5.mp4',
      vb_culture_2: 'media/5d26827b9fe81c2ce844fba139a0748e.mp4',
      vb_sport_0: 'media/2d8d1060662ea4507b80827a62d15891.mp4',
      vb_sport_1: 'media/7717197e86a7fe14a34f6401a5aa86fe.mp4',
      vb_sport_2: 'media/384335f81efa7c05b8e4fa7b869f5280.mp4',
      vb_regions_0: 'media/cd7c07894cf316056aa26a55033ef34a.mp4',
      vb_regions_1: 'media/2377f9d99321b60e75be1943416ee89e.mp4',
      vb_dossier_0: 'media/93f459e64b760f74e673f920f0445152.mp4',
    };
    const VB = {};
    Object.keys(SEC).forEach((k) => {
      const items = SEC[k].map(([title, f, readTime, lead, live]) =>
        Object.assign({ title, img: A(f), readTime }, lead ? { lead } : {}, live ? { live } : {}),
      );
      const picks = VPICK[k] || [];
      const idx = picks.map((p) => p[0]);
      const mk = ([vi, dur, lead], j) => {
        const kk = 'vb_' + k + '_' + j;
        const gs = GSHOT[kk];
        const pst = VideoPrototype.POSTER[GIFV[kk]];
        const sh = pst ? [pst, pst, pst] : gs ? gs[0].map(A) : [items[vi].img];
        while (sh.length < 3) sh.push(sh[sh.length - 1]);
        return {
          s1: sh[0],
          s2: sh[1],
          s3: sh[2],
          fx: 'lt-fx-' + (gs ? gs[1] : 'none'),
          gif: GIFV[kk],
          key: kk,
          title: items[vi].title,
          img: items[vi].img,
          rt: items[vi].readTime || '4',
          dur,
          lead: !!lead,
          kiev: k === 'fort' && vi === 0,
          vi,
        };
      };
      const all = picks.map(mk);
      VB[k] = {
        items,
        rest: items.filter((_, i) => idx.indexOf(i) < 0),
        videos: all.filter((v) => !v.lead),
        leads: all.filter((v) => v.lead),
      };
    });
    VB.__all = {};
    Object.keys(VB).forEach((k) => {
      if (k !== '__all')
        VB[k].videos.concat(VB[k].leads).forEach((v) => {
          VB.__all[v.key] = v;
        });
    });
    VB.__all.elec = {
      key: 'elec',
      dur: '0:20',
      title: 'Bilatérales III: l’accord sur l’électricité avec l’Union européenne est-il déjà condamné?',
      s1: 'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
      s2: 'media/83c7f5e9d07968dce4eebbd15ee127b4.jpg',
      s3: 'media/caac85f88a3b44a7598499b6c9a8c7cd.jpg',
      fx: 'lt-fx-none',
      credit: 'Keystone-ATS',
    };
    this._d = { IMG, VIDEOS, LONGS, CAR, fmtT, PAGE, CATS, VB, VPICK };
    return this._d;
  }
  state = {
    chan: 'app',
    testMode: !/[?&](test=0|demo=1)/.test(location.search),
    startScr: !/[?&](test=0|demo=1)/.test(location.search),
    tCfg: { dev: 'phone', chan: 'app', notif: 'on', cadI: 1, nNew: '1' },
    hideNew: 0,
    multi: true,
    iosTab: 0,
    searching: false,
    screen: 'home',
    idx: 0,
    cat: 'latest',
    lead: null,
    sheet: false,
    fromTab: false,
    muted: true,
    landscape: false,
    active: 'une',
    car: 0,
    tick: 0,
    longId: 'glacier',
    longFrom: 'home',
  };
  uneRef = React.createRef();
  navRef = React.createRef();
  dropRef = React.createRef();
  homeScRef = React.createRef();
  feedRef = React.createRef();
  carRef = React.createRef();
  // Économie de ressources : sur le canvas, chaque planche tourne dans son propre cadre. Une planche que l'on n'utilise pas
  // (pointeur ailleurs, onglet caché) met en pause vidéos, minuteurs et animations ; elle reprend au premier mouvement.
  ltWake() {
    if (this.ltActive) return;
    this.ltActive = true;
    document.documentElement.classList.remove('lt-idle');
    this.measureKiev();
    // videos the board paused when it went idle (e.g. the design system's VideoCard, which plays itself) start again
    (this.ltSlept || []).forEach((v) => {
      if (v.isConnected && v.paused) {
        const pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
      }
    });
    this.ltSlept = [];
  }
  ltSleep() {
    if (!this.ltActive) return;
    this.ltActive = false;
    document.documentElement.classList.add('lt-idle');
    this.ltSlept = [];
    document.querySelectorAll('video').forEach((v) => {
      if (!v.paused) {
        v.pause();
        this.ltSlept.push(v);
      }
    });
  }
  componentDidMount() {
    this.onTestResize = () => {
      const c = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      const patch = {};
      if (c !== !!this.state.tCompact) patch.tCompact = c;
      if (this.state.testMode && c && this.curDev() !== 'desktop') {
        const land = window.innerWidth > window.innerHeight;
        if (land !== !!this.state.landscape) patch.landscape = land;
      }
      if (Object.keys(patch).length) this.setState(patch, () => this.syncOrientFormat());
    };
    window.addEventListener('resize', this.onTestResize);
    setTimeout(this.onTestResize, 0);
    {
      let framed = false;
      try {
        framed = window.self !== window.top;
      } catch (e) {
        framed = true;
      }
      this.ltActive = true;
      this.ltFramed = framed;
      const wake = () => {
        clearTimeout(this.ltSleepT);
        this.ltWake();
      };
      ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((t) =>
        document.addEventListener(t, wake, { capture: true, passive: true }),
      );
      if (framed)
        document.addEventListener(
          'mouseout',
          (e) => {
            if (!e.relatedTarget) {
              clearTimeout(this.ltSleepT);
              this.ltSleepT = setTimeout(() => this.ltSleep(), 1200);
            }
          },
          true,
        );
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.ltSleep();
        else if (!framed) this.ltWake();
      });
      if (framed)
        this.ltSleepT = setTimeout(() => {
          if (!document.hasFocus()) this.ltSleep();
        }, 4000);
    }
    this.fitRoot = () => {
      const r = document.querySelector('[data-ltroot]');
      if (!r) return;
      const z = Math.min(
        1,
        window.innerWidth / (+r.getAttribute('data-w') || 1180),
        window.innerHeight / (+r.getAttribute('data-h') || 960),
      );
      const v = z < 0.999 ? String(Math.floor(z * 1000) / 1000) : '';
      if (r.style.zoom !== v) r.style.zoom = v;
      r.style.width = Math.max(+r.getAttribute('data-w') || 1180, Math.floor(window.innerWidth / z)) + 'px';
      r.style.height = Math.max(+r.getAttribute('data-h') || 960, Math.floor(window.innerHeight / z)) + 'px';
      window.scrollTo(0, 0);
    };
    this.fitRoot();
    window.addEventListener('resize', this.fitRoot);
    this.onKey = (e) => {
      const tg = e.target;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA') && e.key !== 'Escape') return;
      if (e.key === 'Escape' && this.state.fs) {
        this.setState({ fs: false });
        return;
      }
      const sc = this.state.screen;
      if (sc !== 'reader' && sc !== 'horiz') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        this.step(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        this.step(-1);
      } else if (e.key === 'Escape') {
        this.setState({ sheet: false });
      }
    };
    window.addEventListener('keydown', this.onKey);
    this.avApply = () => {
      const h = this.state.avHover;
      document.querySelectorAll('[data-artvids] video[data-av]').forEach((x) => {
        const k = x.getAttribute('data-av');
        const on = h != null && String(h) === k;
        const m = x.closest('[data-hvmedia]');
        if (m) {
          m.classList.toggle('lt-hvplay', on);
          const snd = on && this.hvSnd === 'a' + k;
          m.classList.toggle('lt-hvsnd', snd);
          const pb = m.querySelector('[data-hvprog]');
          if (pb) {
            const op = on ? '1' : '0';
            if (pb.style.opacity !== op) pb.style.opacity = op;
            const fl = pb.querySelector('[data-fill]');
            if (fl && x.duration && !pb.classList.contains('lt-scrubbing')) {
              const w = ((x.currentTime / x.duration) * 100).toFixed(1) + '%';
              if (fl.style.width !== w) fl.style.width = w;
            }
          }
        }
        x.muted = !(on && this.hvSnd === 'a' + k);
        if (on && x.paused) {
          const pr = x.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
        if (!on && !x.paused) x.pause();
      });
    };
    this.onMosOver = (e) => {
      {
        const ac = e.target && e.target.closest ? e.target.closest('[data-artvids] [data-avi]') : null;
        const ai = ac ? +ac.getAttribute('data-avi') : null;
        if (ai !== (this.state.avHover == null ? null : this.state.avHover))
          this.setState({ avHover: ai }, () => this.avApply());
      }
      {
        const hc = e.target && e.target.closest ? e.target.closest('[data-home-vids] [role=link]') : null;
        if (hc !== this.hvHover) {
          this.hvHover = hc;
          this.measureKiev();
        }
      }
      const t = e.target && e.target.closest ? e.target.closest('[data-mostile]') : null;
      if (t === this.mosHov) return;
      if (this.mosHov) {
        this.mosHov.classList.remove('lt-hov');
        const ov = this.mosHov.querySelector('video[data-mosv]');
        if (ov) ov.pause();
      }
      this.mosHov = t;
      if (t) {
        t.classList.add('lt-hov');
        const v = t.querySelector('video[data-mosv]');
        if (v) {
          v.muted = true;
          if (v.preload === 'none') v.preload = 'auto';
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
      }
    };
    window.addEventListener('mouseover', this.onMosOver, true);
    {
      const vOf = (z) => {
        if (z.hasAttribute('data-dbar'))
          return this.state.screen === 'reader'
            ? document.querySelector('[data-rdr] video[data-short][data-on="1"]')
            : document.querySelector('[data-hzroot] video[data-hz]');
        const m = z.closest('[data-hvmedia]');
        if (m) return m.querySelector('video');
        const sl = z.closest('[data-slide]');
        return sl ? sl.querySelector('video[data-short]') : null;
      };
      const seek = (e) => {
        const sc = this.scrub;
        if (!sc) return;
        const r = sc.z.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1)));
        if (sc.isLong) {
          const L = this.d().LONGS[this.state.longId];
          if (L)
            this.setState({ longSeek: { id: this.state.longId, at: Math.round(p * L.secs), t0: this.state.tick } });
          return;
        }
        const f = sc.z.querySelector('[data-fill], [data-sprog]');
        if (f) f.style.width = (p * 100).toFixed(1) + '%';
        if (sc.v.duration) sc.v.currentTime = p * sc.v.duration;
      };
      this.onScrubDown = (e) => {
        const z = e.target && e.target.closest ? e.target.closest('[data-scrub]') : null;
        if (!z) return;
        const isLong = z.hasAttribute('data-long');
        const v = isLong ? null : vOf(z);
        if (!v && !isLong) return;
        e.stopPropagation();
        if (e.preventDefault) e.preventDefault();
        this.scrub = { z, v, isLong };
        z.classList.add('lt-scrubbing');
        try {
          z.setPointerCapture(e.pointerId);
        } catch (_) {}
        seek(e);
      };
      this.onScrubMove = (e) => {
        if (!this.scrub) return;
        e.stopPropagation();
        seek(e);
      };
      this.onScrubUp = (e) => {
        if (!this.scrub) return;
        e.stopPropagation();
        this.scrub.z.classList.remove('lt-scrubbing');
        this.scrub = null;
        this.scrubEnd = Date.now();
      };
      this.onScrubClick = (e) => {
        if (
          (e.target && e.target.closest && e.target.closest('[data-scrub]')) ||
          Date.now() - (this.scrubEnd || 0) < 300
        ) {
          e.stopPropagation();
          e.preventDefault();
          if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        }
      };
      window.addEventListener('pointerdown', this.onScrubDown, true);
      window.addEventListener('pointermove', this.onScrubMove, true);
      window.addEventListener('pointerup', this.onScrubUp, true);
      window.addEventListener('pointercancel', this.onScrubUp, true);
      window.addEventListener('click', this.onScrubClick, true);
    }
    {
      const act = () => document.querySelector('[data-rdr] video[data-short][data-on="1"]');
      const fmt = (t) => {
        t = Math.max(0, Math.floor(t || 0));
        return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
      };
      this.progT = setInterval(() => {
        if (!this.ltActive) return;
        const st = this.state;
        if (st.screen === 'article' && this.avApply) this.avApply();
        {
          const bar = document.querySelector('[data-dbar] [data-fill]');
          if (bar && !bar.closest('.lt-scrubbing')) {
            const v = st.screen === 'reader' ? act() : document.querySelector('[data-hzroot] video[data-hz]');
            if (v && v.duration) {
              const w = ((v.currentTime / v.duration) * 100).toFixed(1) + '%';
              if (bar.style.width !== w) bar.style.width = w;
              const tt = document.querySelector('[data-dtime]');
              const txt = fmt(v.currentTime) + ' / ' + fmt(v.duration);
              if (tt && tt.textContent !== txt) tt.textContent = txt;
            }
          }
        }
        if (st.screen !== 'reader') {
          if (st.x2) this.setState({ x2: false, x2Lock: false });
          return;
        }
        if (this.lastIdx !== st.idx) {
          this.lastIdx = st.idx;
          if (st.x2) this.setState({ x2: false, x2Lock: false });
        }
        if (st.adShow && st.adShow.kind === 'short') {
          const w = ((Math.max(0, Math.min(13, 5 - st.adShow.left)) / 13) * 100).toFixed(1) + '%';
          document.querySelectorAll('[data-rdr] [data-sprog]').forEach((f) => {
            if (f.style.width !== w) f.style.width = w;
          });
          return;
        }
        document.querySelectorAll('[data-rdr] video[data-short]').forEach((v) => {
          const on = v.getAttribute('data-on') === '1';
          const r = on && st.x2 ? 2 : 1;
          if (v.playbackRate !== r) v.playbackRate = r;
          if (!on) return;
          const sl = v.closest('[data-slide]');
          const fl = sl && sl.querySelector('[data-sprog]');
          if (fl && v.duration && !fl.closest('.lt-scrubbing'))
            fl.style.width = ((v.currentTime / v.duration) * 100).toFixed(1) + '%';
        });
      }, 200);
      this.gDown = (e) => {
        if (this.state.screen !== 'reader' || !e.target.closest) return;
        const rd = e.target.closest('[data-rdr]');
        if (!rd || e.target.closest('button, a, [role="button"], [role="menu"]')) return;
        const b = rd.getBoundingClientRect();
        const right = e.clientX > b.left + b.width / 2;
        this.g = { x: e.clientX, y: e.clientY, t: Date.now(), right, lp: false, moved: false };
        clearTimeout(this.lpT);
        if (right)
          this.lpT = setTimeout(() => {
            if (!this.g || this.g.moved) return;
            this.g.lp = true;
            this.setState({ x2: true, x2Lock: false });
          }, 450);
      };
      this.gMove = (e) => {
        const g = this.g;
        if (!g) return;
        const dx = e.clientX - g.x,
          dy = e.clientY - g.y;
        if (!g.lp) {
          if (Math.hypot(dx, dy) > 12) {
            g.moved = true;
            clearTimeout(this.lpT);
          }
          return;
        }
        e.stopPropagation();
        if (dy > 60 && !this.state.x2Lock) this.setState({ x2Lock: true });
      };
      this.gUp = (e) => {
        const g = this.g;
        this.g = null;
        clearTimeout(this.lpT);
        if (!g) return;
        if (g.lp) {
          e.stopPropagation();
          this.y0 = null;
          if (!this.state.x2Lock) this.setState({ x2: false });
          return;
        }
        if (g.moved || Date.now() - g.t > 300) {
          this.lastTap = null;
          return;
        }
        const now = Date.now();
        const lt = this.lastTap;
        if (lt && now - lt.t < 330 && lt.right === g.right) {
          this.lastTap = null;
          e.stopPropagation();
          this.y0 = null;
          const v = act();
          if (v && v.duration)
            v.currentTime = Math.max(0, Math.min(v.duration - 0.3, v.currentTime + (g.right ? 10 : -10)));
          this.setState({ seekFx: { side: g.right ? 'r' : 'l', n: now } });
          clearTimeout(this.sfT);
          this.sfT = setTimeout(() => this.setState({ seekFx: null }), 650);
        } else this.lastTap = { t: now, right: g.right };
      };
      document.addEventListener('pointerdown', this.gDown, true);
      document.addEventListener('pointermove', this.gMove, true);
      document.addEventListener('pointerup', this.gUp, true);
    }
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
        const hs = t.closest('[data-hdrag]');
        if (!sc && !hs) return;
        const tapStop = !!(sc && sc._gl && performance.now() - sc._gl < 150);
        if (sc && sc._raf) cancelAnimationFrame(sc._raf);
        if (sc) sc._gl = 0;
        d = {
          tapStop,
          sc,
          hs,
          ax: null,
          x: e.clientX,
          left: hs ? hs.scrollLeft : 0,
          y: e.clientY,
          top: sc ? sc.scrollTop : 0,
          moved: false,
          v: 0,
          t: performance.now(),
          py: e.clientY,
          px: e.clientX,
        };
      };
      this.dsMove = (e) => {
        if (!d) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) {
          this.dsUp();
          return;
        }
        const dy = e.clientY - d.y,
          dx = e.clientX - d.x;
        if (!d.ax && Math.max(Math.abs(dx), Math.abs(dy)) > 8) {
          d.ax = d.hs && Math.abs(dx) > Math.abs(dy) ? 'x' : d.sc ? 'y' : null;
          if (!d.ax) {
            d = null;
            return;
          }
          d.moved = true;
          if (d.ax === 'x') d.hs.style.scrollSnapType = 'none';
        }
        if (!d.moved) return;
        if (d.ax === 'x') {
          d.hs.scrollLeft = d.left - dx;
          const nx = performance.now();
          if (nx > d.t) {
            d.v = (e.clientX - d.px) / (nx - d.t);
            d.t = nx;
            d.px = e.clientX;
          }
          const sl = window.getSelection && window.getSelection();
          if (sl && sl.removeAllRanges) sl.removeAllRanges();
          e.preventDefault();
          return;
        }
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
        if (x.tapStop && !x.moved) {
          const sw0 = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            window.removeEventListener('click', sw0, true);
          };
          window.addEventListener('click', sw0, true);
          setTimeout(() => window.removeEventListener('click', sw0, true), 300);
          return;
        }
        if (x.moved) {
          const sw = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            window.removeEventListener('click', sw, true);
          };
          window.addEventListener('click', sw, true);
          setTimeout(() => window.removeEventListener('click', sw, true), 300);
          if (x.ax === 'x') {
            const h = x.hs;
            const kids = [...h.children].filter((c) => c.offsetWidth);
            const pl = parseFloat(getComputedStyle(h).scrollPaddingLeft) || 0;
            const pos = h.scrollLeft;
            let i = 0,
              best = 1e9;
            kids.forEach((c, k) => {
              const dd = Math.abs(c.offsetLeft - pl - pos);
              if (dd < best) {
                best = dd;
                i = k;
              }
            });
            const cur = kids[i] ? kids[i].offsetLeft - pl : pos;
            if (Math.abs(x.v) > 0.25) {
              if (x.v < 0 && cur <= pos + 2) i = Math.min(kids.length - 1, i + 1);
              else if (x.v > 0 && cur >= pos - 2) i = Math.max(0, i - 1);
            }
            const tgt = kids[i] ? kids[i].offsetLeft - pl : pos;
            h.scrollTo({ left: tgt, behavior: 'smooth' });
            setTimeout(() => {
              h.style.scrollSnapType = '';
            }, 450);
            return;
          }
          let v = x.v,
            last = performance.now();
          if (Math.abs(v) > 0.1) {
            const step = (now) => {
              const dt = Math.min(now - last, 32);
              last = now;
              x.sc.scrollTop -= v * dt;
              v *= Math.pow(0.996, dt);
              if (Math.abs(v) > 0.03) {
                x.sc._gl = performance.now();
                x.sc._raf = requestAnimationFrame(step);
              } else x.sc._gl = 0;
            };
            x.sc._raf = requestAnimationFrame(step);
          }
        }
      };
      window.addEventListener('pointerdown', this.dsDown, true);
      window.addEventListener('pointermove', this.dsMove, true);
      window.addEventListener('pointerup', this.dsUp, true);
      window.addEventListener('pointercancel', this.dsUp, true);
      // Garde-fou clic / défilement : un appui pendant lequel la page a défilé (ou qui arrête un défilement en cours) n'ouvre rien.
      {
        const g = { on: false, x: 0, y: 0, dist: 0, scrolled: false, momentum: false, armed: false };
        let lastSc = 0,
          lastEl = null;
        const holds = (el, t) => !!(el && t && el.contains && el.contains(t));
        this.tgDown = (e) => {
          const now = performance.now();
          g.on = true;
          g.armed = true;
          g.x = e.clientX;
          g.y = e.clientY;
          g.dist = 0;
          g.scrolled = false;
          g.t = e.target;
          g.momentum = now - lastSc < 140 && holds(lastEl, e.target);
        };
        this.tgMove = (e) => {
          if (g.on) g.dist = Math.max(g.dist, Math.hypot(e.clientX - g.x, e.clientY - g.y));
        };
        this.tgUp = (e) => {
          if (!g.on) return;
          g.on = false;
          g.dist = Math.max(g.dist, Math.hypot(e.clientX - g.x, e.clientY - g.y));
        };
        this.tgScroll = (e) => {
          const el = e.target === document ? document.documentElement : e.target;
          if (!el || !el.contains) return;
          lastSc = performance.now();
          lastEl = el;
          if (g.on && holds(el, g.t)) g.scrolled = true;
        };
        this.tgClick = (e) => {
          if (!g.armed) return;
          g.armed = false;
          if (g.scrolled || g.momentum || g.dist > 10) {
            e.stopPropagation();
            e.preventDefault();
          }
        };
        window.addEventListener('pointerdown', this.tgDown, true);
        window.addEventListener('pointermove', this.tgMove, true);
        window.addEventListener('pointerup', this.tgUp, true);
        window.addEventListener('pointercancel', this.tgUp, true);
        document.addEventListener('scroll', this.tgScroll, true);
        window.addEventListener('click', this.tgClick, true);
      }
    }

    this.timer = setInterval(() => {
      if (this.ltActive) this.setState((s) => ({ tick: s.tick + 1 }));
    }, 2200);
    this.adTimer = setInterval(() => {
      const a = this.state.adShow;
      if (!a) return;
      if (a.left <= -8) this.setState({ adShow: null });
      else this.setState({ adShow: Object.assign({}, a, { left: a.left - 1 }) });
    }, 1000);
    const fix = (src) => VideoPrototype.fixSrc(src);
    const deep = (root, sel, out) => {
      out = out || [];
      root.querySelectorAll(sel).forEach((e) => out.push(e));
      root.querySelectorAll('*').forEach((e) => {
        if (e.shadowRoot) deep(e.shadowRoot, sel, out);
      });
      return out;
    };
    const run = (root) => {
      deep(root, 'img').forEach((img) => {
        const n = fix(img.getAttribute('src'));
        if (n && n !== img.getAttribute('src')) img.setAttribute('src', n);
      });
      this.measureKiev();
      deep(root, '[style*="background"]').forEach((el) => {
        const bg = el.style.backgroundImage;
        const mm = bg && bg.match(/url\(["']?([^"')]+)["']?\)/);
        if (mm) {
          const n = fix(mm[1]);
          if (n) el.style.backgroundImage = 'url("' + n + '")';
        }
      });
    };
    run(document.body);
    this.onImgErr = (e) => {
      if (window.__ltExport) return;
      const img = e.target;
      if (!img || img.tagName !== 'IMG' || img.dataset.ltFb) return;
      img.dataset.ltFb = '1';
      VideoPrototype._base = null;
      const again = VideoPrototype.fixSrc(img.getAttribute('src'));
      const F = [
        'media/b1e939d80df68ceb26630ec945c6888d.jpg',
        'media/fab4ded07030c93dc6efd6ef2bfded0a.jpg',
        'media/78fea5d67f7f180712c952fd05ca9af2.jpg',
        'media/c0dd326f944dbbec919b180ea119066e.jpg',
        'media/b395bac1bfc10e3726d8608a683e4e29.jpg',
        'media/fafd1e1e2674613510314864f4bf9f7d.jpg',
        'media/184fbb6fe272bfdf6531d8a5eb06655f.jpg',
      ];
      const src = img.getAttribute('src') || '';
      let h = 0;
      for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) | 0;
      img.setAttribute('src', again && again !== src ? again : F[Math.abs(h) % F.length]);
    };
    document.addEventListener('error', this.onImgErr, true);
    // Toute la carte d'une vidéo (titre, texte, image) lance la vidéo, pas seulement l'image.
    this.onCardClick = (e) => {
      const feed = this.feedRef.current;
      const t = e.target;
      if (!feed || !t || !feed.contains(t) || this.state.screen !== 'home') return;
      {
        const ti = feed.querySelector(
          '[data-topapp] img[src="media/2d91147b4a35e2a3dbfe79694594ef32.jpg"], img[src="media/9bc7727cf744200f7dd64635cc6d0bab.jpg"]',
        );
        let c = ti;
        while (c && c.parentElement && !(c.parentElement.style && c.parentElement.style.overflowX === 'auto'))
          c = c.parentElement;
        if (c && c.parentElement) {
          const r = c.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
            const tb = t.closest('button');
            if (tb && tb.getAttribute('aria-label') === 'Enregistrer') return;
            e.preventDefault();
            const C0 = this.d().CATS[0];
            const di = C0.items.findIndex((x) => x.key === 'diet');
            if (di < 0) {
              const dv = (C0.allItems || []).find((x) => x.key === 'diet');
              if (dv) {
                this.setState({ leadItem: dv });
                this.openReader(-1, false);
              }
              return;
            }
            this.setState({ cat: 'latest' });
            this.openReader(di, false, 'page');
            return;
          }
        }
      }
      const hv = t.closest('[data-home-vids]');
      if (hv && feed.contains(hv)) {
        if (t.closest('a')) {
          e.preventDefault();
          this.setState({ cat: 'latest' });
          this.openReader(0, false, 'page');
          return;
        }
        const tb = t.closest('button');
        if (tb && tb.getAttribute('aria-label') === 'Enregistrer') return;
        const tr = Array.prototype.slice
          .call(hv.querySelectorAll('div'))
          .find((d) => d.style && d.style.overflowX === 'auto');
        if (!tr) return;
        const kids = Array.prototype.slice.call(tr.children);
        const i = kids.findIndex((c) => {
          const r = c.getBoundingClientRect();
          return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        });
        if (i >= 0) {
          this.setState({ cat: 'latest' });
          this.openReader(i, false, 'page');
        }
        return;
      }
      {
        let el = t,
          im = null;
        for (let n = 0; el && el !== feed && n < 8; n++, el = el.parentElement) {
          im = el.querySelector && el.querySelector('img[data-railgif]');
          if (im) break;
        }
        if (im && !t.closest('button')) {
          const RT = {
            'sugg-societes-chocs.jpg':
              'Incertitude, confiance et coopération: pourquoi certaines sociétés résistent-elles mieux aux chocs?',
            'mostread-permis.jpg':
              'Permis et seniors: alors que la population vieillit, les méthodes d’évaluation de la conduite après 75 ans sont de plus en plus contestées',
          };
          if (t.closest('a')) e.preventDefault();
          const mg = im.parentElement && im.parentElement.querySelector('.lt-mont[data-gv]');
          this.openArticle({
            title: RT[im.getAttribute('data-railgif')],
            img: im.src,
            gif: mg ? mg.getAttribute('data-gv') : '',
            dur: '0:20',
            shots: [im.src, im.src, im.src],
            fx: 'lt-fx-none',
          });
          return;
        }
      }
      const vbox = t.closest('[data-vid]');
      const vk = vbox && feed.contains(vbox) && !t.closest('button, [data-vread]') && vbox.getAttribute('data-vid');
      if (vk === 'kiev') {
        e.preventDefault();
        this.openReader(0, false);
        return;
      }
      const vo = vk && this.state.ov && this.state.ov[vk];
      if (vo && vk.indexOf('vb_') === 0) {
        if (t.closest('a')) e.preventDefault();
        if (vo.kiev) this.openArticle();
        else
          this.openArticle({ title: vo.title, img: vo.src, dur: vo.dur, gif: (this.d().VB.__all[vk] || {}).gif || '' });
        return;
      }
      if (vo) {
        if (t.closest('a')) e.preventDefault();
        this.setState({
          leadItem: {
            title: vo.title,
            img: vo.src,
            wide: true,
            rub: 'VIDÉO',
            fmt: 'COURT',
            dur: vo.dur,
            subs: [],
            long: null,
          },
        });
        this.openReader(-1, false);
        if (vk.indexOf('vb_') === 0) this.toVideo();
        return;
      }
      if (!t.closest('button, [role="button"], [data-artroot]')) {
        let card = null,
          hd = null;
        for (let el = t, n = 0; el && el !== feed && n < 9; el = el.parentElement, n++) {
          const hs = el.querySelectorAll ? el.querySelectorAll('h2, h3, h4') : [];
          if (hs.length === 1 && hs[0].textContent.trim().length > 25) {
            card = el;
            hd = hs[0];
            if (el.querySelector('img, video')) break;
          } else if (hs.length > 1) break;
        }
        const title = hd && hd.textContent.trim().replace(/^●\s*/, '');
        if (card && title && this.realArt(title)) {
          e.preventDefault();
          const vid = card.querySelector('video');
          const gvb = card.querySelector('[data-gv]');
          const gk = card.closest('[data-gif]') || card.querySelector('[data-gif]');
          const all = this.d().VB.__all;
          const gke = gk && all[gk.getAttribute('data-gif')];
          const gif =
            (gvb && gvb.getAttribute('data-gv')) ||
            (gke && gke.gif) ||
            (vid && (vid.getAttribute('data-src') || vid.getAttribute('src'))) ||
            '';
          const ie = Array.prototype.slice.call(card.querySelectorAll('img')).find((x) => x.offsetWidth >= 100);
          const img = ie ? ie.getAttribute('src') : '';
          this.openArticle({ title, img, gif, dur: '0:20', shots: [img, img, img], fx: 'lt-fx-none' });
          return;
        }
      }
      if (t.closest('button, a, [role="button"]')) return;
      const art = t.closest('article');
      if (art && feed.contains(art) && art.querySelector('img[src$="kiev-abri.jpg"]')) {
        this.openArticle();
        return;
      }
      for (let el = t; el && el !== feed; el = el.parentElement) {
        if (
          el.style &&
          el.style.cursor === 'pointer' &&
          el.querySelector &&
          el.querySelector('img[src="media/9bc7727cf744200f7dd64635cc6d0bab.jpg"]')
        ) {
          const it = this.d().CATS[0].items;
          this.setState({ cat: 'latest' });
          this.openReader(
            Math.max(
              0,
              it.findIndex((x) => x.key === 'diet'),
            ),
            false,
            'page',
          );
          this.toVideo();
          return;
        }
      }
    };
    document.addEventListener('click', this.onCardClick);
    // Vidéos des teasers (muettes en autoplay) : un clic sur l’image active le son et montre la progression, sans quitter la page.
    this.onVidClick = (e) => {
      let v = e.target && e.target.closest ? e.target.closest('.lt-vid') : null;
      if (!v && typeof e.clientX === 'number') {
        const top = document.elementFromPoint(e.clientX, e.clientY);
        const all = Array.prototype.slice.call(document.querySelectorAll('.lt-vid')).reverse();
        v =
          all.find((el) => {
            const r = el.getBoundingClientRect();
            if (!r.width || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
              return false;
            return !top || el.contains(top) || (el.parentElement && el.parentElement.contains(top));
          }) || null;
      }
      if (!v) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      const on = !v.classList.contains('lt-snd');
      document.querySelectorAll('.lt-vid.lt-snd').forEach((o) => {
        if (o !== v) {
          o.classList.remove('lt-snd');
          const b = o.querySelector('.lt-vbtn');
          if (b) b.setAttribute('aria-label', 'Activer le son');
        }
      });
      v.classList.toggle('lt-snd', on);
      const b = v.querySelector('.lt-vbtn');
      if (b) b.setAttribute('aria-label', on ? 'Couper le son' : 'Activer le son');
    };
    window.addEventListener('click', this.onVidClick, true);
    this.onPlayTap = (e) => {
      const b = e.target && e.target.closest ? e.target.closest('.lt-vplay') : null;
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      const box = b.parentElement;
      const on = !box.classList.contains('lt-play');
      const v0 = box.querySelector(':scope > video[data-tvid]');
      box.classList.toggle('lt-play', on);
      box.classList.toggle('lt-frozen', !on);
      b.setAttribute('aria-label', on ? 'Mettre la vidéo en pause' : 'Lire la vidéo');
      if (!on) {
        box.setAttribute('data-upause', '1');
        if (v0) v0.pause();
        return;
      }
      box.removeAttribute('data-upause');
      if (v0) {
        const pr = v0.play();
        if (pr && pr.catch) pr.catch(() => {});
        return;
      }
      {
        const h = box.closest('[data-gif]');
        const it = h && this.d().VB.__all[h.getAttribute('data-gif')];
        const src = box.getAttribute('data-gv') || (it && it.gif);
        if (src) {
          const v = document.createElement('video');
          v.setAttribute('data-tvid', '1');
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.autoplay = true;
          v.src = (window.__ltRes && window.__ltRes(src)) || src;
          if (VideoPrototype.POSTER[src])
            v.poster = (window.__ltRes && window.__ltRes(VideoPrototype.POSTER[src])) || VideoPrototype.POSTER[src];
          v.style.cssText =
            'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;pointer-events:none';
          box.insertBefore(v, b);
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
      }
    };
    window.addEventListener('click', this.onPlayTap, true);
    this.onPlayDown = (e) => {
      if (e.target && e.target.closest && e.target.closest('.lt-vplay, [data-hvmute]')) e.stopPropagation();
    };
    window.addEventListener('pointerdown', this.onPlayDown, true);
    this.onHvMute = (e) => {
      const b = e.target && e.target.closest ? e.target.closest('[data-hvmute]') : null;
      if (!b || b.closest('[data-artvids]')) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      const m = b.closest('[data-hvmedia]');
      const v = m && m.querySelector('video[data-hv]');
      if (!v) return;
      const k = v.getAttribute('data-hv');
      this.hvSnd = this.hvSnd === k ? null : k;
      this.measureKiev();
    };
    this.onAvMute = (e) => {
      const b = e.target && e.target.closest ? e.target.closest('[data-artvids] [data-hvmute]') : null;
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      const m = b.closest('[data-hvmedia]');
      const v = m && m.querySelector('video[data-av]');
      if (!v) return;
      const k = 'a' + v.getAttribute('data-av');
      this.hvSnd = this.hvSnd === k ? null : k;
      this.avApply();
    };
    window.addEventListener('click', this.onAvMute, true);
    window.addEventListener('click', this.onHvMute, true);
    this.vidT = setInterval(() => {
      if (!this.ltActive) return;
      document.querySelectorAll('video[data-short]').forEach((v) => {
        const on = v.getAttribute('data-on') === '1';
        if (v.muted !== !!this.state.muted) v.muted = !!this.state.muted;
        if (on && v.paused) {
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
        if (!on && !v.paused) v.pause();
      });
      document.querySelectorAll('video[data-hz]').forEach((v) => {
        if (v.muted !== !!this.state.muted) v.muted = !!this.state.muted;
        if (v.paused) {
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
      });
      document.querySelectorAll('.lt-topvc').forEach((c) => {
        const on = c.classList.contains('lt-vcon');
        let vv = c.querySelector('video[data-topv]');
        const im = c.querySelector('img');
        if (on && !vv && im && im.offsetWidth) {
          vv = document.createElement('video');
          vv.setAttribute('data-topv', '1');
          vv.muted = true;
          vv.loop = true;
          vv.playsInline = true;
          vv.autoplay = true;
          vv.src =
            (window.__ltRes && window.__ltRes('media/a036f9c6d0e9c64906f35c11dcf8055d.mp4')) ||
            'media/a036f9c6d0e9c64906f35c11dcf8055d.mp4';
          const pr0 = im.parentElement;
          if (getComputedStyle(pr0).position === 'static') pr0.style.position = 'relative';
          vv.style.cssText =
            'position:absolute;left:' +
            im.offsetLeft +
            'px;top:' +
            im.offsetTop +
            'px;width:' +
            im.offsetWidth +
            'px;height:' +
            im.offsetHeight +
            'px;object-fit:cover;pointer-events:none;border-radius:inherit';
          pr0.appendChild(vv);
        }
        if (vv) {
          if (!on) vv.remove();
          else if (vv.paused) {
            const pr = vv.play();
            if (pr && pr.catch) pr.catch(() => {});
          }
        }
      });
      const SRCS = ['Keystone-ATS', 'AFP', 'Reuters', 'Keystone / AP'];
      const srcOf = (k) =>
        SRCS[
          String(k)
            .split('')
            .reduce((a, c) => a + c.charCodeAt(0), 0) % SRCS.length
        ];
      document.querySelectorAll('.lt-mont[data-rg]').forEach((m) => {
        if (m.querySelector(':scope > .lt-vtag, :scope > .lt-credit')) return;
        const sm = m.offsetWidth < 160;
        const CRD = {
          'media/0fec980eba0f140d4707d412e25aee11.mp4': 'RTS',
          'media/9bf0979a80e196ab75ed550888c8a94d.mp4': 'LCP',
        };
        if (!sm)
          m.insertAdjacentHTML(
            'beforeend',
            '<span class="lt-credit">Vidéo : ' +
              (CRD[m.getAttribute('data-gv')] || srcOf((m.parentElement && m.parentElement.textContent) || 'x')) +
              '</span>',
          );
        m.insertAdjacentHTML(
          'beforeend',
          '<button type="button" class="lt-vtag lt-vplay' +
            (sm ? ' lt-sm' : '') +
            '" aria-label="Lire la vidéo"><svg class="lt-ic-play" width="' +
            (sm ? 8 : 10) +
            '" height="' +
            (sm ? 10 : 12) +
            '" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0l8 5-8 5z"></path></svg><svg class="lt-ic-pause" width="' +
            (sm ? 8 : 10) +
            '" height="' +
            (sm ? 10 : 12) +
            '" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0h3v10H0zM5 0h3v10H5z"></path></svg></button>',
        );
      });
      if (this.state.screen === 'home') this.measureKiev();
      document.querySelectorAll('.lt-gifbox').forEach((b) => {
        if (b.querySelector(':scope > .lt-vtag, :scope > .lt-credit')) return;
        const h = b.closest('[data-gif]');
        const v = h && this.d().VB.__all[h.getAttribute('data-gif')];
        if (!v || !v.dur) return;
        const sm = /122px/.test(b.getAttribute('style') || '');
        if (!sm)
          b.insertAdjacentHTML(
            'beforeend',
            '<span class="lt-credit">Vidéo : ' + (v.credit || srcOf(v.key)) + '</span>',
          );
        b.insertAdjacentHTML(
          'beforeend',
          '<button type="button" class="lt-vtag lt-vplay' +
            (sm ? ' lt-sm' : '') +
            '" aria-label="Lire la vidéo"><svg class="lt-ic-play" width="' +
            (sm ? 8 : 10) +
            '" height="' +
            (sm ? 10 : 12) +
            '" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0l8 5-8 5z"></path></svg><svg class="lt-ic-pause" width="' +
            (sm ? 8 : 10) +
            '" height="' +
            (sm ? 10 : 12) +
            '" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true"><path d="M0 0h3v10H0zM5 0h3v10H5z"></path></svg></button>',
        );
      });
      document.querySelectorAll('[data-artroot] figure > div').forEach((b) => {
        if (
          b.classList.contains('lt-vid') ||
          !b.querySelector(':scope > .lt-mont') ||
          b.querySelector(':scope > .lt-mont.lt-fx-still') ||
          /122px/.test(b.getAttribute('style') || '')
        )
          return;
        b.classList.add('lt-vid');
        VideoPrototype.vChrome(b);
      });
    }, 400);
    this.gifOver = (im, fx) => {
      if (!im || im.getAttribute('data-gifdone')) return;
      const par = im.parentElement;
      if (!par || !im.offsetWidth) return;
      im.setAttribute('data-gifdone', '1');
      if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      par.style.overflow = 'hidden';
      const m = document.createElement('div');
      m.className = 'lt-mont lt-vid ' + (fx || 'lt-fx-none');
      m.style.cssText =
        'position:absolute;left:' +
        im.offsetLeft +
        'px;top:' +
        im.offsetTop +
        'px;width:' +
        im.offsetWidth +
        'px;height:' +
        im.offsetHeight +
        'px;pointer-events:none';
      ['lt-m1', 'lt-m2', 'lt-m3'].forEach((c) => {
        const x = document.createElement('img');
        x.src = im.src;
        x.className = c;
        x.alt = '';
        m.appendChild(x);
      });
      VideoPrototype.vChrome(m);
      par.appendChild(m);
    };
    this.artGifT = setInterval(() => {
      if (!this.ltActive) return;
      const root = document.querySelector('[data-artroot]');
      if (!root) return;
      root.querySelectorAll('video[data-artv]').forEach((v) => {
        v.muted = true;
        if (v.paused) {
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
      });
      [
        ['b395bac1bfc10e3726d8608a683e4e29', 'lt-fx-sun'],
        ['b1e939d80df68ceb26630ec945c6888d', 'lt-fx-none'],
        ['c0dd326f944dbbec919b180ea119066e', 'lt-fx-rain'],
      ].forEach(([id, fx]) => {
        root.querySelectorAll('img[src$="' + id + '"]').forEach((im) => {
          if (!im.closest('.lt-mont')) this.gifOver(im, fx);
        });
      });
    }, 700);
    this.gifT = setInterval(() => {
      if (!this.ltActive) return;
      document.querySelectorAll('video[data-gifv]').forEach((v) => {
        if (!v.muted) v.muted = true;
        if (v.paused) {
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
      });
    }, 800);
    this.runGo = (v) => {
      if (!v) return;
      const [k, t] = String(v).split('|');
      if (Date.now() - (+t || 0) > 15000) return;
      try {
        localStorage.removeItem('ltGo');
      } catch (err) {
        /* ignore */
      }
      if (!this.menuFns) this.renderVals();
      const fn = this.menuFns && this.menuFns[k];
      if (fn) fn();
    };
    window.__ltRunGo = (k) => this.runGo(k + '|' + Date.now());
    this.onStorage = (ev) => {
      if (ev.key === 'ltGo' && ev.newValue) this.runGo(ev.newValue);
    };
    window.addEventListener('storage', this.onStorage);
    setTimeout(() => {
      try {
        this.runGo(localStorage.getItem('ltGo'));
      } catch (err) {
        /* ignore */
      }
    }, 300);
    this.onLoad = () => this.measureKiev();
    document.addEventListener('load', this.onLoad, true);
    window.addEventListener('resize', this.onLoad);
    this.onScrollAny = () => {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => {
        this.raf = 0;
        this.measureKiev();
      });
    };
    document.addEventListener('scroll', this.onScrollAny, true);
    this.mo = new MutationObserver(() => {
      if (this.moRaf) return;
      this.moRaf = requestAnimationFrame(() => {
        this.moRaf = 0;
        run(document.body);
      });
    });
    this.mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src', 'style'],
    });
  }
  componentWillUnmount() {
    window.removeEventListener('click', this.onVidClick, true);
    clearInterval(this.vidT);
    clearInterval(this.artGifT);
    clearInterval(this.gifT);
    window.removeEventListener('pointerdown', this.dsDown, true);
    window.removeEventListener('pointermove', this.dsMove, true);
    window.removeEventListener('pointerup', this.dsUp, true);
    clearInterval(this.timer);
    clearInterval(this.adTimer);
    if (this.mo) this.mo.disconnect();
    document.removeEventListener('load', this.onLoad, true);
    window.removeEventListener('resize', this.onLoad);
    document.removeEventListener('scroll', this.onScrollAny, true);
    document.removeEventListener('error', this.onImgErr, true);
    document.removeEventListener('click', this.onCardClick);
    clearInterval(this.progT);
    document.removeEventListener('pointerdown', this.gDown, true);
    document.removeEventListener('pointermove', this.gMove, true);
    document.removeEventListener('pointerup', this.gUp, true);
  }

  go(patch) {
    this.setState(Object.assign({}, patch));
  }
  measureKiev() {
    if (this.ltActive === false) return;
    const feed = this.feedRef.current;
    if (!feed) {
      if (this.state.ov) this.setState({ ov: null });
      return;
    }
    const sc = feed.parentElement;
    const fr = feed.getBoundingClientRect();
    const sr = sc.getBoundingClientRect();
    const k = fr.width / (feed.offsetWidth || fr.width) || 1;
    [
      ['sugg-societes-chocs.jpg', 'media/9bf0979a80e196ab75ed550888c8a94d.mp4'],
      ['mostread-permis.jpg', 'media/0fec980eba0f140d4707d412e25aee11.mp4'],
    ].forEach(([f, gv]) => {
      const im = feed.querySelector('img[src$="' + f + '"]');
      if (!im || im.getAttribute('data-railgif')) return;
      im.setAttribute('data-railgif', f);
      const par = im.parentElement;
      if (!par) return;
      par.style.position = par.style.position || 'relative';
      par.style.overflow = 'hidden';
      const m = document.createElement('div');
      m.className = 'lt-mont lt-fx-none';
      m.setAttribute('data-rg', '1');
      if (gv) m.setAttribute('data-gv', gv);
      m.style.cssText =
        'position:absolute;left:' +
        im.offsetLeft +
        'px;top:' +
        im.offsetTop +
        'px;width:' +
        im.offsetWidth +
        'px;height:' +
        im.offsetHeight +
        'px;pointer-events:none;z-index:0';
      ['lt-m1', 'lt-m2', 'lt-m3'].forEach((c) => {
        const x = document.createElement('img');
        x.src = (gv && VideoPrototype.POSTER[gv]) || im.src;
        x.className = c;
        x.alt = '';
        m.appendChild(x);
      });
      par.insertBefore(m, im.nextSibling);
    });
    const T = []; // top video card is now the DS VideoCard: no legacy overlay
    const ov = {};
    T.forEach(([key, sel]) => {
      const img = feed.querySelector(sel);
      if (!img) return;
      let tgt = img;
      if (key === 'top2' || key.indexOf('cell_') === 0) {
        let c = img;
        while (c && c.parentElement && !(c.parentElement.style && c.parentElement.style.overflowX === 'auto'))
          c = c.parentElement;
        if (c && c.parentElement) tgt = c;
      }
      if (key === 'top2' && tgt !== img && tgt.offsetWidth) {
        const mh = Math.round(tgt.offsetWidth * 1.25) + 'px';
        if (tgt.style.minHeight !== mh) tgt.style.minHeight = mh;
      }
      const ir = tgt.getBoundingClientRect();
      if (!ir.width) return;
      const vw = Math.max(0, Math.min(ir.right, sr.right) - Math.max(ir.left, sr.left));
      const vh = Math.max(0, Math.min(ir.bottom, sr.bottom - 96 * k) - Math.max(ir.top, sr.top + 104 * k));
      ov[key] = {
        x: Math.round((ir.left - fr.left) / k),
        y: Math.round((ir.top - fr.top) / k),
        w: Math.round(ir.width / k),
        h: Math.round(ir.height / k),
        r: Math.round(((vw * vh) / (ir.width * ir.height)) * 10) / 10,
        src: img.src,
      };
    });
    const VBD = this.d().VB;
    const hvBox = feed.querySelector('[data-home-vids]');
    if (hvBox) {
      const tr = Array.prototype.slice
        .call(hvBox.querySelectorAll('div'))
        .find((d) => d.style && d.style.overflowX === 'auto');
      const trr = tr ? tr.getBoundingClientRect() : sr;
      Array.prototype.slice.call(tr ? tr.children : []).forEach((cell, i) => {
        const img = cell.querySelector('img');
        if (!img) return;
        const ir = img.getBoundingClientRect();
        if (ir.width < 60) return;
        const L = Math.max(sr.left, trr.left),
          R = Math.min(sr.right, trr.right);
        const vw = Math.max(0, Math.min(ir.right, R) - Math.max(ir.left, L));
        const vh = Math.max(0, Math.min(ir.bottom, sr.bottom - 96 * k) - Math.max(ir.top, sr.top + 104 * k));
        let r = Math.round(((vw * vh) / (ir.width * ir.height)) * 10) / 10;
        if (this.curDev() === 'desktop') {
          if (this.hvHover !== cell) return;
          r = 5;
        }
        if (r < 0.3) return;
        ov['v' + i] = {
          x: Math.round((ir.left - fr.left) / k),
          y: Math.round((ir.top - fr.top) / k),
          w: Math.round(ir.width / k),
          h: Math.round(ir.height / k),
          r: r + 0.01 * (10 - i),
          src: img.src,
          vi: i,
        };
      });
    }
    let act = null,
      best = 0.5;
    Object.keys(ov).forEach((key) => {
      if (ov[key] && ov[key].r > best) {
        best = ov[key].r;
        act = key;
      }
    });
    // Une seule vidéo à la fois : les grands médias d'appel animés concourent avec les autres ; les miniatures restent figées.
    const G = Array.prototype.slice.call(feed.querySelectorAll('.lt-gifbox, .lt-mont[data-rg]'));
    let gAct = -1;
    G.forEach((b, i) => {
      const ir = b.getBoundingClientRect();
      if (!ir.width) return;
      if (ir.width / k < 160) return;
      const vw = Math.max(0, Math.min(ir.right, sr.right) - Math.max(ir.left, sr.left));
      const vh = Math.max(0, Math.min(ir.bottom, sr.bottom - 96 * k) - Math.max(ir.top, sr.top + 104 * k));
      const r = (vw * vh) / (ir.width * ir.height) + (b.classList.contains('lt-snd') ? 2 : 0) + 0.001 * (50 - i);
      void r;
    });
    G.forEach((b, i) => {
      const ir = b.getBoundingClientRect();
      const small = ir.width && ir.width / k < 160;
      const fz = !b.classList.contains('lt-play');
      b.classList.toggle('lt-frozen', fz);
      b.classList.toggle('lt-small', !!small);
      if (fz) b.classList.remove('lt-snd');
    });
    ov.act = act;
    const sSet = (el, p, v) => {
      if (el && el.style[p] !== v) el.style[p] = v;
    };
    const aSet = (el, a, v) => {
      if (el && el.getAttribute(a) !== v) el.setAttribute(a, v);
    };
    const hvProg = (x, on) => {
      const m = x.closest('[data-hvmedia]');
      const pb = m && m.querySelector('[data-hvprog]');
      if (!pb) return;
      sSet(pb, 'opacity', on ? '1' : '0');
      m.classList.toggle('lt-hvplay', !!on);
      const snd = !!on && this.hvSnd === (x.getAttribute('data-hv') === 'top' ? 'top' : x.getAttribute('data-hv'));
      m.classList.toggle('lt-hvsnd', snd);
      const mb = m.querySelector('[data-hvmute]');
      aSet(mb, 'aria-label', snd ? 'Couper le son' : 'Activer le son');
      const f = pb.querySelector('[data-fill]');
      if (f && x.duration && !pb.classList.contains('lt-scrubbing'))
        sSet(f, 'width', ((x.currentTime / x.duration) * 100).toFixed(1) + '%');
    };
    {
      const hb = feed.querySelector('[data-home-vids]');
      const tr =
        hb &&
        Array.prototype.slice.call(hb.querySelectorAll('div')).find((d) => d.style && d.style.overflowX === 'auto');
      const th = hb && hb.querySelector('[data-hvthumb]');
      const lb = hb && hb.querySelector('[data-hvlabel]');
      if (tr && th) {
        const n = tr.children.length || 1;
        const max = tr.scrollWidth - tr.clientWidth;
        const p = max > 0 ? tr.scrollLeft / max : 0;
        const v = Math.min(1, Math.max(1 / n, tr.clientWidth / (tr.scrollWidth || 1)));
        sSet(th, 'width', (v * 100).toFixed(1) + '%');
        sSet(th, 'left', ((1 - v) * p * 100).toFixed(1) + '%');
        const lt = Math.min(n, Math.round(p * (n - 1)) + 1) + ' / ' + n;
        if (lb && lb.textContent !== lt) lb.textContent = lt;
      }
    }
    {
      const tvv = feed.querySelector('video[data-hv="top"]');
      if (tvv) {
        const on = act === 'top2' || (!!this.state.multi && this.mVis(tvv, sr));
        hvProg(tvv, on);
        tvv.muted = !(on && this.hvSnd === 'top');
        if (on && tvv.paused) {
          const pr = tvv.play();
          if (pr && pr.catch) pr.catch(() => {});
        }
        if (!on && !tvv.paused) tvv.pause();
      }
    }
    Array.prototype.slice.call(feed.querySelectorAll('[data-vid^="vb_"], [data-home-vids]')).forEach((box) => {
      if (box.hasAttribute('data-home-vids')) {
        Array.prototype.slice.call(box.querySelectorAll('video[data-hv]')).forEach((x) => {
          const on = act === 'v' + x.getAttribute('data-hv') || (!!this.state.multi && this.mVis(x, sr));
          hvProg(x, on);
          x.muted = !(on && this.hvSnd === x.getAttribute('data-hv'));
          if (on && x.paused) {
            const pr = x.play();
            if (pr && pr.catch) pr.catch(() => {});
          }
          if (!on && !x.paused) x.pause();
        });
        return;
      }
      const key = box.getAttribute('data-vid');
      const img = box.querySelector('img');
      if (img) img.classList.toggle('lt-vcplay', act === key);
    });
    {
      const multi = !!this.state.multi && this.state.screen === 'home';
      Array.prototype.slice.call(feed.querySelectorAll('.lt-gifbox, .lt-mont[data-rg]')).forEach((box) => {
        if (box.getAttribute('data-upause') === '1') return;
        const mine = box.getAttribute('data-mloop') === '1';
        const want = multi && this.mVis(box, sr);
        if (want && !mine && !box.classList.contains('lt-play')) {
          const h = box.closest('[data-gif]');
          const it = h && this.d().VB.__all[h.getAttribute('data-gif')];
          const src = box.getAttribute('data-gv') || (it && it.gif);
          if (!src) {
            box.setAttribute('data-mloop', '1');
            box.classList.add('lt-play');
            box.classList.remove('lt-frozen');
            return;
          }
          box.setAttribute('data-mloop', '1');
          box.classList.add('lt-play');
          box.classList.remove('lt-frozen');
          const v = document.createElement('video');
          v.setAttribute('data-tvid', '1');
          v.setAttribute('data-mv', '1');
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.autoplay = true;
          v.src = (window.__ltRes && window.__ltRes(src)) || src;
          if (VideoPrototype.POSTER[src])
            v.poster = (window.__ltRes && window.__ltRes(VideoPrototype.POSTER[src])) || VideoPrototype.POSTER[src];
          v.style.cssText =
            'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;pointer-events:none';
          box.insertBefore(v, box.querySelector(':scope > .lt-vplay'));
          const pr = v.play();
          if (pr && pr.catch) pr.catch(() => {});
        } else if (!want && mine) {
          box.removeAttribute('data-mloop');
          box.classList.remove('lt-play');
          box.classList.add('lt-frozen');
          const v = box.querySelector(':scope > video[data-mv]');
          if (v) v.remove();
        }
      });
    }
    const js = JSON.stringify(ov);
    if (js !== this.ovJs) {
      this.ovJs = js;
      this.setState({ ov });
    }
  }
  mVis(el, sr) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const vw = Math.max(0, Math.min(r.right, sr.right) - Math.max(r.left, sr.left));
    const vh = Math.max(0, Math.min(r.bottom, sr.bottom) - Math.max(r.top, sr.top));
    return (vw * vh) / (r.width * r.height) > 0.25;
  }
  openReader(idx, fromTab, list, keepOrient) {
    const fromCat = list === 'page';
    setTimeout(() => {
      this.watched();
      this.syncOrientFormat();
      this.deskDefaultFormat();
    }, 0);
    this.go({
      rBack: false,
      artIn: false,
      screen: 'reader',
      list: 'page',
      lead: fromCat ? null : idx,
      idx: fromCat ? idx : 0,
      sheet: false,
      fromTab: !!fromTab,
      closing: false,
      readerFrom: this.state.screen === 'reader' ? this.state.readerFrom : this.state.screen,
    });
    if (fromCat) {
      const { CATS } = this.d();
      const cat = CATS.find((c) => c.id === (this.state.cat || 'latest')) || CATS[0];
      const it = cat.items[idx];
      if (it && !it.clipV && it.clipH)
        this.setState(
          Object.assign(
            { screen: 'horiz', hzIn: false, hzCtrl: false, hzDir: null },
            this.curDev() === 'phone' && !keepOrient ? { landscape: true } : {},
          ),
        );
    }
  }
  // En continu: bring the video playing now into view in the list
  railToCurrent(smooth) {
    requestAnimationFrame(() =>
      document.querySelectorAll('.lt-railsc').forEach((sc) => {
        const el = sc.querySelector('[aria-current="true"]');
        if (!el) return;
        const r = el.getBoundingClientRect(),
          c = sc.getBoundingClientRect();
        const top = sc.scrollTop + (r.top - c.top) - (c.height - r.height) / 2;
        if (smooth) sc.scrollTo({ top, behavior: 'smooth' });
        else sc.scrollTop = top;
      }),
    );
  }
  switchDev(d, chan) {
    if (d === this.curDev() && chan === this.state.chan) return;
    const ch = d !== this.curDev();
    const st = this.state;
    this.setDev(d); // keep the screen the person is on; only the push demo differs (a notification on the desktop home, a lock screen on phone/tablet)
    const keep = !ch
      ? {}
      : d === 'desktop'
        ? st.screen === 'push'
          ? { screen: 'home', deskPush: Date.now() }
          : {}
        : st.deskPush && st.screen === 'home'
          ? { screen: 'push', pushOS: st.pushOS || 'ios', pushExp: false, deskPush: null }
          : { deskPush: null };
    this.setState(
      Object.assign({ chan }, ch ? Object.assign({ landscape: false, fs: false, searching: false }, keep) : {}),
      () => {
        this.fitRoot && this.fitRoot();
        requestAnimationFrame(() => this.fitRoot && this.fitRoot());
      },
    );
  }
  openVideoPage() {
    this.setState({ vidSeen: true });
    if (this.curDev() === 'desktop') {
      this.setState({ cat: 'latest' });
      this.state.cat = 'latest';
      return this.openMosaic();
    }
    this.setState({ cat: 'latest' });
    this.state.cat = 'latest';
    this.openReader(0, true, 'page');
  }
  openMosaic() {
    this.go({ vidSeen: true, screen: 'mosaic', mosIn: true, cat: this.state.cat || 'latest', closing: false });
  }
  openRevue() {
    clearTimeout(this.revT);
    this.setState(
      {
        revFrom: this.state.screen === 'revue' ? this.state.revFrom || 'home' : this.state.screen,
        screen: 'revue',
        revI: 0,
      },
      () => this.revSchedule(),
    );
  }
  revSchedule() {
    clearTimeout(this.revT);
    this.revT = setTimeout(() => {
      if (this.state.screen !== 'revue') return;
      const n = 5;
      if (this.state.revI < n - 1) {
        this.setState({ revI: this.state.revI + 1 });
        this.revSchedule();
      }
    }, 6000);
  }
  revGo(d) {
    const n = 5;
    const k = Math.max(0, Math.min(n - 1, (this.state.revI || 0) + d));
    if (k !== this.state.revI) {
      this.setState({ revI: k });
      this.revSchedule();
    } else if (d > 0) this.closeRevue();
  }
  closeRevue() {
    clearTimeout(this.revT);
    const back = this.state.revFrom || 'home';
    this.go({ screen: back === 'revue' ? 'home' : back });
  }
  toVideo() {
    this.setState({ screen: 'horiz', hzCtrl: false, hzDir: null, hzIn: true });
  }
  openArticle(data) {
    if (data && data.title && data.gif === undefined) {
      const all = this.d().VB.__all;
      const hit = Object.keys(all)
        .map((k) => all[k])
        .find((v) => v.gif && v.title === data.title);
      if (hit) data = Object.assign({}, data, { gif: hit.gif });
    }
    if (data && data.title && !data.blocks) {
      const r = this.realArt(data.title);
      if (r) data = Object.assign({}, data, r, { rub: data.rub || r.rub });
    }
    const sc = this.state.screen;
    const vid = ['reader', 'horiz', 'long', 'revue'].indexOf(sc) >= 0;
    this.setState({
      artData: data || null,
      artFrom: vid ? { screen: sc, landscape: !!this.state.landscape, revI: this.state.revI || 0 } : null,
      landscape: vid ? false : this.state.landscape,
      screen: 'article',
      artClosing: false,
      artIn: true,
    });
  }
  closeArticle() {
    this.setState({ artClosing: true });
    clearTimeout(this.artT);
    const af = this.state.artFrom;
    this.artT = setTimeout(() => {
      this.go(
        af
          ? {
              screen: af.screen,
              landscape: af.landscape,
              artFrom: null,
              artClosing: false,
              rBack: true,
              revI: af.screen === 'revue' ? af.revI : this.state.revI,
            }
          : { screen: 'home', artClosing: false },
      );
      if (af && af.screen === 'revue') this.revSchedule();
    }, 280);
  }
  closeReader() {
    if (this.state.screen === 'horiz' && this.state.readerFrom === 'article')
      return this.go({ screen: 'article', artIn: false, closing: false, hzIn: false });
    if (this.state.screen !== 'reader' || this.state.closing)
      return this.go({ screen: this.state.readerFrom === 'mosaic' ? 'mosaic' : 'home', active: 'une', closing: false });
    this.setState({ closing: true });
    clearTimeout(this.closeT);
    const back =
      this.state.readerFrom === 'article' ? 'article' : this.state.readerFrom === 'mosaic' ? 'mosaic' : 'home';
    this.closeT = setTimeout(() => this.go({ screen: back, active: 'une', closing: false }), 300);
  }

  // Articles réels du Temps (archive), affichés à l’ouverture d’un article depuis la Une.
  // Première image de chaque clip : affichée avant que la vidéo ne démarre, pour ne jamais montrer une ancienne vignette.
  static POSTER = {
    'media/1eab0d4e5f7fb33f4fa5611c48a12236.mp4': 'media/bc74965110d55061e315a790b757f2cc.jpg',
    'media/52a5b1f742a11be626a6cdbf303ffaeb.mp4': 'media/d66f31c73e6a5439e5d45fe893ee93a6.jpg',
    'media/084ad9125c7523538db525df0fbb085a.mp4': 'media/8b2250cdccff067face41c73a0afb692.jpg',
    'media/58fd6e4e648a1b82d6094b594cb03281.mp4': 'media/6ca463e6225febbec89365468349536a.jpg',
    'media/ebafbe57cb953c237d873f3f5ba5d837.mp4': 'media/c6816f0e25213e1462707b8dac31bb63.jpg',
    'media/5658ed8850bc53e29e0639e91f673bd5.mp4': 'media/b26e95fed86b978b4c710b62cedc4075.jpg',
    'media/c418b817164bc34b07eb2179f2a83c73.mp4': 'media/5c63bc0e80048547cf430088b1dc0fb8.jpg',
    'media/38ecd6498be5d4fce272f878fb0bb06f.mp4': 'media/7a9b67d23a8b07a2f68a961aba28fbe8.jpg',
    'media/fc1e99f07e480acf21b1b77e246c664a.mp4': 'media/47aa2d017cd57044fabfb87be50d4243.jpg',
    'media/b41f1f60da5e5824830865e592296d5e.mp4': 'media/ff9ba5275d9e5fff89c38e01a1b0543f.jpg',
    'media/e248e9fb9da95a843f57332267c2894c.mp4': 'media/aff82b0f123bb97b7ca77e22957b7c6e.jpg',
    'media/1b26591ff6fe2cc30cca1069ff35faa0.mp4': 'media/3669cc0e51ee9db7262eeb2d5530af97.jpg',
    'media/2508c2eee19bd40f5317810c134d4290.mp4': 'media/886bf10dd12fe5f6604ba533bc91878a.jpg',
    'media/4b0b0ec440857321e354f3c98ae56e31.mp4': 'media/3004a394d756800bf07e0a8a637abc4a.jpg',
    'media/faa9080780a3688687ccd0c805ec63c5.mp4': 'media/9ed76579056ec67d4905ede1a3f29abd.jpg',
    'media/5d26827b9fe81c2ce844fba139a0748e.mp4': 'media/08b00ee23c63d12318e0e47d8f05c5e6.jpg',
    'media/2d8d1060662ea4507b80827a62d15891.mp4': 'media/07706eb5c4fa3c05a9a2c0446da03b30.jpg',
    'media/7717197e86a7fe14a34f6401a5aa86fe.mp4': 'media/9e7c93a8a3c14d5f934e0992750509b7.jpg',
    'media/384335f81efa7c05b8e4fa7b869f5280.mp4': 'media/3e9a02a919b0d50b058651b49d32c2f7.jpg',
    'media/cd7c07894cf316056aa26a55033ef34a.mp4': 'media/d3644d0268b580100617c3290a65eb20.jpg',
    'media/2377f9d99321b60e75be1943416ee89e.mp4': 'media/c9f4760803dcab2fe22adefbb3b9f14d.jpg',
    'media/93f459e64b760f74e673f920f0445152.mp4': 'media/7bdc79df979bab951333a09e27d3259f.jpg',
    'media/9bf0979a80e196ab75ed550888c8a94d.mp4': 'media/acfc00495fb9a33d396677cf735e6349.jpg',
    'media/0fec980eba0f140d4707d412e25aee11.mp4': 'media/5f894c3f2fb9654d97cc50b4cac790ab.jpg',
  };
  // Navigation personnalisable (DS NavCustomizer) : rubriques du menu du haut, raccourcis du menu du bas.
  // Mode test utilisateur : écran de démarrage, écran d’accueil du téléphone, retour avec 0, 1 ou 2 nouvelles vidéos, panneau animateur.
  // Cadence de retour → ce qu’on dit au retour et le nombre de nouvelles vidéos (4 vidéos publiées par semaine).
  awayWhen() {
    const c = VideoPrototype.CAD[+(this.state.tCfg || {}).cadI || 0] || ['', '« Plus tard… »'];
    const w = c[1].replace(/[«»…]/g, '').trim();
    return w.charAt(0).toLowerCase() + w.slice(1);
  }
  static CAD = [
    ['Plusieurs fois par jour', '« Quelques heures plus tard… »', 0],
    ['1 fois par jour', '« Le lendemain… »', 1],
    ['3 fois par semaine', '« Deux jours plus tard… »', 1],
    ['2 fois par semaine', '« Trois jours plus tard… »', 2],
    ['1 fois par semaine', '« Une semaine plus tard… »', 4],
    ['Quelques fois par mois', '« Dix jours plus tard… »', 6],
  ];
  quitTest() {
    clearTimeout(this.notifT);
    this.setState({
      testMode: false,
      startScr: false,
      facOpen: false,
      homeScr: false,
      homeNotif: false,
      webAway: false,
      tAway: false,
      tApplied: false,
      hideNew: 0,
      vidNew: undefined,
      vidSeen: false,
      screen: 'home',
      active: 'une',
    });
  }
  restartTest() {
    clearTimeout(this.notifT);
    this.setState({
      testMode: true,
      startScr: true,
      facOpen: false,
      homeScr: false,
      homeNotif: false,
      webAway: false,
      tAway: false,
      tApplied: false,
      sheet: false,
      fs: false,
      searching: false,
      navOpen: false,
      accOpen: false,
    });
  }
  enterTest() {
    this.setState({ testMode: true, startScr: true, homeScr: false, facOpen: false });
  }
  setTCfg(key, v) {
    const t = Object.assign({}, this.state.tCfg, { [key]: v });
    if (key === 'cadI') t.nNew = String(VideoPrototype.CAD[v] ? VideoPrototype.CAD[v][2] : 0);
    if (t.dev === 'desktop') t.chan = 'web';
    if (!(t.chan === 'app' && t.dev !== 'desktop')) t.notif = 'off';
    this.setState({ tCfg: t });
    if (key === 'dev' || key === 'chan') this.switchDev(t.dev, t.chan);
  }
  retPatch() {
    return { hideNew: 0, tApplied: true, vidSeen: !((this.state.vidNew || 0) > 0) };
  }
  startTest() {
    const t = this.state.tCfg;
    const n = +t.nNew || 0;
    const app = t.chan === 'app' && t.dev !== 'desktop';
    clearTimeout(this.notifT);
    this.setState({
      startScr: false,
      hideNew: n,
      vidNew: n,
      vidSeen: true,
      tAway: false,
      tApplied: false,
      navRub: null,
      navSc: null,
      navOpen: false,
      accOpen: false,
      facOpen: false,
      landscape: false,
      pushOS: 'ios',
      pushExp: false,
      pushIos: 'video',
      searching: false,
      iosTab: 0,
      sheet: false,
      fs: false,
      deskPush: null,
    });
    if (app) {
      this.setState({ screen: 'push', homeScr: true, homeNotif: false });
      if (t.notif === 'on') this.notifT = setTimeout(() => this.setState({ homeNotif: true }), 3000);
    } else this.setState({ screen: 'home', active: 'une', homeScr: false, homeNotif: false });
  }
  leaveApp() {
    if (this.state.tApplied) return;
    const t = this.state.tCfg || {};
    if (t.chan === 'app' && t.dev !== 'desktop') this.goPhoneHome();
    else
      this.setState({
        webAway: true,
        tAway: true,
        sheet: false,
        fs: false,
        searching: false,
        navOpen: false,
        accOpen: false,
      });
  }
  goPhoneHome() {
    clearTimeout(this.notifT);
    this.setState({
      screen: 'push',
      homeScr: true,
      homeNotif: false,
      pushOS: 'ios',
      pushExp: false,
      tAway: true,
      landscape: false,
      sheet: false,
      fs: false,
      searching: false,
      navOpen: false,
      accOpen: false,
    });
  }
  openFromHome() {
    const s = this.state;
    const ap = s.tAway && !s.tApplied;
    this.setState(
      Object.assign(
        {
          homeScr: false,
          homeNotif: false,
          webAway: false,
          screen: 'home',
          active: 'une',
          iosTab: 0,
          searching: false,
        },
        ap ? this.retPatch() : {},
      ),
    );
  }
  sendNotif() {
    this.goPhoneHome();
    this.setState({ facOpen: false });
    this.notifT = setTimeout(() => this.setState({ homeNotif: true }), 2000);
  }
  // Le cadre suit la fenêtre : après chaque rendu (rotation, changement d’appareil, mode test), on recalcule le zoom et la taille si besoin.
  componentDidUpdate() {
    {
      const s = this.state;
      const sig = [!!s.landscape, s.screen, s.idx, s.lead, s.cat].join('|');
      if (this._orSig !== sig) {
        const was = this._orSig;
        this._orSig = sig;
        if (was !== undefined) this.syncOrientFormat();
      }
    }
    const r = document.querySelector('[data-ltroot]');
    if (!r) return;
    const w = +r.getAttribute('data-w') || 1180,
      h = +r.getAttribute('data-h') || 960;
    const z = Math.min(1, window.innerWidth / w, window.innerHeight / h);
    const v = z < 0.999 ? String(Math.floor(z * 1000) / 1000) : '';
    if (r.style.zoom !== v) r.style.zoom = v;
    const W = Math.max(w, Math.floor(window.innerWidth / z)) + 'px',
      H = Math.max(h, Math.floor(window.innerHeight / z)) + 'px';
    if (r.style.width !== W) r.style.width = W;
    if (r.style.height !== H) r.style.height = H;
  }
  // Vidéos de même durée en vertical et en horizontal : le format suit l’orientation du téléphone
  static isSameLen(v) {
    if (!v) return false;
    if (v.sameLen) return true;
    if (['india', 'muse', 'pogo'].indexOf(v.key) >= 0) return true;
    const t = String(v.title || '').toLowerCase();
    return /estonie|meta se lance|pok[eé]mon go/.test(t);
  }
  deskDefaultFormat() {
    if (this.curDev() !== 'desktop') return;
    const s = this.state;
    const v = this.curVid();
    if (!v || !v.clipH || !v.clipV || !VideoPrototype.isSameLen(v) || s.screen !== 'reader') return;
    this.setState({ screen: 'horiz', hzIn: false, hzCtrl: false, hzDir: null, adShow: null }, () => this.watched());
  }
  curVid() {
    const s = this.state;
    const { VIDEOS, CATS } = this.d();
    const CAT = CATS.find((c) => c.id === s.cat) || CATS[0];
    const L = (
      s.lead === -1 && s.leadItem ? [s.leadItem] : s.lead != null && s.lead >= 0 ? [VIDEOS[s.lead]] : []
    ).concat(CAT.items);
    return L[s.idx] || L[0];
  }
  syncOrientFormat() {
    if (this.curDev() === 'desktop') return;
    const s = this.state;
    const v = this.curVid();
    if (!v || !v.sameLen) return;
    if (s.landscape && s.screen === 'reader' && v.clipH)
      this.setState({ screen: 'horiz', hzIn: false, hzCtrl: false, hzDir: null, adShow: null }, () => this.watched());
    else if (!s.landscape && s.screen === 'horiz' && v.clipV)
      this.setState({ screen: 'reader', rBack: true, adShow: null });
  }
  navRubrics() {
    const NS = window.LeTempsDesignSystem_96fa2c || {};
    return this.state.navRub || NS.NAV_RUBRICS || [];
  }
  navShortcuts() {
    const NS = window.LeTempsDesignSystem_96fa2c || {};
    return (
      this.state.navSc ||
      NS.NAV_SHORTCUTS || [
        { id: 'contenus', label: 'Mes contenus', icon: 'Save', checked: true },
        { id: 'epaper', label: 'E-Paper', icon: 'EPaper', checked: true },
      ]
    );
  }
  navTabs() {
    return [{ label: 'À la Une' }, { label: 'En continu' }].concat(
      this.navRubrics()
        .filter((r) => r.checked)
        .map((r) => {
          const s = this.state,
            n = s.vidNew === undefined ? 3 : s.vidNew;
          return r.label === 'Vidéos' && !s.vidSeen && n > 0 ? { label: r.label, badge: n } : { label: r.label };
        }),
    );
  }
  navBottom() {
    return [{ id: 'alaune', label: 'À la Une', icon: 'Home' }].concat(
      this.navShortcuts()
        .filter((x) => x.checked)
        .map((x) => ({ id: x.id, label: x.label, icon: x.icon })),
    );
  }
  vidTab() {
    return this.navBottom().findIndex((t) => t.id === 'videos');
  }
  static realKey(t) {
    return String(t || '')
      .toLowerCase()
      .replace(/’/g, "'")
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '');
  }
  realArt(title) {
    const D =
      VideoPrototype.REAL ||
      (VideoPrototype.REAL = {
        a: {
          543221: {
            id: 543221,
            title: 'A la source de spectaculaires pénuries en Crimée, l’utilisation tactique des drones par l’Ukraine',
            chapo:
              'A la guerre, il y a des choses qu’on anticipe et il y a des surprises. Ainsi, la campagne de frappes ukrainiennes dans la grande profondeur russe était anticipée. Les missiles Flamingo avaient été présentés en août 2025 et l’Ukraine demandait de longue date la possibilité de répondre aux frappes russes dans sa profondeur. Plus surprenante a été la campagne ukrainienne de Battlefield Air Interdiction (BAI), interdiction aérienne du champ de bataille qui s’est développée depuis avril 2026. Il s’agit d’un mode d’action aérien intermédiaire, entre le soutien rapproché au combat sur la ligne de front et les frappes stratégiques.',
            authors: [{ name: 'Stéphane Audrand', initials: 'SA' }],
            location: '',
            published: 'Publié le 23 septembre 2026 à 16:29',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Chroniques',
            partner: false,
            url: 'https://www.letemps.ch/article/a-la-source-de-spectaculaires-penuries-en-crimee-l-utilisation-tactique-des-drones-par-l-ukraine',
            blocks: [
              {
                isP: true,
                text: 'La BAI commence à la fin de la Première Guerre mondiale, avec la disponibilité en nombre croissant d’appareils de bombardement. L’idée est de frapper les arrières du dispositif militaire adverse. Dépôts et ateliers logistiques, postes de commandement avancés, positions d’artillerie, concentrations de troupes, unités en mouvement… Tout ce qui peut entraver l’adversaire et l’empêcher d’alimenter le front. Entre les deux guerres, ce mode d’action évolua de manière hétérogène. En Union soviétique, les théoriciens de l’art opératif en firent un aspect important de l’action dans la profondeur. La Luftwaffe en fera un usage abondant après 1939, avec des appareils spécialisés mais vulnérables. Mais ce furent les Anglo-Saxons, après 1943, qui obtinrent les meilleurs résultats, notamment par la supériorité de leurs chasseurs-bombardiers et bombardiers légers. Les mouvements et la logistique de l’armée allemande pendant et après l’été 1944 seront ainsi considérablement entravés.',
              },
              { isLire: true, text: 'La Pologne se prépare à une escalade des provocations russes à l’automne' },
              {
                isP: true,
                text: 'Jusqu’en 2026, la BAI était l’affaire d’aéronefs pilotés. En effet, elle concerne des cibles qui sont souvent mobiles comme des convois ou des groupes de véhicules de combat. Cela suppose un pilotage dynamique, réactif, capable d’identifier des cibles aléatoires dans une zone d’action générale. De gros drones MALE comme le Bayraktar TB2 pouvaient s’en charger aussi, mais uniquement dans des environnements permissifs, sans défenses aériennes. Les drones radiocommandés savaient frapper à courte portée des cibles mobiles, guidés par un opérateur, dans la zone des 20 km. Les missiles de croisière et les drones lourds savaient engager des cibles fixes, sur la base de coordonnées géographiques. Mais on ne disposait d’aucun moyen «dronisé» bon marché pour faire de la BAI au-delà de 50 km, jusqu’à ce que l’Ukraine dévoile une nouvelle génération de drones, dont le Hornet. Conçu aux Etats-Unis en partenariat avec les Ukrainiens, l’engin de 2 mètres peut emmener à 200 km/h une charge de 5 kg à plus de 100 km. Des performances modestes, mais qui suffisent à frapper des camions, loin du front, pour une somme très réduite (moins de 10 000 dollars). Les Ukrainiens sont discrets sur son fonctionnement, mais il semble qu’il associe pilotage radioguidé multifréquence, relais de guidage (par d’autres drones) et modules d’intelligence artificielle, à la fois pour gérer le brouillage et pour l’identification et la frappe des cibles.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'C’est cette campagne de BAI qui a entraîné les spectaculaires pénuries de carburant et de biens de consommation en Crimée. Au-delà de l’impact politique s’agissant du ravitaillement des populations, c’est toute la logistique de l’armée russe sur le flanc sud qui a été gênée, des centaines de véhicules détruits ou endommagés, leur chargement perdu. Ce succès ukrainien inattendu a contribué à l’échec relatif des offensives russes d’été, tout en compliquant la situation de la Crimée, qui de centre de gravité clé est passée au rang de passif stratégique.',
              },
              {
                isP: true,
                text: 'Des parades russes sont néanmoins en cours, autour du brouillage, de la pose de filets, de la dispersion des flux et du déploiement d’unités d’autodéfense sur les axes logistiques. Le cycle d’adaptation continue et, passé les moments de surprise, les avantages ont souvent des rendements décroissants qu’il faut alimenter en recherchant de nouvelles ruptures. Il restera néanmoins un acquis: en 2026, on n’a plus forcément besoin d’aéronefs pilotés pour faire de la BAI.',
              },
              {
                isLire: true,
                text: 'Les sites européens produisant des armes à destination de l’Ukraine sont des «cibles légitimes», selon Vladimir Poutine',
              },
            ],
          },
          549768: {
            id: 549768,
            title: 'L’IA bouleverse les marchés: comment construire un portefeuille réellement diversifié?',
            chapo:
              '• L’IA s’impose comme un moteur majeur des marchés financiers. Les entreprises de semi-conducteurs devraient générer 60% de la croissance des bénéfices aux Etats-Unis en 2027. Cette dynamique s’étend également aux obligations, aux marchés privés et aux infrastructures.',
            authors: [{ name: 'Valentin Bissat', initials: 'VB' }],
            location: '',
            published: 'Publié le 10 décembre 2026 à 05:00',
            modified: '',
            readTime: '6 min. de lecture',
            rub: 'Économie',
            partner: true,
            url: 'https://www.letemps.ch/article/l-ia-bouleverse-les-marches-comment-construire-un-portefeuille-reellement-diversifie',
            blocks: [
              { isH: true, text: 'En bref' },
              {
                isP: true,
                text: '• L’exposition à l’IA ne doit pas se faire au détriment des fondamentaux. Les entreprises capables de financer leur croissance, de générer des flux de trésorerie récurrents et de préserver leur solidité financière restent les mieux positionnées.',
              },
              {
                isP: true,
                text: '• Sur les marchés obligataires, la sélectivité est essentielle. La hausse des rendements crée des opportunités, mais certains émetteurs présentent des risques plus élevés que ne le suggèrent leurs indicateurs financiers.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: '• La diversification doit être économique et pas seulement apparente. Détenir plusieurs actifs liés à l’IA ne garantit pas une véritable diversification si tous reposent sur les mêmes moteurs de croissance.',
              },
              {
                isP: true,
                text: 'L’intelligence artificielle est devenue l’un des principaux moteurs des marchés financiers mondiaux. Sur les marchés actions, les entreprises de semi-conducteurs devraient représenter à elles seules près de 60% de la croissance des bénéfices aux Etats-Unis en 2027, alors qu’elles ne pèsent qu’environ 19% de l’indice S&P 500. Ce même cycle d’investissement irrigue désormais les obligations d’entreprise, le crédit privé, le capital-investissement et les infrastructures.',
              },
              {
                isP: true,
                text: 'Face à cette transformation, les investisseurs sont confrontés à un paradoxe. Ignorer l’IA pourrait signifier passer à côté d’une source majeure de croissance et de performance. Mais multiplier les investissements liés à cette thématique ne garantit pas pour autant une bonne diversification. En réalité, des actifs en apparence différents peuvent être exposés aux mêmes risques et dépendre des mêmes moteurs économiques.',
              },
              {
                isP: true,
                text: 'La question n’est donc plus de savoir s’il faut investir dans l’IA, mais comment le faire. Dans un environnement où cette technologie influence désormais l’ensemble des classes d’actifs, la construction du portefeuille doit reposer avant tout sur la qualité des fondamentaux et sur une diversification véritablement efficace.',
              },
              { isH: true, text: 'Actions: distinguer l’exposition des fondamentaux économiques' },
              {
                isP: true,
                text: 'L’IA ne relève plus de la répartition sectorielle. Elle est devenue un facteur commun qui dépasse le cadre des grandes entreprises technologiques pour s’étendre aux équipements, à l’industrie, aux services publics et aux entreprises censées bénéficier des gains de productivité induits par l’IA. Un portefeuille peut donc paraître diversifié sur le plan sectoriel tout en restant tributaire d’un même cycle d’investissement.',
              },
              {
                isP: true,
                text: 'La priorité est de distinguer l’exposition des fondamentaux économiques. Une entreprise liée à l’IA n’est pas nécessairement un investissement attractif. L’activité sous-jacente doit toujours générer un rendement adéquat sur le capital engagé.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Les différentes couches de l’IA présentent des risques très variés et ne doivent pas être considérées comme interchangeables. Les fournisseurs de puces et d’équipements d’alimentation pourraient tirer profit de la phase initiale de développement des infrastructures. Les hyperscalers disposent de bases financières plus solides, mais sont confrontés à des besoins en capitaux en forte hausse. Les «néo-clouds» offrent une exposition plus directe à la demande de puissance de calcul, généralement avec un effet de levier plus important. Les développeurs de modèles sont confrontés à la baisse des cours des tokens et à la concurrence d’alternatives librement accessibles, tandis que les applications offrent un plus grand potentiel de monétisation, mais une visibilité moindre.',
              },
              {
                isP: true,
                text: 'L’exposition aux actions devrait rester significative, car l’IA devrait rester une source importante de bénéfices et de rendements boursiers. Toutefois, l’accent doit être mis sur la qualité, la visibilité des flux de trésorerie et la résilience financière. Même un thème d’investissement porteur peut générer des rendements décevants si les valorisations reflètent déjà une part trop importante de la croissance future.',
              },
              { isH: true, text: 'Obligations: plus de rendement, plus de sélectivité' },
              {
                isP: true,
                text: 'L’intelligence artificielle s’impose également comme une thématique majeure sur les marchés obligataires. Les entreprises qui développent et alimentent l’économie numérique recourent de plus en plus aux obligations d’entreprise, au crédit-bail, aux structures de financement spécialisées et au crédit privé pour financer leurs activités. Le cycle d’investissement dans l’IA s’étend ainsi au crédit de qualité investment grade, au haut rendement et aux financements structurés.',
              },
              {
                isP: true,
                text: 'Des rendements obligataires plus élevés améliorent les perspectives de performance, tandis que l’augmentation des émissions et des besoins en capitaux devrait également accentuer la dispersion entre les émetteurs. Ce contexte favorise une sélection active des titres plutôt qu’une exposition indifférenciée au marché du crédit.',
              },
              {
                isP: true,
                text: 'Les nouvelles émissions obligataires des hyperscalers disposant d’une solide assise financière peuvent offrir des opportunités, leurs flux de trésorerie robustes leur permettant de couvrir largement le coût de leur dette. En revanche, chez les emprunteurs plus fragiles, les ratios d’endettement publiés peuvent sous-estimer le poids réel de la dette. Les contrats de location, les engagements d’achat, les garanties de projets et les structures ad hoc peuvent générer des obligations assimilables à de la dette, sans nécessairement apparaître directement au bilan. Pour les investisseurs obligataires, cela signifie qu’une entreprise peut présenter un niveau de risque supérieur à ce que suggèrent ses principaux indicateurs financiers, avec une protection moindre en cas de ralentissement de la demande.',
              },
              {
                isP: true,
                text: 'Cette question est particulièrement importante pour les néo-clouds et les centres de données qui dépendent d’un client unique. Si ces entreprises évoluent sur un marché en forte croissance, leurs créanciers restent tributaires de leur capacité à générer des revenus avant l’échéance de refinancement de leurs engagements. Avoir raison sur le potentiel de l’IA à long terme ne sera d’aucune utilité à un emprunteur qui se retrouve à court de liquidités à brève échéance.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Les obligations souveraines conservent un rôle important au sein des portefeuilles, mais les investisseurs doivent faire preuve de sélectivité quant à leur exposition aux échéances longues. Les obligations de haute qualité peuvent offrir une protection en cas de ralentissement des investissements dans l’IA ou de dégradation plus générale de la croissance économique. Elles peuvent toutefois s’avérer moins efficaces lorsque les rendements obligataires augmentent et que les prix baissent sous l’effet de l’inflation ou des inquiétudes concernant l’endettement public.',
              },
              {
                isP: true,
                text: 'L’opportunité ne réside donc pas simplement dans la recherche de rendements plus élevés, mais dans une sélectivité accrue: privilégier des bilans transparents, des échéances adaptées et une rémunération suffisante des risques liés à la sous-utilisation des capacités, à l’obsolescence des équipements ou aux difficultés de refinancement de la dette.',
              },
              { isH: true, text: 'Actifs alternatifs et devises: où trouver une véritable diversification?' },
              {
                isP: true,
                text: 'Les actifs réels et les marchés privés offrent une exposition supplémentaire à l’intelligence artificielle, mais pas nécessairement une meilleure diversification. Les fonds d’infrastructure, le capital-investissement et la dette privée peuvent investir dans des instruments différents, tout en restant exposés au même cycle de dépenses d’investissement, aux mêmes clients et aux mêmes hypothèses de demande que les actions et les obligations cotées. Des valorisations moins fréquentes peuvent retarder la prise en compte de ces risques communs, sans pour autant les éliminer.',
              },
              {
                isP: true,
                text: 'Une part potentiellement importante du portefeuille pouvant être exposée au même cycle d’investissement dans l’IA, il est essentiel de détenir des actifs dont les comportements diffèrent. L’or, par exemple, peut offrir une protection contre la détérioration des finances publiques, les chocs géopolitiques et l’érosion de la confiance dans les actifs financiers.',
              },
              {
                isP: true,
                text: 'L’exposition aux devises mérite également une attention particulière. La vigueur des investissements et des flux de capitaux vers les Etats-Unis peut soutenir le dollar, mais des allocations importantes aux actions américaines, au crédit et aux marchés privés peuvent entraîner une exposition au dollar supérieure à ce que laissent supposer les pondérations affichées du portefeuille. Les décisions de couverture doivent donc tenir compte de l’exposition économique globale du portefeuille, plutôt que du pays de domiciliation des titres individuels.',
              },
              {
                isP: true,
                text: 'Une véritable diversification suppose de détenir des actifs dont les flux de trésorerie dépendent de facteurs différents et qui ne réagissent pas de la même manière aux chocs. Elle ne consiste pas à s’exposer au même cycle de l’IA au travers de plusieurs véhicules d’investissement.',
              },
            ],
          },
          544087: {
            id: 544087,
            title: 'Aux Championnats d’Europe de cyclisme, un peloton sans Tadej Pogačar, et sans oreillettes',
            chapo:
              'Supprimer les oreillettes, qui permettent aux coureurs de communiquer avec leurs directeurs sportifs, est un sujet qui remonte régulièrement à l’avant des pelotons cyclistes. A Montréal la semaine dernière, le scénario palpitant des courses femmes et hommes aux Championnats du monde a remis une pièce dans la machine, certains faisant le lien direct entre l’absence d’oreillettes et le spectacle offert. «C’est ce qu’il y a de mieux, courir à l’instinct. Ça donne toujours lieu à de très belles courses. Je suis fan», a déclaré le Néerlandais Mathieu van der Poel, médaillé de bronze.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 3 octobre 2026 à 19:09',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Cyclisme',
            partner: false,
            url: 'https://www.letemps.ch/article/aux-championnats-d-europe-de-cyclisme-un-peloton-sans-tadej-pogacar-et-sans-oreillettes',
            blocks: [
              {
                isP: true,
                text: '«Moi aussi», a embrayé, en partageant sur les réseaux sociaux les propos de Van der Poel, le président de l’Union cycliste internationale (UCI), David Lappartient, qui milite depuis longtemps pour la suppression ou la limitation des radios en vigueur dans le peloton depuis 1990. L’UCI avait pour la première fois interdit les oreillettes aux Championnats du monde d’Innsbruck en 2018, avec l’objectif de rendre les courses moins prévisibles. En 2024, elle a testé un élargissement aux courses professionnelles du WorldTour en limitant à deux coureurs par équipe le port de l’oreillette lors du Tour de Pologne.',
              },
              {
                isP: true,
                text: 'Certains avaient applaudi, comme Marc Madiot, président de Groupama-FDJ, pour qui les oreillettes ont transformé les coureurs en «robots téléguidés». Mais d’autres patrons d’équipe ont rué dans les brancards. Fer de lance de la fronde, Richard Plugge, le patron de la formation Visma-Lease a bike, avait déploré «une immense farce» qui mettrait, selon lui, les coureurs en danger.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Absent mais vainqueur, Tadej Pogačar régente le Mondial de cyclisme en faisant perdre les favoris et gagner l’Américain Brandon McNulty',
              },
              {
                isP: true,
                text: 'Ces dernières années, le débat, au-delà de l’impact potentiel sur l’attractivité des compétitions, a glissé de plus en plus sur le terrain de la sécurité, en particulier après une succession de violentes chutes début 2024 impliquant plusieurs stars comme Jonas Vingegaard et Remco Evenepoel.',
              },
              {
                isP: true,
                text: 'Les détracteurs des oreillettes mettent en avant qu’elles peuvent constituer pour les coureurs une source de distraction et une incitation à prendre plus de risques lorsque tous les directeurs sportifs donnent la même consigne de se placer à l’avant.',
              },
              { isLire: true, text: 'Ancien personnage le plus puissant du cyclisme, Igor Makarov raccroche le vélo' },
              {
                isP: true,
                text: 'Les défenseurs de la radio estiment que c’est, au contraire, un élément indispensable à la sécurité. «Quand tu fais une étape du Tour de France, que tu traverses 40 villages, que tu as 70 ronds-points, 120 îlots, des rétrécissements, des dos-d’âne, tu ne peux pas tout apprendre par cœur. On a besoin de ces informations pour éviter les chutes, explique le coureur de Cofidis Benjamin Thomas, qui convient que «la surinformation» débouche souvent sur des «courses cadenassées» et des «scénarios connus à l’avance».',
              },
              {
                isP: true,
                text: 'Thomas Voeckler, le sélectionneur de l’équipe de France, a «toujours été contre l’oreillette» parce que les «courses sont plus belles sans». Il est favorable à «un canal unique en plusieurs langues pour prévenir seulement des dangers», mais constate que la plupart des coureurs sont «pour l’oreillette», tout comme l’AIGCP, l’association des équipes professionnelles. Face aux blocages, l’UCI a réorienté sa réflexion en matière de sécurité sur le déploiement des cartons jaunes ou la limitation des braquets.',
              },
              {
                isLire: true,
                text: 'Demi Vollering sacrée championne du monde, Marlen Reusser quatrième: deux cyclistes presque parfaites',
              },
            ],
          },
          544135: {
            id: 544135,
            title:
              'Dans les rangs de l’UDC, Marcel Dettling et Sylvain Freymond renoncent à succéder à Guy Parmelin, qui se dit favorable à une femme pour sa succession',
            chapo:
              'Le conseiller national Sylvain Freymond (UDC/VD) renonce à briguer le siège laissé vacant par Guy Parmelin au Conseil fédéral. Celui qui est aussi président de l’UDC vaudoise préfère se concentrer sur les élections cantonales qui auront lieu en 2027. «Je suis très flatté de faire partie des papables, mais je ne suis pas depuis très longtemps à Berne et je suis aussi président de l’UDC Vaud. Donc ça sera non pour cette fois, par contre peut-être plus tard si l’occasion se présente», a-t-il déclaré sur le plateau du 19h30 de la RTS dimanche.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 22:06',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/dans-les-rangs-de-l-udc-marcel-dettling-et-sylvain-freymond-renoncent-a-la-succession-de-guy-parmelin-au-conseil-federal',
            blocks: [
              {
                isP: true,
                text: '!Le conseiller national Sylvain Freymond (UDC/VD) au Palais fédéral, à Berne, le 20 décembre 2023. — © GAETAN BALLY / KEY au Palais fédéral, à Berne, le 20 décembre 2023. — © GAETAN BALLY / KEY")',
              },
              {
                isP: true,
                text: 'Sylvain Freymond indique vouloir peser sur les élections cantonales vaudoises, où l’UDC vise une entrée au Conseil d’Etat et veut augmenter sa députation au Grand Conseil. «Il y a plusieurs candidats très crédibles, dont Céline Amaudruz», a ajouté le président de l’UDC Vaud, alors qu’il était interrogé sur le profil des autres papables. La vice-présidente du parti et conseillère nationale genevoise se donne pour le moment le temps de réfléchir à une éventuelle candidature, a-t-elle déclaré vendredi à la RTS.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'Guy Parmelin tire sa révérence: «Le feu sacré n’est plus aussi sacré»' },
              {
                isP: true,
                text: 'Le nom d’Yvan Pahud (VD) circule aussi parmi les potentiels candidats. Et lui-même ne ferme pas la porte à une candidature. «La fonction m’intéresse, mais je dois bien entendu y réfléchir», a-t-il indiqué à Keystone-ATS. Autre nom à prendre en compte: Nicolas Kolly (FR). Il a confirmé être «actuellement sérieusement en réflexion».',
              },
              {
                isP: true,
                text: 'Le président de l’UDC, Marcel Dettling, assure quant à lui ne pas souhaiter se lancer dans la course au Conseil fédéral pour le moment, estimant que ses priorités sont ailleurs pour l’instant. «Ma mission est de diriger le parti», a indiqué dimanche celui qui est aussi conseiller national du canton de Schwytz, confirmant une information publiée dans l’Aargauer Zeitung.',
              },
              {
                isLire: true,
                text: 'De l’UDC au PS, les Vaudois rendent hommage à Guy Parmelin: un conseiller fédéral «modeste et efficace» qui a su dialoguer',
              },
              {
                isP: true,
                text: 'Questionné sur les visés de l’UDC alémanique sur le second siège alémanique, Nicolas Freymond espère que l’élection de Guy Parmelin n’était pas juste un feu de paille. «J’espère que Guy Parmelin sera le premier d’une longue série. L’UDC romande doit avoir un siège au Conseil fédéral.»',
              },
              {
                isP: true,
                text: 'La nomination par le groupe parlementaire devrait intervenir lors de sa séance du vendredi 20 novembre. Le parlement élira le nouveau conseiller fédéral le 9 décembre prochain.',
              },
              { isH: true, text: '«Elles aussi ont de l’expérience et font de la politique»' },
              {
                isP: true,
                text: 'Ce lundi, le conseiller fédéral démissionnaire se dit dans la presse alémanique en faveur d’un renouveau générationnel dans le cadre de sa succession. Plusieurs femmes politiques UDC sont à la hauteur de cette fonction, relève-t-il.',
              },
              {
                isP: true,
                text: 'Interrogé dans l’Aargauer Zeitung, la Luzerner Zeitung et la St. Galler Tagblatt, Guy Parmelin cite la conseillère nationale genevoise Céline Amaudruz, la conseillère aux Etats saint-galloise Esther Friedli et la conseillère d’État zurichoise Natalie Rickli, dont les médias ont également évoqué leur nom comme candidates potentielles.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Succession de Guy Parmelin: les UDC romands veulent conserver le siège, mais les Alémaniques entendent bien le reprendre',
              },
              {
                isP: true,
                text: 'Ces trois femmes ont entre 45 et 49 ans et sont 20 ans plus jeunes que lui, remarque-t-il. «C’est une autre génération. Mais elles aussi ont de l’expérience et font de la politique» depuis des années. Il déplore que des préjugés persistent à l’égard des femmes candidates. Des questions telles que «Qui s’occupe des enfants?» sont l’expression d’une «mentalité dépassée et très conservatrice», relève le président de la Confédération. «On voit depuis longtemps ce que les femmes peuvent accomplir lorsqu’on leur en donne les moyens».',
              },
              {
                isP: true,
                text: 'Il faut d’abord laisser les gens se lancer, puis évaluer leur travail, explique l’UDC vaudois. «Cette fonction [de conseiller fédéral, ndlr] est exigeante. Elle connaît des hauts et des bas et il faut s’entourer de personnes compétentes, car on ne peut pas tout faire tout seul». M. Parmelin se dit convaincu que les femmes politiques citées «réussiront leurs épreuves».',
              },
              {
                isP: true,
                text: 'Les candidats à la succession de Guy Parmelin ont jusqu’au 23 octobre 12h00 pour s’annoncer, a indiqué l’UDC. La commission de sélection soumettra ensuite sa proposition à la présidence du groupe d’ici au 13 novembre. La nomination par le groupe parlementaire devrait intervenir lors de sa séance du vendredi 20 novembre 2026. Le Parlement élira le nouveau conseiller fédéral le 9 décembre prochain.',
              },
            ],
          },
          544229: {
            id: 544229,
            title: 'Le tourisme suisse veut faire de l’automne une nouvelle saison forte',
            chapo:
              'L’automne séduit de plus en plus en Suisse grâce aux températures agréables et à la moindre affluence. Suisse Tourisme veut mieux faire connaître les atouts de l’arrière-saison sur ses principaux marchés, alors que les hôtels restent moins remplis qu’en été. En Valais, les nuitées automnales ont bondi de 32% en l’espace de dix ans, passant à 655 886 unités en 2025.',
            authors: [{ name: 'Alexandre Beuchat', initials: 'AB' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 17:24',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Économie',
            partner: false,
            url: 'https://www.letemps.ch/article/le-tourisme-suisse-veut-faire-de-l-automne-une-nouvelle-saison-forte',
            blocks: [
              {
                isP: true,
                text: 'Le tourisme suisse veut faire de l’automne une saison à part entière. Alors que les marchés lointains marquent le pas, destinations et hôteliers misent sur une période encore largement sous-exploitée, portée par la douceur des températures et l’envie de voyager hors des pics estivaux.',
              },
              {
                isP: true,
                text: 'Selon un sondage réalisé par Innofact pour Suisse Tourisme et publié lundi, sept personnes sur dix en Suisse prévoient de s’offrir au moins une nuitée entre septembre et novembre. Et pour les escapades automnales, la Suisse arrive en tête des destinations plébiscitées: 24% des personnes qui comptent voyager cet automne envisagent d’y passer leurs vacances.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'La météo est clairement le moteur de l’attrait pour l’automne. Pour 52,5% des personnes interrogées, les températures agréables constituent le principal avantage des vacances à cette période par rapport à l’été. Quatre Suisses sur dix apprécient en outre la moindre affluence. Le potentiel reste toutefois important. Le taux d’occupation brut des chambres d’hôtel n’atteignait que 49,4% entre septembre et novembre 2025. Si l’indicateur progresse régulièrement, il demeure nettement inférieur au niveau enregistré durant l’été, à 62,3%.',
              },
              {
                isP: true,
                text: 'Pour renforcer l’attractivité de l’arrière-saison, la campagne d’automne menée cette année par Suisse Tourisme cible principalement les marchés helvétique, allemand, français, britannique et états-unien. Elle réunit 85 partenaires issus des destinations et de l’économie touristique. Prolongation de la saison des remontées mécaniques, maintien de l’ouverture des hôtels à l’approche de l’hiver et multiplication des manifestations culinaires contribuent à installer durablement l’automne dans le calendrier touristique.',
              },
              {
                isP: true,
                text: '«La saison d’automne se présente sous de bons auspices en Valais», indique au Temps une porte-parole de Valais/Wallis Promotion. Les premiers retours des destinations font état d’une fréquentation globalement comparable à celle de l’an dernier. La clientèle automnale est principalement suisse. Cette proximité favorise également les décisions de séjour spontanées et les réservations de dernière minute lorsque les conditions météorologiques s’annoncent favorables.',
              },
              {
                isLire: true,
                text: 'A Ovronnaz et dans les Alpes, le tourisme de la fraîcheur dope la fréquentation des stations',
              },
              {
                isP: true,
                text: 'Sur le long terme, l’automne gagne continuellement en importance. Les nuitées hôtelières dans le canton sont ainsi passées de 498 390 en 2015 à 655 886 l’année dernière, soit une hausse de 32% en l’espace de dix ans. Reste à maintenir suffisamment d’hébergements, de restaurants et d’activités ouverts pour transformer la saison en véritable rendez-vous touristique.',
              },
              { isH: true, text: 'Mieux répartir la demande' },
              {
                isP: true,
                text: 'Martin Nydegger, directeur de Suisse Tourisme, souligne le potentiel encore inexploité sur les marchés étrangers. «Alors que de nombreux Suisses connaissent les atouts de la saison automnale dans leur propre pays, il reste encore une marge de progression sur les principaux marchés. La stratégie «Travel Better» sert de base à cette démarche; elle vise expressément à obtenir une meilleure répartition de la demande touristique tout au long de l’année, tout en mettant en avant des destinations moins connues.»',
              },
              {
                isP: true,
                text: 'Cette nouvelle campagne est lancée, alors que le bilan estival a été moins sombre que redouté pour le tourisme helvétique. La demande intérieure, les marchés européens et l’Amérique ont compensé en grande partie le recul enregistré en Asie et dans les Etats du Golfe sous l’effet de la crise iranienne.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'De janvier à août, l’hôtellerie suisse a enregistré 30,2 millions de nuitées, soit une baisse de 0,7% sur un an, selon les chiffres de l’Office fédéral de la statistique (OFS) publiés lundi. Les visiteurs étrangers reculent de 2,2%, tandis que les hôtes suisses progressent de 0,9%. En août, le nombre de nuitées s’est contracté de 2,1%.',
              },
              { isLire: true, text: 'L’hôtellerie suisse signe une année record, mais tempère l’enthousiasme' },
              {
                isP: true,
                text: 'La nouvelle campagne d’automne marque un tournant pour Suisse Tourisme. Après cinq années de collaboration, Roger Federer quitte la tête d’affiche, tandis que l’organisation entend renouveler son concept pour répondre aux défis du tourisme de masse et du changement climatique. L’objectif est de promouvoir une Suisse moins concentrée sur ses destinations emblématiques et mieux répartir les visiteurs. Pour Suisse Tourisme, l’enjeu est également politique, puisque la Confédération conditionne ses subventions à plusieurs exigences, dont une meilleure répartition des visiteurs à travers le pays.',
              },
              {
                isP: true,
                text: "La convention de prestations du Secrétariat d’Etat à l’économie exige que les petites et moyennes destinations gagnent des parts de marché face aux 50 plus grandes, ou au moins les maintiennent. Or, depuis l’introduction de la nouvelle stratégie en 2024, c’est le contraire qui s’est produit, soulignait l'été dernier la NZZ am Sonntag. Selon Suisse Tourisme, il est beaucoup trop tôt pour tirer un bilan. Un constat qui intervient alors que l’organisation doit se serrer la ceinture. Suisse Tourisme, qui percevait jusqu’à présent 58 millions de francs de subventions par an, doit désormais économiser 7 millions, annonçait le mois dernier Martin Nydegger dans Blick.",
              },
            ],
          },
          544171: {
            id: 544171,
            title: 'Aux élections québécoises ce lundi, les indépendantistes sont donnés favoris',
            chapo:
              'Les indépendantistes québécois semblent bien partis, selon les sondages, pour remporter les élections lundi dans la province francophone où ils promettent un référendum sur l’indépendance, un défi pour le premier ministre canadien Mark Carney qui prône l’unité en plein conflit commercial avec Washington.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 13:40',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Amériques',
            partner: false,
            url: 'https://www.letemps.ch/article/aux-elections-quebecoises-ce-lundi-les-independantistes-sont-donnes-favoris',
            blocks: [
              {
                isP: true,
                text: 'Peuplé de 9 millions d’habitants et doté de très larges compétences, le Québec élit les 127 députés de son Assemblée nationale. Les bureaux de vote seront ouverts de 9h30 à 20h locales (14H30 à 2h suisse) et les résultats connus dans la soirée.',
              },
              {
                isP: true,
                text: 'Selon les derniers sondages, les indépendantistes du Parti québécois, qui n’ont plus dirigé la province depuis 2014, sont en tête des intentions de vote avec près de 30%, devant les libéraux et les conservateurs, et très loin devant la Coalition Avenir Québec, le parti de centre droit au pouvoir depuis 2018.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Un référendum, mais après Donald Trump' },
              {
                isP: true,
                text: 'Sujet majeur de la campagne, le Parti québécois a promis, s’il revenait au pouvoir, d’organiser un nouveau référendum sur l’indépendance du Québec, mais seulement après la fin du mandat de Donald Trump à la Maison-Blanche en janvier 2029.',
              },
              {
                isP: true,
                text: 'Car l’escalade actuelle du conflit commercial entre les Etats-Unis et le Canada n’offre «pas un climat serein pour réfléchir à notre avenir», s’est justifié son chef Paul St-Pierre Plamondon, avocat de 49 ans surnommé «PSPP».',
              },
              {
                isP: true,
                text: 'S’il a lieu, ce référendum serait le troisième organisé au Québec après ceux de 1980 et 1995. Le dernier avait été perdu de peu par le camp du «oui» à l’indépendance.',
              },
              {
                isLire: true,
                text: 'Washington surenchérit face à Ottawa et interdit d’entrée des produits canadiens',
              },
              {
                isP: true,
                text: 'La question de l’indépendance a toujours profondément divisé l’opinion publique québécoise entre «souverainistes» voulant se séparer du Canada et «fédéralistes».',
              },
              {
                isP: true,
                text: '!Dans un meeting de la Coalition Avenir Québec, parti au pouvoir, la première ministre Christine Fréchette avec une candidate locale, Chantal Rouleau, à Montréal, le 1er octobre 2026. — © Christopher Katsarov / Christopher Katsarov/The Canadian Press via AP',
              },
              {
                isP: true,
                text: 'Mais l’idée d’un nouveau référendum revient pour la première fois au centre du débat politique depuis la défaite des «souverainistes» en 1995. Le dernier gouvernement du Parti québécois (2012-2014) n’avait d’ailleurs pas promis une telle consultation. Même si le camp indépendantiste dépasse le seul Parti québécois, la proportion de Québécois prêts à voter «oui» à une séparation du Canada, est actuellement de seulement 31%, selon un récent sondage.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Selon les analystes, le vote pour le Parti québécois est en effet plus nourri par le désir de changement et la déception des électeurs vis-à-vis du gouvernement sortant sur le coût de la vie ou la santé, que par un désir d’indépendance.',
              },
              {
                isLire: true,
                text: '«Nous serons plus forts ensemble»: le flirt poussé entre l’UE et le Canada déstabilise Donald Trump, qui profère de nouvelles menaces commerciales',
              },
              {
                isP: true,
                text: 'Au-delà de la perspective d’un référendum, qui semble encore lointaine, le possible retour au pouvoir du Parti québécois serait un défi de taille pour Mark Carney alors qu’aucune issue au conflit commercial avec Washington ne semble se dessiner et que le Canada est confronté à d’autres velléités séparatistes dans la riche province pétrolière de l’Alberta.',
              },
              {
                isP: true,
                text: 'Paul St-Pierre Plamondon a déjà laissé entendre qu’il voyait sa relation avec Ottawa comme un «rapport de force». «Il va y avoir un dialogue mais les conditions de la collaboration, c’est que le Québec soit respecté. […] Si ce n’est pas le cas, je ne ferai pas semblant, je ne mettrai pas sous le tapis le fait que ce n’est pas acceptable», a-t-il dit jeudi sur Radio-Canada.',
              },
              { isH: true, text: 'La monarchie? «Une mascarade»' },
              {
                isP: true,
                text: "Le chef du Parti québécois a aussi promis d'«abolir la monarchie» au Québec, c’est-à-dire de couper les vivres de la représentante de la couronne britannique dans la province, dont le rôle, notamment de promulguer les lois québécoises, est pourtant inscrit dans la Constitution canadienne.",
              },
              {
                isP: true,
                text: 'Le Canada est un membre du Commonwealth et son chef d’Etat est donc Charles III, qui est représenté au Canada par une gouverneure générale et au Québec par une lieutenante-gouverneure.',
              },
              {
                isP: true,
                text: "Selon «PSPP», «rien (n')empêche l’Assemblée nationale d’agir en parlement souverain et d’adopter une loi qui abolit les activités de la lieutenante-gouverneure et qui n’alloue plus de budget à cette mascarade qui coûte de l’argent». Il promet de réallouer ce budget à la lutte contre l’augmentation du nombre de sans-abri.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Interrogé jeudi dernier sur les élections québécoises, Mark Carney s’est gardé de tout commentaire sur leur issue, affirmant vouloir travailler «dans un esprit de fédéralisme coopératif» avec le prochain gouvernement élu, dans une période pleine «d’incertitudes».',
              },
              { isP: true, text: 'Dans la fiction: La série «Empathie» ouvre un moment québécois sous nos latitudes' },
            ],
          },
          544288: {
            id: 544288,
            title: 'La pop à bout portant de Leila, la Bernoise aux millions de streams',
            chapo:
              "Méconnue en Suisse romande, Leila explosait en 2021 avec son morceau Gun to My Head, qui atteint aujourd'hui plus de cinq millions de streams. La Bernoise sort son premier album, qu'elle emmènera à la Case à Chocs de Neuchâtel, le 5 décembre.",
            authors: [{ name: 'Virginie Nussbaum', initials: 'VN' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 12:01',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Culture',
            partner: false,
            url: 'https://www.letemps.ch/article/la-pop-a-bout-portant-de-leila-la-bernoise-aux-millions-de-streams',
            blocks: [
              {
                isP: true,
                text: 'Le cliquetis du chargeur, puis un coup qui part: la virgule rythmique est implacable. En 2021, Gun to my head, morceau capturant la fatigue mentale du covid sur un groove irrésistible (et quelques tirs de revolver), explosait sur Spotify. Cinq ans et 5 millions de streams plus tard, peu savent que la voix derrière ce refrain entêtant est celle d’une Bernoise: Leila, 25 ans, SRF 3 Best Talent en 2023, passée par le Gurten Festival en 2024 ou le Great Escape de Brighton, en mai dernier, où les professionnels viennent dénicher les artistes émergents.',
              },
              {
                isP: true,
                text: 'De ce côté-ci de la Sarine, qui s’obstine à faire barrage artistique, on découvre seulement Leila. Mais celle qui rêve d’abattre le Röstigraben se réjouit de son concert à la Case à Chocs de Neuchâtel, le 5 décembre. L’occasion de découvrir cette figure rebelle aux cheveux cuivrés et à la moue faussement blasée – et son premier album, 20 Something is a Fucking Strange Place.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Un titre qui lui ressemble: effrontée et honnête. On peut difficilement lui donner tort: la vingtaine est une jungle déroutante, surtout lorsqu’on devient adulte et artiste en même temps. La vie change, les amis d’enfance s’éloignent, d’autant plus quand leurs horaires de bureau se heurtent à ceux de musicienne. «Ça fait qu’on est seuls assez souvent, mais je m’y habitue», sourit Leila sur l’écran.',
              },
              {
                isP: true,
                text: 'Découvrez notre grand format: Pourquoi les Romands ne percent pas en Suisse alémanique? (et inversement) ### L’oreille de Nemo',
              },
              {
                isP: true,
                text: 'Cette vie, elle en rêvait avant même de le savoir. Sur une vieille photo, on la voit à 3 ans, posant avec la guitare offerte par son deda, son grand-père bosniaque. Un instrument bon marché qui se désaccordera en quelques semaines. Mais seule la sensation compte. «Je me suis fabriqué une ceinture avec une corde pour la porter en bandoulière, ça me sciait l’épaule, mais j’avais l’impression d’être une héroïne sur scène.»',
              },
              {
                isP: true,
                text: 'Fille d’une mère suisse et d’un père de Sarajevo, Leila apprend le Bärndütsch, le bosnien, l’anglais mais bute sur le solfège. La guitare, la flûte à bec, elle les empoigne sans partitions ni jargon technique. Pour cette «enfant un peu bizarre, qui ne rentrait dans aucune case», la musique est surtout un instinct, un exutoire. Quand ses parents lui répètent de rester elle-même, elle préférerait être Amy Winehouse, Adele ou Hannah Montana, cette lycéenne qui enfile une perruque et se change en rockstar.',
              },
              {
                isP: true,
                text: 'Mais dans ce coin de pays, les idoles Disney sont des mirages et les ados, bons pour l’apprentissage. La Bernoise choisit le graphisme. Happée par la typographie, ce bal de lettres qu’elle aime rhabiller, Leila ne remise pas ses rêves au placard. Bientôt, ses démos titillent un autre esprit créatif, futur emblème d’une Suisse libre: Nemo.',
              },
              { isH: true, text: 'Danser sur les braises' },
              {
                isP: true,
                text: 'Trois ans avant l’Eurovision, l’artiste non binaire prête à Leila ses oreilles. «Je suis allée dans sa maison pour lui faire écouter les premiers riffs de Gun to My Head. On a terminé la chanson ensemble.» Nemo doute: ces coups de feu pré-refrain pourraient compromettre un passage en radio. Leila n’en démord pas. Elle fait de la pop à bout portant.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'Nemo vous invite dans sa maison pop' },
              {
                isP: true,
                text: 'En 2021, tandis qu’elle combine études et tournée avec le groupe de pop bernois Jeans for Jesus, la mélancolie explosive de son morceau prend une magnitude digitale. Glissé dans une playlist Spotify, Gun to My Head atteint un million d’écoutes au bout d’un an. La déflagration est remarquable, mais sans visage. «En Allemagne, des gens qui m’avaient vue en concert venaient me dire à quel point ma reprise de Gun to My Head était géniale.»',
              },
              {
                isP: true,
                text: 'Pas vexée, Leila y voit un compliment et persévère. Les EP s’enchaînent, des chansons à la rage punk et aux mélodies infectieuses et cathartiques, où aucun mot n’est mâché – comme dans Abused, qui dénonce les violences sexuelles à la première personne. En concert, elle l’enveloppe de beats reggae. Certains pleurent, d’autres remuent, et c’est bien comme ça: comme Billie Eilish, Leila aime danser sur les braises.',
              },
              { isH: true, text: 'Le pigeon en totem' },
              {
                isP: true,
                text: 'Signée sur le label allemand Grönland en 2023, l’indocile voit grand – le Madison Square, pourquoi pas – et se sent à l’étroit. En proie au Fernweh, ce mot intraduisible qui dit l’appel du large, Leila écrit son premier album entre Berne, Sarajevo et New York. Les racines et les ailes – pour un disque placé sous le signe du pigeon, paria des trottoirs qu’elle retrouve partout où elle s’installe. «Les pigeons n’ont pas vraiment de chez-eux, ils sont là mais personne n’en veut, c’est un peu triste. Mais ils sont aussi symboles d’espoir et de liberté. Je m’identifie à eux!»',
              },
              {
                isP: true,
                text: 'Sur la pochette de l’album, leurs plumes masquent son visage – un shooting en pleine rue assez rocambolesque, s’amuse Leila. Les 14 titres sont à l’image de l’animal totem: mi-sauvages, mi-apprivoisés, mi-doux mi-enragés, jamais proprets. On y attrape des regrets, des amours queer envolés, l’envers de la vie d’artiste et même un pied de nez à cette Suisse qui n’écoute que quand d’autres ont adoubé. «Nobody listening back home», balance-t-elle sur Small Town Big Mouth, avant d’exhorter: «Put this fucking song on a playlist, baby!» Surtout, on sent que dans cette vingtaine chahutée, l’enfant perdu a pansé ses plaies: Leila le sait désormais, elle est «cool comme elle est».',
              },
              { isP: true, text: '• * *' },
              { isP: true, text: 'En concert à la Case à Chocs, Neuchâtel, sa 5 décembre à 20h.' },
            ],
          },
          544274: {
            id: 544274,
            title: "«La vulnérabilité de l'exclave de Kaliningrad est devenue un argument politique pour Moscou»",
            chapo:
              "Vladimir Poutine a menacé fin septembre de riposter avec «tout l'arsenal nécessaire, y compris nucléaire» en cas d'attaque contre Kaliningrad, territoire russe encerclé par l'OTAN. Moscou présente l'exclave comme un avant-poste idéologique face à l'Occident, mais sa vulnérabilité géographique sert surtout d'argument politique pour dénoncer un «traitement discriminatoire». L'OTAN n'a aucun intérêt à attaquer Kaliningrad, mais la Russie pourrait préparer le terrain informationnel à une agression dissimulée contre les États baltes ou la Pologne.",
            authors: [{ name: 'Valérie de Graffenried', initials: 'VG' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 08:29',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Europe',
            partner: false,
            url: 'https://www.letemps.ch/article/la-vulnerabilite-de-l-exclave-de-kaliningrad-est-devenue-un-argument-politique-pour-moscou',
            blocks: [
              {
                isP: true,
                text: 'Alors que l’Europe redouble d’efforts pour contrer les menaces hybrides imputées à la Russie, Kaliningrad, exclave russe située entre la Pologne, la Lituanie et la mer Baltique, cristallise les tensions. Depuis que Vladimir Poutine a accusé l’OTAN de s’adonner à des «actions provocatrices» dans la région et a menacé de riposter avec «tout l’arsenal nécessaire, y compris nucléaire» en cas d’attaque, la tension ne faiblit pas. L’OTAN a immédiatement réagi en condamnant la «rhétorique nucléaire irresponsable» du Kremlin. Vladimir Poutine a-t-il des raisons d’être aussi nerveux à propos de Kaliningrad?',
              },
              {
                isP: true,
                text: 'Le président russe réagit à ce qu’il appelle une «montée en puissance sans précédent de l’activité militaire de l’Alliance le long des frontières occidentales de la Russie». L’OTAN a notamment mené en août des exercices aériens en Pologne et dans les pays baltes, près de l’exclave. Surtout, le ministre lituanien des Affaires étrangères a suggéré en mai que l’OTAN montre à Moscou qu’elle est capable de «pénétrer» la «petite forteresse» de Kaliningrad. Selon la lettre envoyée aux responsables de l’OTAN publiée par l’ambassade russe à Bruxelles la semaine dernière, la Russie est «prête à déployer l’intégralité de son arsenal pour défendre son territoire, si les pays de l’OTAN venaient à tenter d’isoler la région de Kaliningrad du reste du pays».',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'En mer Baltique, une sournoise guerre sous-marine qui profite à Moscou' },
              {
                isP: true,
                text: 'Kaliningrad a de fait toujours été un point sensible. Cette région d’environ un million d’habitants est aujourd’hui entièrement entourée par des pays de l’OTAN et séparée du reste de la Russie par quelque 400 kilomètres. Sa position entre la Pologne et la Lituanie permet à la Russie de projeter sa puissance militaire dans la région baltique et la place à proximité du corridor de Suwałki, qui sépare les pays baltes des autres membres de l’OTAN. L’importance de l’exclave pour Moscou dépasse largement sa seule valeur militaire, analyse Sergey Sukhankin, chercheur à la Fondation Saratoga et à la Fondation Jamestown à Washington DC. Depuis 2014, «Moscou s’efforce de présenter Kaliningrad comme un avant-poste idéologique et géopolitique de la Russie en Europe», dit-il.',
              },
              {
                isP: true,
                text: 'Anciennement Königsberg, le territoire a été acquis par l’Union soviétique en 1945 et a été conservé par la Russie après l’effondrement de l’URSS. Son appartenance à la Russie, au cœur de l’Union européenne et de l’OTAN, lui confère une forte portée symbolique: elle incarne à la fois l’héritage de la victoire soviétique de 1945 et la présence russe dans une région progressivement intégrée aux structures occidentales, souligne Sergey Sukhankin. «L’importance géostratégique de Kaliningrad ne doit pas être sous-estimée», avertit-il. «L’exclave abrite la flotte russe de la Baltique ainsi que d’importantes capacités en matière de missiles et de défense aérienne.»',
              },
              {
                isLire: true,
                text: '«Nous sommes prêts!»: en Laponie finlandaise, les soldats de l’OTAN s’entraînent à faire face aux Russes',
              },
              {
                isP: true,
                text: 'Les récentes menaces de Vladimir Poutine? Le président russe pourrait chercher à rassurer la population russe sur la capacité et la détermination de l’Etat à protéger son territoire à pratiquement n’importe quel prix. Il pourrait aussi s’agir, note Sergey Sukhankin, d’un nouvel épisode de propagande destiné à présenter le pays comme encerclé par des ennemis et à justifier une consolidation interne. Plus inquiétant, Moscou pourrait vouloir préparer le terrain informationnel à une éventuelle agression, dissimulée ou ouverte, contre les Etats baltes ou la Pologne, qui pourrait ensuite être présentée comme une réaction «préventive».',
              },
              {
                isP: true,
                text: '«La rhétorique est alarmante, mais elle s’inscrit largement dans la pratique bien établie de Moscou en matière de signaux nucléaires à l’égard de l’OTAN», ajoute l’expert. Pour lui, il s’agit avant tout d’un «signal de dissuasion» et non de l’indice que Moscou se prépare à utiliser l’arme nucléaire. En raison de son isolement géographique, de sa population relativement faible et de ses vulnérabilités économiques, Kaliningrad serait très exposée en cas de confrontation directe avec l’OTAN. «L’Alliance n’a cependant aucun intérêt à attaquer la Russie ou l’exclave. La vulnérabilité de Kaliningrad est précisément devenue un argument politique pour Moscou, qui la présente comme la preuve d’un «traitement inégal ou discriminatoire» infligé à la Russie par l’Occident», ajoute-t-il.',
              },
              {
                isLire: true,
                text: 'Kaja Kallas, depuis Kiev: «La Russie joue avec la guerre.» Les services secrets allemands, depuis Berlin: «Moscou est prêt à un conflit direct avec l’OTAN»',
              },
              {
                isP: true,
                text: 'L’hypothèse selon laquelle la Russie pourrait tenter d’établir une liaison terrestre entre la Biélorussie et Kaliningrad constitue-t-elle encore un scénario militaire réaliste? Contrairement à de nombreux analystes occidentaux, Sergey Sukhankin pense que la Russie serait en mesure de mener une telle opération. Il rappelle que l’Union soviétique et la Russie ont une longue expérience en matière d’opérations secrètes et spéciales impliquant des forces aéroportées et unités d’élite. Fort de l’expérience militaire accumulée depuis 2014, Moscou pourrait, selon lui, envisager une «opération ciblée, secrète et délibérément ambiguë».',
              },
              { isLire: true, text: 'Russie-OTAN, de la lune de miel au face-à-face guerrier' },
              {
                isP: true,
                text: "Paulina Siegień, journaliste polonaise spécialiste de la Russie et de l’Europe de l’Est, connaît aussi bien Kaliningrad, où elle a vécu. Elle est notamment l’auteure de La Ville des contes. Nombreuses histoires de Kaliningrad, publié en 2021. «Kaliningrad offre à la Russie une marge de manœuvre considérable pour s’infiltrer et interférer avec les systèmes de sécurité des Etats voisins, mais il s’agit en fin de compte d’une petite région, mesurant à peine 100 kilomètres sur 200, actuellement entièrement encerclée par des Etats membres de l'OTAN», résume-t-elle. Une région, coupée du reste du pays «extrêmement vulnérable» en cas d’action militaire.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Elle qualifie les accusations du Kremlin de «sordide propagande». Et rappelle des précédents. Dont la crise de 2022 autour du transit de marchandises russes soumises aux sanctions européennes à travers la Lituanie. Moscou avait dénoncé un «blocus» de Kaliningrad et des propagandistes russes avaient menacé de «dégager» le corridor de Suwałki, allant jusqu’à évoquer l’emploi de l’arme nucléaire. Pour Paulina Siegień, cet épisode illustre la manière dont le Kremlin utilise régulièrement l’exclave pour attiser les tensions et faire pression sur ses voisins. Le déploiement de missiles balistiques Iskander capables d'être équipés d'ogives nucléaires fait aussi régulièrement débat.",
              },
              {
                isP: true,
                text: 'Le Kremlin ne «comprend d’ailleurs pas Kaliningrad, ne l’apprécie pas et la traite avec une certaine méfiance, en particulier dans le cadre des débats sur l’identité et les rapports au patrimoine historique», dit-elle. Mais la région reste un endroit où les entreprises liées au Kremlin peuvent investir et une destination de substitution pour les Russes privés de vacances en Europe depuis 2022. Une région qui, au-delà du fait qu’elle cristallise les tensions, exacerbe aussi les ambiguïtés.',
              },
              {
                isLire: true,
                text: 'L’OTAN prête à utiliser «tous les moyens militaires et non militaires nécessaires» pour mettre fin aux menaces russes',
              },
            ],
          },
          544225: {
            id: 544225,
            title:
              'Incertitude, confiance et coopération: pourquoi certaines sociétés résistent-elles mieux aux chocs?',
            chapo:
              'L’environnement international est marqué par une succession de chocs géopolitiques, climatiques, commerciaux et technologiques, qui alimentent un climat d’incertitude. Pourtant, toutes les sociétés ne semblent pas y réagir de la même manière. Pourquoi certaines résistent-elles mieux que d’autres? L’économie comportementale et expérimentale permet d’apporter des réponses.',
            authors: [{ name: 'Thierry Madiès', initials: 'TM' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 17:20',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Opinions',
            partner: false,
            url: 'https://www.letemps.ch/article/incertitude-confiance-et-cooperation-pourquoi-certaines-societes-resistent-elles-mieux-aux-chocs',
            blocks: [
              {
                isP: true,
                text: 'Les chocs extérieurs ne déterminent pas mécaniquement les comportements individuels: leur effet dépend du contexte social et institutionnel dans lequel ils surviennent. Trois dimensions sont particulièrement importantes: la confiance, l’équité perçue des règles du jeu et le sentiment de conserver une capacité d’action. A l’approche de la prochaine élection présidentielle française, ces questions prennent une résonance particulière, tant la confiance dans les institutions et le sentiment d’équité devraient peser sur le débat public.',
              },
              { isH: true, text: 'La confiance, un actif économique' },
              {
                isP: true,
                text: 'La confiance constitue un véritable actif économique et social. A l’échelle d’une société, celle-ci évite de tout contrôler, de tout contractualiser et de multiplier les garanties. La confiance interindividuelle est également étroitement liée à la confiance dans les institutions. Dans une société où règne la confiance, l’action collective (ou la coopération) est moins sujette au phénomène de «passager clandestin» et le rôle de l’Etat comme producteur de règles est moins déterminant.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Lorsque l’avenir devient difficile à prévoir, les bénéfices futurs de la coopération risquent toutefois de perdre de leur importance face aux coûts immédiats. Un choc économique ne détruit toutefois pas automatiquement la confiance. Les inégalités jouent ici un rôle essentiel. Ce ne sont pas seulement les différences de revenu et de patrimoine entre riches et pauvres qui importent, mais la manière dont celles-ci se sont constituées et, encore davantage, la façon dont elles sont perçues. L’accès à l’éducation est-il comparable? La position des parents détermine-t-elle celle des enfants? Qu’en est-il du logement, du patrimoine ou des réseaux permettant d’accéder aux opportunités?',
              },
              {
                isLire: true,
                text: 'Les inégalités extrêmes résultent de choix politiques, et il est possible d’y remédier',
              },
              {
                isP: true,
                text: 'Dans les sociétés où les individus perçoivent une forte inégalité des chances, les chocs externes renforcent l’impression que certains gagnent toujours au détriment des autres, autrement dit que la répartition de la richesse est un jeu à somme nulle. Le manque de cohésion sociale qui en résulte accroît alors l’exposition de nos sociétés à la désinformation. La perception de règles biaisées a par conséquent un coût économique, mais peut aussi devenir un enjeu de sécurité nationale. Préserver la confiance suppose donc d’agir sur les conditions qui façonnent en amont le sentiment d’équité.',
              },
              {
                isP: true,
                text: 'Cela plaide pour une action plus forte sur les inégalités des chances, notamment dans l’accès à certains services publics, au premier rang desquels l’éducation et le logement, plutôt que pour une course à la redistribution, notamment par l’impôt, dont on voit qu’elle ne suffit pas à corriger les inégalités de départ.',
              },
              { isH: true, text: 'Le rôle des institutions' },
              {
                isP: true,
                text: 'L’insécurité économique ne suffit évidemment pas à expliquer les succès électoraux des partis dits «populistes» mais elle peut créer un environnement favorable aux discours promettant de restaurer une forme de contrôle. Face à la complexité, ces partis réduisent artificiellement l’incertitude en identifiant un responsable et en promettant de rendre au «peuple» la maîtrise de son avenir. Ils construisent ainsi un «nous» opposé à un «eux» engendrant davantage d’angoisse.',
              },
              { isLire: true, text: 'La crise budgétaire que mérite le paysage politique français' },
              {
                isP: true,
                text: 'Le débat public en France est régulièrement traversé par le sentiment que les décisions viennent «d’en haut» et que les citoyens disposent de peu de moyens d’action entre deux élections. Cette perception est renforcée par la place considérable accordée à l’Etat. Plus on attend de lui qu’il protège contre l’incertitude, plus son incapacité à contrôler les phénomènes mondiaux alimente la frustration et le sentiment d’impuissance. La différence avec la Suisse tient sans doute davantage à la capacité des institutions suisses à empêcher que l’incertitude extérieure ne se transforme en défiance intérieure. Sa structure confédérale, la démocratie directe et le système d’éducation dual jouent probablement un rôle bénéfique.',
              },
              {
                isP: true,
                text: 'La comparaison franco-suisse conduit donc à déplacer la question. La résilience d’une société dépend peut-être moins de la capacité de l’Etat à empêcher les chocs que de celle de ses institutions à préserver la confiance, l’équité perçue et la possibilité pour les individus à se projeter dans le futur lorsqu’ils surviennent.',
              },
              { isPub: true, text: '' },
              { isP: true, text: '• * *' },
              {
                isP: true,
                text: '***Thierry Madiès** est aussi chercheur associé à l’Institut français d’économie (IFE), Sciences Po Paris',
              },
            ],
          },
          544155: {
            id: 544155,
            title: 'Une langue nationale dès le primaire? Les divisions s’étalent au grand jour',
            chapo:
              'Faut-il garantir l’enseignement d’une deuxième langue nationale dès le primaire dans toute la Suisse? Les partis, les enseignants et les cantons consultés divergent sur la réponse à apporter. La consultation sur la modification de la loi sur les langues, ouverte le 12 juin par le Conseil fédéral, s’est achevée lundi.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 10:49',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/une-langue-nationale-des-le-primaire-les-divisions-s-etalent-au-grand-jour',
            blocks: [
              {
                isP: true,
                text: 'Le Conseil fédéral propose deux variantes. La première inscrit dans la loi l’apprentissage de deux langues étrangères au primaire, une langue nationale et l’anglais, conformément au modèle HarmoS. La seconde impose l’enseignement d’une deuxième langue nationale dès le primaire et jusqu’à la fin du secondaire I. Elle laisse davantage de souplesse aux cantons, selon la conseillère fédérale Elisabeth Baume-Schneider.',
              },
              {
                isP: true,
                text: 'Le Conseil fédéral renoncera toutefois à proposer une modification au parlement si les cantons continuent d’appliquer leur stratégie commune d’enseignement des langues, adoptée en 2004.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Les «hooligans du plurilinguisme» serrent les rangs pour défendre l’apprentissage des langues nationales',
              },
              {
                isP: true,
                text: 'Les cantons romands enseignent l’allemand dès la 5H (de 8 à 9 ans) et l’anglais dès la 7H. Les cantons bilingues et alémaniques proches de la frontière linguistique introduisent aussi la langue nationale partenaire en 5H. Ailleurs en Suisse alémanique, l’anglais précède généralement le français. Les Grisons enseignent une deuxième langue cantonale (allemand, romanche ou italien) avant l’anglais.',
              },
              {
                isP: true,
                text: 'Les parlements d’Appenzell Rhodes-Extérieures, de Zurich et de Saint-Gall ont demandé le report du français au secondaire. Des démarches similaires ont été engagées ailleurs. A Berne, les Vert’libéraux ont retiré début juin une motion inspirée du texte zurichois.',
              },
              { isH: true, text: 'La gauche défend les langues nationales' },
              {
                isP: true,
                text: 'Les Vert·e·s soutiennent la première variante. «L’ensemble des motions et postulats qui nous préoccupent constituent des attaques contre le français», dénoncent-ils. Ils y voient un enjeu de cohésion nationale, de protection des minorités linguistiques et d’égalité des chances.',
              },
              {
                isP: true,
                text: 'L’école doit assurer cet enseignement «afin que le bilinguisme ne devienne pas le privilège exclusif des familles aisées». Le parti réclame davantage de moyens, des classes moins chargées et un renforcement de l’immersion et des échanges. Il demande de transmettre le projet au Parlement quelle que soit l’issue des procédures cantonales.',
              },
              {
                isP: true,
                text: 'Le PS privilégie la deuxième variante si les cantons s’écartent de leur stratégie harmonisée, rendant nécessaire une révision. Selon lui, elle garantit la deuxième langue nationale dès le primaire sans prescriptions inutilement strictes.',
              },
              {
                isP: true,
                text: '«La Suisse a besoin non pas de moins, mais de davantage de compréhension entre les communautés linguistiques», souligne-t-il. Il réclame une meilleure formation des enseignants et davantage d’échanges. Pour les futurs enseignants de l’école obligatoire, l’apprentissage d’une deuxième langue nationale et un échange ou un stage dans une autre région suisse devraient être obligatoires.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Elisabeth Baume-Schneider: «Nous devons davantage expliquer les atouts d’une seconde langue nationale»',
              },
              {
                isP: true,
                text: 'Le PLR rejette les deux variantes, estimant que l’éducation relève des cantons. «Ce qui compte n’est pas qu’une langue étrangère soit enseignée le plus tôt possible, mais que les élèves la maîtrisent effectivement au terme de leur scolarité», souligne-t-il.',
              },
              {
                isP: true,
                text: 'Il préconise de consolider les compétences dans la langue de scolarisation avant d’introduire l’enseignement d’une autre langue, quitte à attendre le secondaire. Une langue nationale doit toutefois être enseignée avant l’anglais. Contactés, l’UDC et le Centre n’ont pas répondu.',
              },
              { isH: true, text: 'Le LCH demande des objectifs réalistes' },
              {
                isP: true,
                text: 'L’Association faîtière des enseignantes et enseignants suisses (LCH) rejette la première variante, qui «méconnaît la réalité des écoles» et fixerait un objectif irréaliste de compétences équivalentes dans les deux langues étrangères.',
              },
              {
                isP: true,
                text: 'Elle soutient sous réserve la seconde, qui «va dans la bonne direction» en offrant davantage de souplesse aux cantons. Son appui dépend d’objectifs adaptés aux niveaux des élèves et aux langues, de ressources suffisantes et d’une coordination assurant la continuité entre les degrés de formation.',
              },
              {
                isLire: true,
                text: 'Victoire pour le français: le canton de Berne ne veut pas entendre parler de la suppression du «Frühfranzösisch»',
              },
              {
                isP: true,
                text: 'Les autorités fribourgeoises soutiennent la première variante, qui «offre les meilleures garanties pour préserver durablement la place des langues nationales dans le parcours scolaire», selon son Conseil d’Etat. La révision n’aurait aucune conséquence dans ce canton bilingue, qui encourage l’apprentissage de la langue partenaire. Tout en rappelant la compétence cantonale pour l’école obligatoire, Fribourg juge important que la Confédération fixe un cadre minimal garantissant la cohésion sociale et la mobilité.',
              },
              {
                isP: true,
                text: 'Le Valais préfère une coordination intercantonale et ne juge pas nécessaire une intervention fédérale. Si celle-ci devait avoir lieu, il soutiendrait la première variante, qui préserve son modèle d’enseignement d’une deuxième langue nationale et de l’anglais au primaire.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'La seconde «affaiblirait l’harmonisation entre les cantons, au détriment de la mobilité et de l’égalité des chances», estime-t-il. Le canton bilingue défend un apprentissage précoce, complété par des échanges et des classes bilingues. Pour lui, la Confédération doit rester subsidiaire tant que les cantons peuvent atteindre les objectifs constitutionnels d’harmonisation.',
              },
            ],
          },
          544119: {
            id: 544119,
            title:
              'Rajeunie, renforcée, régénérée, la Nati a pleinement profité de son séjour dans la Ligue B des nations',
            chapo:
              'L’équipe de Suisse a battu la Slovénie 2-1 samedi soir à Lucerne. C’est sa troisième victoire en trois matchs. Reléguée dans la Ligue B des nations, la Nati a profité d’adversaires moins forts pour enchaîner les victoires, renforcer sa confiance et installer de nouveaux joueurs. La période s’y prêtait particulièrement bien avec un calendrier en crescendo et des cadres blessés ou au repos forcé pour ce qui concerne Granit Xhaka et Breel Embolo.',
            authors: [{ name: 'Laurent Favre', initials: 'LF' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 16:16',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Football',
            partner: false,
            url: 'https://www.letemps.ch/article/rajeunie-renforcee-regeneree-la-nati-a-pleinement-profite-de-son-sejour-dans-la-ligue-b-des-nations',
            blocks: [
              {
                isP: true,
                text: 'Sauf accidents (au pluriel, car il faudrait une série de contre-performances pour que ce ne soit pas le cas), l’équipe de Suisse masculine de football réintégrera la Ligue A des nations lors de la prochaine édition en 2028-2029. Après sa victoire sur la Slovénie (2-1), samedi à Lucerne, la Nati compte neuf points en trois matchs. Un quatrième succès mardi soir contre la Macédoine du Nord, toujours sur la pelouse labourée de la Thermoplan arena, pourrait déjà assurer cette promotion, avant les deux derniers matchs de novembre, si l’Ecosse et la Slovénie font match nul.',
              },
              {
                isP: true,
                text: 'Ce serait la fin d’une anomalie, la fermeture d’une parenthèse, s’impatientent ceux pour qui «la Suisse n’avait rien à faire dans le groupe B». Elle y est pourtant, en raison d’une addition de mauvais résultats et de malchance à l’automne 2024. Elle y est pour encore deux matchs et l’on peut raisonnablement penser que c’est une bonne chose, finalement. C’est, en tout cas, tombé au meilleur moment.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'En 2024, deux mois seulement après le meilleur Euro de son histoire, la Nati perdait son jeu, ses leaders (retraites de Sommer, Schär et Shaqiri), sa cohésion et quatre matchs contre le Danemark, l’Espagne (deux fois) et la Serbie. Il s’ensuivait en 2025 une période de troubles à la fois sur le terrain et en coulisses, où Granit Xhaka tenta à nouveau de déstabiliser Murat Yakin, pour voir où cela pouvait mener. Il fallut, successivement, un rappel à l’ordre discret mais ferme de l’ASF, une mini-tournée américaine idéale et une campagne de qualification pour la Coupe du monde 2026 rondement menée pour que l’ordre revienne.',
              },
              { isLire: true, text: "Dans la douleur, l'équipe de Suisse bat la Slovénie et poursuit son sans-faute" },
              {
                isP: true,
                text: 'Au cœur de l’orage, la voix toujours sage et avisée de Lucio Bizzini suggérait, le 11 novembre 2024 dans Le Temps, que loin de la catastrophe annoncée, «une relégation en deuxième division permettrait peut-être une meilleure éclosion de nos jeunes. La confrontation avec des équipes plus faibles sur le papier permettrait d’aligner plus sereinement des espoirs. Il y aurait ainsi l’opportunité de recréer un groupe qui vise la promotion plutôt d’une équipe qui lutte contre une relégation, une dynamique plus positive, et les entraîneurs pourraient encore davantage expérimenter.»',
              },
              { isH: true, text: 'Un idéal crescendo' },
              {
                isP: true,
                text: 'C’est exactement ce qui s’est passé, même si Murat Yakin a paradoxalement fait très peu de changements et mis fin à l’ère des expérimentations qui avaient été sa marque de fabrique. Le sélectionneur avait à remplacer deux titulaires clés, Granit Xhaka et Breel Embolo, en retrait après leur implication dans une affaire de faux certificats de vaccination au Covid-19. Yakin devait aussi trouver une solution au poste de latéral droit après la retraite de Silvan Widmer et la blessure de Denis Zakaria.',
              },
              {
                isP: true,
                text: 'Le calendrier lui ayant offert un idéal crescendo dans la difficulté (en partant d’assez bas), il a pu lancer trois joueurs lors du match en Macédoine (Ardon Jashari pour Xhaka, Zeki Amdouni pour Embolo et Zachary Athekame dans le couloir droit), les reconduire en Ecosse puis les confirmer contre la Slovénie. Le rythme de cette séquence de trois matchs en huit jours fut bien plus soutenu qu’à la Coupe du monde (six jours entre le match contre le Canada et celui contre l’Algérie, et sept jours entre ce seizième de finale et le huitième contre la Colombie), mais Yakin refusa de faire tourner son effectif, comme l’ont par exemple fait Zinédine Zidane avec la France ou Jürgen Klopp avec l’Allemagne. Le choix de Michel Aebischer pour Fabian Rieder après la Macédoine est la seule modification dans le onze de départ en trois matchs.',
              },
              { isLire: true, text: 'Une expulsion provoquée et un but d’entrée, la Suisse douche l’Ecosse à Glasgow' },
              {
                isP: true,
                text: 'Yakin voulait que l’équipe trouve des repères et des automatismes, que les nouveaux cadres prennent leurs marques et engrangent de la confiance. Objectif totalement atteint pour Zeki Amdouni (trois buts, décisifs sur deux autres) et Zachary Athekame (deux passes décisives), bilan un peu plus nuancé mais positif pour Ardon Jashari. Avec eux, Dan Ndoye a pleinement retrouvé la confiance après laquelle il courait en se montrant décisif (un but, deux assists) et Johan Manzambi a enchaîné les efforts, trois mois après sa blessure au genou.',
              },
              {
                isP: true,
                text: 'Le niveau médiocre ou moyen de l’adversaire a facilité ces desseins. Leurs profils pas très affriolants ne sont en revanche pas une bonne affaire pour l’ASF, qui a préféré jouer deux fois à domicile dans le même petit stade pour réduire les risques et limiter les frais. Le choix de Lucerne est symbolique: alors que la Tribune de Genève soulignait la semaine dernière la présence de quatre Genevois (Zachary Athekame, Zeki Amdouni, Johan Manzambi et Winsley Boteli) qui ont en commun de n’avoir jamais joué en pro pour Servette, le FC Lucerne est le club de Super League qui offre le plus facilement des responsabilités à ses jeunes joueurs. Ardon Jashari, Ruben Vargas et Remo Freuler (entre autres) y ont pris leur envol. Yakin, qui fera sans doute davantage tourner mardi pour le dernier match contre la Macédoine (la fatigue se fait sentir chez certains), ne cherchait pas autre chose – faire passer un cap – à l’échelon international.',
              },
            ],
          },
          544260: {
            id: 544260,
            title: 'Klodin Erb, ou l’art de brouiller les frontières du vivant',
            chapo:
              'Que se passe-t-il lorsque les frontières entre les espèces deviennent poreuses? Lorsque l’humain cesse d’occuper le centre du monde et que le loup, le citron, le fantôme ou une créature indéfinissable peuvent prendre place à ses côtés? C’est dans cet espace trouble, à la fois familier et étrange, que travaille Klodin Erb. Pour sa nouvelle exposition personnelle dans la Grange de la Ferme-Asile, l’artiste suisse investit l’ensemble du lieu avec un parcours conçu comme un véritable espace-temps immersif et sensoriel. La peinture y dialogue avec le son, le dessin et l’installation. Une manière de faire de l’exposition moins une succession d’œuvres qu’un véritable espace d’expérience.',
            authors: [{ name: 'Le Temps', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 05:30',
            modified: '',
            readTime: '7 min. de lecture',
            rub: 'Culture',
            partner: true,
            url: 'https://www.letemps.ch/article/klodin-erb-ou-l-art-de-brouiller-les-frontieres-du-vivant',
            blocks: [
              { isH: true, text: 'Dès l’entrée dans la Grange, une forêt semble veiller sur le visiteur' },
              {
                isP: true,
                text: 'Accrochée en hauteur comme une rosace dans une cathédrale, la peinture Secret of Dreams (2020) représente une forêt crépusculaire vue en contre-plongée. Elle agit comme une sorte de clé de voûte de l’exposition et installe d’emblée une atmosphère où le rêve, l’inconscient et les métamorphoses peuvent prendre place.',
              },
              {
                isP: true,
                text: '![Klodin Erb, «Secret of Dreams» [«Secret des rêves»], 2020, peinture au spray et huile sur toile, 135 x 105 cm. Courtoisie de l’artiste et Galerie Urs Meile. — © Studio Oliver Kümmerli](https://letemps-17455.kxcdn.com/photos/db62813c-d4cd-48b1-8e2a-234e3d6f0f27/large "Klodin Erb, «Secret of Dreams» [«Secret des rêves»], 2020, peinture au spray et huile sur toile, 135 x 105 cm. Courtoisie de l’artiste et Galerie Urs Meile. — © Studio Oliver Kümmerli")',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Depuis plusieurs décennies, Klodin Erb explore les possibilités de la peinture tout en cherchant constamment à en repousser les limites. Son langage peut être expressif ou minimal, pop ou surréaliste, ludique ou inquiétant. Ses œuvres ne se laissent pas facilement enfermer dans une catégorie. Elles procèdent plutôt par associations, déplacements et métamorphoses. Une image en appelle une autre, un motif populaire rencontre une référence à l’histoire de l’art, une figure familière se transforme en créature ambiguë.',
              },
              {
                isP: true,
                text: 'Cette liberté formelle correspond à une conviction plus profonde: pour Klodin Erb, la peinture n’est pas un territoire clos. Elle peut absorber d’autres médiums, d’autres récits et d’autres manières de percevoir le monde. Toiles réalisées en série, installations monumentales, bandes sonores, vidéos et collages composent ainsi un vocabulaire volontairement éclectique et souvent punk. Les différents éléments se répondent, se contaminent et déplacent notre regard.',
              },
              { isH: true, text: 'Un monde où les contraires cohabitent' },
              {
                isP: true,
                text: 'L’exposition présentée dans la Grange de la Ferme-Asile est conçue comme un ensemble immersif autour d’une question aussi ancienne qu’actuelle: qu’est-ce qui nous relie aux autres formes de vie?',
              },
              {
                isP: true,
                text: 'Klodin Erb s’intéresse aux interdépendances qui structurent le vivant. Elle observe notamment les relations de domination entre les espèces et les hiérarchies que nous avons construites pour organiser notre rapport au monde. Qui décide de ce qui est supérieur ou inférieur? Comment en sommes-nous arrivés à exploiter le corps féminin au nom de la procréation? Pourquoi certaines formes de vie nous semblent-elles proches, quand d’autres nous apparaissent comme étrangères, menaçantes ou insignifiantes? Et que devient notre prétendue identité dès lors que nous acceptons de la penser comme quelque chose de mouvant, traversé par d’autres êtres?',
              },
              {
                isH: true,
                text: 'L’exposition ne développe pas ces questions de manière théorique: elle les met en scène',
              },
              {
                isP: true,
                text: 'Au centre de la Grange, Wolfslaterne («Lanterne du loup», 2017) fait tourner lentement son théâtre d’ombres. Cette installation monumentale projette sur les murs, sur des pans de jute suspendus et jusque sur les corps des visiteurs des silhouettes de loups, de fantômes et d’humains. Les visiteurs ne sont plus seulement face à l’œuvre: leurs propres corps entrent dans le jeu des métamorphoses. Le loup, figure traditionnelle du prédateur menaçant, se retrouve lui-même captif d’un immense jouet qui tourne sans fin. Une manière aussi ludique qu’inquiétante de déplacer les rapports de pouvoir.',
              },
              {
                isP: true,
                text: '!Klodin Erb, «Wolfslaterne» («Lanterne du loup»), 2017, technique mixte (métal, plexiglas, moteur, ampoule), projection à dimensions variables, 100 x 320 cm + chaîne de suspension. Courtoisie de l’artiste et Galerie Urs Meile. — © Julie Lovens, Kunsthaus Biel Centre d’art Bienne, 2018, 2017, technique mixte (métal, plexiglas, moteur, ampoule), projection à dimensions variables, 100 x 320 cm + chaîne de suspension. Courtoisie de l’artiste et Galerie Urs Meile. — © Julie Lovens, Kunsthaus Biel Centre d’art Bienne, 2018")',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Face à cette installation, une autre structure circulaire accueille Elf Hauben («Onze coiffes», 2023). Inspirée du livre La Servante écarlate de Margaret Atwood, l’œuvre évoque l’exploitation du corps des femmes à des fins procréatives. Mais les coiffes sont ici privées des têtes qu’elles devraient recouvrir. Disposées selon une séquence qui évoque un mouvement de tête disant non, elles semblent échapper aux injonctions patriarcales et affirmer leur refus. Peintes sur du cuir d’agneau et fixées avec du crin de cheval synthétique, elles font également surgir une autre chaîne d’exploitation, celle qui relie le corps humain à celui de l’animal. Chez Klodin Erb, les frontières entre les êtres ne sont donc jamais seulement une question d’apparence: elles révèlent aussi des systèmes de domination et de dépendance.',
              },
              {
                isP: true,
                text: 'Entre ces deux grandes installations, la série de dessins Tattoos (2016-2017) fait office de trait d’union. Elle trouve son origine dans The Sweet Lemon Ballad (2016), une vidéo dans laquelle Klodin Erb réalise une forme d’autoportrait pour le moins inattendue: elle devient un citron.',
              },
              {
                isP: true,
                text: 'Impertinent, sensuel et parfois franchement lubrique, ce citron revendique sa capacité à se transformer. Il peut devenir une planète, un sein, un chapeau. Avec ses titres surréalistes ou psychanalytiques, Klodin Erb rappelle que l’essentiel n’est finalement pas la forme que prend un être, mais sa capacité à se modifier.',
              },
              {
                isP: true,
                text: 'Le citron devient ainsi bien plus qu’un simple motif amusant. Il donne son titre à l’exposition et résume à sa manière l’un de ses enjeux fondamentaux: ne jamais considérer une identité comme définitive et accueillir l’inconfort comme une opportunité. On finit par avoir l’art de Klodin Erb «dans la peau», comme un citron qui pique et revitalise à la fois.',
              },
              {
                isP: true,
                text: 'L’humour joue ici un rôle essentiel. Il permet de déplacer les certitudes sans donner de leçon. Une image peut faire sourire avant de devenir plus dérangeante. Une forme séduisante peut dissimuler une question plus profonde. Une association apparemment absurde peut ouvrir une réflexion sur notre manière de considérer ce qui nous entoure.',
              },
              {
                isP: true,
                text: 'C’est peut-être là que réside la force de cette exposition: elle ne demande pas au visiteur d’adopter un discours, mais de se laisser déplacer. De regarder un loup autrement, de considérer un citron comme un être capable de métamorphose, de voir dans une coiffe un geste de résistance ou de découvrir son propre corps mêlé aux ombres projetées sur les murs.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Une artiste majeure de la scène suisse' },
              {
                isP: true,
                text: 'Klodin Erb (*1963, Winterthour) compte parmi les figures majeures de la peinture suisse contemporaine. Lauréate du prestigieux Prix Meret Oppenheim en 2022, elle vit et travaille à Zurich. Convaincue que «l’art ne doit pas être élitiste, qu’il doit parler directement aux gens», elle explore les possibilités et les limites de la peinture tout en investissant d’autres médiums tels que le textile, la vidéo, le son, l’installation ou le collage. Ses œuvres figurent dans des collections de différents musées suisses, dont le Aargauer Kunsthaus, le Kunstmuseum Bern, le Kunst Museum Winterthur, le Museum zu Allerheiligen Schaffhausen, le Kunsthaus Biel Centre d’Art Bienne, la Graphische Sammlung ETH Zürich, le Kunstmuseum Solothurn, le Musée des beaux-arts Le Locle ainsi que de nombreuses collections publiques et privées. Parmi ses expositions monographiques les plus importantes, citons Le Grand Drame au Centre culturel suisse à Paris (jusqu’au 24 décembre 2026), Le rideau tombe un chien aboie à l’Aargauer Kunsthaus, Aarau (2025-2026), Toutes le savent, même les anges au Musée des beaux-arts Le Locle (2025), _A different kind of furs _à l’Istituto Svizzero, Rome (2023), Die Wolfslaterne au Kunsthaus Biel Centre d’Art Bienne (2018) et Das Mädchen der Bär das Tier auf dem Möbel au Museum zu Allerheiligen Schaffhausen (2008).',
              },
              { isH: true, text: 'Autour de l’exposition' },
              {
                isP: true,
                text: 'Cette dimension de rencontre se prolongera tout au long de l’exposition. Le vernissage aura lieu le samedi 10 octobre à 18h, en présence de l’artiste. Une visite en avant-première, destinée aux membres de la Ferme-Asile et menée avec la curatrice invitée Céline Eidenbenz, est prévue le même jour à 17h.',
              },
              {
                isP: true,
                text: 'Le programme associé à l’exposition multipliera ensuite les occasions de découvrir l’univers de Klodin Erb sous d’autres angles. Le 14 novembre, la Nuit des musées proposera une soirée particulière, ponctuée notamment par une lecture performée du Dictionnaire signé par Eva Seck, librement inspiré des œuvres de l’artiste, qui sera interprété par la comédienne Kayije Kagame.',
              },
              {
                isP: true,
                text: 'Les familles seront également invitées à entrer dans le jeu des images le 21 novembre lors d’un Arty Family Time. Le duo Plume et Pinceau les accompagnera dans la création d’un cadavre exquis, faisant de la métamorphose et de l’association libre une expérience collective.',
              },
              {
                isP: true,
                text: 'Le 10 décembre, l’essayiste Marielle Macé donnera une conférence dessinée autour de son livre Respire, accompagnée de dessins réalisés en direct par Morgane Ischer. Le 17 décembre, une Visite express’ proposera, en vingt minutes, un commentaire de l’exposition suivi d’un expresso.',
              },
              {
                isP: true,
                text: 'Enfin, le 10 janvier 2027, le finissage offrira une dernière occasion de parcourir l’exposition lors d’une visite commentée, suivie d’un apéritif.',
              },
              { isPub: true, text: '' },
              { isP: true, text: '• * *' },
              { isP: true, text: 'Exposition Klodin Erb' },
              {
                isP: true,
                text: 'La Grange Du 11 octobre 2026 au 10 janvier 2027 Mercredi à dimanche, 12h-18h Fermé lundi et mardi',
              },
              {
                isP: true,
                text: 'Vernissage: samedi 10 octobre 2026 à 18h, en présence de l’artiste Curatrice invitée: Céline Eidenbenz',
              },
            ],
          },
          544125: {
            id: 544125,
            title:
              "Permis et seniors: alors que la population vieillit, les méthodes d'évaluation de la conduite après 75 ans sont de plus en plus contestées",
            chapo:
              "Une étude nationale pointe les failles du système d'évaluation des conducteurs de plus de 75 ans: tests non harmonisés et médecins auto-déclarés compétents sans formation obligatoire. Les chercheurs préconisent une grille à quatre niveaux pour sortir du système binaire «apte ou inapte» et mieux gérer les situations où des troubles légers existent sans danger immédiat. L'OFROU temporise face à un dossier politiquement explosif, alors que le vieillissement démographique rend la réforme inévitable selon les experts.",
            authors: [{ name: 'Aïna Skjellaug', initials: 'AS' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 17:29',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/permis-de-conduire-et-seniors-une-etude-montre-que-le-systeme-doit-etre-reforme',
            blocks: [
              {
                isP: true,
                text: 'Alors que la population vieillit, les méthodes actuelles pour évaluer la capacité de conduite après 75 ans sont de plus en plus contestées par les spécialistes. L’Office fédéral des routes (Ofrou) vient de recevoir les conclusions de l’étude nationale Drive Check, et la pression monte pour réformer un système jugé fragmenté et dépassé par les spécialistes du secteur.',
              },
              {
                isP: true,
                text: 'Commanditée par l’Ofrou et menée durant un peu plus de 2 ans par un consortium d’institutions suisses, dont la Haute Ecole spécialisée de Suisse occidentale (HES-SO/HETSL), l’Unité de médecine et psychologie du trafic (UMPT) du CHUV et les Hautes Ecoles spécialisées zurichoise et bernoise, l’étude dresse un constat critique: les outils de dépistage actuels manquent de fiabilité et la formation des médecins généralistes laisse à désirer.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Des tests neuropsychologiques isolés et insuffisants' },
              {
                isP: true,
                text: 'Aujourd’hui, l’évaluation de la capacité à prendre le volant chez une personne âgée ou souffrant de troubles cognitifs repose largement sur des batteries de tests psychométriques en cabinet. Or, ces examens théoriques peinent à prédire le comportement réel sur la chaussée.',
              },
              {
                isP: true,
                text: '«Aucun test ne peut prédire seul ce qui va se passer sur la route», explique Isabel Margot-Cattin, professeure en ergothérapie à la HES-SO et coresponsable de l’étude. «Les tests sont devenus de plus en plus précis, mais chaque neuropsychologue utilise sa propre série de tests. Il y a un manque d’harmonisation, et ils ne peuvent pas tenir compte du trafic ou des conditions réelles de conduite.»',
              },
              { isH: true, text: 'Le flou de l’auto-déclaration médicale' },
              {
                isP: true,
                text: 'En Suisse, l’examen médical obligatoire à partir de 75 ans est le plus souvent réalisé par le médecin de famille. Mais le cadre légal actuel permet à ces praticiens de s’auto-déclarer compétents, au niveau 1, auprès du Service des automobiles de leur canton, sans avoir suivi la moindre formation spécifique en médecine du trafic.',
              },
              {
                isP: true,
                text: 'Pour les chercheurs, cette brèche doit être colmatée au plus vite. L’étude recommande de supprimer ce système d’auto-déclaration et de rendre obligatoire une formation d’au moins une journée pour tous les médecins évaluateurs. «L’idée est que tout le monde soit formé au minimum», insiste Isabel Margot-Cattin, soulignant l’écart majeur avec les experts de niveau 4, comme le Dr Cristian Palmiere de l’UMPT, qui suivent jusqu’à deux ans de spécialisation.',
              },
              {
                isP: true,
                text: 'Cette inégalité dans l’évaluation entraîne également une iniquité de traitement selon le canton de résidence des usagers. Dans le canton de Vaud, par exemple, la ligne de conduite est particulièrement stricte: c’est l’aptitude totale ou le retrait définitif, sans réelle place pour des aménagements.',
              },
              { isH: true, text: 'Sortir du binaire: vers une échelle à quatre niveaux' },
              {
                isP: true,
                text: 'Pour sortir de l’alternative couperet «apte ou inapte», l’étude Drive Check préconise d’introduire une grille à quatre niveaux. Une absence de contre-indication, une conduite sous soutien, une transition vers l’arrêt et, pour les cas les plus graves, un retrait immédiat.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Cette gradation permettrait de mieux gérer la «zone grise», ces situations où des troubles légers existent sans pour autant représenter un danger immédiat. Elle ouvrirait la porte à des évaluations conjointes sur route associant moniteurs de conduite et ergothérapeutes, à l’image de ce qui se pratique dans plusieurs pays anglo-saxons.',
              },
              {
                isP: true,
                text: 'Le retrait brutal du permis est vécu par beaucoup comme une peine sociale. «Retirer le permis à un senior, c’est lui couper sa vie sociale, surtout si la décision est forcée et non préparée», rappelle Isabel Margot-Cattin. «C’est assez traumatisant. Pourtant, on estime qu’il y a entre 7 et 10 ans d’espérance de vie sans permis. Il faut anticiper cette transition dès 60 ou 65 ans pour savoir comment on se déplacera dans un futur pas si éloigné. Il s’agit de se préparer, pas d’arrêter à 60 ans!»',
              },
              {
                isP: true,
                text: 'Actuellement, l’accompagnement vers les alternatives de mobilité comme les transports publics, les services bénévoles ou les taxis reste très lacunaire et abandonné aux initiatives locales. Un manque d’anticipation qui se traduit parfois par une dépression, un isolement et une surcharge pour les proches aidants.',
              },
              {
                isLire: true,
                text: '«Le vieillissement démographique n’est pas synonyme de vieillissement de la société»',
              },
              {
                isP: true,
                text: 'Sur le terrain, ces recommandations suscitent de vives réactions, illustrant le fossé entre théorie académique et réalité rurale. Patrice Clivaz, président de la Fédération valaisanne des seniors, témoigne de situations souvent dramatiques. «La perte du permis est une véritable condamnation, en particulier en montagne où les transports publics ne pallieront jamais l’habitat dispersé. Pour beaucoup, conduire reste une condition de survie pour accéder aux soins ou faire ses courses, sous peine d’un déménagement forcé.» Si Patrice Clivaz se dit ouvert à une évaluation progressive à quatre niveaux, appuyée sur les aides technologiques du véhicule, il fixe un seuil plus tardif, autour de 80 ans, réservant le retrait strict aux pathologies très lourdes.',
              },
              {
                isP: true,
                text: 'Même constat d’incompréhension du côté des bassins urbains et périurbains. «Dans mon cercle d’amis, on ne constate pas une peur irraisonnée de perdre son permis, mais plutôt une réelle hantise face à ces examens de capacités», confie Michel Christinat, membre du groupe Mobilité réduite à Renens. «Ces tests avec dessins, chronomètres et exercices abstraits nous semblent bien peu inclusifs et très peu représentatifs de ce qu’on cherche à évaluer sur la route.» S’il salue la proposition d’une grille de capacités graduée, il tempère vivement l’idée d’une préparation dès 60-65 ans proposée par les chercheurs. «C’est vraiment trop tôt! Pourquoi ne pas imaginer plutôt une mince brochure informative juste après 65 ou 70 ans? Il existe déjà des cours de préparation à la retraite dans certaines administrations ou entreprises; ce serait une piste facultative à étendre.»',
              },
              {
                isP: true,
                text: 'Pour Michel Christinat, le véritable nœud du problème réside dans les incitations financières et les alternatives réelles, particulièrement timides. «Pour pousser vers les transports publics (TP), j’ai reçu un bon de 60 francs du canton, c’est chiche. Un abonnement Mobilis gratuit pour six ou douze mois provoquerait un essai chez le destinataire! Pour les gens de la campagne, très mal desservis par les TP, il faudrait créer des solutions fortement subventionnées: bons de taxi, Uber, ou réseaux de bénévoles locaux.»',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Prudence fédérale et blocages politiques' },
              {
                isP: true,
                text: 'Face aux résultats de cette commande, l’Ofrou, lui, temporise. La Berne fédérale indique «prendre connaissance des résultats» et procéder à une «analyse technique», rappelant que «la sécurité routière ne dépend pas uniquement de l’âge, mais aussi des aptitudes propres à chacun». Au-delà de ces déclarations succinctes, aucune révision légale n’est promise à ce stade.',
              },
              {
                isP: true,
                text: 'Il faut dire que le sujet est politiquement explosif. Modifier la loi sur la circulation routière demande un consensus parlementaire délicat. «Ce n’est pas une mesure électorale gagnante et, si l’on regarde l’âge des parlementaires, ils sont souvent plus proches de la tranche d’âge contrôlée que de celle de l’examen de conduite», relève Isabel Margot-Cattin.',
              },
              { isLire: true, text: 'La moitié des votants ont plus de 60 ans, et ce n’est pas forcément un problème' },
              {
                isP: true,
                text: 'Malgré ces inerties institutionnelles, le vieillissement démographique rend la réforme inévitable. Les auteurs du rapport plaident pour une véritable stratégie nationale de mobilité intégrant la formation interdisciplinaire des professionnels de santé et un meilleur soutien aux seniors.',
              },
              {
                isP: true,
                text: 'Pour continuer le débat: Evénement gratuit et ouvert à tous sur inscription: «Les seniors face à l’arrêt de la conduite. Comment anticiper? Comment accompagner?», le 24 novembre 2026 à Lausanne.',
              },
            ],
          },
          544176: {
            id: 544176,
            title:
              'Les maçons vaudois obtiennent davantage de vacances pour les apprentis et une meilleure protection face aux conditions météorologiques',
            chapo:
              'Les maçons vaudois bénéficient d’une nouvelle Convention collective de travail (CCT) qui prévoit notamment plus de vacances pour les apprentis ainsi que des critères météorologiques hivernaux comme estivaux pour mieux protéger la santé des travailleurs. Ce texte vient compléter la nouvelle convention nationale (CN) 2026-2031, approuvée en décembre dernier.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 15:01',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Vaud',
            partner: false,
            url: 'https://www.letemps.ch/article/les-macons-vaudois-obtiennent-jusqu-a-dix-semaines-de-vacances-pour-les-apprentis-et-une-meilleure-protection-face-aux-conditions-meteorologiques',
            blocks: [
              {
                isP: true,
                text: 'Dans le détail, la CCT vaudoise prévoit que les vacances d’un apprenti de 1re année passent de cinq à dix semaines par an, et suivent un schéma dégressif au fil de la formation, à savoir 8 semaines en 2e année et 6 semaines en 3e année. Durant ces congés supplémentaires, les apprentis doivent toutefois effectuer un travail individuel de consolidation des bases théoriques, réalisable en une quinzaine de minutes quotidiennes sur un téléphone ou un ordinateur portable.',
              },
              {
                isP: true,
                text: 'Ce projet pilote vaudois, baptisé «génération Z», a pour objectif de contrer la chute de 40% des nouveaux contrats d’apprentissage constaté ces dix dernières années. Lancé en 2024, il est désormais intégré dans la CCT. «Nous avons des retours très positifs. Les jeunes sont ravis et cela rend le passage de l’école au chantier moins rude», s’est réjoui Pietro Carobbio, responsable construction au syndicat Unia Région Vaud, lundi devant les médias à Lausanne.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Deux fois plus d’apprentis' },
              {
                isP: true,
                text: 'La mesure semble fructueuse puisque le nombre de contrats d’apprentissage signés a doublé entre 2024 et 2026, passant de 35 à 70. «C’est encourageant de voir que ça va dans le bon sens», a déclaré Jean-Luc Jaquier, président du groupe vaudois des entreprises de maçonnerie et du génie civil. Il a souligné que les cours allaient au-delà des exigences fédérales, favorisant l’évolution d’un jeune au cours de sa carrière.',
              },
              {
                isLire: true,
                text: 'La nouvelle convention dans la construction rendra-t-elle le métier plus attractif?',
              },
              {
                isP: true,
                text: 'La nouvelle CCT formule également des critères météorologiques à partir desquels une entreprise doit prendre des mesures pour protéger la santé des travailleurs. Ceux-ci sont fixés à un ressenti de la température de -8 °C, à 1 mm de pluie ou 1 cm de neige par heure, ainsi qu’à une température de plus de 33 °C à l’ombre. Les mesures peuvent consister en du travail à l’intérieur ou à l’ombre, et aller jusqu’à un arrêt complet du travail.',
              },
              {
                isP: true,
                text: 'En cas d’arrêt du travail, le canton dispose d’un fonds, baptisé «Fond santé et sécurité des Institutions vaudoises de la construction» (IVC) destiné à indemniser les heures perdues. Cet été, il a délivré quelque 1,1 million de francs à plus de 4000 travailleurs, en hausse quasi constante depuis 2021.',
              },
              { isH: true, text: 'Des revendications liées au climat' },
              {
                isP: true,
                text: 'Outre la nouvelle CCT, les partenaires sociaux ont présenté des revendications communes, relatives au réchauffement climatique. Ils demandent ainsi une modification de la loi sur le chômage afin que celle-ci puisse prendre en charge les heures perdues en cas de canicule, ainsi qu’une dérogation au niveau cantonal pour pouvoir commencer et finir plus tôt le travail en période de canicule.',
              },
              {
                isLire: true,
                text: 'Horaires, indemnités chômage, pénalités… Le casse-tête de la canicule sur les chantiers',
              },
              {
                isP: true,
                text: 'Ils demandent également la désignation d’une autorité cantonale (médecin cantonal ou autre) susceptible de décider de l’adoption de cet horaire, ainsi que l’arrêt des sanctions pour les retards de chantiers lorsque ceux-ci sont causés par la canicule. «On veut être prêts pour l’été 2027, où on risque d’être confronté à ces mêmes problèmes», a conclu Pietro Carobbio.',
              },
            ],
          },
          543895: {
            id: 543895,
            title: 'A Fribourg, le confort thermique des piétons au cœur d’une étude scientifique',
            chapo:
              'Le projet «Coolwalk» analyse pendant quatre ans l’impact des canicules sur les déplacements piétons à Fribourg pour proposer des aménagements urbains adaptés au changement climatique. L’étude croisera les itinéraires piétons avec des modèles microclimatiques pour identifier les zones problématiques en cas de fortes chaleurs et suggérer des stratégies d’intervention.',
            authors: [{ name: 'Olga Yurkina', initials: 'OY' }],
            location: '',
            published: 'Publié le 1 octobre 2026 à 15:10',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Sciences',
            partner: false,
            url: 'https://www.letemps.ch/article/a-fribourg-le-confort-thermique-des-pietons-au-coeur-d-une-etude-scientifique',
            blocks: [
              {
                isP: true,
                text: 'Alors que la Suisse a vécu son été le plus chaud, selon les données de MétéoSuisse, et que le mois d’août a battu le record des températures au niveau mondial, l’adaptation des aménagements urbains au changement climatique s’impose de plus en plus dans le débat politique et fait l’objet d’études visant à esquisser des solutions. Parmi elles, le projet «Coolwalk», lancé en septembre et soutenu par le Smart Living Lab de Fribourg, un centre de recherche consacré à l’avenir de l’environnement bâti. Il s’étendra sur une période de quatre ans et analysera l’impact du dérèglement climatique sur les habitudes des piétons en ville. L’objectif final: proposer des pistes pour concevoir des espaces publics adaptés du point de vue du confort thermique.',
              },
              {
                isP: true,
                text: '«Nous analyserons les itinéraires piétons, puis croiserons cette cartographie des déplacements avec des modèles microclimatiques qui tiennent compte de l’évolution des températures dans les différentes zones de la ville. Cela permettra d’identifier les endroits problématiques en cas de fortes chaleurs et de suggérer des stratégies d’aménagement adaptées», explique Andrew Sonta, l’un des porteurs du projet, qui dirige un laboratoire de l’EPFL consacré au développement durable centré sur l’humain.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: '«Les vagues de chaleur constituent un nouveau défi pour la planification urbaine et la mobilité piétonne en ville, renchérit son collègue Marc Vonlanthen, professeur à la Haute Ecole d’ingénierie et d’architecture de Fribourg, qui copilotera le projet. Repenser l’espace public en tenant compte de l’exposition à la chaleur aura un effet positif sur la santé publique, la cohésion sociale et aussi la vitalité économique des quartiers.»',
              },
              { isH: true, text: 'Garder les villes attractives' },
              {
                isP: true,
                text: 'Une étude menée dans le quartier de la Jonction à Genève cet été a mis en évidence l’importance des haltes ombragées pour la mobilité piétonne, notamment pour les populations vulnérables. «Les premiers résultats suggèrent que la mise en place d’îlots de fraîcheur pour relier différents lieux de vie a facilité les déplacements et amélioré le bien-être des habitants. L’enjeu est maintenant d’en retirer des recommandations pour que ce type d’aménagement puisse être reproduit ailleurs», commente Julien Forbat, chercheur au département de sociologie de l’Université de Genève, à l’origine du projet Marche au frais.*',
              },
              {
                isLire: true,
                text: 'Plongée dans les laboratoires qui élaborent les solutions de demain pour adapter nos logements aux canicules',
              },
              {
                isP: true,
                text: 'Si des solutions simples, comme les modules végétalisés, peuvent améliorer considérablement, au niveau local, la qualité de vie dans les centres urbains soumis à de fortes chaleurs, Andrew Sonta et Marc Vonlanthen espèrent que les données recueillies grâce à Coolwalk fourniront également des informations utiles aux autorités publiques pour une planification urbaine adaptée sur le long terme. «Les procédures pour des projets d’envergure prennent beaucoup de temps. Avoir des données sur les zones où les canicules risquent d’impacter la mobilité piétonne permettra d’anticiper le développement urbain dans le contexte du changement climatique», disent les chercheurs. Si Fribourg est le premier cas d’étude, l’ambition est de porter ce projet à d’autres villes.',
              },
              {
                isP: true,
                text: 'Au niveau européen, de plus en plus de villes développent des stratégies pour faciliter les déplacements en cas de fortes chaleurs. Bordeaux s’est fixé comme objectif de garantir l’accès à un espace de fraîcheur en moins de cinq minutes à pied pour chaque habitant. Stuttgart a intégré les mesures contre la chaleur dans sa politique urbaine. A Almada, au Portugal, un projet européen teste une combinaison de mesures, entre interventions architecturales et végétalisation, pour faire descendre les températures en centre-ville de 3 degrés.',
              },
              {
                isP: true,
                text: '«Le changement climatique affecte déjà notre façon d’utiliser l’espace urbain, conclut Andrew Sonta. L’intégrer dans la planification urbaine dès maintenant permettra de garder nos villes vivantes et habitables à l’avenir.»',
              },
              {
                isP: true,
                text: '* Mené dans le cadre du Living Lab Jonction, le projet est soutenu par la Fondation Modus et réalisé en partenariat avec UltraModula et les Pépinières genevoises.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Les grandes villes d’Europe s’adaptent trop lentement aux risques sanitaires du changement climatique, alerte le Lancet',
              },
            ],
          },
          544239: {
            id: 544239,
            title: 'Frappée par une crise du logement sans précédent, l’Europe se rebelle contre ses élites',
            chapo:
              'La crise du logement qui a poussé le premier ministre espagnol Pedro Sánchez à annoncer des législatives anticipées touche toute l’Europe. La valeur moyenne des habitations mises en vente dans l’Union européenne depuis 2010 a crû de 55%, alors que le prix des locations grimpait de 27%, selon la Fondation pour l’amélioration des conditions de vie et de travail (Eurofound). Durant la même période, les salaires n’ont augmenté que de 20% à l’échelle du continent.',
            authors: [{ name: 'Julie Zaugg', initials: 'JZ' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 19:07',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Europe',
            partner: false,
            url: 'https://www.letemps.ch/article/frappee-par-une-crise-du-logement-sans-precedent-l-europe-se-rebelle-contre-ses-elites',
            blocks: [
              {
                isP: true,
                text: 'Certains pays font office de points chauds. Le Portugal, les Pays-Bas, la Pologne, la Hongrie et la Suisse sont devenus inabordables pour les ménages souhaitant acquérir un bien immobilier, constatent Franziska Sielker et Selim Banabak, de l’Université technique de Vienne, qui viennent de publier une étude fondée sur l’analyse de plus de 22 millions d’annonces immobilières dans 31 pays. Le Portugal, la Grèce, la Bulgarie et l’Irlande ont quant à eux vu leurs loyers exploser depuis une dizaine d’années.',
              },
              { isH: true, text: 'Les zones rurales aux abords des villes sont aussi touchées' },
              {
                isP: true,
                text: 'Ce bilan cache toutefois d’importantes disparités régionales. «Les zones urbaines, notamment les capitales, sont particulièrement touchées», souligne Franziska Sielker. Une majorité de citadins (59% des acquéreurs et 65% des locataires) vivent dans une zone où un salaire moyen ne leur permet d’accéder qu’à un logement de moins de 50 m², selon son étude. A Madrid, un appartement de deux pièces au centre-ville absorbe 74% du revenu net moyen local; à Londres, il s’agit de 75% et à Lisbonne, de 116%, selon une étude de la Deutsche Bank.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'En vingt ans, les prix des logements ont augmenté de 88%: les classes moyennes françaises basculent dans la colocation',
              },
              {
                isP: true,
                text: '«Cet effet a tendance à se répercuter sur les régions voisines, au fur et à mesure que les citadins quittent la ville en quête de logements moins chers tout en continuant de travailler en ville», précise-t-elle. Elle cite le cas de la région entre Berne et Zurich, qui attire de nombreux pendulaires, faisant augmenter les prix alors même qu’il s’agit de zones rurales. Les régions touristiques, notamment les côtes espagnoles, portugaises, françaises, grecques ou croates, ainsi que les stations de ski alpines, sont également frappées de plein fouet par le manque de logements abordables.',
              },
              { isH: true, text: 'La crise se fait sentir à tous les échelons de la société' },
              {
                isP: true,
                text: 'Les causes de la crise sont multiples: des taux d’intérêt élevés qui découragent les acquisitions immobilières, un vieillissement de la population qui empêche le transfert des appartements à la génération suivante et la hausse du nombre de ménages à une seule personne. «Il faudrait aussi construire davantage de logements, notamment sociaux», relève Franziska Sielker. Rien qu’en 2025 l’Union européenne aurait eu besoin de 1 million d’unités en plus pour répondre à la demande, selon la Banque européenne d’investissement.',
              },
              {
                isP: true,
                text: '«Mais en ville, les friches industrielles qui ont pu être converties en habitations ces dernières décennies sont épuisées, dit la professeure d’urbanisme. Au bord de la mer et en montagne, on manque tout simplement de place.» Dans les zones touristiques, l’«effet Airbnb» contribue en outre à pousser les prix à la hausse «en mettant les résidents locaux en compétition avec les voyageurs pour l’obtention de logements», souligne-t-elle.',
              },
              {
                isP: true,
                text: 'Les effets de cette crise du logement se font sentir à tous les échelons de la société. «Obligés de déménager en banlieue, une partie des résidents urbains vont chercher du travail plus près de leur nouveau lieu de résidence, relève George Melios, un chercheur de la London School of Economics qui étudie les comportements des citoyens. Or, comme les salaires sont plus bas en dehors des centres urbains, cela impacte leur pouvoir d’achat.» En ville, les employeurs peinent à recruter des travailleurs dans certaines professions, notamment les métiers manuels moins bien rémunérés.',
              },
              {
                isP: true,
                text: 'Les jeunes peinent quant à eux à prendre leur indépendance. En Irlande, la part des 25 à 34 ans qui vivent toujours chez leurs parents est passée de 23% à 40% entre 2013 et 2023. Moins mobiles, ils ne parviennent pas à décrocher un premier emploi, alimentant les statistiques sur le chômage des jeunes. Lorsqu’ils se mettent en couple, ils retardent leur projet d’enfants.',
              },
              {
                isP: true,
                text: 'En 2025: Le drame du logement en Espagne: «Si cela continue, on fera la grève des loyers» ### La gauche en profite',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Le manque de logements abordables façonne également les attitudes politiques. «Lorsque l’écart se creuse entre le prix des habitations dans un espace géographique donné, les électeurs se mettent à réclamer davantage de redistribution de la part de l’Etat tout en adressant des reproches au gouvernement en place, souligne George Melios, qui a étudié le phénomène en Espagne, au Royaume-Uni et en Grèce. Cela les éloigne des partis de centre droit et les pousse dans les bras de la gauche.»',
              },
              {
                isP: true,
                text: 'Il cite le cas du Royaume-Uni, où les travaillistes ont récemment pris le pouvoir, notamment sur la base de promesses électorales ayant trait au logement. Le nouveau premier ministre britannique Andy Burnham a fait campagne cet été en promettant le plus important programme de construction de logements sociaux depuis l’après-guerre. Son prédécesseur Keir Starmer a considérablement renforcé le droit des locataires.',
              },
              {
                isP: true,
                text: 'A Berlin, Elif Eralp du parti Die Linke a remporté les élections régionales en septembre, après avoir promis de «rendre Berlin abordable» et d’exproprier les grandes sociétés immobilières. «Ce sont surtout les locataires dans les centres urbains qui font le choix de la gauche», relève toutefois George Melios.',
              },
              {
                isP: true,
                text: 'Dans les régions postindustrielles cumulant une part importante de gens ayant le sentiment de n’avoir pas bénéficié de la globalisation, ce sont les partis de la droite populiste qui progressent le plus sur le dos de la crise immobilière, précise-t-il. Tant Marine Le Pen en France que Giorgia Meloni en Italie et l’AfD en Allemagne en ont fait un argument de campagne.',
              },
              {
                isLire: true,
                text: 'A Berlin, capitale «pauvre mais sexy» devenue bien trop chère, l’enjeu du prix des loyers au cœur des élections',
              },
              {
                isP: true,
                text: '«La droite dure est en général opposée aux mesures interventionnistes, comme les contrôles des loyers, et à la construction de nouveaux logements, note George Melios. Son principal argument est de mettre la faute sur les migrants en appelant à réduire leur nombre ou à octroyer une préférence nationale aux habitants d’origine du pays.» Nigel Farage, le dirigeant du parti populiste Reform UK, a promis, s’il devenait premier ministre, d’interdire aux résidents étrangers de séjourner dans des logements sociaux.',
              },
            ],
          },
          542412: {
            id: 542412,
            title:
              'Pressions financières et concurrence, les motivations des géants de l’IA derrière le discours alarmiste',
            chapo:
              'Les appels d’Anthropic et d’OpenAI à ralentir le développement des modèles d’IA génératives ont provoqué un recul boursier lundi. Le discours n’est pas vraiment nouveau et la demande de davantage de régulation semble davantage motivée par une volonté d’asseoir leur domination plutôt qu’une réelle inquiétude sécuritaire. Donald Trump refuse toute régulation du secteur face à la Chine, tandis que les investisseurs attendent un retour sur investissement.',
            authors: [{ name: 'Etienne Meyer-Vacherand', initials: 'EM' }],
            location: '',
            published: 'Publié le 14 septembre 2026 à 21:35',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Intelligence artificielle',
            partner: false,
            url: 'https://www.letemps.ch/article/pressions-financieres-et-concurrence-les-motivations-des-geants-de-l-ia-derriere-le-discours-alarmiste',
            blocks: [
              {
                isP: true,
                text: 'Malgré la concurrence qu’ils se livrent, les patrons des géants américains de l’intelligence artificielle générative ont affiché une rare unité ce week-end. Le message alarmiste de Dario Amodei, directeur d’Anthropic, sur la dangerosité des IA – appelant à ralentir la cadence d’amélioration des modèles et à davantage de régulation – a reçu l’approbation, entre autres, de son homologue d’OpenAI Sam Altman et d’Elon Musk.',
              },
              {
                isP: true,
                text: 'Une unanimité qui n’a pas manqué de provoquer une réaction boursière ce lundi. A l’ouverture des marchés asiatiques, l’action du groupe japonais SoftBank, qui détient 13% d’OpenAI, accusait un recul de près de 13%. Les fabricants de composant électroniques sud-coréens, Samsung Electronics et SK Hynix ont respectivement perdu environ 4% et 6,3%. Côté américain, les fabricants de puces Intel et Nvidia reculaient d’environ 6% et de 3%.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Face à une IA capable de «prendre le contrôle de l’intégralité d’internet», les géants appellent à ralentir. Mais leur sincérité est sérieusement mise en doute',
              },
              {
                isP: true,
                text: 'Mais ce discours provoque aussi de la circonspection, d’autant qu’Anthropic et OpenAI souhaitent faire leurs premiers pas en bourse dans les mois à venir.',
              },
              { isH: true, text: 'Freiner la concurrence' },
              {
                isP: true,
                text: 'Ces propos alarmistes ne sont pas une nouveauté, et ressurgissent régulièrement. «En 2019 déjà, Dario Amodei qui était alors responsable de la recherche chez OpenAI, affirmait que le modèle GPT2 était extrêmement puissant et présentait des risques», rappelle Rolando Grandi, responsable des investissements de la société de gestion de fonds Itavera Asset Management.',
              },
              { isLire: true, text: "Mark Zuckerberg mise sur les modèles ouverts de l'IA, dominés par la Chine" },
              {
                isP: true,
                text: 'Pour le spécialiste, il ne s’agit pas tant d’une question de sécurité que de concurrence. «L’approche d’Anthropic et d’OpenAI est assez opportuniste. Le sujet n’est pas tant la dangerosité de la technologie que la crainte d’être rattrapés par les modèles open source qui se développent, poursuit-il. Ils souhaitent la mise en place d’une autorité de régulation qui établirait un standard commun pour les modèles ouverts et propriétaires, ce qui éviterait la publication des paramètres de fonctionnements de ces modèles open source. Comme on l’a vu dans d’autres domaines, cela profiterait aux gros acteurs bien établis qui ont plus de moyens pour s’adapter aux exigences réglementaires.»',
              },
              {
                isP: true,
                text: 'Les projections de revenus annualisées d’OpenAI et d’Anthropic affichent une croissance fulgurante, mais leur modèle d’affaires reste fragile. Ces derniers mois, les entreprises clientes ont commencé à freiner leur consommation de token (jeton de requête) face à l’explosion des coûts liés à leur utilisation de l’IA.',
              },
              {
                isLire: true,
                text: 'Voici la version 1.5 du modèle Apertus. Que vaut désormais cette IA publique suisse aux ambitions mondiales?',
              },
              {
                isP: true,
                text: 'Le message de Dario Amodei n’a pas convaincu les autorités américaines. Donald Trump s’est dit opposé à tout cadre qui pourrait ralentir le développement de l’IA générative face à la Chine. Sur X, David Sacks, ancien conseiller spécial du président américain sur l’intelligence artificielle, a intimé aux patrons d’OpenAI et d’Anthropic d’arrêter de prétendre avoir «besoin de la permission de quiconque» pour ralentir la cadence.',
              },
              {
                isLire: true,
                text: '«Alerte maximale», «apocalypse» et «hystérie»: aux Etats-Unis, la presse et les politiques s’embrasent sur les risques liés à l’IA',
              },
              {
                isP: true,
                text: '«Au moment où Dario Amodei publiait son message, Anthropic a également annoncé un nouveau contrat pour sécuriser la puissance de calcul, on voit bien qu’il y a un double discours», souligne Rolando Grandi. Ces dernières semaines, l’entreprise a présenté plusieurs accords de ce type en vue de son introduction en bourse qui pourrait avoir lieu à la mi-octobre. Sam Altman a lui confirmé qu’OpenAI ne procéderait pas à une IPO en 2026.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Ces appels à la prudence peuvent aussi s’expliquer par une volonté des deux géants d’apparaître comme plus responsables, mais aussi de préparer les investisseurs à une réalité financière moins mirobolante qu’attendu dans le cadre de leur cotation. «Anthropic est en train d’ajuster son reporting pour retirer les effets de la «distillation» chinoise [technique consistant à soumettre un très grand nombre de requêtes à un modèle et utiliser les données générées pour entraîner un autre modèle, ndlr] et les 10 milliards de dollars de token utilisés par Meta. Une fois qu’il disposera de son propre modèle suffisamment solide, le groupe arrêtera ses dépenses», détaille Rolando Grandi.',
              },
              {
                isLire: true,
                text: 'Revenus, valorisation, introduction en bourse: Anthropic a-t-elle vraiment dépassé OpenAI?',
              },
              {
                isP: true,
                text: 'Dernière pression qui rend peu probable une concrétisation de ces discours: celle des investisseurs et des entreprises comme Nvidia et Microsoft qui ont misé des dizaines de milliards de dollars dans OpenAI et Anthropic et qui attendent un retour sur investissement.',
              },
            ],
          },
          543714: {
            id: 543714,
            title: 'L’Estonie accuse les services secrets russes d’être derrière l’incendie d’une usine de drones',
            chapo:
              'L’Estonie accuse formellement les services secrets russes d’avoir commandité l’incendie d’une usine de drones à Tallinn mi-août. L’OTAN et l’UE affichent leur solidarité alors que les attaques hybrides russes se multiplient: drone piégé en Allemagne, tirs sur un hélicoptère danois, violation d’espace aérien en Pologne. L’Union européenne tente d’affiner sa réponse collective en discutant d’un mécanisme d’urgence inspiré de l’article 4 de l’OTAN pour contrer cette escalade.',
            authors: [{ name: 'Valérie de Graffenried', initials: 'VG' }],
            location: '',
            published: 'Publié le 29 septembre 2026 à 16:52',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Europe',
            partner: false,
            url: 'https://www.letemps.ch/article/l-estonie-accuse-les-services-secrets-russes-d-etre-derriere-l-incendie-d-une-usine-de-drones',
            blocks: [
              {
                isP: true,
                text: 'Les responsables de l’OTAN et de l’Union européenne ont rapidement emboîté le pas aux autorités estoniennes. Mardi, le ministre estonien des Affaires étrangères a accusé, sur X, la Russie d’être à l’origine d’un incendie survenu dans une usine de drones à la mi-août. Ni une ni deux, le secrétaire général de l’OTAN, Mark Rutte, a, une nouvelle fois, déclaré que la «campagne dangereuse d’actes hostiles» de Moscou contre les membres de l’alliance militaire ne sapera pas son unité et son soutien envers l’Ukraine. Même réaction du côté des responsables des institutions européennes, qui affichent leur «pleine solidarité».',
              },
              {
                isP: true,
                text: '«Sur la base des informations recueillies par les services de sécurité intérieure estoniens, nous pouvons affirmer avec certitude que l’incendie criminel perpétré dans les locaux de Milrem Robotics dans la nuit du 14 au 15 août à Tallinn était un acte de sabotage commandité par les services spéciaux de la Fédération de Russie», assure Margus Tsahkna sur X. L’incendie n’a pas fait de blessés. Trois suspects, dont deux au moins sont d’origine lettone, avaient été interpellés en Lettonie et remis aux autorités estoniennes.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Les Européens, impuissants face aux incursions de drones russes et ukrainiens? Un nouvel incident en Roumanie provoque des tensions',
              },
              {
                isP: true,
                text: 'Pour le président français Emmanuel Macron, la «multiplication de ces actes hostiles traduit une dangereuse fuite en avant de la part de la Russie, qui ne fera que la mener dans l’impasse». Le Kremlin a catégoriquement rejeté les accusations.',
              },
              {
                isP: true,
                text: 'Ces nouvelles déclarations ciblant la Russie interviennent précisément au moment où l’UE tente d’affiner sa stratégie pour faire face aux attaques hybrides en provenance de Moscou et d’apporter une réponse collective. Et alors que les pays baltes viennent de décider d’appliquer des sanctions nationales contre Alicher Ousmanov et Mikhaïl Fridman, deux oligarques russes qui échappent désormais à la liste noire des sanctions de l’UE, après l’insistance de la France et du Luxembourg.',
              },
              {
                isP: true,
                text: 'Lundi, lors d’un Conseil des affaires étrangères à Bruxelles, les ministres européens ont discuté d’un mécanisme calqué sur l’article 4 de l’OTAN, qui permet en substance à un pays membre de demander une réunion urgente avec ses alliés dès qu’il estime que sa sécurité, son territoire ou son indépendance sont menacés.',
              },
              {
                isP: true,
                text: 'Les attaques hybrides imputées à la Russie se sont renforcées ces dernières semaines. Berlin a imputé à Moscou la découverte d’un drone piégé, chargé d’explosifs, à l’aéroport de Leipzig/Halle en août. Un hélicoptère militaire danois volant au-dessus d’une frégate russe en mer Baltique a récemment été visé par deux fusées éclairantes. Un drone a par ailleurs été abattu pour la première fois par l’OTAN au-dessus de la Lituanie, détruit par deux Eurofighter italiens engagés dans la mission Baltic Air Policing. Et en Pologne, un Mi-8 russe, violant son espace aérien, a récemment provoqué quelques sueurs froides. Varsovie a dépêché des avions pour chasser l’hélicoptère venu de Russie.',
              },
              {
                isLire: true,
                text: '«L’UE doit imposer un coût plus élevé à la Russie»: tirs de fusées éclairantes, drones suspects, les menaces hybrides russes poussent les Européens à bout',
              },
            ],
          },
          544070: {
            id: 544070,
            title:
              'En Suisse romande, notre sélection des spectacles de théâtre, de cirque et d’humour qui enchanteront l’automne',
            chapo:
              "La saison théâtrale et chorégraphique d'automne en Suisse romande propose une offre foisonnante, reflet d'un public avide de spectacle vivant. Les critiques du Temps ont sélectionné 25 créations, du thriller politique de François Hien au Petit Prince musical de Jean Bellorini, en passant par la danse de Cindy Van Acker. Cette sélection couvre tous les publics, des spectateurs occasionnels aux insatiables, avec des propositions pour adultes, adolescents et familles.",
            authors: [
              { name: 'Alexandre Demidoff', initials: 'AD' },
              { name: 'Marie-Pierre Genecand', initials: 'MP' },
            ],
            location: '',
            published: 'Publié le 3 octobre 2026 à 10:19',
            modified: '',
            readTime: '17 min. de lecture',
            rub: 'Scènes',
            partner: false,
            url: 'https://www.letemps.ch/article/en-suisse-romande-notre-selection-des-spectacles-de-theatre-de-cirque-et-d-humour-qui-enchanteront-l-automne',
            blocks: [
              {
                isP: true,
                text: 'Qui a dit que le théâtre n’avait pas le vent en poupe en Suisse romande? L’arpenteur de nuit sait que les salles sont souvent bondées, à Genève comme à Fribourg, à Delémont comme à Lausanne, à La Chaux-de-Fonds comme à Sion. Comme si le besoin d’être ravi par une présence, d’être allégé du fardeau des jours, d’être surpris par une parole inouïe était contagieux.',
              },
              {
                isP: true,
                text: 'L’offre est au prorata de ce désir: elle foisonne. Ce jardin est trop beau pour qu’on résiste au plaisir d’en extraire un bouquet. Des fleurs pour l’automne, que nous avons distribuées en fonction de la taille de vos vases. Tous n’ont pas le même nombre de soirées à consacrer à Arlequin et à ses apôtres. A vous de composer vos arrangements.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Si vous n’avez qu’une soirée à consacrer à Arlequin & Cie' },
              { isH: true, text: 'Le Procès de Jeanne Bloch' },
              {
                isP: true,
                text: 'Celles et ceux qui ne connaissent pas encore François Hien doivent courir à l’Usine à Gaz de jeudi à samedi prochains. Car, de mémoire de critique de théâtre, jamais on n’a vu un metteur en scène aussi bien maîtriser l’art du thriller politique et historique. Qu’il évoque l’euthanasie ou les dérives communautaires, François Hien rend tous ses sujets complexes et palpitants. S’inspirant du procès de Riom où Pétain fait juger Léon Blum et Edouard Daladier, qu’il tient pour responsables de la défaite de 1940, Le Procès de Jeanne Bloch imagine l’audience d’une ex-première ministre française accusée de trahison à la suite d’une défaite militaire qui a vu la France basculer dans un régime autoritaire. Cinq interprètes maîtrisant à merveille un texte ciselé, ce théâtre de la parole ouvre large les horizons de la pensée. M.-P. G.',
              },
              { isP: true, text: 'Nyon, Usine à Gaz, du 8 au 10 oct.' },
              {
                isP: true,
                text: "!L'auteur et metteur en scène français François Hien excelle dans le thriller politique. Il imagine ici le procès d'une première ministre française, après la défaite de juin 1940. Captivant. — © Cedric Roulliat",
              },
              { isH: true, text: 'Le Petit Prince' },
              {
                isP: true,
                text: 'Qui a dit que le Petit Prince était mort? Qu’il se confondait désormais avec les étoiles? Pas le metteur en scène franco-suisse Jean Bellorini. Pas non plus les acteurs chinois du Yang Hua Theatre. Ensemble, ils rendent au héros d’Antoine de Saint-Exupéry sa rose, ses colères face à la mauvaise foi des adultes, sa candeur philosophique. Joué en français et en mandarin, servi par des comédiens superbement accordés, dont Li Yichen, 13 ans, et François Deblock, ce Petit Prince musical allie malice pop et mélancolie. Un éloge du vol plané, à hauteur d’allumeur de réverbères. Comment ne pas s’envoler? A. Df',
              },
              { isP: true, text: 'Carouge, Théâtre de Carouge, du 30 oct. au 7 nov.' },
              { isH: true, text: 'Les Petites Filles modernes' },
              {
                isP: true,
                text: 'Ce bouleversement que Joël Pommerat crée. Cette impression d’être dans la psyché de Jade et Marjorie, deux adolescentes. Cette psyché est ici un pays en noir et blanc où rôde un voisin qui pourrait bien venir d’une autre galaxie. Après Contes et légendes, où des garçons et des filles tissaient des liens d’amitié indéfectibles avec des androïdes, l’auteur et metteur en scène français continue de visiter la chambre noire de l’adolescence, là où l’amitié et l’amour sont inconditionnels. Tout ravit dans Les Petites Filles modernes servi par deux jeunes comédiennes, Coraline Kerléo et Marie Malaquias, ainsi que par les projections virtuoses du vidéaste Renaud Rubiano. Un sortilège durable. A. Df',
              },
              { isPub: true, text: '' },
              { isP: true, text: 'Lausanne, Théâtre de Vidy, du 12 au 15 nov.' },
              {
                isLire: true,
                text: 'L’adolescence dans toute sa miraculeuse noirceur, un rêve éveillé avec Joël Pommerat à la Comédie de Genève',
              },
              { isH: true, text: 'Kiss & Cry' },
              {
                isP: true,
                text: 'Un prodige digital, tout ce qu’il y a de plus humain. Un changement d’échelle qui transporte, mais oui, au firmament de l’amour. Avec Kiss & Cry, la chorégraphe Michèle Anne De Mey et le cinéaste Jaco Van Dormael signaient en 2011 à Charleroi une romance sidérante. Le scénario? Gisèle, qui a 100 ans, revit en songe le coup de foudre de ses 20 ans, treize secondes dans un train qui ont changé la couleur de ses jours. Sur un plateau minuscule, ce sont des… doigts, costumés et chapeautés, qui jouent cet instant fatidique. Filmés en direct, dans des décors miniatures, index, pouces, majeurs dansent jusqu’à l’ivresse. Quinze ans après sa création, Kiss & Cry fait toujours merveille. A. Df',
              },
              { isP: true, text: 'Carouge, Théâtre de Carouge,du 17 nov. au 20 déc.' },
              {
                isP: true,
                text: '!Un prodige de ballet digital signé de la chorégraphe Michèle Anne de Mey et du cinéaste Jaco Van Dormael. «Kiss & Cry» entraîne le public dans un mélo sensationnel. — © Maarten van den Abeele',
              },
              { isH: true, text: 'Le Serment d’Europe' },
              {
                isP: true,
                text: 'Dans l’encrier du Libano-Québécois Wajdi Mouawad, les larmes de la colère. C’est dans cette eau-là qui brûle la peau qu’il puise son inspiration, celle d’un écrivain marqué à jamais par la guerre des factions au Liban, par la barbarie qui ensanglante le Proche-Orient. Lecteur de Sophocle, d’Euripide et d’Eschyle, il prolonge leur geste dans Le Serment d’Europe. Europe se souvient d’un crime dont elle a été le témoin et la complice. Médée, l’infanticide, rôde. Elle est incarnée par Juliette Binoche. Après Tous des oiseaux et Racine carrée du verbe être, Wajdi Mouawad devrait soulever encore. A. Df',
              },
              { isP: true, text: 'Genève, Comédie, du 4 au 11 déc.' },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "!Juliette Binoche (au premier plan) est la magicienne infanticide Médée dans «Le Serment Europe» de l'auteur et metteur en scène libano-québécois Wajdi Mouawad, à la Comédie de Genève en décembre. — © Theofilos Tsimas est la magicienne infanticide Médée dans «Le Serment Europe» de l'auteur et metteur en scène libano-québécois Wajdi Mouawad, à la Comédie de Genève en décembre. — © Theofilos Tsimas\")",
              },
              { isH: true, text: 'Coup fatal' },
              {
                isP: true,
                text: 'Ecoutez cette rumba congolaise et voyez cet Orphée noir, beau comme le sont toujours les revenants – sinon à quoi bon remonter des enfers? Coup fatal est ce déchaînement allègre, ce dialogue euphorisant entre la musique de Kinshasa et deux opéras, Orfeo de Monteverdi et Orfeo ed Euridice de Gluck. Le chorégraphe belge Alain Platel, le compositeur Fabrizio Cassol et le musicien congolais Rodriguez Vangama imaginaient ce tressage il y a 12 ans. En décembre 2024, à l’invitation de Séverine Chavrier, ils le ressuscitaient à la Comédie, avec leur bande de danseurs, chanteurs et musiciens africains. Les voici de retour. Avec eux, la joie est immodérée. A. Df',
              },
              { isP: true, text: 'Genève, Comédie,du 15 au 18 déc.' },
              {
                isP: true,
                text: "!L'alliage de la rumba congolaise, de Monteverdi et de Gluck. Un hymne à la joie signé du chorégraphe Alain Platel, du compositeur Fabrizio Cassol et du musicien congolais Rodriguez Vangama. — © Zoé Aubry",
              },
              { isP: true, text: '• * *' },
              { isH: true, text: 'Vous êtes insatiable' },
              { isH: true, text: 'The Other Place – After Antigone' },
              {
                isP: true,
                text: 'Comme le cinéaste et photographe Raymond Depardon, le Britannique Alexander Zeldin documente la misère du monde. Il le fait sans misérabilisme, soucieux d’honorer chaque individu. Cela donne des spectacles marquants comme Love, à la Comédie de Genève en 2023 ou Prendre soin, au Théâtre populaire romand de La Chaux-de-Fonds en décembre dernier. Il revient cette fois en disciple de Sophocle avec The Other Place – After Antigone, histoire de deux sœurs qui retrouvent la maison familiale à l’occasion de la mort de leur père. Leur oncle occupe la place. Elles se rebiffent, telle Antigone, et voilà que des oubliettes remontent colères et chagrins. Zeldin opère à cœur ouvert. A. Df',
              },
              { isPub: true, text: '' },
              { isP: true, text: 'Genève, Comédie,du 8 au 14 oct.' },
              {
                isP: true,
                text: "!Après «Love» et «Prendre soin», l'auteur et metteur en scène britannique Alexander Zeldin est de retour en Suisse romande avec «The Other Place», l'histoire de deux sœurs qui retrouvent la maison familiale après le décès de leur père. — © Martin Argyroglo",
              },
              { isH: true, text: 'Burning threads' },
              {
                isP: true,
                text: 'Une grand-mère devenue veuve avec sept enfants pendant la guerre du Vietnam. Et une mère élevant seule sa première fille en 1970, alors que le conflit faisait rage. Une chose est sûre: Caroline Lam a son sujet dans la peau. Et, mieux que personne, peut parler de la question d’héritage colonial catholique en Asie en reliant les points stratégiques que sont Rome, Saigon et la France. Aux côtés de Claire Dessimoz et d’Akane Nussbaum, elle interrogera par la danse «la place des femmes dans les processus de survie, de transmission et de reconstruction». M.-P. G.',
              },
              { isP: true, text: 'Lausanne, Arsenic, du 5 au 8 nov.' },
              {
                isP: true,
                text: "!Le destin de femmes vietnamiennes pendant la guerre du Vietnam, tel est le sujet fort de Caroline Lam dans «Burning Threads», à l'Arsenic. — © DR",
              },
              { isH: true, text: 'Je n’ai jamais vu le Kremlin' },
              {
                isP: true,
                text: 'Un écrivain prend le train pour rejoindre son amoureuse dans la banlieue de Moscou et, très alcoolisé, multiplie les rencontres et les visions. Yan Walther, directeur du Pommier et grand passionné de la Russie, adapte Moscou-Petouchki, un roman de Venedikt Erofeïev, et on se réjouit beaucoup de découvrir ce projet. D’autant que le metteur en scène qui travaille à la dramaturgie avec le très fin Joël Maillard tissera des liens entre la folle épopée de Vernitchka et la Russie de Poutine. Autre sujet de réjouissance? La belle distribution qui compte Marion Chabloz, Christian Cordonier, Christian Geffroy Schlittler, Judith Goudal et Joël Maillard. M.-P. G.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Neuchâtel, Théâtre du Passage, du 19 au 23 oct. Yverdon, Théâtre Benno Besson, le 5 nov. Casino-Théâtre de Rolle, les 12-13 nov. Sion, Spot, le 19 nov.',
              },
              {
                isP: true,
                text: 'Portrait de Yan Walther: L’âme russe et le cœur littéraire de Yan Walther, directeur du théâtre du Pommier ### Entrañas',
              },
              {
                isP: true,
                text: 'Vous rêvez d’un voyage sensuel qui prend aux tripes? Alors vous irez voir cette proposition de El Patio Teatro, une troupe espagnole qui pratique le théâtre d’objets comme on aménagerait un cabinet des curiosités. Imaginez: sur une table (des opérations), deux marionnettistes déposent et manipulent des objets qui disent tout de nos entrailles. Entre savoir scientifique et imaginaire fantastique, Izaskun Fernández et Julián Sáenz López livrent une leçon d’anatomie qui vous marquera à vie. M.-P. G.',
              },
              { isP: true, text: 'Genève, Marionnettes de Genève, pour ados et adultes, du 13 au 22 nov.' },
              {
                isP: true,
                text: '!Virtuose du théâtre d’objets, la troupe espagnole El Patio Teatro offre avec «Entrañas» une leçon d’anatomie qui marque à vie, à l’affiche des Marionnettes de Genève. — © Clara Larrea',
              },
              { isH: true, text: 'Sept' },
              {
                isP: true,
                text: 'Ces deux-là sont de grands rêveurs. Lorsqu’il s’est mis à la chorégraphie, en 2005, sur invitation de l’ADC-Association genevoise pour la danse contemporaine, József Trefeli a mis en images et en mouvements l’étoffe de ses songes. Quant à Bartek Sozanski, tous ses spectacles et vidéos semblent dialoguer avec l’au-delà. Dans Sept, les deux artistes mettront leur talent au service d’une «traversée ludique et sensorielle» au cours de laquelle des interprètes de 20 et 70 ans vont «s’échanger leurs âges, leurs gestes et leurs récits». Sûr qu’on va voir du pays. M.-P. G.',
              },
              { isPub: true, text: '' },
              { isP: true, text: 'Genève, Scènes du Grütli, du 30 oct. au 14 nov.' },
              { isH: true, text: 'Impossible' },
              {
                isP: true,
                text: 'Difficile d’imaginer pitch plus passionnant que celui proposé par Erri de Luca dans ce roman philosophique paru en 2019. Un homme chute en montagne et se tue. Présent sur les lieux, son ami de toujours signale le drame à la police. A priori, il s’agit d’un accident. Sauf que, 40 ans auparavant, ce même ami a été dénoncé à la police par le trépassé, alors que tous deux appartenaient à un groupe terroriste. Mise en scène par Xavier Cavada et Barbara Baker, la pièce présente le face-à-face entre le magistrat menant l’enquête et le militant tentant de s’innocenter. Autour de ce duo, une large distribution donne de l’étoffe à leurs souvenirs et évocations. M.-P. G.',
              },
              { isP: true, text: 'Genève,Maison Saint-Gervais, du 29 oct. au 8 nov.' },
              { isH: true, text: 'Dear Luigi, I Hate You' },
              {
                isP: true,
                text: 'Un assassinat odieux pour les uns, un acte de révolte pour les autres. Le 4 décembre 2024, Luigi Nicholas Mangione, 26 ans, abattait à New York le patron d’UnitedHealthcare, mastodonte de l’assurance santé. L’affaire a choqué l’Amérique et au-delà. Qu’est-ce qui a pu pousser cet ingénieur en informatique à exécuter ce dirigeant? Toujours sur la brèche, Yan Duyvendak et Charlotte Terrapon ont imaginé un dialogue entre le meurtrier et la veuve de sa victime, encadré par une spécialiste de ce qu’on appelle la justice restaurative. Adèle Yon, autrice du formidable Mon vrai nom est Elizabeth, accompagne le processus. L’une des propositions les plus passionnantes de l’automne. A. Df',
              },
              {
                isP: true,
                text: 'Lausanne, Théâtre de Vidy, du 28 oct. au 1er nov.; Delémont, Théâtre du Jura,le 7 nov.; Sierre, Les Halles, les 13 et 14 nov.',
              },
              { isH: true, text: 'Les Joyeuses' },
              {
                isP: true,
                text: 'L’intelligence d’une troupe. Depuis 2004, Extrapol butine là où on ne va pas, avec une ingéniosité poétique qui distingue ce collectif jurassien. Dans Lion ascendant canard, la comédienne Laure Donzé, sa fille Emilienne, qui présente un trouble du spectre autistique, et le musicien Simon Seiler déployaient un paysage à hauteur d’enfance. Pour Les Joyeuses, leur nouvelle création, l’auteur Camille Rebetez et Laure Donzé ont moissonné des histoires à fleur de peau, drôles, absurdes, dramatiques. Les comédiens Lionel Frésard et Luna Schmid en délivrent la pulpe. Le bouquet précieux de nos vies minuscules. A. Df',
              },
              { isPub: true, text: '' },
              { isP: true, text: 'Delémont, Théâtre du Jura,du 3 au 13 déc.' },
              { isH: true, text: 'Jusque dans nos bras' },
              {
                isP: true,
                text: 'Le spectacle cavale comme le roman. En 2010, à 24 ans, Alice Zeniter publie Jusque dans nos bras, un texte tsunami mis au service d’une idée: montrer que l’amitié peut s’élever en rempart contre le racisme. A La Grange, à l’Université de Lausanne, avant une vaste tournée romande, le Collectif Sur Un Malentendu adapte le texte pour la scène et restitue parfaitement cet élan joyeux et militant. Avec Alice la résistante et Mad, son ami malien qu’elle épouse pour lui éviter l’expulsion, on traverse la France du début du millénaire et ses obsessions sécuritaires. Les adolescents à qui est aussi adressé ce spectacle adorent ce feu sacré. M.-P. G.',
              },
              {
                isP: true,
                text: 'Lausanne, La Grange-Unil, jusqu’au 4 oct. Delémont, Théâtre du Jura, le 27 oct. Martigny, Alambics, le 30 oct. Vevey, Théâtre Le Reflet, le 4 nov. Sierre, Théâtre Les Halles, les 6-7 nov. Genève, Théâtre du Loup, du 10 au 15 nov. Bienne, Nebia, le 6 déc.',
              },
              {
                isP: true,
                text: '!Le collectif romand Sur un Malentendu adapte avec brio «Jusque dans nos bras», texte de jeunesse de la toujours passionnante Alice Zeniter, à La Grange puis en tournée. — © Vincent Guignet',
              },
              { isH: true, text: 'Pléïade, in absentia' },
              {
                isP: true,
                text: 'La distinction d’un geste affûté comme le calame des scribes d’antan. Son hiératisme d’échassier sur le Nil. Sa musicalité tantôt aquatique, tantôt cosmique. Depuis vingt-cinq ans, chaque pièce de la chorégraphe Cindy Van Acker imprime son mystère, théâtral comme dans Without References, à la Comédie de Genève en 2021, onirique comme dans Quiet Light, inspiré des plages du peintre flamand Léon Spilliaert. Dans Pléïade, in absentia, six percussionnistes du groupe Eklekto accompagnent cinq danseuses sur les diableries rythmiques de Iannis Xenakis. Beau comme la grêle sur l’océan. A. Df',
              },
              { isP: true, text: 'Lausanne, Théâtre de Vidy,du 9 au 12 déc.' },
              { isPub: true, text: '' },
              { isH: true, text: 'Ça commence par le feu' },
              {
                isP: true,
                text: 'Novembre 1989. «Un mois de merde», décrète la jeune et intense Angèle Colas dans Ça commence par le feu. On peut discuter ce jugement. Cet automne-là est celui où le mur de Berlin chute, où les peuples se prennent à rêver d’un nouveau ciel. A la demande de la metteuse en scène Anne Bisang, l’autrice française Magali Mougel a imaginé l’onde de choc de ce séisme dans une ville de montagne. On y suit des garçons et des filles qui cherchent une direction, quitte à s’embourber. Yann Philipona, Dylan Poletti, Juliette Vernerey, Philippe Vuilleumier et Françoise Boillat jouent sur la crête de l’espoir, escortés par les images de la cinéaste Camille de Pietro. L’un des spectacles les plus ardents d’Anne Bisang. A. Df',
              },
              { isP: true, text: 'La Chaux-de-Fonds, TPR, L’Heure bleue, les 17 et 18 déc.' },
              {
                isP: true,
                text: "!Les doutes et les élans d'une génération sur fond de Chute du Mur de Berlin: tel est le sujet fort de «Ça commence par le feu» de l'autrice Magali Mougel, monté par Anne Bisang à La Chaux-de-Fonds. — © Guillaume Perret",
              },
              { isP: true, text: '• * *' },
              { isH: true, text: 'Vous allez au théâtre en bande, en famille ou avec vos ados' },
              { isP: true, text: 'La Visite de la vieille dame' },
              {
                isP: true,
                text: 'Un spectacle né sur la paille ou presque. La Visite de la vieille dame et Omar Porras ont frappé la première fois un jour de 1993 dans un garage genevois désaffecté transformé en atelier volant. Créé par Omar Porras et son épouse, Marion Speck, le Teatro Malandro imprimait son esthétique, génialement bricoleuse et burlesque. Trente-trois ans plus tard, cette version de la satire de Friedrich Dürrenmatt est un classique. Omar Porras y incarne l’infernale Clara Zahanassian, venue réclamer la tête de l’homme qui l’a trahie, 44 ans plus tôt. Autour de lui, une bande de jeunes comédiens magnifiquement timbrés sous le masque. Rares sont les créations romandes à traverser ainsi le temps. Cette vieille dame est indémodable. A. Df',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Renens, Théâtre Kléber-Méleau, jusqu’au 1er nov. Neuchâtel, Théâtre du Passage, du 5 au 7 nov. Bulle, CO2, le 12 nov. Monthey, Théâtre du Crochetan, le 24 nov. Fribourg, Théâtre Equilibre,le 3 déc.',
              },
              {
                isP: true,
                text: "!Au TKM, Omar Porras retrouve le rôle de sa vie, celui de Claire Zahanassian, la Vieille Dame de Friedrich Dürrenmatt qu'il jouait déjà en 1993. — © David Arraez",
              },
              { isH: true, text: 'Strano' },
              {
                isP: true,
                text: 'Depuis 2002, le Cirque Trottola mélange numéros insensés et poésie râpeuse. Le colosse Bonaventure Gacon, porteur bourru, souffle, éructe et crie avec une formidable mauvaise foi qu’«il faut arrêter de s’énerver», tandis que la menue Titoune, acrobate ailée, sourit doucement et décolle du sol, toujours prête à s’envoler. Après Campana, construit autour d’une cloche géante, le duo plonge avec Strano dans les tranchées de 14-18, et l’ambiance, soutenue par un orgue magistral (Barbara Cornet aux mains et… aux pieds!), rend un magnifique hommage aux poilus perdus dans la Grande Guerre. M.-P. G.',
              },
              { isP: true, text: 'Fribourg, Villars-sur-Glâne, Nuithonie sous chapiteau, du 24 au 31 oct.' },
              {
                isLire: true,
                text: 'A Anières, près de Genève, le Cirque Trottola met sa virtuosité au service des damnés de la guerre',
              },
              {
                isP: true,
                text: 'Non, il ne s’agit pas du film mythique des Pink Floyd dans lequel une star de rock traumatisée se construit un mur protecteur. Mais du mur de Berlin, épouvantail politique érigé en 1945 et abattu en 1989. Gilles Guenat, brillant danseur de claquettes et grand habitué de la comédie musicale, puise dans son sens du show pour raconter quarante ans d’histoire berlinoise. En mêlant danse, claquettes, chant et théâtre avec une large distribution, il évoquera «les élans de liberté et l’espoir obstiné d’une génération». Ça va swinguer à Servion et à Genève ensuite. M.-P. G',
              },
              {
                isP: true,
                text: 'Vaud, Servion, Théâtre Barnabé, du 2 au 4 oct. Genève, Salle centrale de la Madeleine, Théâtre Confiture, du 29 oct. au 1er nov.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Dom Juan' },
              {
                isP: true,
                text: 'Jean Anouilh, Georges Feydeau, Jean Renoir sont passés entre ses doigts d’horloger. Directeur du Théâtre du Passage à Neuchâtel, Robert Sandoz démonte les complications les plus raffinées pour les remonter ensuite à sa façon, toujours stimulante. Le voilà qui s’attaque au Dom Juan de Molière qu’il projette dans une fête des morts mexicaine. L’épouseur du genre humain y défiera encore la statue du commandeur, cerné par les spectres d’hier et d’aujourd’hui. Le souffle de la Nouvelle Vague, annonce Robert Sandoz, qui aime métisser les époques. Une distribution romande magnifique promet de faire un sort à «l’abuseur de Séville». A. Df',
              },
              {
                isP: true,
                text: 'Neuchâtel, Théâtre du Passage, les 21 et 22 oct. Carouge, Théâtre de Carouge,[](https://theatredecarouge.ch/)du 12 janv. au 7 févr. Renens, TKM,du 10 au 14 févr. Villars-sur-Glâne, Nuithonie, le 17 févr. Gland, Théâtre de Grand-Champ,les 24 et 25 févr.',
              },
              { isH: true, text: 'Pour qui tu te prends?' },
              {
                isP: true,
                text: 'Pour une fois, ce sont les enfants qui parlent politique. Munis de leur enregistreur, Samuel et Frédéric Guillaume ont interviewé les plus jeunes sur leur vision du monde et, sur scène, les clowns Céline Rey et David Melendy jouent avec cette matière documentaire. Dirigés par les deux auteurs associés à Julien Schmutz, nouveau codirecteur des théâtres Equilibre et Nuithonie, les deux drôles reprennent les voix enregistrées, les déplacent, les incarnent, «révélant ainsi une pensée brute et spontanée». «Un spectacle à découvrir en famille, conseillent les concepteurs auxquels s’ajoute Fabrice Melquiot, pour interroger avec légèreté et pertinence le monde qui nous entoure». M.-P. G.',
              },
              { isP: true, text: 'Fribourg, Villars-sur-Glâne, Nuithonie, du 20 au 25 nov.' },
              { isH: true, text: 'La Nuit du Cirque 2026' },
              {
                isP: true,
                text: 'Stefan Hort se souvient qu’il a été jongleur dans une autre vie. Depuis six ans qu’il a pris les rênes du Spot, à Sion, l’ancien circassien organise chaque automne un week-end où cette discipline est reine. Au programme, quatre spectacles, dont l’un de jonglage fou et deux autres qui mettent en scène des catastrophes en chaîne, un brunch, une after party. Et, cette année, «une collaboration avec la Nuit des musées et les institutions culturelles voisines pour transformer le quartier en véritable terrain de jeu artistique», se réjouit le directeur. Le cirque, comme art qui déborde et crée des occasions d’émotions et de discussions. M.-P. G.',
              },
              { isP: true, text: 'Valais, Sion,Spot, du 13 au 15 nov.' },
              { isPub: true, text: '' },
              { isP: true, text: '• * *' },
              { isH: true, text: 'Vous voulez rire' },
              { isH: true, text: 'Ce monde éperdu!' },
              {
                isP: true,
                text: 'Thierry Romanens, le retour. Trente ans après Piqûres de mystique, qui mettait en scène un célibataire coincé entre une mère omniprésente et une solitude maquillée en choix de vie, le comique à l’âme ébréchée revient au solo pour digresser sur «la condition humaine et ses charges mentales implicites». Le motif? «Comment s’en sortir avec ce divorce entre l’esprit qui désire et le monde qui déçoit?» Réponse dans Ce monde éperdu!, un titre qui s’inspire d’une tirade de Falstaff, personnage tragicomique de Shakespeare dans lequel Romanens vient de s’illustrer: «Tant que je ris, ce monde n’est pas perdu.» On verra ça. M.-P. G.',
              },
              { isP: true, text: 'Lausanne, Boulimie, du 4 au 14 nov.' },
              {
                isP: true,
                text: 'Romanens joue Falstaff: Dans «Henry IV», à Genève avant Mézières, Eric Devanthéry expose avec clarté le côté obscur du pouvoir ### Le Chant des bruants fous',
              },
              {
                isP: true,
                text: 'L’an dernier, avec On s’inquiétera en janvier, le cabaret emmené par Antoine Courvoisier avait dansé sur les cendres d’un monde en fumée. Cette année, sur l’invitation de Martine Corbat, directrice du Poche, c’est Lou Ciszewski qui va allumer la période des Fêtes. Son sujet? Comment Camille, Sacha et Arlette ressuscitent le Bruant fou, un cabaret dont il ne reste qu’un cabanon abandonné sur une plage déserte. Grâce à une mystérieuse boîte enfouie sous le sable, le trio fait ressurgir les fantômes du passé. La musique est signée et jouée en direct par Léon Boesch, Romane Chantre, Alexis Gfeller, tandis que Françoise Paca Gautier, Liv Van Thuyne, Pascale Vachoux incarneront ces exploratrices de la mémoire festive. M.-P. G.',
              },
              { isP: true, text: 'Genève, Théâtre Le Poche, du 3 au 20 déc.' },
              { isPub: true, text: '' },
              { isH: true, text: 'Se dire oui' },
              {
                isP: true,
                text: 'Il était une fois Marie-Madeleine Pasquier. A l’image de comédiennes comme Doris Ittig, Léa Pohlhammer ou Anne-Catherine Savoy, Marie-Madeleine Pasquier marque de son empreinte les textes qu’elle joue autant qu’elle est marquée par eux. De fait, c’est pour elle que Denis Maillefer a écrit Se dire oui, l’histoire d’une officière d’état civil qui, en attendant le couple qui va convoler ce jour-là, évoque une ribambelle de souvenirs et de réflexions sur le mariage. Comme il l’avait fait pour son texte très sensible sur les pompes funèbres, Denis Maillefer a questionné une vraie officière d’état civil de la commune genevoise de Meyrin, où il a créé ce spectacle il y a un an. Réel encore avec la présence de figurants qui, dans le Jura et à Yverdon, feront tout pour que les noces soient belles. M.-P. G.',
              },
              { isP: true, text: 'Delémont, Théâtre du Jura, le 27 nov. Yverdon, Théâtre Benno Besson, le 5 déc.' },
              {
                isP: true,
                text: "!Marie-Madeleine Pasquier touche au cœur en officière d'état civil dans «Se dire oui», spectacle de Denis Maillefer, directeur du Théâtre du Jura à Delémont. — © Sébastien Moritz",
              },
            ],
          },
          543565: {
            id: 543565,
            title: 'Les modèles d’IA moins chers bousculent OpenAI et Anthropic',
            chapo:
              'Après avoir massivement investi dans les modèles les plus puissants d’OpenAI et d’Anthropic, les entreprises cherchent désormais à maîtriser la flambée de leurs dépenses liées à l’intelligence artificielle. Elles se tournent désormais vers les modèles dits open weight, ou «à poids ouverts», dont les paramètres sont accessibles et que les entreprises peuvent télécharger, héberger et adapter à leurs besoins.',
            authors: [{ name: 'Le Temps', initials: 'LT' }],
            location: '',
            published: 'Publié le 28 septembre 2026 à 11:47',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Intelligence artificielle',
            partner: false,
            url: 'https://www.letemps.ch/article/les-modeles-d-ia-moins-chers-bousculent-openai-et-anthropic',
            blocks: [
              {
                isP: true,
                text: 'Le phénomène dépasse désormais largement la Silicon Valley, souligne le quotidien financier britannique. La banque PNC Financial Services, l’entreprise de logistique C.H. Robinson et le conglomérat allemand Siemens ont évoqué leur recours à ces technologies. OpenAI et Anthropic ont lancé la semaine dernière des versions moins coûteuses de leurs modèles phares, alors que la guerre des prix avec leurs concurrents chinois s’intensifie.',
              },
              {
                isP: true,
                text: 'Le marché des modèles open weight est aujourd’hui largement dominé par des acteurs chinois, notamment DeepSeek et Zhipu. Des acteurs occidentaux développent néanmoins leurs propres alternatives, parmi lesquels le français Mistral et les américains Nvidia, Reflection AI et Thinking Machines Lab.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Une pause? Exclu. Les géants de l’IA foncent avec de nouveaux modèles, et Anthropic ouvre même un laboratoire de biologie',
              },
              {
                isP: true,
                text: 'Contrairement aux modèles propriétaires, les entreprises peuvent faire fonctionner les modèles ouverts sur leurs propres infrastructures et les entraîner avec leurs données. Les chiffres d’utilisation témoignent de cette accélération. En août, les modèles open weight ou open source représentaient 56% des tokens traités via AI Gateway de Vercel, contre seulement 7% en décembre.',
              },
              {
                isP: true,
                text: 'Pour rappel, l’open source désigne un logiciel dont le code source est accessible, permettant en principe de l’examiner, le modifier et le redistribuer selon les termes de sa licence. L’open weight désigne un modèle d’IA dont les paramètres (weights) sont publiquement disponibles, sans que son code, ses données d’entraînement ou l’ensemble des éléments nécessaires à sa reproduction soient nécessairement accessibles.',
              },
              {
                isP: true,
                text: 'Chez Tinder, la hausse des coûts de l’IA commence déjà à peser sur les choix technologiques. Pour contenir la facture, l’application de rencontre redirige certaines requêtes vers des modèles ouverts, moins coûteux à exploiter. AT&T emprunte une voie similaire. L’opérateur américain exécute déjà près de 40% de ses charges de travail en IA sur des modèles ouverts et ambitionne d’atteindre 70% d’ici à un an, relate le Financial Times. A l’échelle de dizaines de milliards de tokens traités chaque jour, le recours à ces modèles pourrait générer des économies substantielles.',
              },
              {
                isLire: true,
                text: 'Muse, l’agent IA de Meta fait frissonner banques, assurances et opérateurs télécom en bourse',
              },
              {
                isP: true,
                text: 'Le passage aux modèles ouverts ne répond toutefois pas uniquement à une logique de réduction des coûts. Pour certaines entreprises, la possibilité d’héberger les modèles sur une infrastructure privée constitue également un avantage en matière de sécurité et de souveraineté des données.',
              },
              {
                isP: true,
                text: 'OpenAI (ChatGPT) et Anthropic (Claude) captent encore une grande partie des dépenses consacrées à l’IA, tandis que leurs besoins massifs en puissance de calcul alimentent le boom des centres de données. Mais la progression rapide des modèles ouverts et moins coûteux pourrait changer la donne.',
              },
            ],
          },
          531252: {
            id: 531252,
            title: 'Décryptage – Les entrées en bourse des géants de l’IA vont nous coûter cher',
            chapo:
              "SpaceX, OpenAI et Anthropic s'apprêtent à entrer en bourse avec des valorisations de 850 à 2000 milliards de dollars. La pression de rentabilité imposée par les marchés publics risque de transformer les modèles gratuits en services payants et d'appauvrir l'offre. Les marchés découvriront pour la première fois les pertes réelles et les coûts d'infrastructure titanesques de ces entreprises.",
            authors: [{ name: 'Anouch Seydtaghia', initials: 'AS' }],
            location: '',
            published: 'Publié le 25 mai 2026 à 19:03',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Cyber',
            partner: false,
            url: 'https://www.letemps.ch/article/decryptage-les-entrees-en-bourse-des-geants-de-l-ia-vont-nous-couter-cher',
            blocks: [
              {
                isP: true,
                text: 'Les chiffres donnent le vertige. De 1800 à 2000 milliards de dollars (environ 1400 à 1570 milliards de francs) pour SpaceX, 900 milliards pour Anthropic, et plus de 850 milliards pour OpenAI: les géants de l’intelligence artificielle (IA) s’apprêtent à entrer en bourse, avec des valorisations titanesques. SpaceX, contrôlé par Elon Musk, pourrait être coté dès mi-juin, tandis qu’OpenAI, dirigé par Sam Altman et Anthropic, par Dario Amodei, pourraient suivre dès septembre. Ces opérations financières massives de trois sociétés phare du secteur – SpaceX ayant récemment fusionné avec toutes les activités IA d’Elon Musk – auront un impact très large.',
              },
              { isH: true, text: '■ Quelles seront les conséquences pour les utilisateurs des services d’IA?' },
              {
                isP: true,
                text: 'Selon Joaquin Cascallar, directeur des Investissements de la société de gestion Targa 5 Advisors, la pression de la rentabilité va devenir énorme, les trois sociétés précitées perdant aujourd’hui toutes de l’argent: «Les marchés publics n’ont aucune patience pour les missions à long terme. Pour les utilisateurs, cela se traduira concrètement par davantage de services payants, des modèles gratuits progressivement appauvris, et une cadence de lancement dictée par les résultats trimestriels plutôt que par la maturité des produits. On passera de «move fast and break things» [«avance vite et casse tout», ndlr] à «move fast and charge things» [«avance vite et fais payer», ndlr]». Joaquin Cascallar estime que la sécurité de l’IA risque d’être aussi sacrifiée, les principes éthiques d’Anthropic étant sans doute «trop chers à maintenir» pour viser une valorisation de 900 milliards.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Fini de perdre inutilement des milliards de dollars: avant de lancer sa «super-application» pour ChatGPT, OpenAI sabre dans ses services',
              },
              {
                isP: true,
                text: 'La visibilité et la cadence de la pression vers la rentabilité seront accrues, estime Charles-Henry Monchau, directeur des investissements de la banque Syz, une société cotée répondant à des résultats trimestriels et à un cours de bourse quotidien. «Pour les géants de l’IA, la question de la monétisation passe ainsi de «pourra-t-on lever le prochain tour de financement privé?» à «peut-on démontrer, tous les 90 jours, la trajectoire qu’attendent les investisseurs?» Ainsi, toute modification du palier gratuit ou de la tarification de ChatGPT Plus constituerait un indicateur précoce de l’effet de l’entrée en bourse sur le modèle économique».',
              },
              {
                isP: true,
                text: 'Charles-Henry Monchau affiche ses prédictions: «Attendez-vous donc à des paliers gratuits plus restrictifs, à une mise en production plus rapide des fonctionnalités destinées aux entreprises et à des expérimentations publicitaires ou commerciales. C’est une tendance déjà à l’œuvre, et la cotation va l’intensifier.» Il estime en revanche peu probable une accélération du lancement de produits: «La surveillance publique, l’exposition aux enjeux de sécurité et de responsabilité, ainsi que les obligations de publication tendent souvent à ralentir les lancements risqués plutôt qu’à les accélérer.»',
              },
              { isH: true, text: '■ Quel sera l’impact en termes de transparence?' },
              {
                isP: true,
                text: 'SpaceX a, le premier, dévoilé une partie de ses comptes. Ses concurrents, pas encore. «Jusqu’ici, ces sociétés opéraient dans une opacité confortable. Pour la première fois, le marché verra la réalité. Les pertes réelles, les coûts d’infrastructure, les marges sur les abonnements IA… Tout sera sur la table. Certaines valorisations pourraient en prendre un coup. Ces sociétés devront aussi documenter publiquement leurs risques: sécurité des modèles, régulation, concurrence chinoise. La culture du «faites-nous confiance, nous changeons le monde» se heurtera frontalement à celle du rapport trimestriel», affirme Joaquin Cascallar.',
              },
              {
                isLire: true,
                text: 'OpenAI, le monstre de l’intelligence artificielle qui vaut désormais 730 milliards de dollars: les trois leçons d’une valorisation record',
              },
              {
                isP: true,
                text: 'Ce sera un changement majeur, confirme Charles-Henry Monchau. «La transparence exposera l’ampleur réelle des pertes et des engagements en puissance de calcul, les relations de dépendance entre les géants de la tech ainsi que la fragilité des marges brutes. Il existe par ailleurs un angle antitrust non négligeable à signaler: Google détient la plus grande participation externe au sein d’Anthropic, autour de 14%, et Amazon est le deuxième actionnaire avec un engagement de plus de 8 milliards de dollars. Tous deux seraient exposés à un examen antitrust en cas d’entrée en bourse d’Anthropic.»',
              },
              { isH: true, text: '■ Alors, pourquoi entrer en bourse?' },
              {
                isP: true,
                text: 'Ces opérations devraient permettre à SpaceX, OpenAI et Anthropic de lever des dizaines de milliards supplémentaires. Ces sociétés ont pourtant déjà récolté des sommes énormes sans être cotées, Anthropic ayant levé environ 72,3 milliards de dollars sur 18 tours, rappelle Charles-Henry Monchau. «Mais les sommes désormais requises, notamment pour acquérir de la puissance de calcul, dépassent ce que même les partenaires stratégiques peuvent fournir confortablement. Les autres motivations de la cotation sont l’accès à des liquidités pour les salariés et les premiers investisseurs. De plus, Amazon et Alphabet (Google) pourraient ainsi valoriser précisément leurs participations dans Anthropic.»',
              },
              {
                isLire: true,
                text: 'Anthropic se profile comme la nouvelle star de l’intelligence artificielle, éclipsant (temporairement) OpenAI et ChatGPT',
              },
              {
                isP: true,
                text: 'Joaquin Cascallar estime, lui aussi, que l’entrée en bourse «est d’abord une porte de sortie pour les premiers investisseurs: les fonds de capital-risque, les fonds souverains, les insiders qui ont misé tôt et veulent enfin encaisser des plus-values. La bourse, c’est leur ticket de caisse. Ensuite, les besoins en infrastructure sont astronomiques. Aucun tour de table privé, aussi généreux soit-il, ne peut financer cela indéfiniment.» Le directeur des Investissements de Targa 5 Advisors ajoute que «le vrai avantage stratégique de la cotation, c’est la monnaie d’acquisition. Avec une action liquide et une entreprise valorisée à 1000 milliards, on rachète des concurrents, on attire des talents, on consolide un secteur sans débourser 1 dollar en cash. C’est cela, le vrai pouvoir d’une entrée en bourse à ce niveau de valorisation.»',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'A noter enfin que l’on guette aussi Oura, le fabricant de la bague connectée, qui a déposé confidentiellement un dossier d’entrée en bourse aux Etats-Unis. Aucune date ni fourchette de prix n’ont encore été fixées, mais la société, valorisée autour de 11 milliards de dollars, pourrait rejoindre la vague des grandes entrées en bourse technologiques attendues ces prochaines semaines.',
              },
            ],
          },
          544114: {
            id: 544114,
            title:
              'Data centers dans l’espace: la physique ne s’y oppose pas, mais leur taille et leurs conséquences posent question',
            chapo:
              "SpaceX, Google, Starcloud, Blue Origin et d'autres veulent mettre en orbite les serveurs d'intelligence artificielle. La physique ne s'y oppose pas: énergie solaire 24h/24, refroidissement par rayonnement et technologies déjà maîtrisées pour des puissances de l'ordre du mégawatt. Mais les débits limités avec la Terre, la pollution spatiale et le coût carbone des lancements rendent l'opération peu pertinente, sauf pour traiter des données de satellites d'observation en orbite.",
            authors: [{ name: 'Denis Delbecq', initials: 'DD' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 13:28',
            modified: '',
            readTime: '8 min. de lecture',
            rub: 'Espace',
            partner: false,
            url: 'https://www.letemps.ch/article/data-centers-dans-l-espace-la-physique-ne-s-y-oppose-pas-mais-leur-taille-et-leurs-consequences-posent-question',
            blocks: [
              {
                isP: true,
                text: '«Une première étape vers le passage au niveau II de l’échelle de Kardashev*, celui d’une civilisation capable d’exploiter toute l’énergie du Soleil.» Comme à son habitude, Elon Musk n’a pas fait dans la demi-mesure alors que SpaceX demandait, en février, une autorisation de fréquences radio à l’autorité américaine des communications (FCC) pour son projet Starmind de mettre en orbite… jusqu’à 1,2 million de satellites.',
              },
              {
                isP: true,
                text: 'Le milliardaire entend régler, une fois pour toutes, les freins à l’essor des grands centres de données sur Terre, de plus en plus contestés pour leur usage d’énergie, d’eau et leurs nuisances pour le voisinage. Le patron de SpaceX compte profiter d’une électricité solaire disponible presque 24h/24. Et il n’est pas le seul.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Google se lance aussi dans l’aventure. La firme a mis en orbite le 1er octobre un satellite de la taille d’un réfrigérateur, le premier test de son projet Suncatcher («attrape-soleil» en anglais). Dans un billet posté le 24 septembre, la firme concède qu’il s’agit seulement d’évaluer le comportement d’un serveur doté de quatre puces d’IA. Le tout affiche une puissance de 1 kW (celle d’un petit radiateur ou d’un sèche-cheveux), alors que les gros data centers actuels jouent dans la gamme des centaines de mégawatts, et que des projets (terrestres) de 1 à 5 GW sont à l’étude.',
              },
              {
                isP: true,
                text: 'De son côté, la start-up Starcloud se montre pressée. Après avoir satellisé, en novembre 2025, un serveur doté de la puce H100 de Nvidia (0,7 kW), qui anime une version réduite de Gemini (l’IA de Google) et entraîne un petit modèle – nanoGPT –, elle ambitionne de lancer un data center commercial dès 2027 dédié, notamment, au minage de bitcoins. Starcloud vise à terme 88 000 satellites d’IA, selon la demande adressée en mars dernier à la FCC. De son côté, Blue Origin, la firme de Jeff Bezos, entend se joindre à ce ballet d’IA orbitale avec son projet Sunrise – jusqu’à 51 600 satellites…',
              },
              {
                isP: true,
                text: 'A ce jour, 15 700 satellites sont opérationnels en orbite. Mais selon les données compilées par Jonathan McDowell, ancien chercheur au Centre d’astrophysique Harvard & Smithsonian (Massachusetts, Etats-Unis), il y aurait près de 2,3 millions de satellites en projet, toutes catégories comprises!',
              },
              {
                isLire: true,
                text: 'Derrière l’essor de l’IA, les centres de données envahissent rapidement la planète et engloutissent ses ressources',
              },
              {
                isP: true,
                text: 'Quelle mouche a donc piqué les stratèges de la tech, qui se ruent ainsi dans une course à l’échalote puisqu’il n’y aura sans doute pas assez de place pour tout le monde?',
              },
              {
                isP: true,
                text: 'Hors de l’atmosphère, chaque mètre carré reçoit environ 1300 watts de rayonnement solaire, et ce, jusqu’à 24 heures par jour suivant l’orbite choisie. Le rendement des cellules permet d’espérer 400 watts d’électricité par mètre carré de capteur neuf, 300 watts par mètre carré en fin de vie. Trois mètres carrés suffisent donc à fournir 1 kW en continu, une surface à augmenter pour charger des batteries si les panneaux ne pointent pas 100% du temps vers le Soleil. C’est pour ce potentiel très supérieur à celui du solaire terrestre que des projets ont fleuri dès la fin des années 1960 pour construire d’immenses fermes solaires spatiales, restées utopiques, qui auraient transmis leur électricité sur Terre à l’aide de micro-ondes.',
              },
              {
                isLire: true,
                text: 'Assoiffés d’énergie, les centres de données se projettent désormais dans l’espace. Mais est-ce réaliste?',
              },
              {
                isP: true,
                text: 'Autre avantage pointé par les tenants de l’IA orbitale: le refroidissement s’effectue sans eau, uniquement par émission de rayonnement infrarouge en direction du cosmos. «En orbite, tout ce qui n’est pas au Soleil est à l’ombre! On peut donc refroidir de manière d’autant plus efficace que le dissipateur thermique, le radiateur qui rayonne, est chaud», indique Gautier Durand, ingénieur systèmes chez le constructeur de satellites européen Thales Alenia Space. Il a piloté le volet technique du projet Ascend, mené par l’entreprise et des partenaires et financé par l’Union européenne pour étudier la faisabilité de data centers dans l’espace à l’horizon 2045. Un radiateur à 25 °C peut dissiper environ 400 watts par mètre carré, deux fois plus s’il est porté à 80 °C.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'De la difficulté de changer d’échelle' },
              {
                isP: true,
                text: '«On estime que la surface de refroidissement doit représenter le tiers de celle des panneaux solaires, explique le Français Christophe Bonnal, expert en débris spatiaux à l’Académie de l’air et de l’espace. C’est faisable à condition de bien contrôler l’orientation des radiateurs pour éviter qu’ils ne reçoivent le rayonnement solaire ou celui, infrarouge, de la Terre. Mais il faut aussi une installation, et donc du poids, pour transférer la chaleur des serveurs jusqu’aux radiateurs de dissipation… Tout dépend donc de la puissance. S’il est facile d’évacuer 1 kW de chaleur, ce n’est pas la même affaire pour 1 MW ou 1 GW!» Le projet Ascend vise 1,2 MW par data center. «Notre étude montre que c’est faisable avec les technologies actuelles, même s’il faudra du temps pour développer une telle infrastructure», constate Gautier Durand.',
              },
              {
                isP: true,
                text: 'A ce jour, la plupart des projets – à l’exception notable d’Ascend – visent des constellations de petits satellites en orbite relativement basse, quelques centaines de kilomètres d’altitude. C’est là, hélas, que se trouvent une grande partie des débris hérités de la conquête spatiale. Ceux de plus de 10 cm sont suivis pour permettre aux satellites de les éviter. Les blindages apportés à certains équipements peuvent les protéger contre des chocs avec des débris de moins d’un centimètre. Mais aucun ne résisterait à un objet de 1 à 10 cm, qu’on ne peut pas encore traquer; toute collision avec un gros débris en produirait des milliers d’autres. «De plus, on ne peut pas blinder les panneaux solaires, les radiateurs de dissipation, les antennes et les optiques car ils ne fonctionneraient plus, prévient Christophe Bonnal. Il faudra donc éviter ces orbites ou les nettoyer sérieusement, ce qui prendra vingt ans.» Le projet Ascend, lui, vise une altitude plus élevée, au moins 1400 km, pour s’affranchir, entre autres, de ce problème.',
              },
              {
                isP: true,
                text: 'D’autres interrogations portent sur la fiabilité des puces de dernière génération en orbite, qui sont sensibles aux rayons cosmiques. Sur Terre, elles sont protégées, comme notre santé, par l’atmosphère. Les composants des serveurs d’IA reposent sur une technologie dernier cri, avec des finesses de gravure de seulement quelques nanomètres, très sensible aux particules cosmiques. De quoi fausser une valeur en mémoire ou provoquer un court-circuit qui «plante» l’ordinateur…',
              },
              {
                isP: true,
                text: '«Ce n’est pas insurmontable, explique Christophe Bonnal. D’abord parce que l’on peut blinder la partie informatique pour la protéger, que des algorithmes permettent de corriger des erreurs de calcul, et surtout parce que l’on peut pratiquer de la redondance. On peut donc très bien imaginer un serveur avec dix puces, qui continuera à fonctionner au prix d’une petite perte de performances, temporaire, quand l’une d’elles doit être relancée.»',
              },
              { isH: true, text: 'Des puces efficaces, pour combien de temps?' },
              {
                isP: true,
                text: 'Autre obstacle sur la route orbitale, qui pèsera lourd dans sa rentabilité économique: ces équipements vieilliront probablement plus vite que sur Terre en raison du matraquage cosmique, même si des tests de Google, avec des faisceaux de protons, laissent penser qu’ils pourraient fonctionner cinq ans.',
              },
              {
                isP: true,
                text: 'Pour pérenniser ces installations coûteuses, certains proposent une conception modulaire: un module de calcul en fin de vie serait désorbité et remplacé par un autre. «C’est encore un rêve, prévient Christophe Bonnal. Pour remplacer un module défaillant du télescope Hubble, il a fallu une navette et des astronautes; cela a coûté plus cher que de construire un autre télescope!»',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Si les lois de la physique ne s’opposent donc en rien à la mise en orbite d’ordinateurs surpuissants, reste la question de leurs applications. Car il faut du temps pour que les signaux se propagent entre la Terre et l’espace. Tous ces systèmes induisent aussi un temps de latence, dont les amateurs de jeu en réseau savent à quel point il est crucial pour le temps réel. Il est d’environ 2 millisecondes pour un engin à 500 km d’altitude et de 120 à 200 ms en orbite géostationnaire (36 000 km). De même, si les satellites peuvent échanger de gros volumes de données entre eux au moyen de lasers, les liaisons avec la Terre sont limitées en débit: elles reposent sur des fréquences radio puisque la lumière est bloquée par les nuages. Dans une étude sur les data centers spatiaux réalisée en mai dernier et financée par la NASA, Slava Turyshev, chercheur au Jet Propulsion Lab (Pasadena, Californie), estime que les questions de débits et de latence «excluent toute utilisation de ces systèmes pour des services interactifs ou requérant de très gros volumes de données».',
              },
              { isLire: true, text: 'L’eau douce, enjeu caché du boom des intelligences artificielles' },
              {
                isP: true,
                text: 'Reste la question de l’ampleur de ces projets. Les éléments pour une paire de serveurs de 1,2 MW tels que l’Ascend de Thales Alenia Space pourraient semble-t-il tenir dans un vaisseau Starship de SpaceX. Un ordre de grandeur corroboré par les calculs de Slava Turyshev, qui estiment que 1 MW de puissance représente entre 34 et 59 tonnes à satelliser.',
              },
              {
                isP: true,
                text: 'Dit autrement, un seul data center spatial de 1 GW représenterait entre 34 000 et 59 000 tonnes et 340 à 590 vols de Starship. «Chaque vol de ce lanceur lourd [encore expérimental] requiert plus de 1000 tonnes de gaz naturel liquéfié qui, en brûlant, rejettent 2750 tonnes de CO2», rappelle Christophe Bonnal. La mise en orbite d’un seul engin de 1 GW brûlerait donc autant de gaz que le volume moyen consommé par la Suisse en trois mois.',
              },
              { isH: true, text: 'L’IA dans l’espace, un sérieux atout pour les sciences' },
              {
                isP: true,
                text: 'Ces ordres de grandeur laissent penser que la promesse d’utiliser l’espace pour alléger la pression de l’IA sur les ressources naturelles terrestres ne sera pas tenue. Mais il est un usage, plus réfléchi, qui pourrait bien se faire une place au Soleil.',
              },
              {
                isP: true,
                text: '«On peut accroître significativement la puissance de calcul des satellites, explique Gautier Durand. Ils gèrent des choses de plus en plus complexes, des quantités de données exponentielles qu’il faut aujourd’hui transmettre au sol pour les traiter.» De futurs satellites d’observation, par exemple, pourraient être dotés d’une grande puissance de calcul, ou escortés dans l’espace par un data center dédié.',
              },
              {
                isLire: true,
                text: 'Prix de l’électricité en hausse, moratoires et pénurie d’équipements: la tension devient maximale autour des centres de données aux Etats-Unis',
              },
              {
                isP: true,
                text: '«Une seule image radar de la Terre représente une quantité d’informations considérable, confirme Christophe Bonnal. On pourrait les traiter en orbite, et ne transmettre que le résultat. Ce serait un réel progrès qui permettrait d’observer plus de choses encore, avec des calculateurs spatiaux de taille acceptable. Ce qui n’est pas raisonnable, c’est de dire que ce que l’on sait faire avec un kilowatt est extrapolable au gigawatt.» La bonne utilisation de notre banlieue orbitale serait donc une question de mesure, et ce, d’autant plus que la pollution lumineuse liée à la multiplication des satellites est une menace déjà avérée pour l’astronomie.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Lire enfin: Des miroirs dans l’espace pour éclairer les centrales solaires la nuit, une idée peu lumineuse * * *',
              },
              {
                isP: true,
                text: '* Cette échelle a été proposée en 1964 par l’astrophysicien soviétique Nikolai Kardashev pour qualifier le savoir-faire d’une civilisation. Le niveau I, dont on est loin, suppose de maîtriser toute l’énergie de sa planète, et le niveau III, de sa galaxie.',
              },
            ],
          },
          543975: {
            id: 543975,
            title:
              'L’espérance de vie mondiale retrouve son niveau d’avant-Covid, mais les années en bonne santé stagnent',
            chapo:
              'L’espérance de vie mondiale est proche de retrouver son niveau d’avant la pandémie de Covid-19, mais les perspectives d’années vécues en bonne santé se redressent plus lentement, selon les dernières données globales de l’Organisation mondiale de la santé (OMS) publiées vendredi.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 2 octobre 2026 à 13:32',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Santé',
            partner: false,
            url: 'https://www.letemps.ch/article/l-esperance-de-vie-mondiale-retrouve-son-niveau-d-avant-covid-mais-les-annees-en-bonne-sante-stagnent',
            blocks: [
              {
                isP: true,
                text: 'L’espérance de vie mondiale a atteint 73,3 ans en 2023, un chiffre proche des 73,4 ans enregistrés en 2019, avant la pandémie de Covid-19, selon le rapport annuel de l’OMS sur les statistiques sanitaires mondiales. En 2021, elle était tombée à 71,5 ans.',
              },
              { isLire: true, text: 'La mortalité liée à la pandémie sous-estimée en Suisse, comme ailleurs' },
              {
                isP: true,
                text: '«Vivre plus longtemps est l’une des grandes réussites de la santé publique», a déclaré dans un communiqué le Dr Alain Labrique, directeur du Département Données, santé numérique, analyses et IA de l’OMS. «Le prochain défi consiste à garantir que ces années supplémentaires soient vécues en bonne santé, tout en adaptant les systèmes de santé pour répondre aux besoins changeants des populations», a-t-il ajouté.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Prédominance des maladies non transmissibles' },
              {
                isP: true,
                text: 'Selon l’organisation onusienne, l’espérance d’années passées «en bonne santé» s’est rétablie plus lentement, atteignant 62,8 ans en 2023, soit un niveau toujours inférieur de 0,4 an à celui de 2019.',
              },
              {
                isP: true,
                text: 'Entre 2000 et 2023, indique l’OMS, c’est la zone des Amériques qui a enregistré les plus fortes hausses du risque de mortalité et de perte d’années de vie en bonne santé, tandis que la région du Pacifique occidental a connu une «baisse considérable».',
              },
              {
                isP: true,
                text: 'Parallèlement, une tendance de fond révèle une prédominance croissante des maladies non transmissibles (MNT), comme les maladies cardiovasculaires, respiratoires, le diabète ou la maladie d’Alzheimer, qui représentent une part croissante des décès.',
              },
              {
                isLire: true,
                text: "Le Covid-19 a plombé l'espérance de vie moyenne à travers le monde en 2020 et 2021",
              },
              {
                isP: true,
                text: 'Ainsi en 2023, les MNT étaient responsables de 74% des décès dans le monde, contre 58% en 2000, et cette même année, pour la première fois, les maladies transmissibles représentaient moins de la moitié de l’ensemble des décès dans les pays à faible revenu, marquant ainsi une nouvelle étape de la transition épidémiologique mondiale.',
              },
            ],
          },
          544153: {
            id: 544153,
            title:
              "Droit du sol ou droit du sang en France et Suisse: «l'étranger dissous» ou «l'étranger durable», un débat politique faussé en pleine campagne présidentielle",
            chapo:
              "La France et la Suisse incarnent deux modèles opposés d'intégration: droit du sol assimilationniste contre droit du sang restrictif. Le taux d'étrangers ne mesure pas l'ampleur de l'immigration, mais la manière dont un pays transforme ses immigrés en nationaux. Alors que la France se durcit et la Suisse assouplit ses critères, le référendum du RN menace le socle même du modèle français.",
            authors: [{ name: 'Anna Bonalume', initials: 'AB' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 10:31',
            modified: '',
            readTime: '6 min. de lecture',
            rub: 'Monde',
            partner: false,
            url: 'https://www.letemps.ch/article/droit-du-sol-ou-droit-du-sang-en-france-et-suisse-l-etranger-dissous-ou-l-etranger-durable-un-debat-politique-fausse-en-pleine-campagne-presidentielle',
            blocks: [
              {
                isP: true,
                text: "Dès sa victoire à la présidentielle, le Rassemblement national promet un référendum dont la mesure phare serait l'abrogation du droit du sol. La promesse épouse un moment européen. Le 6 septembre, en Saxe-Anhalt, l'AfD écrasait la CDU de Friedrich Merz avec le meilleur score d'un parti d'extrême droite dans un Land depuis 1945, sur un mot d'ordre de «remigration». Trois jours plus tôt, à Birmingham, Nigel Farage scellait avec Jordan Bardella un protocole sur le renvoi des migrants. Et en France, c'est donc le RN qui mène la charge.",
              },
              {
                isP: true,
                text: "Partout la même bataille: qui appartient, qui doit partir. Ces campagnes brandissent pourtant une question sans jamais la poser: qu'est-ce qui, au juste, fait un étranger? Un détour par la Suisse l'éclaire. L'initiative «Pas de Suisse à 10 millions» utilisait un chiffre présenté comme une évidence: près de 28% de la population résidente est de nationalité étrangère, contre 9,1% en France. Trois fois moins. De quoi conforter l'image d'une Suisse submergée et d'une France épargnée.",
              },
              { isPub: true, text: '' },
              { isH: true, text: "Statut d'étranger" },
              {
                isP: true,
                text: "Mais c’est peut-être l'inverse qu'il faut lire. Ce «taux d'étrangers» ne mesure pas d'abord l'ampleur de l'immigration, il mesure la manière dont un pays transforme, ou refuse de transformer, ses immigrés en nationaux. Et sur ce point précis, la sortie du statut d'étranger, la France et la Suisse incarnent deux modèles opposés.",
              },
              {
                isP: true,
                text: "Deux traditions les sous-tendent. La France, héritière du droit du sol et d'un modèle assimilationniste, naturalise volontiers: un tiers de ses immigrés ont acquis la nationalité. Le double droit du sol, rappelle l'historien Patrick Weil (De l'immigration en France, Grasset, 2026), permet aux enfants d'immigrés éduqués en France de «devenir pleinement français». À la différence du droit du sol intégral appliqué aux États-Unis, le double droit du sol suppose une condition supplémentaire: un enfant né en France de parents étrangers n'est français à la naissance que si l'un de ses parents y est lui-même né.",
              },
              {
                isP: true,
                text: "La Suisse, fidèle au droit du sang, conserve par contre la nationalité comme un bien rare, transmis par filiation. On y demeure «étranger» de père en fils. Dominik Hangartner, professeur de politiques publiques à l'ETH Zurich et codirecteur du Stanford-Zurich Immigration Policy Lab, tient à ce que les lecteurs français en mesurent le degré: «Beaucoup de gens nés en Suisse n'ont pas le passeport, y compris des gens dont les parents sont nés en Suisse.» À Zurich, parmi les 25-45 ans, plus de la moitié n'a pas le passeport, «pas parce qu'il y a tant d'immigrés, mais parce qu'il y a tant de gens qui sont suisses à tous égards, sauf le passeport». Les Suisses ont pourtant voté, en 2017, la naturalisation facilitée des étrangers de la troisième génération.",
              },
              { isH: true, text: "Un «stock» d'étrangers sans cesse renouvelé" },
              {
                isP: true,
                text: "Un paradoxe éclate dans les chiffres: en 2025, la Suisse a naturalisé quelque 41000 personnes, la France un peu plus de 62000. Rapportée à une population huit fois moindre, la Suisse naturalise donc bien plus. Elle ne cesse d'intégrer, mais refuse de le faire trop vite, et un «stock» d'étrangers sans cesse renouvelé gonfle donc le taux de personnes non suisses.",
              },
              {
                isP: true,
                text: "Tout distingue les deux modèles. En France, la nationalité s'achève par un décret de préfecture. En Suisse, dans certains cantons, certes très minoritaires, le candidat se présente encore devant une assemblée locale qui vote. Le démographe Philippe Wanner juge ce modèle «trop restrictif». Hangartner a montré que l'origine des candidats pesait lourd dans ces scrutins communaux, et que la discrimination reculait dès que la décision passait à des conseils élus. Il y voit une contradiction de principe: «Les électeurs peuvent dire oui ou non sans se justifier. Mais je ne peux pas faire appel d'un rejet dont j'ignore les motifs.»",
              },
              {
                isP: true,
                text: "Dans la plupart des grandes villes par contre, les procédures sont plus administratives et rationnelles. Toujours est-il que les travaux de Dominik Hangartner ajoutent que la naturalisation n'est souvent pas le point d'arrivée de l'intégration mais plutôt un accélérateur: parmi les candidats départagés à quelques dixièmes de point dans les naturalisations par vote, ceux qui l'ont obtenu affichent des revenus supérieurs de 11 à 13% dix à quinze ans plus tard.",
              },
              { isPub: true, text: '' },
              { isH: true, text: 'La France se «suissise»' },
              {
                isP: true,
                text: "Ces deux modèles, longtemps stables, bougent aujourd'hui. Mais dans des sens contraires. Pour finalement se rapprocher?",
              },
              { isLire: true, text: 'La fin du droit du sol à Mayotte, une boîte de Pandore' },
              {
                isP: true,
                text: "La France se durcit et se «suissise» effectivement. Depuis le 1er janvier 2026, la loi fait basculer son modèle d'une obligation de moyens à une obligation de résultat: un niveau de langue française A2 certifié pour un titre pluriannuel, un B2 pour la naturalisation, plus un examen civique de quarante questions. Le pays du droit du sol, qui se targuait d'accueillir sans examen, fait désormais passer un test d'entrée.",
              },
              {
                isP: true,
                text: "Il ne faut pourtant pas surestimer cette convergence. Les deux modèles, dit Weil, se distinguent «parce que la Suisse n'a pas de dispositif de droit du sol et que la France en a un». Tant que ce socle tient, la France ne bascule pas, et l'historien le pense solide: le RN «n'est pas au pouvoir», et «même s'il l'était», rien ne garantit qu'il pourrait supprimer le droit du sol. Or c'est ce socle, la ligne de partage même entre les deux modèles, que le référendum de Marine Le Pen entend faire sauter, avec la fin du regroupement familial, la priorité nationale sur les aides sociales et un asile durci. Pour contourner un parlement potentiellement hostile, le RN compte s'appuyer sur l'article 11 de la Constitution: un passage en force qui, préviennent des constitutionnalistes, serait voué au veto du Conseil constitutionnel.",
              },
              {
                isP: true,
                text: "La Suisse, à l'inverse, ajuste son modèle sans en renier la logique. En mai 2025, le Conseil fédéral a écarté un système de malus contre les cantons où les réfugiés au statut S (asile) travaillent trop peu, lui préférant un objectif de 50% d'actifs. L'intégration s'y mesure d'abord à l'emploi, et s'éprouve commune par commune: là où la France pilote depuis Paris un contrat uniforme, la Suisse en fait une affaire de proximité.",
              },
              {
                isP: true,
                text: 'Sondage exclusif: Les Français ont une relation plus paradoxale avec leur démocratie que les Suisses',
              },
              {
                isP: true,
                text: "Curieux renversement: alors que leurs philosophies sont éloignées, leurs instruments se ressemblent de plus en plus. Examens de langue, tests civiques, séjour conditionné à l'emploi, les deux pays puisent dans la même boîte à outils. Mais l'outil commun recouvre deux définitions opposées du verbe «intégrer». Pour la France, faire disparaître l'étranger dans le citoyen, quitte à ce que la disparition soit statistique avant d'être réelle. Pour la Suisse, éprouver longuement l'appartenance avant de l'accorder, quitte à maintenir dans l'entre-deux des habitants de longue date.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Aucun des deux systèmes ne sort indemne. Le modèle français fait reposer beaucoup sur le papier: reste à savoir si le document suffit à faire un citoyen. Et la France se referme à son tour, la circulaire du 2 mai 2025 ayant resserré les critères: les naturalisations reculent de près de 7% sur l'année.",
              },
              {
                isP: true,
                text: "Le modèle démocratique suisse perd quant à lui un habitant sur quatre, qui vit, travaille et paie l'impôt sans jamais voter. Il devient un «étranger durable». C'est là que Hangartner sort de sa réserve: «La Suisse serait bien avisée de regarder vers la France, pour voir s'il existe une version allégée du ius soli qui lui serait acceptable.» Au moment où la France s'apprête à voter son abrogation, certains Suisses veulent s'en inspirer.",
              },
              { isLire: true, text: "Le droit du sol en France, réservoir d'idéologie" },
            ],
          },
          544231: {
            id: 544231,
            title:
              "La sœur du parrain de la mafia calabraise ’Ndrangheta conteste des accusations de blanchiment d'argent",
            chapo:
              'La défense conteste la solidité de l’accusation: aucun délit d’origine n’est mentionné, et huit ans d’enquête n’ont pas permis d’établir de lien avec la mafia. Le Ministère public fonde son accusation sur les traces de cocaïne et d’héroïne retrouvées sur les billets, leur dissimulation dans un double fond et le passé judiciaire de la prévenue. La prévenue affirme que les 50 000 euros proviennent de la vente de biens immobiliers et d’une assurance, et dénonce une persécution liée à son nom de famille.',
            authors: [{ name: 'Andrée-Marie Dussault', initials: 'AM' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 17:37',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/la-soeur-du-parrain-de-la-mafia-calabraise-ndrangheta-conteste-des-accusations-de-blanchiment-d-argent',
            blocks: [
              {
                isP: true,
                text: 'Lundi, la sœur du parrain Rocco Anello, du puissant clan Anello-Fruci lié à la’Ndrangheta, comparaissait devant le Tribunal pénal fédéral (TPF) à Bellinzone. Accusant la prévenue de blanchiment d’argent, le Ministère public de la Confédération (MPC) a demandé à son encontre une peine pécuniaire avec sursis de 180 jours-amendes à 30 francs, une amende de 800 francs et son expulsion de Suisse pour trois ans. La défense réclame en revanche l’abandon du chef d’accusation, qu’elle juge «infondé».',
              },
              {
                isP: true,
                text: 'En octobre 2024, le parquet fédéral a rendu une ordonnance pénale visant la Calabraise d’origine pour blanchiment d’argent. Il reproche à cette résidente de Soleure d’avoir transporté illégalement 50 000 euros d’Italie en Suisse en juillet 2020, dont certains billets portaient des traces de drogue, et ce, en sachant «que l’argent provenait d’activités criminelles».',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'L’argent provient d’une police d’assurance, selon la prévenue' },
              {
                isP: true,
                text: 'La prévenue, âgée de 60 ans, a fait opposition, et l’affaire a été examinée ce lundi par la juge Fiorenza Bergomi. La sexagénaire a expliqué s’être installée à Baden en 2015, après le décès de son mari, car elle «voulait changer de vie». Avec son nouveau compagnon, elle a ouvert deux restaurants, sans succès. Elle a ensuite été engagée par une entreprise de nettoyage et travaille aujourd’hui à la Coop.',
              },
              {
                isLire: true,
                text: 'Le Ministère public de la Confédération cible un Italien d’Argovie accusé d’avoir agi pour la mafia calabraise',
              },
              {
                isP: true,
                text: 'La prévenue ne reconnaît pas les faits qui lui sont reprochés. Les 50 000 euros saisis à son domicile en juillet 2020 provenaient, selon elle, d’une police d’assurance, de la vente d’une maison à Vérone et d’un bien immobilier à Filadelfia, de sommes que lui avait données sa mère ainsi que de ses salaires. Elle aurait déposé cet argent dans une banque en Italie, puis l’aurait retiré peu à peu avant de l’amener en Suisse en voiture, «pensant peut-être y acheter une maison».',
              },
              {
                isP: true,
                text: 'Pourquoi ne les a-t-elle pas transférés de son compte en Italie vers une banque en Suisse? «Je ne savais pas, j’étais confuse.» Pourquoi a-t-elle enveloppé les liasses de billets dans du plastique, puis les a enduites de talc? «Parce qu’ils sentaient le moisi.» Et les traces de drogue sur les billets? «Je n’en sais rien, la seule chose que je sais, c’est qu’ils sont à moi», a affirmé la prévenue, qui s’est dite «persécutée à cause de son nom», indiquant ne plus voir ses frères depuis des années.',
              },
              { isH: true, text: 'Des déclarations «fantaisistes, inconsistantes et contradictoires»' },
              {
                isP: true,
                text: 'Déplorant les «déclarations fantaisistes, inconsistantes et contradictoires», ainsi que les «reconstructions trompeuses et l’absence de justification valable» de la prévenue, le procureur fédéral a fait valoir que de nombreux éléments objectifs confirmaient, selon lui, une seule vérité: cet argent provenait du trafic de stupéfiants.',
              },
              {
                isLire: true,
                text: 'Six ans et trois mois requis contre le présumé relais de la ’Ndrangheta en Suisse',
              },
              {
                isP: true,
                text: '«C’est rare de voir des billets de banque aussi bien cachés», a-t-il observé, se référant aux trois liasses retrouvées dans une sacoche à double fond, dans l’armoire de son compagnon. «La prévenue joue à celle qui ne sait rien, mais elle a une connaissance évidente de l’origine illicite des 50 000 euros saisis.»',
              },
              {
                isP: true,
                text: 'Le procureur a relevé la contamination des liasses par des traces de cocaïne et d’héroïne, ainsi que l’utilisation de talc pour tenter de tromper les chiens renifleurs à la douane. Il a par ailleurs rappelé une procédure précédente au cours de laquelle la prévenue avait été condamnée à 4 ans et 8 mois de réclusion et à une amende de 19 000 euros pour trafic de stupéfiants.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Aucun lien établi après huit ans d’enquête' },
              {
                isP: true,
                text: 'Me Déborah Carlson-Burkart a, quant à elle, soutenu qu’après huit ans d’enquête, dont quatre au cours desquels sa mandante avait été surveillée «par tous les moyens», aucun lien avec la mafia n’avait pu être établi. «De sorte que l’accusation initiale de participation à une organisation criminelle a dû être abandonnée, faute d’avoir pu être corroborée.»',
              },
              { isLire: true, text: 'Un représentant de la ’Ndrangheta est jugé en Suisse, où la mafia «prolifère»' },
              {
                isP: true,
                text: 'Seule subsiste l’accusation de blanchiment d’argent, «même si aucun délit dont proviendrait l’argent blanchi n’est mentionné dans l’acte d’accusation», a relevé l’avocate. Selon elle, cette accusation repose uniquement sur des traces de drogue retrouvées sur des billets de banque, un extrait du casier judiciaire italien et les liens familiaux de sa cliente.',
              },
              {
                isP: true,
                text: 'Selon elle, des documents attestent l’origine licite des 50 000 euros, et sa mandante était en discussion avec sa banquière pour ouvrir un compte en euros. «Un soupçon ne suffit pas pour incriminer, a-t-elle plaidé. Il reviendrait au MPC de prouver que cet argent provient d’activités criminelles, ce qu’il n’a pas réussi à faire.»',
              },
              {
                isP: true,
                text: 'Quant à la présumée contamination des billets de banque, celle-ci peut avoir diverses causes. «Elle ne prouve pas qu’ils proviennent d’un trafic de stupéfiants.» Outre l’abandon de l’accusation, Me Carlson-Burkart réclame pour sa cliente une indemnisation pour les jours de travail perdus et la restitution des 50 000 euros.',
              },
              {
                isP: true,
                text: 'Ce procès survient quelques semaines après qu’un paysagiste de 59 ans soupçonné d’avoir été pendant vingt ans le relais suisse du clan Anello-Fruci a comparu devant la même cour. Les deux prévenus ont été arrêtés dans le cadre de l’opération «Imponimento», qui a conduit à l’arrestation, en Suisse et en Italie, de plus de 70 personnes en juillet 2020. Les deux jugements seront rendus en novembre.',
              },
            ],
          },
          544093: {
            id: 544093,
            title: "Dans la douleur, l'équipe de Suisse bat la Slovénie et poursuit son sans-faute",
            chapo:
              "L'équipe de Suisse masculine de football poursuit son sans-faute dans la Ligue B des nations. A Lucerne, la Nati a battu la Slovénie samedi soir (2-1), un score acquis en première mi-temps déjà, qui lui permet de se projeter largement en tête du groupe 1. Avec trois victoires en trois matchs, la Suisse compte 9 points, la Slovénie et l'Ecosse 4 points, la Macédoine du Nord 0. Mardi soir, toujours à Lucerne, la réception de la Macédoine du Nord pourrait lui permettre d'assurer déjà son retour dans l'élite européenne, si l'Ecosse et la Slovénie se neutralisent.",
            authors: [{ name: 'Laurent Favre', initials: 'LF' }],
            location: '',
            published: 'Publié le 3 octobre 2026 à 22:55',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Football',
            partner: false,
            url: 'https://www.letemps.ch/article/dans-la-douleur-l-equipe-de-suisse-bat-la-slovenie-et-poursuit-son-sans-faute',
            blocks: [
              {
                isP: true,
                text: 'Après deux premiers succès très convaincants, la victoire sur la Slovénie, la meilleure équipe affrontée jusque là - bien organisée, forte physiquement, dangereuse en contre -, a été plus laborieuse. Un peu de fatigue, un terrain loin du billard de Glasgow et une entame de match complètement ratée expliquent ce scénario inattendu. La Suisse, toujours privée de Granit Xhaka, Denis Zakaria et Breel Embolo, a néanmoins démontré son caractère et ses ressources techniques.',
              },
              {
                isP: true,
                text: "Dans une Swissporarena annoncée à guichets fermés (15 200 spectateurs) mais qui laissait entrevoir quelques trous dans les tribunes au coup d'envoi puis, assez vite, dans la pelouse, la Nati espérait faire aussi bien que lors de ses deux premiers matchs, ponctués d'un double sans faute défensif: aucun but marqué, aucun tir concédé. Et puis, après septante secondes seulement un contre slovène permettait à l'attaquant de Zan Vipotnik de contrôler le ballon à 16 mètres face au but, de pivoter et de marquer d'un tir au ras du poteau qui laissait Gregor Kobel sans réaction (2e, 0-1). Au ralenti, la mise en hors-jeu tentée par le capitaine Manuel Akanji était annihilée par le mauvais alignement du latéral opposé Zachary Athekame.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Venue défendre, la Slovénie se recroquevillait encore plus devant la cage de son gardien Jan Oblak, laissant tout de même parfois entrevoir ses capacités à être dangereuse en contre. La Suisse prenait donc l'initiative, avec un manque de justesse technique dû peut-être au terrain et une asymétrie nettement en faveur du côté gauche, où Dan Ndoye se montrait d'assez loin le plus entreprenant. Le Vaudois ne jouait aucun rôle sur l'égalisation suisse, un but contre son camp du défenseur slovène Erik Janza, qu'Oblak aurait pu stopper sans une étonnante faute de main (10e, 1-1).",
              },
              { isLire: true, text: 'Une expulsion provoquée et un but d’entrée, la Suisse douche l’Ecosse à Glasgow' },
              {
                isP: true,
                text: "La Nati avait repris le contrôle du match et tentait d'alterner petits ballons par-dessus la défense (pour Ndoye) et combinaisons dans l'axe. Le deuxième but vint ainsi: une passe d'Ardon Jashari que Michel Aebischer prolongeait pour Zeki Amdouni. Le Genevois partait dans le même type de slalom que celui qui lui avait permis de marquer son second but une semaine plus tôt contre la Macédoine du Nord. Il était cette fois contré par un pied slovène, qui servait sans le vouloir Ndoye. Contrôle pied droit, tir pied gauche et la Nati prenait l'avantage (38e, 2-1).",
              },
              {
                isP: true,
                text: "En seconde mi-temps, la Suisse retrouvait le jeu dominateur et plein d'allant de ses deux premières sorties. Les passes étaient mieux ajustées, le ballon circulait plus vite, Manzambi évoluait davantage dans l'axe, où ses combinaisons avec Amdouni faisaient à chaque fois passer un frisson dans le stade et la défense slovène. Celle-ci résista longtemps, et comme Murat Yakin avait tout de même choisi de faire tourner son effectif (entrées de Winsley Boteli, Sascha Britschgi, Djibril Sow, Adrian Bajrami, Fabian Rieder), la fin de match fut un peu décousue. La Suisse se faisait même une dernière frayeur sur un tir à la 90e minute de Jan Celar, bien repoussé par Gregor Kobel.",
              },
              { isLire: true, text: 'Un succès qui émancipe l’équipe de Suisse de l’affaire Xhaka' },
            ],
          },
          544257: {
            id: 544257,
            title: 'Donald Trump approuve une mise à mort par peloton d’exécution',
            chapo:
              'Donald Trump a donné son accord pour la mise à mort par peloton d’exécution de l’auteur d’une tuerie qui avait fait 13 morts sur une base militaire de Fort Hood, au Texas, en 2009, a annoncé lundi le porte-parole du Pentagone.',
            authors: [{ name: 'Le Temps', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 03:57',
            modified: '',
            readTime: '1 min. de lecture',
            rub: 'Monde',
            partner: false,
            url: 'https://www.letemps.ch/article/donald-trump-approuve-une-mise-a-mort-par-peloton-d-execution',
            blocks: [
              {
                isP: true,
                text: 'Le ministre de la Défense Pete Hegseth «a recommandé – et le président Donald Trump a approuvé – que le terroriste condamné Nidal Malik Hasan soit exécuté par un peloton d’exécution de l’armée américaine», a déclaré Sean Parnell sur X. La date et le lieu de l’exécution seront fixés ultérieurement, a-t-il ajouté.',
              },
              {
                isLire: true,
                text: 'Le cas Christa Pike, un énième «ratage» cruel dans les couloirs de la mort aux Etats-Unis',
              },
              {
                isP: true,
                text: 'Nidal Hasan, un musulman né aux États-Unis et d’origine palestinienne, avait ouvert le feu le 5 novembre 2009 dans un centre médical de l’immense base de Fort Hood, pour empêcher les soldats de participer à une guerre qu’il jugeait «illégale» en Afghanistan et en Irak.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Considéré comme un loup solitaire d’Al-Qaïda, il avait tué 13 personnes, dont douze soldats, et fait des dizaines de blessés. Blessé par balle lors de l’attaque, cet ancien psychiatre de l’armée est aujourd’hui partiellement paralysé. Il avait été condamné à mort par un tribunal militaire en 2013. Son exécution sera la première menée par l’armée américaine depuis 1961.',
              },
            ],
          },
          544284: {
            id: 544284,
            title: 'Cette étrange impression que tout se répète',
            chapo:
              'Le 11 décembre 2027, je fêterai mon 12 000e jour sur terre. C’est énorme et peu à la fois. Beaucoup, car cela veut dire que j’aurai eu des milliers de fois l’occasion d’apprendre à bien dormir, tout en ayant toujours l’impression d’être loin d’y parvenir. Avec cette perspective, le bilan est assez pathétique. Que diriez-vous d’une personne qui, après tant d’années, répète sans cesse les mêmes erreurs au travail ou sur un terrain de football? Vous auriez sans doute l’impression qu’elle est un peu dilettante. Au quotidien, nous nous pardonnons pourtant facilement nos égarements. Peut-être parce que 12 000 jours, c’est, avec un peu de chance, environ le tiers d’une vie. Il reste donc le temps de faire mieux.',
            authors: [{ name: 'Nicolas Jutzet', initials: 'NJ' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 10:55',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Chroniques',
            partner: false,
            url: 'https://www.letemps.ch/article/cette-etrange-impression-que-tout-se-repete',
            blocks: [
              { isLire: true, text: 'Sophie Galabru, philosophe: «Les dernières fois ne sont pas forcément des fins»' },
              {
                isP: true,
                text: 'Ce décompte a quelque chose de vertigineux, car il rappelle à quel point une vie est faite de répétitions banales. Nous dormons (mal), mangeons (parfois mal), travaillons (en Suisse, plutôt bien), faisons les courses, rangeons, prenons les mêmes trains (en retard), retrouvons les mêmes personnes et recommençons la même semaine par un lundi. Les saisons reviennent, comme les anniversaires, les hausses de primes, les élections au Conseil fédéral, Noël et les déclarations d’impôts. Des guerres, des catastrophes ou des nouvelles joyeuses dérangent ce long fleuve tranquille, avant de nous lasser et de s’insérer dans la nouvelle normalité. L’inertie du temps qui passe broie la plus vigoureuse des surprises. S’en rendre compte vous plonge dans une étrange mélancolie.',
              },
              {
                isP: true,
                text: 'Quand une question me turlupine et que je me retrouve perdu face au sens de la vie, je me demande si l’un des chroniqueurs du New Yorker, connu pour ses essais-fleuves, ne s’est pas posé la même question avant moi. Quitte à être perdu, autant l’être virtuellement à deux. D’autres vont chez le psy, chacun sa thérapie. Joshua Rothman s’est demandé en 2025 dans le New Yorker, dans Why Even Try if You Have A.I.?, si l’intelligence artificielle ne nous offrait pas une porte de sortie de nos vies de hamster. Après des décennies à répéter les mêmes tâches, nous pouvons enfin en sous-traiter une partie à la machine. Plus besoin d’écrire pour la 100e fois le même courriel, de résumer un document rébarbatif ou de chercher vingt minutes une formulation satisfaisante. Alors que la répétition nous demande toujours plus de courage, l’IA, elle, ne se lasse jamais de recommencer.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'N’oubliez pas de poser des questions à votre grand-mère!' },
              {
                isP: true,
                text: 'Il y a pourtant un hic. Rothman rappelle que la répétition n’est pas seulement une corvée. Elle est aussi la manière la plus banale que nous ayons trouvée pour devenir meilleurs. On apprend à cuisiner en cuisinant, à écrire en écrivant et, normalement, à dormir en dormant. A force de confier à la machine ce qui nous ennuie, nous risquons de lui abandonner une partie de ce qui nous fait grandir. On aura peut-être moins l’impression que le monde est un éternel recommencement, mais on en sortira un peu plus bêtes.',
              },
              {
                isP: true,
                text: 'La répétition devient alors plus rassurante. Si, avec les années, nous découvrons que certaines choses changent moins que nous l’imaginions, est-ce vraiment grave? François-Henri Désérable écrit dans Le Palais: «C’est aussi ça vieillir: c’est voir la vie vous délester une à une des illusions de l’enfance.» Parmi elles, il y avait peut-être celle que les adultes savaient ce qu’ils faisaient. Qu’avec le temps, on apprendrait à bien faire les choses, à ne plus répéter les mêmes erreurs, à savoir exactement ce que l’on veut. Que les problèmes d’aujourd’hui seraient résolus demain, plutôt que remplacés par d’autres étrangement similaires.',
              },
              {
                isP: true,
                text: 'Devenir adulte, c’est peut-être finalement admettre que nous restons des enfants toute notre vie, mais que nous apprenons de mieux en mieux à le dissimuler.',
              },
              { isP: true, text: '• * *' },
              {
                isP: true,
                text: 'Vous avez une remarque? Une lecture à me conseiller pour une prochaine chronique? N’hésitez pas à me le faire savoir par e-mail à info@nicolasjutzet.ch.',
              },
            ],
          },
          544224: {
            id: 544224,
            title: 'Mort violente d’une jeune cycliste: la folie routière jugée à Genève',
            chapo:
              'La cycliste, qui traversait la route de Lausanne, a été projetée sur une distance de 48 mètres. Cette jeune femme de 31 ans, décédée sur le coup, était employée au International Trade Centre. Un autre trentenaire qui arrivait en sens inverse a survécu à un choc frontal, mais il en garde un profond traumatisme.',
            authors: [{ name: 'Fati Mansour', initials: 'FM' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 17:16',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Genève',
            partner: false,
            url: 'https://www.letemps.ch/article/mort-violente-d-une-jeune-cycliste-la-folie-routiere-jugee-a-geneve',
            blocks: [
              {
                isP: true,
                text: 'C’est toujours un désastre incommensurable. La vitesse folle qui finit dans le sang, la douleur et la désolation. Le procès qui s’est ouvert ce lundi devant le Tribunal correctionnel de Genève ne fait pas exception. Sur le banc des parties plaignantes, il y a les proches inconsolables de Cristina, une cycliste dont l’existence a été fauchée en l’espace d’une seconde. Il y a aussi Younes, un jeune homme qui a eu la chance de survivre à un choc frontal, mais qui porte tout le poids du traumatisme. Et sur le banc des prévenus, deux amateurs de bolides et de sensations fortes, qui regrettent leurs excès, mais contestent à des degrés divers le scénario du rodéo urbain accablant présenté par la procureure Olivia Dilonardo.',
              },
              {
                isP: true,
                text: 'Arben et Sam, appelons-les ainsi, ne se connaissaient pas lorsque leurs destins se sont croisés ce 22 juillet 2023, vers 2 heures du matin. Aujourd’hui, tous deux doivent principalement répondre de meurtre et de tentative de meurtre par dol éventuel pour avoir pris des risques exagérés et s’être poussés mutuellement à appuyer sur le champignon, s’accommodant ainsi d’une issue fatale très prévisible.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Le pire s’est finalement produit, route de Lausanne, dans une courbe en direction de Versoix, à la hauteur du Jardin botanique et de la plage privée de l’ONU. Une jeune Espagnole de 31 ans, employée d’une organisation internationale, qui traversait la route à vélo pour se rendre côté lac, a été projetée à 48 mètres. Un polytraumatisme massif et un décès quasi instantané.',
              },
              { isH: true, text: '«Je ne voulais pas le semer»' },
              {
                isP: true,
                text: 'Mais revenons à cette audience lourde en émotion. Les prévenus n’en mènent pas large face à la présidente Alexandra Banna et son interrogatoire sans concession. Arben est le premier à passer sur le gril. C’est lui qui a percuté de plein fouet la cycliste avant de se déporter et de heurter un véhicule circulant en sens inverse. Ce père de famille d’origine kosovare, 33 ans au moment des faits, grand amateur de voitures (il en possède toujours cinq), était au volant de sa Nissan surpuissante, modifiée pour vrombir encore plus, avec une jeune femme à ses côtés. Il avait bu, mais pas énormément. «Je ne me sentais pas ivre.»',
              },
              { isLire: true, text: 'Les rodéos routiers ne diminuent pas à Genève' },
              {
                isP: true,
                text: 'Défendu par Me François Canonica, le prévenu conteste surtout s’être lancé dans une course-poursuite avec la Mercedes, modèle sport, conduite par le jeune Sam, alors âgé de 22 ans, grand amateur de vitesse lui aussi, auquel il arrivait même de se filmer pendant ses excès. «A l’arrêt, je me suis senti regardé et ça m’a fait plaisir. Je ne voulais pas le provoquer, ni le semer. J’ai fait des accélérations et des arrêts, sans but précis. Je faisais mon parcours pour moi-même. C’était pour faire du bruit, c’était une bêtise, une connerie, je le regrette», assure Arben.',
              },
              {
                isP: true,
                text: 'Si le trentenaire reconnaît avoir largement dépassé les limites, il dit n’avoir jamais imaginé atteindre les 148 km/h, vitesse retenue par l’expert au moment du choc qui a provoqué d’innombrables fractures et dilacérations chez la victime. «Je n’ai pas regardé le compteur, mais cela me semble peu réaliste sur une si courte distance après le dernier arrêt.» En clair, Arben conteste cette rivalité routière que seuls radars et feux rouges auraient brièvement tempérée.',
              },
              { isH: true, text: '«Une provocation au départ, un petit jeu»' },
              {
                isP: true,
                text: 'Son co-prévenu, qui avait aussi une copine comme passagère, ne livre pas la même version. Sam, franco-suisse et désormais père lui aussi, évoque bien une provocation initiale, «un petit jeu» avec cette voiture qui faisait beaucoup de bruit, des accélérations et au moins deux changements de voie.',
              },
              {
                isP: true,
                text: 'Le jeune homme, défendu par Me Robert Assaël, assure en revanche avoir levé le pied vers la Perle du Lac. «Je trouvais cela exagéré et j’ai arrêté. Il y avait des piétons sur la droite et je ne voulais plus participer à cette course, enfin, à cette interaction.» Mais il s’est trouvé quasiment côte à côte avec l’autre véhicule à 130 mètres du choc? «C’était de manière involontaire, on allait dans la même direction.»',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'Genève tient son premier meurtrier de la route' },
              {
                isP: true,
                text: 'Tous deux sont d’accord sur un point. «Cela n’aurait jamais dû arriver.» Arben, qui a passé 6 mois en détention provisoire, a désormais quitté l’immobilier pour se reconvertir comme chef d’atelier dans un garage. Sam, détenu un poil moins longtemps, n’est plus loueur de voitures, mais il en vend toujours pour arrondir ses fins de mois. Un juge s’étonne de cette passion résistant au drame et au retrait de permis. La nécessité de travailler et de gagner de l’argent, répondent-ils.',
              },
              { isH: true, text: '«Une souffrance sans fin qui s’installe»' },
              {
                isP: true,
                text: 'Les prévenus assurent être envahis de remords. Arben: «J’ai été bouleversé par ce qu’il s’est passé. L’image de la victime me revient sans cesse. Je vis avec depuis ce jour-là et je ne l’oublierai jamais.» Quant à Sam, il se sent «moralement responsable» de la tragédie. A l’époque, il aimait briller et paraître, «avancer rapidement dans tout pour gagner en confiance». Aujourd’hui, il trouve cela «ridicule et dangereux».',
              },
              {
                isP: true,
                text: 'Les excuses d’Arben, la famille de la victime, représentée par Me Yvan Jeanneret, les refuse. «Je ne veux entendre aucune parole de pardon», dira la mère au procès. Venue évoquer le souvenir de Cristina, Cris pour les intimes, les mots lui manquent pour décrire ce que représente la perte d’un enfant. Alors elle parle de la vie de sa fille, une passionnée qui avait plein de projets, afin que celle-ci soit perçue comme autre chose qu’une accidentée dont on déconseillait même de voir le corps. Et puis, ceci: «Ce jour-là, sa famille aussi est morte avec elle. Tout se déchire à l’intérieur de vous. C’est une souffrance sans fin qui s’installe.»',
              },
              { isH: true, text: '«Le bazar dans ma vie»' },
              {
                isP: true,
                text: 'Meurtri, le jeune Younes l’est aussi. Assis aux côtés de son conseil, Me Sacha Camporini, l’intéressé en tremble encore. Percutée, sa voiture a heurté un mur avant de se renverser. Il s’en est sorti avec des dermabrasions et des douleurs cervicales, mais il a des flashs, des spasmes et un syndrome du survivant qui l’empêche d’avancer.',
              },
              {
                isLire: true,
                text: 'A Genève, le chauffard qui avait semé la terreur au marché de Rive n’est pas punissable',
              },
              {
                isP: true,
                text: '«Ça a foutu le bazar dans ma vie», murmure-t-il avec peine et pudeur. A l’époque, il fêtait ses 30 ans, lançait sa propre affaire et devait se marier. Il était venu faire une randonnée en Suisse. Ses affaires se trouvent d’ailleurs toujours dans ce véhicule séquestré et voué à la démolition par le tribunal. Depuis l’accident, tout est parti en vrille. Sa compagne, ne comprenant pas le lien qui l’unit à la défunte, l’a quitté, il multiplie les boulots et ne supporte plus la contradiction.',
              },
              {
                isP: true,
                text: 'Qu’attend-il de ce procès? «Une libération.» Chez le psy, il a compris qu’il ne fallait pas trop espérer de l’étape judiciaire et que sa reconstruction se ferait ailleurs. Younes ne viendra donc pas ce mardi à l’audience pour entendre les témoins parler de la personnalité des protagonistes, ni pour assister au réquisitoire et aux plaidoiries qui vont se prolonger sans doute très tard dans la soirée.',
              },
            ],
          },
          544121: {
            id: 544121,
            title: 'A Morat-Fribourg, un monde qui court',
            chapo:
              'La 92e course commémorative Morat-Fribourg a fait se dandiner 13 000 personnes dimanche sur le parcours de 17,170 kilomètres, et un total supérieur à 17 000 participants sur le week-end. Dans des conditions idéales, et devant un public massé nombreux le long du tracé, des gens de toutes tailles et de tous niveaux se sont efforcés de rallier l’arrivée. Le Temps s’est contenté de les regarder passer par la plaine de Saint-Léonard, un peu en amont de la patinoire de Fribourg-Gottéron. Un endroit stratégique, juste derrière la mythique montée de La Sonnaz. La ligne est encore à 2 kilomètres et les coureurs, moins fringants que sur Instagram, se sont dépouillés de leurs illusions du départ. Mais ils passent vite et sont nombreux, quoique en ordre dispersé, alors les impressions surgissent à la volée.',
            authors: [{ name: 'Laurent Favre', initials: 'LF' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 16:46',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Athlétisme',
            partner: false,
            url: 'https://www.letemps.ch/article/a-morat-fribourg-un-monde-qui-court',
            blocks: [
              {
                isP: true,
                text: 'Il y a ceux qui sont là pour se prouver quelque chose et ceux qui ne demandent rien à personne. Il y a ceux qui piochent et ceux dont les semelles ratissent le sol. Ceux qui courent sur les pointes et ceux qui courent sur les talons. Ceux qui actionnent les jambes et ceux qui moulinent des bras. Ceux qui se tordent, se voûtent, et ceux qui paraissent filer comme sur des rails, imperturbables et droits. Il y a ceux qui tapent des pieds et ceux qui avancent sans un bruit. Ceux qui transpirent et ceux qui restent étanches. Ceux qui courent «assis» et ceux dont la course ne semble être qu’une chute indéfiniment reportée à plus loin. Ceux qui vacillent et ceux qui tiennent bon. Ceux qui serrent les dents et ceux qui serrent les fesses.',
              },
              {
                isLire: true,
                text: '«Je pense pouvoir battre mes records»: Mujinga Kambundji se fixe comme objectif de courir plus vite qu’avant sa maternité',
              },
              {
                isP: true,
                text: 'Il y a celle qui s’est mise à marcher et celui qui s’est arrêté de courir pour l’accompagner (mais peut-être est-ce l’inverse). Il y a ceux qui regardent leur montre et ceux qui montrent leur regard. Ceux qui se distinguent de la masse et ceux qui passent, inaperçus. Ceux qui sont rouges comme des écrevisses et ceux qui sont blancs comme des cierges de la Fête-Dieu.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Il y a ceux qui ont des épaules sculptées par le Body Fit et ceux qui ont des cuisses dessinées par le hockey ou le football. Il y a les petits qui trottent menu et les grands qui déploient leurs segments. Il y a les suréquipés et les minimalistes, les plus décorés qu’un sapin de Noël et les plus dépouillés qu’un sapin de janvier.',
              },
              {
                isP: true,
                text: 'Il y a ceux qui sont doués et ceux qui s’appliquent. Certains s’obstinent. Il y a ceux qui ont l’air d’attendre que ça se passe et ceux qui s’ennuient. Il y a ceux qui ont le sourire aux lèvres et ceux qui ont la bave aux lèvres. Il y a ceux qui se sont préparés pendant des mois et ceux qui ont l’air d’honorer un pari perdu la veille. Il y a ceux qui boivent au ravitaillement et ceux qui trinquent.',
              },
              { isH: true, text: 'Ce fleuve qui les charrie' },
              {
                isP: true,
                text: 'Il y a tous ceux qui participent, de toutes tailles, années, origines, corpulences, et quelques-uns qui jouent la victoire, escadron d’élite, fantassins taillés dans le même moule étroit, taille fine et foulée légère. Ceux-là traversent le parcours comme des flèches.',
              },
              {
                isP: true,
                text: 'Il y a ceux qui baissent les bras et ceux qui remontent l’armée en déroute des retardataires. Ceux qui changent la donne et ceux qui donnent le change. Il y a ceux qui sont beaux à voir et ceux qui… sont beaux quand même. Ceux que l’on regarde et ceux qui vous regardent. Il y avait ceux qui étaient seuls en milieu de matinée à battre le bitume et ceux innombrables qui, alors que carillonnent les cloches de midi, arrivent désormais par flots, inondant la chaussée, faisant gonfler ce fleuve qui les charrie, selon la formule de Jacques Guhl en titre du film de Raymond Vouillamoz.',
              },
              {
                isP: true,
                text: 'Il y a ceux qui dodelinent, ceux qui baguenaudent, ceux qui vagabondent, ceux qui papotent, ceux qui papillonnent. Il y a ceux qui s’effilochent, ceux qui flageolent, ceux qui palpitent, ceux qui se désunissent, ceux qui se décomposent.',
              },
              {
                isP: true,
                text: 'Il y a ceux qui crachent et ceux qui crochent. Evidemment ceux qui sont partis trop vite et leurs contraires, ceux qui finissent fort. Il y a ceux qui passent sous l’allée de platanes et qui rêvent du tilleul de l’arrivée dans le quartier du Bourg. Il y a ceux qui font Morat-Fribourg et ceux qui courent la Murtenlauf. Il y a ceux qui portent un dossard et ceux qui regardent. Il y a ceux qui l’ont faite et ceux qui se disent qu’ils la feront.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: '«Il ne fallait surtout pas sortir Audrey Werro de sa zone de confort»: l’entraîneur Louis Heyer raconte les débuts de la prodige fribourgeoise',
              },
              { isH: true, text: 'Une victoire romande et deux records' },
              {
                isP: true,
                text: "!La joie d'Oria Liaci après sa victoire lors de la 92e édition de Morat-Fribourg, le 4 octobre 2026 à Morat. — © CYRIL ZINGARO / keystone-sda.ch",
              },
              {
                isP: true,
                text: 'Morat-Fribourg a été remporté par le Kényan Brian Kipchumba, qui s’est imposé en 51’57’’5, avec 2’’9 d’avance sur le Fribourgeois Rémi Bonnet (52’00’’4). Le Gruérien de 31 ans, un très bon spécialiste de trail qui découvrait la course, a signé dès sa première le meilleur temps pour un athlète suisse. L’Argovien Matthias Kyburz, venu lui de la course d’orientation et deuxième l’an dernier, s’est classé à la troisième place.',
              },
              {
                isP: true,
                text: 'Première féminine classée, la Valaisanne Oria Liaci a remporté la course dames dans le très bon temps de 58’38’’6. L’Octodurienne a longtemps été au coude-à-coude avec la Kényane Hilda Jelagat Kiptum, avant de la distancer. Oria Liaci, qui progresse d’une centaine de secondes chaque année depuis quatre ans, améliore le meilleur chrono pour une Suissesse sur Morat-Fribourg qu’avait réalisé en 1997 la regrettée Franziska Rochat-Moser. «Je me suis simplement laissée porter par mes sensations», a expliqué la jeune Valaisanne. Vainqueure l’an dernier, la Zurichoise Fabienne Schlumpf complète le podium. L. Fe',
              },
              {
                isLire: true,
                text: 'Inégalité devant le «mur» du 30e kilomètre: pourquoi les marathoniens (même les plus aguerris) se surestiment',
              },
            ],
          },
          544254: {
            id: 544254,
            title: 'L’écrivain britannique Jeffrey Archer est décédé',
            chapo:
              'L’écrivain britannique Jeffrey Archer est décédé à l’âge de 86 ans, a annoncé lundi son éditeur HarperCollins. L’auteur de best-sellers Jeffrey Archer est décédé lundi «subitement et paisiblement chez lui, entre deux séances d’écriture», a précisé HarperCollins.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 00:28',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Livres',
            partner: false,
            url: 'https://www.letemps.ch/article/l-ecrivain-britannique-jeffrey-archer-est-decede',
            blocks: [
              {
                isP: true,
                text: 'Son éditrice, Kate Elton, l’a qualifié de «maître conteur et rêve de tout éditeur». L’écrivain devait participer cette semaine au festival littéraire de Cheltenham pour discuter de «Adam and Eve», qu’il présentait comme son dernier roman.',
              },
              {
                isP: true,
                text: 'Sa parution était prévue mardi. Le tabloïd The Sun a rapporté qu’il avait signé des livres pour des fans lors d’un événement à Londres dimanche.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'En 2007: La vie de Judas racontée par un ancien parjure ### Procès contre le Daily Star',
              },
              {
                isP: true,
                text: 'Jeffrey Archer avait révélé en 2014 qu’on lui avait diagnostiqué un cancer de la prostate. L’auteur a mené une vie aussi haute en couleur que les personnages de ses romans, qui se sont vendus à plus de 300 millions d’exemplaires, selon son site Internet.',
              },
              {
                isP: true,
                text: 'Ambitieux, il n’a jamais pu tout à fait se défaire du parfum de scandale, malgré un talent certain pour rebondir après des revers humiliants. La politique et le sexe étaient les ingrédients qui ont assuré son succès comme romancier.',
              },
              {
                isP: true,
                text: 'Mais dans la vie, cette combinaison a entraîné la chute de celui qui espérait jadis devenir maire de Londres. Il a été jugé pour parjure et subornation de témoins après qu’un ami eut admis lui avoir fourni un faux alibi lors d’un procès en diffamation intenté par le pair contre le tabloïd Daily Star en 1987.',
              },
              {
                isP: true,
                text: 'Jeffrey Archer avait poursuivi le journal pour avoir affirmé qu’il avait couché avec une prostituée et avait obtenu 500 000 livres de dommages et intérêts.',
              },
              {
                isP: true,
                text: 'Il avait réussi à gravir presque tous les échelons du Parti conservateur. Mais sa carrière parlementaire a pris fin brutalement en 1974 lorsqu’il a frôlé la faillite après l’effondrement d’une entreprise canadienne de nettoyage industriel dans laquelle il avait investi.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Avec sa résilience coutumière, il a toutefois utilisé ses expériences comme matière pour son premier livre «Not A Penny More, Not A Penny Less», publié en 1975, le premier d’une série de best-sellers situés dans les milieux de la haute finance et de la politique.',
              },
              {
                isP: true,
                text: 'Éreintés par la critique, ces ouvrages lui ont néanmoins rapporté une fortune, et Jeffrey Archer a continué à nourrir l’espoir d’un retour en politique tout en mettant à profit ses relations et son pouvoir de persuasion pour récolter des millions de livres pour les Tories.',
              },
              { isH: true, text: 'Vice-président du Parti conservateur' },
              {
                isP: true,
                text: 'En 1985, ses efforts ont été récompensés par la première ministre de l’époque, Margaret Thatcher, qui l’a nommé vice-président du Parti conservateur. Mais un an après sa nomination, il a été contraint de démissionner en raison de ce qu’il a décrit comme un «manque de jugement» après avoir envoyé 2000 livres à une prostituée, Monica Coghlan.',
              },
              {
                isP: true,
                text: 'Il a toujours soutenu qu’il avait versé cette somme uniquement pour l’aider. En 1992, le successeur de Thatcher, John Major, a recommandé son élévation à la pairie, lui donnant le droit de siéger à la Chambre des lords, la chambre haute du Parlement.',
              },
              {
                isP: true,
                text: 'En 1999, il a lancé une campagne pour devenir le candidat du Parti conservateur au poste de premier maire élu de Londres. Mais quelques mois plus tard, il est apparu qu’il avait demandé à un ami, Ted Francis, de lui fournir un faux alibi dans l’affaire contre le Daily Star. Cela l’a contraint à renoncer à sa candidature et il a été exclu du parti.',
              },
              {
                isP: true,
                text: 'En 2001, il a comparu devant la justice et a été reconnu coupable de parjure et de subornation de témoins. Il a été condamné à quatre ans de prison, mais a obtenu une libération conditionnelle en 2003.',
              },
            ],
          },
          548994: {
            id: 548994,
            title: 'En route pour l’un des hauts plateaux les plus impressionnants de Suisse',
            chapo:
              'Pour atteindre la Greina, il faut être un bon marcheur. Aucune route ni aucune remontée mécanique ne mènent au plateau. Différents sentiers de randonnée permettent d’accéder depuis les vallées environnantes au paysage offert à environ 2200 mètres d’altitude. Une fois au sommet, une vaste plaine s’ouvre, traversée de petits cours d’eau et entourée de montagnes: la Greina s’étend sur près de six kilomètres entre les Grisons et le Tessin. Dans cet endroit, il n’y a ni maisons ni chemins goudronnés, mais de grands espaces et un silence qui n’est interrompu qu’occasionnellement par le bruit de l’eau ou le sifflement des marmottes.',
            authors: [{ name: 'NZZ Story Lab', initials: 'LT' }],
            location: '',
            published: 'Publié le 30 novembre 2026 à 01:00',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Suisse',
            partner: true,
            url: 'https://www.letemps.ch/article/en-route-pour-l-un-des-hauts-plateaux-les-plus-impressionnants-de-suisse',
            blocks: [
              {
                isP: true,
                text: '!La Terrihütte, au cœur des montagnes sauvages et romantiques de la Greina. — © Surselva Tourismus',
              },
              {
                isP: true,
                text: 'Que le paysage dans ces hauteurs soit encore tel qu’il est aujourd’hui ne va pas de soi. Dans les années 1980, il était prévu d’utiliser la Greina pour produire de l’électricité et créer un lac de retenue. Mais le projet s’est heurté à une certaine opposition. Des organisations de protection de la nature, des acteurs culturels et des habitants de la région se sont engagés pour la préservation du plateau. Finalement, le projet de centrale électrique a été abandonné. Aujourd’hui, la Greina est placée sous protection nationale et considérée comme l’un des exemples les plus connus de protection réussie du paysage en Suisse.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Du village idyllique de Vrin à la Terrihütte' },
              {
                isP: true,
                text: 'Vrin, dans le val Lumnezia, est un point de départ populaire pour une excursion de découverte. De là, le chemin mène à la Greina à travers le paysage alpin. La plaine est également accessible depuis le val Sumvitg. Si vous avez suffisamment de temps pour une randonnée de plusieurs jours, vous pouvez combiner votre excursion avec une nuitée dans l’un des refuges, comme la Terrihütte, gardée de mi-juin à mi-octobre. En hiver, la Greina est plus difficile à atteindre. Pour l’explorer en raquettes, il faut avoir de l’expérience en montagne, le pied sûr et ne pas avoir le vertige, mais aussi de bonnes conditions météorologiques et avalancheuses.',
              },
              {
                isP: true,
                text: '!Vrin s’est vu décerner le Prix Wakker en 1998 pour la conservation exemplaire de son paysage. — © Surselva Tourismus',
              },
              {
                isP: true,
                text: 'Si vous préférez dévaler des pistes préparées, vous trouverez des descentes abruptes dans les domaines skiables de Brigels Waltensburg Andiast et Obersaxen Mundaun Val Lumnezia. Petit plus: la vue sur les montagnes environnantes. En dehors des pistes, les sentiers de randonnée hivernale traversent des forêts et des villages de montagne enneigés.',
              },
              {
                isP: true,
                text: 'Dans la région, outre l’allemand et le haut-valaisan, on parle surtout le sursilvan, l’un des cinq idiomes romanches. Pour de nombreux natifs, le sursilvan est la langue avec laquelle ils ont grandi et qu’ils parlent encore aujourd’hui. En se promenant dans les villages de la Surselva, on la croise sur des panneaux de signalisation, dans les magasins ou dans des conversations sur la place du village.',
              },
              { isH: true, text: 'L’Hôtel Ucliva est un hôtel écoresponsable avec une longue tradition' },
              {
                isP: true,
                text: 'L’attachement à la région se manifeste également dans les hôtels et auberges: lorsque l’Hôtel Ucliva de Waltensburg a ouvert ses portes en 1983 en tant que premier éco-hôtel de Suisse, le tourisme durable n’était pas encore une préoccupation très répandue. L’établissement mise sur des produits régionaux, une gestion responsable des ressources et un lien étroit avec la culture locale.',
              },
              {
                isP: true,
                text: '!Fondé en 1983, l’Hôtel Ucliva de Waltensburg/Vuorz, géré sur une base coopérative, a été le premier hôtel écologique de Suisse. — © Surselva Tourismus',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Au La Val Hotel & Spa de Brigels, cette attitude se reflète notamment dans la carte des vins, qui privilégie les crus suisses et régionaux. Un cocktail composé exclusivement d’ingrédients de la région a été élaboré dans le cadre du projet final d’un apprenti.',
              },
              { isH: true, text: 'Une rencontre fortuite a donné naissance à un nouveau projet' },
              {
                isP: true,
                text: 'Dans la vallée du Safiental, l’auberge Rathaus exploite son propre jardin où poussent des légumes et des herbes aromatiques pour la cuisine. Le fromage, le miel et la viande proviennent en grande partie de la vallée. L’idée de se mettre à composter les déchets de cuisine et du jardin, et de les réutiliser sous forme d’humus dans le jardin, est née d’une discussion avec un hôte qui travaille dans le compostage. Une rencontre inattendue, qui a donné lieu à un nouveau projet.',
              },
              {
                isP: true,
                text: '!Une cuisine montagnarde à base de produits frais au cœur de la vallée du Safiental, servie à l’auberge Rathaus. — © Surselva Tourismus',
              },
              {
                isP: true,
                text: 'Ce sont ces histoires qui rendent les voyages à travers la Surselva si spéciaux. Elles parlent de personnes liées à leur environnement. Vous y rencontrerez une langue qui se transmet de génération en génération. Et vous vous promènerez dans un paysage qui a failli disparaître sous l’eau. En visitant la région, vous ne découvrirez donc pas seulement des montagnes impressionnantes et de jolis villages. Vous comprendrez également pourquoi ce qui existe déjà vaut la peine d’être protégé et transmis. Vous aurez tout le loisir d’y méditer lors du voyage de retour avec les Chemins de fer rhétiques, qui serpentent le long des gorges du Rhin.',
              },
            ],
          },
          548015: {
            id: 548015,
            title:
              'Bateaux solaires, vignobles et château de Chillon: une escapade au rythme tranquille à travers quatre régions lacustres',
            chapo:
              'Là où les lacs se mêlent à des paysages culturels historiques et à d’imposants panoramas montagneux, l’eau est l’élément fédérateur. A travers la Suisse, du lac Léman au lac de Constance, nous parcourons quatre régions qui se distinguent par un tourisme respectueux. Elles sont toutes reconnues comme «Swisstainable Destination». Cette distinction est décernée aux destinations dans lesquelles une grande partie des établissements touristiques s’engage dans le programme de développement durable de la branche du tourisme suisse. En chemin, vous verrez à quoi cela ressemble concrètement: bateaux solaires, visites guidées accessibles, cuisine régionale et zones riveraines préservées.',
            authors: [{ name: 'NZZ Story Lab', initials: 'LT' }],
            location: '',
            published: 'Publié le 19 novembre 2026 à 00:30',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Suisse',
            partner: true,
            url: 'https://www.letemps.ch/article/bateaux-solaires-vignobles-et-chateau-de-chillon-une-escapade-au-rythme-tranquille-a-travers-quatre-regions-lacustres',
            blocks: [
              { isH: true, text: 'Bienne-Seeland: entre deux cultures' },
              {
                isP: true,
                text: 'Au bord du lac de Bienne, les cultures linguistiques française et allemande se mêlent à un paisible paysage lacustre. Avec le MobiCat, la Société de navigation du lac de Bienne exploite un catamaran solaire pour des excursions sur le lac. Dans la ville de Bienne, vous pouvez découvrir le bilinguisme au quotidien grâce au trail interactif Mission bilingue ou à la fête municipale mensuelle First Friday, qui réunit culture, gastronomie et artisanat local. Pour des découvertes culinaires, le circuit Nourritour mène directement aux producteurs locaux. Sur la rive nord du lac, le paysage est caractérisé par des vignobles historiques en terrasses. Là, des vigneronnes comme Anne-Claire Schott à Douanne misent sur la viticulture biodynamique. En matière de durabilité sociale, la région va de l’avant avec l’offre accessible Choc’o’Clock, qui allie l’artisanat chocolatier, l’hôtellerie et l’inclusion pour offrir à l’ensemble de ses hôtes des expériences sans limites.',
              },
              {
                isP: true,
                text: '!Le monastère historique de l’île Saint-Pierre au milieu de ses vignobles. — © Suisse Tourisme',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Interlaken: cuisine régionale' },
              {
                isP: true,
                text: 'Nichée entre les lacs de Thoune et de Brienz, Interlaken incarne la devise «Stay longer – experience more». La destination guide et sensibilise ses hôtes par voie numérique à l’aide de l’Interlaken Guide afin de protéger les espaces naturels et d’organiser des séjours sur mesure. Des excursions à la journée telles que le Trail culinaire au Stockhorn ou la «balade gourmande» sur les lacs associent les transports publics et la compagnie de navigation BLS à des spécialités de producteurs locaux. Dans l’esprit de l’initiative «Travel with care. Leave with memories», la région soutient le Prix du paysage culturel de l’Oberland-Est afin de préserver les traditions de l’économie alpine. En collaboration avec la fondation Claire & George, Interlaken développe continuellement l’offre de voyages accessibles dans le cadre de l’Accessible Tour of Switzerland. Sur place, de nombreux partenaires Swisstainable présentent toute la palette de l’hospitalité durable: notamment les chemins de fer de la Jungfrau, l’auberge de jeunesse d’Interlaken ou encore le Victoria-Jungfrau Grand Hotel & Spa, où le chef Stefan Beer utilise exclusivement des ingrédients provenant d’un rayon de 50 kilomètres autour de son restaurant Radius.',
              },
              { isP: true, text: '!Ein Paar am See im Naturschutzgebiet Weissenau in Unterseen — © Mike Kaufmann' },
              { isH: true, text: 'Saint-Gall et lac de Constance: l’art du brassage chez Sitter' },
              {
                isP: true,
                text: 'Des rives du lac de Constance jusqu’à la ville collégiale de Saint-Gall, la destination mise résolument sur l’accessibilité. Avec l’initiative OK: GO et l’Accessible Tour of Switzerland, elle propose des visites guidées telles qu’«Ecouter et toucher Saint-Gall» aux personnes malvoyantes. Le circuit «Ensemble sur la route» permet quant à lui de repérer les obstacles urbains. Le sentier de randonnée Procap «Route 966» permet lui aussi d’accéder sans obstacle à la nature du bord du lac. L’entreprise ferroviaire suisse Südostbahn assure un trajet détendu grâce à son Voralpen-Express. Dans la vieille ville, le magasin de ferme municipal RegioHerz regroupe les produits de plus de 150 exploitations agricoles de Suisse orientale. Sur les rives de la Sitter, la brasserie Schützengarten, la plus ancienne de Suisse, utilise depuis 1895 sa propre centrale hydroélectrique d’Erlenholz pour produire de l’électricité. A Rorschacherberg, au-dessus du lac, le château historique de Wartegg accueille ses hôtes avec une cuisine bio issue de son propre jardin du château ProSpecieRara.',
              },
              {
                isP: true,
                text: '!Découvrez l’histoire baroque des monastères dans le quartier de l’abbaye de Saint-Gall, à l’occasion d’une visite accessible. — © Suisse Tourisme / André Meier',
              },
              { isH: true, text: 'Montreux Riviera: randonnée à travers les vignobles' },
              {
                isP: true,
                text: 'A l’autre bout de la Suisse, plus précisément sur la rive est du lac Léman, le site de Lavaux, inscrit au patrimoine mondial de l’Unesco, côtoie des coteaux alpins et des lieux culturels célèbres. Le château de Chillon, l’un des monuments historiques les plus visités de Suisse, raconte l’histoire de manière saisissante. A travers les vignobles escarpés du Lavaux, des sentiers de randonnée viticole mènent à des familles de vignerons traditionnelles, comme la Cave Joly à Grandvaux ou L’Atelier Œno’ludique. Par leur travail, les exploitations préservent ce paysage culturel unique. Grâce à la Montreux Riviera Card numérique, les clientes et clients séjournant sur place peuvent en outre emprunter gratuitement tous les bus et trains de la région.',
              },
              {
                isP: true,
                text: '!Un site classé au patrimoine mondial de l’Unesco sous la lumière dorée de l’automne: les vignobles en terrasses de Lavaux surplombant le lac Léman. — © MARIE CONTRERAS',
              },
            ],
          },
          544163: {
            id: 544163,
            title:
              'Le Prix Nobel de médecine couronne Karl Deisseroth, Peter Hegemann et Georg Nagel, pionniers de l’optogénétique',
            chapo:
              'L’optogénétique permet de contrôler l’activité des neurones par la lumière pour comprendre comment le cerveau façonne mémoire, émotions et comportements. Les lauréats ont identifié dans une algue verte des canaux sensibles à la lumière, puis les ont transférés dans des neurones de rongeurs. Les applications cliniques restent limitées: un seul essai a permis pour l’instant à une personne non voyante de restaurer partiellement sa vision.',
            authors: [{ name: 'Aurélie Coulon', initials: 'AC' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 11:36',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Sciences',
            partner: false,
            url: 'https://www.letemps.ch/article/le-prix-nobel-de-medecine-couronne-karl-deisseroth-peter-hegemann-et-georg-nagel',
            blocks: [
              {
                isP: true,
                text: 'Comme chaque année, le prix de physiologie et de médecine ouvre le bal de la semaine des Nobel. La prestigieuse récompense a été décernée cette année à trois chercheurs, Karl Deisseroth (54 ans), psychiatre et professeur à l’Université Stanford aux Etats-Unis, Peter Hegemann (71 ans), neuroscientifique à l’Université Humboldt de Berlin, et Georg Nagel (73 ans), professeur de physiologie végétale à l’Université de Würzburg, en Allemagne.',
              },
              {
                isP: true,
                text: 'Le prix récompense les trois hommes «pour leurs découvertes concernant les canaux ioniques activés par la lumière et l’optogénétique», une méthode qui permet de montrer comment les cellules nerveuses façonnent les souvenirs, les émotions et les comportements dans le cerveau, a annoncé le Comité Nobel, réuni lundi à Stockholm. Deux des pionniers de l’optogénétique, Peter Hegemann et Georg Nagel, avaient reçu le prix de la Fondation Louis-Jeantet d’encouragement à la recherche biomédicale européenne en 2013.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Déjà primés: La Fondation Louis-Jeantet prime les pionniers de l’optogénétique ### Les circuits de la douleur, des comportements sociaux',
              },
              {
                isP: true,
                text: '«Le fonctionnement du cerveau intrigue depuis toujours les scientifiques. Comment ses 90 milliards de neurones transforment leurs interactions, dans un réseau dense et complexe, en un comportement, un souvenir, une planification? Pour répondre à cette question, l’observation de l’activité cérébrale ne suffit pas, il faut établir des liens de cause à effet», a expliqué Abdel El Manira, membre du Comité Nobel, lors d’une présentation. Et c’est ce que permet l’optogénétique.',
              },
              {
                isP: true,
                text: 'Selon le Comité, grâce à cet outil, les chercheurs peuvent désormais découvrir quelles cellules nerveuses sont impliquées dans différentes fonctions du cerveau. «Par exemple, ils ont identifié les circuits neuronaux qui gouvernent la douleur, des comportements sociaux, la soif, l’alimentation, la récompense et l’attention», mentionne son communiqué.',
              },
              { isH: true, text: 'Des apports en recherche fondamentale' },
              {
                isP: true,
                text: 'Le prix cette année a été décerné à une découverte dont les apports concernent surtout la recherche fondamentale. «Le mérite principal de cet outil est de tisser des liens de causalités entre l’activation de cellules et un comportement. Auparavant, on n’avait pas les moyens de stimuler de manière ciblée les neurones dans l’organisation pêle-mêle du cerveau», commente Christian Lüscher, professeur de neurosciences à l’Université de Genève (Unige). Ce chercheur a recours à l’optogénétique depuis quinze ans pour ses recherches sur l’addiction. Il a appris à l’utiliser après avoir côtoyé Karl Deisseroth à Stanford en 2010.',
              },
              {
                isP: true,
                text: '!Karl Deisseroth, photographié par Christian Lüscher en avril 2025 devant son laboratoire à Stanford. (archives personnelles) — © Christian Lüscher — © Christian Lüscher")',
              },
              { isH: true, text: 'Des algues vertes aux rhodopsines' },
              {
                isP: true,
                text: 'L’histoire commença avec Peter Hegemann, qui étudiait des algues photosynthétiques microscopiques appelées Chlamydomonas. Lorsque ces microalgues étaient exposées à une lumière dans une boîte de Petri, elles se déplaçaient rapidement du côté de la source lumineuse. Le chercheur a démontré qu’il suffisait d’une demi-seconde pour que l’algue réagisse à la lumière, via des canaux situés à sa surface. Ils s’ouvrent lorsqu’ils sont éclairés et génèrent un courant électrique, comme un interrupteur sensible à la lumière. Avec Georg Nagel, il a réussi à isoler les gènes codant pour ces canaux: les channelrhodopsines 1 et 2. Des travaux fondamentaux publiés entre 2002 et 2003 dans Science et PNAS.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Il a fallu attendre plusieurs années pour qu’un psychiatre et jeune chercheur, Karl Deisseroth, se saisisse de cette découverte pour l’appliquer en neurosciences. «Peter Hegemann et Georg Nagel ont essayé de convaincre beaucoup de collègues de l’intérêt de la rhodopsine pour activer des neurones, mais la communauté n’y croyait pas», raconte Christian Lüscher. Le jeune psychiatre s’applique alors à transférer le gène de la channelrhodopsine canal 2 dans des cellules nerveuses de rats en laboratoire. Et en 2005 son équipe réussit à stimuler avec de la lumière bleue les neurones manipulés génétiquement.',
              },
              {
                isP: true,
                text: 'Karl Deisseroth prouve ensuite que la technologie fonctionne dans le cerveau de souris vivantes. Il réussit à stimuler les neurones associés au mouvement des moustaches, dans une étude publiée en 2007. Le scientifique partage la technique avec des laboratoires partout dans le monde. Les publications se multiplient dans divers champs de l’étude du cerveau, notamment l’encodage d’un souvenir précis.',
              },
              { isH: true, text: 'Les premiers pas en clinique' },
              {
                isP: true,
                text: 'Les applications cliniques de l’optogénétique sont encore limitées, même si plusieurs études ont été menées chez les primates non humains. Un essai clinique publié en 2021 a permis à une personne non voyante, atteinte de rétinite pigmentaire, de restaurer partiellement sa vision grâce à des lunettes lumineuses. «Des premiers pas» vers une utilisation de l’optogénétique comme traitement, d’après le Comité Nobel, qui soutient l’«espoir» de traduire les connaissances acquises en clinique. Il cite des avancées dans la compréhension de maladies psychiatriques comme la dépression et l’anxiété, et dans l’amélioration des implants cochléaires, avec une stimulation plus ciblée du nerf auditif par la lumière. Selon le site Clinicaltrials.gov, une poignée d’essais cliniques sont en cours dans le traitement d’affections visuelles.',
              },
              {
                isP: true,
                text: '«De nombreux laboratoires de recherche utilisent aujourd’hui l’optogénétique. La réflexion sur les applications médicales se poursuit», affirme Christian Lüscher, qui a publié l’année passée, avec Karl Deisseroth, une feuille de route détaillant les conditions techniques et éthiques pour traduire cliniquement les connaissances acquises. Le développement de virus sûrs qui permettent le transfert de gènes dans les cellules humaines et les améliorations permettant de stimuler des neurones en profondeur dans le tissu cérébral de manière moins invasive en sont des étapes importantes.',
              },
              {
                isP: true,
                text: 'Sur le précédent prix: Le Prix Nobel de médecine 2025 récompense des découvertes sur la régulation du système immunitaire * * *',
              },
              { isH: true, text: 'Les autres Nobel à venir' },
              {
                isP: true,
                text: 'Les conférences de presse sont accessibles en ligne et en direct. La cérémonie de remise des prix aura lieu, comme toujours, le 10 décembre à Stockholm (Suède) – date anniversaire du décès d’Alfred Nobel – à l’exception du Nobel de la paix, remis le même jour à Oslo (Norvège).',
              },
              { isPub: true, text: '' },
              { isP: true, text: '• Prix Nobel de physique, mardi 6 octobre à partir de 11h45' },
              { isP: true, text: '• Prix Nobel de chimie, mercredi 7 octobre à partir de 11h45' },
              { isP: true, text: '• Prix Nobel de littérature, jeudi 8 octobre à partir de 13h' },
              { isP: true, text: '• Prix Nobel de la paix, vendredi 9 octobre à partir de 11h' },
              {
                isP: true,
                text: '• Prix d’économie de la banque centrale de Suède en mémoire d’Alfred Nobel, lundi 12 octobre à partir de 11h45',
              },
              {
                isLire: true,
                text: 'Comment obtient-on un Prix Nobel? Plongée dans les mystères de la nomination des scientifiques',
              },
            ],
          },
          544261: {
            id: 544261,
            title:
              'Livrer Genève et Lausanne pour avoir la paix? Ce que céder des territoires signifierait pour l’Ukraine',
            chapo:
              'Imaginez qu’un voisin puissant exige de la Suisse qu’elle lui cède Genève, Vaud, Neuchâtel, le Jura et les parties francophones de Fribourg et du Valais. Qu’il en occupe déjà l’essentiel, y ait installé ses administrateurs, distribué ses passeports, réécrit les programmes scolaires. Et qu’on explique aux Suisses, depuis l’étranger, qu’il faudrait céder pour avoir la paix.',
            authors: [
              { name: 'Iacopo Adda', initials: 'IA' },
              { name: 'Chiara Redaelli', initials: 'CR' },
            ],
            location: '',
            published: 'Publié le 6 octobre 2026 à 06:30',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Opinions',
            partner: false,
            url: 'https://www.letemps.ch/article/livrer-geneve-et-lausanne-pour-avoir-la-paix-ce-que-ceder-des-territoires-signifierait-pour-l-ukraine',
            blocks: [
              {
                isP: true,
                text: 'La comparaison n’a rien d’excessif. Les quatre régions annexées par la Russie en 2022 (Donetsk, Lougansk, Zaporijjia, Kherson) comptaient, en 2014, plus de 9 millions d’habitants, une part de la population ukrainienne comparable à celle des Romands en Suisse. Elles abritent le cœur industriel du pays et la plus grande centrale nucléaire d’Europe. Les céder reviendrait à amputer l’Ukraine de ce que sont, pour la Suisse, Genève, Lausanne et l’Arc jurassien.',
              },
              {
                isLire: true,
                text: '«C’est un génocide culturel»: près de 10 millions de livres ukrainiens ont été détruits depuis le début de l’été dans des frappes russes',
              },
              {
                isP: true,
                text: 'Pourquoi ne pas céder, au nom des vies qu’une paix rapide épargnerait? La question, souvent posée de bonne foi, mérite une réponse sérieuse.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Pensons d’abord aux personnes concernées. Dans les territoires occupés, la Russie impose ses passeports, efface la langue ukrainienne et se rend responsable de tortures, de meurtres et de viols sur les civils, y compris des enfants. En 2023, la Cour pénale internationale a émis des mandats d’arrêt contre Vladimir Poutine et Maria Lvova-Belova pour la déportation d’enfants ukrainiens. A Oleshky, environ 2000 personnes sont aujourd’hui piégées, selon l’ONU: aucune livraison régulière de nourriture n’y est confirmée depuis fin mai, et nul ne peut partir ni être secouru. Or la puissance occupante doit assurer l’approvisionnement de la population et autoriser les secours. Affamer des civils est un crime de guerre. Céder ces territoires, ce serait livrer leurs habitants à ce régime.',
              },
              {
                isP: true,
                text: 'Alors pourquoi ne pas négocier davantage? La négociation suppose un interlocuteur prêt au compromis. Depuis 2021, les tentatives européennes, américaines et du Saint-Siège ont été écartées. En juin 2024, Poutine posait comme condition le retrait ukrainien de quatre régions, y compris des parties que la Russie n’occupe pas. S’y ajoutent la «démilitarisation» et la «dénazification», soit un changement de régime qui ferait de l’Ukraine une seconde Biélorussie. Dès 2021, Moscou exigeait le retrait de l’OTAN des Etats entrés après 1997, des pays baltes à la Bulgarie. Aujourd’hui, en Europe se multiplient les actes de sabotage attribués à une stratégie de guerre hybride menée par la Russie sur le territoire de l’UE. Un comportement qui va à l’encontre d’un désir sincère de négociation et désescalade.',
              },
              {
                isLire: true,
                text: 'Volodymyr Zelensky fragilise l’Ukraine en écartant le jeune architecte de l’Armée de drones au profit de la vieille garde',
              },
              {
                isP: true,
                text: 'La contre-épreuve est venue de Washington: lorsque à partir de 2025 les Etats-Unis ont adopté une posture conciliante envers Moscou, les bombardements russes n’ont fait que s’intensifier. La Russie ne cherche pas un compromis, mais une capitulation. L’histoire récente le confirme: Transnistrie en 1992, Abkhazie et Ossétie du Sud en 2008, Crimée et Donbass en 2014, chaque fois la même promesse implicite, «ceci, et je m’arrêterai». Ni les accords de Minsk ni le mémorandum de Budapest de 1994, pourtant signé par la Russie, n’ont protégé l’Ukraine, qui avait renoncé à son arsenal nucléaire.',
              },
              {
                isP: true,
                text: 'Il y a plus grave. Le discours officiel russe nie de plus en plus l’existence même d’une nation ukrainienne distincte. Des textes publiés par les médias russes ont appelé ouvertement à la «désukrainisation». Associé aux transferts forcés d’enfants, il est examiné par de nombreux juristes à la lumière de la Convention de 1948 sur le génocide. Pour reprendre notre comparaison, l’enjeu ne serait plus seulement de perdre la Suisse romande, mais de voir contestée l’existence même de la Suisse comme peuple titulaire du droit à disposer de lui-même.',
              },
              {
                isLire: true,
                text: 'Fort soutien de l’Ukraine, l’UE tente de motiver Donald Trump à s’impliquer davantage',
              },
              {
                isP: true,
                text: 'Johan Galtung distinguait la paix négative, simple absence de guerre, de la paix positive, qui suppose justice, respect des droits et conditions d’une vie digne. Une paix négative sans paix positive n’est qu’une trêve et la Convention de Vienne frappe de nullité tout traité obtenu par l’emploi illicite de la force. Une paix fondée sur une cession imposée serait juridiquement viciée. Un cessez-le-feu le long de la ligne de front, sans reconnaissance de l’annexion, reste une option débattue, mais il laisserait en suspens le sort de ceux qui vivent de l’autre côté, comme les habitants d’Oleshky.',
              },
              {
                isP: true,
                text: 'Face à l’agression, l’Ukraine exerce son droit de légitime défense (article 51 de la Charte de l’ONU), pour une paix qui protège ses citoyens. Ce choix lui appartient, non à ceux qui, loin du front, en supportent le moins le coût.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Alors, reposons la question: demanderait-on à Berne de livrer Genève et Lausanne pour avoir la paix? Et qui croirait qu’on s’arrêterait à la Sarine? Exigerait-on ensuite la démilitarisation de Berne, ou sa «désuissisation» ? Si rien de cela ne serait acceptable pour la Suisse, pourquoi s’étonner que ce le soit pour l’Ukraine?',
              },
            ],
          },
          544174: {
            id: 544174,
            title: 'Tamedia supprime encore 34 postes dans ses rédactions',
            chapo:
              'Tamedia supprime de nouveaux postes au sein de ses journaux. Le groupe zurichois a annoncé lundi biffer 34 postes à temps plein, concernant 41 personnes, dont un quart en Suisse romande.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 14:02',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Économie',
            partner: false,
            url: 'https://www.letemps.ch/article/tamedia-supprime-encore-34-postes-dans-ses-redactions',
            blocks: [
              {
                isP: true,
                text: 'Sur les 41 collaborateurs touchés, 28 travaillent dans les rédactions de Suisse alémanique et 9 en Suisse romande, où Tamedia édite notamment 24 Heures, La Tribune de Genève, Bilan et Le Matin dimanche. Quatre personnes du «print desk» sont aussi concernées.',
              },
              {
                isP: true,
                text: 'La répartition des coupes dans les différents titres n’a pas encore été précisée et les employés licenciés seront informés d’ici fin octobre. Dans son communiqué, Tamedia précise qu’un «plan social assorti de mesures d’accompagnement, telles que des possibilités de reconversion professionnelle ou de départ en préretraite» sera proposé.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Tamedia justifie ces mesures par l’évolution des attentes des lecteurs, l’utilisation des offres médiatiques et un marché publicitaire en forte baisse. Avec cette nouvelle restructuration, «les tâches seront regroupées, l’administration allégée, les processus simplifiés et automatisés», affirme l’éditeur. Et d’ajouter qu’il a besoin de ressources qui peuvent être «mobilisées de manière plus ciblée là où elles créent le plus de valeur pour nos lecteurs abonnés.»',
              },
              {
                isP: true,
                text: 'Directrice de Tamedia, Jessica Peppel-Schulz dit regretter ces suppressions de postes, qui sont toutefois «imposées par la nouvelle réalité du marché.» L’entreprise doit se structurer «de manière à ce qu’elle soit économiquement viable et à ce que nous puissions continuer à investir à l’avenir dans un journalisme de qualité, des marques fortes et des produits pertinents», explique-t-elle, citée dans le communiqué.',
              },
              { isH: true, text: 'Un rôle «négligé» par TX Group' },
              {
                isP: true,
                text: 'Pour impressum, l’association professionnelle des journalistes suisses, TX Group (la maison mère de Tamedia) «néglige depuis plusieurs années son rôle phare dans notre société démocratique en tant qu’acteur central pour la presse helvétique» Selon elle, l’entreprise zurichoise devrait «assumer ses responsabilités» et préserver «les talents journalistiques» de ses rédactions, notamment en «redistribuant autrement les millions de dividendes» qu’elle génère.',
              },
              {
                isP: true,
                text: 'Selon Alberto Tikulin, président d’impressum Vaud, les équipes de Tamedia «méritent davantage qu’un sursis entre deux vagues de licenciements», elles qui «font vivre les titres et assurent une information de qualité.» Cité dans un communiqué, il souligne que sabrer dans les effectifs, «c’est réduire les capacités à enquêter, à vérifier les faits et à rendre compte de la vie locale. C’est aussi alourdir la charge des collègues qui restent et affaiblir une presse essentielle au débat démocratique.»',
              },
              {
                isP: true,
                text: 'Comme l’exige la convention collective de travail (CCT) en Suisse romande, une procédure de consultation est désormais ouverte sur ces suppressions de postes. Impressum dit souhaiter une «démarche semblable» côté alémanique, malgré l’absence de CCT.',
              },
              { isH: true, text: 'Des restructurations en cascade' },
              {
                isP: true,
                text: 'La dernière grosse restructuration chez Tamedia remontait à 2024. Le groupe avait alors notamment annoncé la fermeture des centres d’impression de Bussigny (VD) et Zurich, ainsi que la suppression d’une cinquantaine de postes au sein de ses journaux. L’éditeur avait ensuite garanti un gel des licenciements, au moins jusqu’en septembre 2026. Mais début 2026, il avait encore dit supprimer 25 à 30 postes, principalement dans son secteur commercial.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Tamedia n’est pas le seul média à enchaîner les restructurations depuis plusieurs années. Rien que le mois dernier, le groupe Ringier (Blick, L’Illustré, PME) a annoncé la suppression de 14 postes en Suisse romande, tandis que GHI (Genève Home Informations) et Lausanne Cités ont indiqué qu’ils cesseront de paraître en décembre (36 postes menacés). Cet été également, St-Paul Médias (La Liberté, La Gruyère, La Broye Hebdo) a, lui, annoncé le licenciement de 15 employés.',
              },
              {
                isP: true,
                text: 'Lire encore: Tamedia poursuit sa réorganisation, biffe 25 à 30 postes et dit miser sur l’IA',
              },
            ],
          },
          544101: {
            id: 544101,
            title: 'Le sponsoring classique ne suffit plus: les stars du sport veulent s’impliquer dans les affaires',
            chapo:
              "Des athlètes de premier plan transforment leurs contrats de sponsoring en participations au capital d'entreprises, dépassant le simple échange visibilité contre argent. Kylian Mbappé chez On ou Roger Federer illustrent ce modèle «media for equity», mais Lara Gut-Behrami ou Mujinga Kambundji l'appliquent aussi à leur échelle, devenant investisseuses et développeuses de produits. Ce privilège reste inaccessible à la majorité des sportifs suisses, pour qui choisir ses partenaires selon ses valeurs relève déjà de l'exception, selon Danilo Wyss d'Athletes Network.",
            authors: [{ name: 'Lionel Pittet', initials: 'LP' }],
            location: '',
            published: 'Publié le 4 octobre 2026 à 10:37',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Sport',
            partner: false,
            url: 'https://www.letemps.ch/article/le-sponsoring-classique-ne-suffit-plus-les-stars-du-sport-veulent-s-impliquer-dans-les-affaires',
            blocks: [
              {
                isP: true,
                text: 'Mujinga Kambundji ne comptait pas Vita Health Care parmi sa dizaine de partenaires lorsqu’elle a commencé à utiliser cette marque de compléments alimentaires. Mais elle en a été si satisfaite qu’elle s’est manifestée auprès de l’entreprise bâloise et, de fil en aiguille, un nouveau produit baptisé «Chondro Sport» est arrivé sur le marché, ces jours, avec sur son emballage la mention «Développé en collaboration avec Mujinga Kambundji». «Une telle démarche ajoute de l’authenticité à un partenariat, estime la sprinteuse bernoise de 34 ans, en marge d’une interview accordée au Temps pour évoquer sa première saison sportive depuis sa maternité. Je ne prête pas mon image juste par principe mais parce que j’ai contribué à la création d’un produit et parce que j’en suis convaincue. Pour moi, ce genre de collaborations représente l’avenir.»',
              },
              {
                isP: true,
                text: 'La femme la plus rapide de Suisse n’est de loin pas la seule à explorer de nouvelles formes de sponsoring. Au troc classique qu’il implique, de l’argent contre de la visibilité, différents athlètes de premier plan préfèrent désormais un engagement plus personnel. Il s’agit parfois de contribuer à la stratégie d’une entreprise, souvent de mettre une expertise de terrain au service de l’élaboration de nouveaux produits, toujours de se rapprocher du milieu des affaires.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Les «raisons entrepreneuriales» de Federer' },
              {
                isP: true,
                text: '«La tendance que vous décrivez en agrège en fait plusieurs, estime Danilo Wyss, ancien cycliste devenu le responsable romand de l’organisation Athletes Network, qui se fait mission de connecter les sportifs et l’économie. D’un côté, cela fait longtemps que les athlètes participent au développement de leur matériel dans des sports comme le cyclisme ou le ski alpin, mais ce qui est nouveau, c’est que les marques communiquent aujourd’hui à ce sujet – c’était par le passé une sorte de secret de fabrication. D’un autre côté, on voit effectivement de plus en plus de stars s’impliquer dans des entreprises ou y obtenir des participations financières, mais c’est là un phénomène de niche, qui ne concerne que les superstars.»',
              },
              {
                isP: true,
                text: 'Le cas le plus spectaculaire? Le transfert récent de Kylian Mbappé de Nike à On, où il sera amené à jouer au moins trois rôles: actionnaire, égérie et développeur d’une gamme dédiée au football. C’est un exemple de media for equity – de la visibilité en échange de parts d’une entreprise – appliqué au monde du sport business. La marque zurichoise est familière de la pratique, puisqu’elle compte dans ses rangs un certain Roger Federer, «qui n’a pas rejoint On pour des raisons de sponsoring mais pour des raisons entrepreneuriales», peut-on lire sur le site officiel.',
              },
              {
                isLire: true,
                text: '«C’est un honneur mais je ne vais pas écrire Dr Odermatt sur ma boîte aux lettres»: pourquoi le monde académique distribue des doctorats à des athlètes',
              },
              {
                isP: true,
                text: 'Dans ce genre de cas, le sportif dépasse largement le statut d’espace publicitaire ambulant: il engage son image comme le ferait un fonds d’investissement avec des capitaux. Alors, «c’est un cercle vertueux: la marque prend de la valeur et [le] patrimoine [de Federer] aussi, décrypte l’économiste du sport Vincent Chaudel dans Le Dauphiné libéré. Sa présence facilite également l’implantation de la marque dans le tennis, notamment auprès de joueurs comme [Iga] Swiatek ou [Ben] Shelton.»',
              },
              { isH: true, text: 'De l’expérience terrain à la création de marque' },
              {
                isP: true,
                text: 'Federer et Mbappé jouent toutefois dans une catégorie à part, celle des icônes globales, dont l’annonce du moindre partenariat déclenche des breaking news dans le monde entier. Leur modèle est difficilement reproductible pour des sportifs moins connus. Mais le principe – transformer sa notoriété en participation au capital – existe à différentes échelles.',
              },
              {
                isLire: true,
                text: 'Le zurichois On entre avec fracas sur le terrain du football en signant avec Kylian Mbappé et Thierry Henry',
              },
              {
                isP: true,
                text: 'En octobre dernier, Lara Gut-Behrami a disputé la dernière course de sa carrière de skieuse avec sur le casque le logo du fabricant de boissons sportives KA-EX, dont elle venait de devenir «ambassadrice, conseillère et investisseuse». Cet emplacement en vue, réservé au sponsor personnel de chaque athlète en ski alpin, peut se négocier à plusieurs centaines de milliers de francs la saison. La Tessinoise n’avait en l’occurrence pas reçu d’argent, seulement des actions dans une entreprise en laquelle elle croit, et elle avait son mot à dire dans sa conduite.',
              },
              {
                isP: true,
                text: 'Comme skieuse, elle était déjà familière des partenariats où l’athlète participe au développement de produits: la plupart des fabricants valorisent les retours des athlètes sur l’efficacité des skis, des chaussures, des bâtons, etc. En mai dernier, la contribution notable de Marco Odermatt au service R&D de la marque Stöckli est l’une des raisons qui ont poussé l’EPFL à lui remettre un doctorat honoris causa. «Cela fait une dizaine d’années que je m’implique dans le développement du matériel de manière vraiment personnelle», nous disait-il alors. L’Autrichien Marcel Hirscher, huit fois vainqueur de la Coupe du monde, a transformé cette expertise en véritable business en fondant il y a quelques années sa propre marque de skis, Van Deer.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: '«Ce qui est sûr, c’est que je veux skier toute ma vie»: Lara Gut-Behrami s’exprime',
              },
              {
                isP: true,
                text: 'De relais publicitaire à développeur, puis à copropriétaire voire fondateur de société: les athlètes utilisent désormais le sponsoring non plus seulement pour financer leur carrière mais pour organiser leur reconversion.',
              },
              {
                isP: true,
                text: 'Mais peut-on aspirer à de tels destins, à la croisée du sport et de l’entrepreneuriat, sans avoir, au préalable, à peu près tout gagné dans sa discipline? «Non, malheureusement pas, tranche Danilo Wyss. La réalité, c’est qu’il est difficile de vivre du sport en Suisse pour beaucoup d’athlètes qu’on dit professionnels. Etre capable de constituer un capital suffisant pour investir dans une marque, ou bénéficier d’une image suffisamment forte pour la vendre en tant que telle, c’est encore plus rare.»',
              },
              {
                isLire: true,
                text: "Une cagnotte en ligne pour partir en camp d'entraînement: la précarité menace même un athlète de talent comme Ricky Petrucciani",
              },
              {
                isP: true,
                text: 'Pour l’ancien cycliste, qui aide désormais les athlètes à se reconvertir, même la possibilité de «choisir des sponsors avec lesquels on se sent véritablement aligné» relève du privilège. «The winner takes it all», comme le disent la chanson d’ABBA et la théorie économique.',
              },
            ],
          },
          544249: {
            id: 544249,
            title:
              'Avec «Terres minuscules», Catarina Gomes signe un premier roman qui interroge ce que les générations précédentes nous transmettent',
            chapo:
              'L’enfance de Claudia se déroule sous le signe de la pomme de terre. Fille unique, elle s’ennuie au patelin pendant que ses copines s’amusent sur des plages ensoleillées. Au retour, la voiture plie sous la charge des patates qui occuperont tout le garde-manger. Et quand la réserve baisse, la grand-mère en apporte d’autres de son champ, tout aussi exceptionnellement bonnes, qu’il n’est pas question de mépriser. Les parents, cousins germains repliés sur eux-mêmes dans leur appartement surchargé, se montrent tellement obsédés par le souci de ne pas se faire remarquer que c’en est suspect. Quand un accident les fauche, eux et la dernière récolte, leur fille, devenue architecte d’intérieur, fait le vide, patates comprises, et installe, dans un cadre minimaliste, une vie résolument urbaine.',
            authors: [{ name: 'Isabelle Rüf', initials: 'IR' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 20:07',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Livres',
            partner: false,
            url: 'https://www.letemps.ch/article/avec-terres-minuscules-catarina-gomes-signe-un-premier-roman-qui-interroge-ce-que-les-generations-precedentes-nous-transmettent',
            blocks: [
              { isH: true, text: '«Pas un mauvais homme»' },
              {
                isP: true,
                text: 'Le premier roman de la journaliste portugaise Catarina Gomes est une fable très drôle mais aussi mélancolique. Qu’héritons-nous des générations précédentes? Les parents se sont débarrassés du legs de l’aïeule au profit de l’Eglise. A son déplaisir, leur fille se voit attribuer celui d’un grand-oncle, disparu au Brésil, exclu de la légende familiale: cinq lopins abandonnés, dispersés autour du patelin. Impossible de s’en débarrasser alors qu’elle avait réussi à éliminer de son entourage tout végétal, tout organisme vivant.',
              },
              {
                isLire: true,
                text: '«Dictionnaire du langage des fleurs», d’António Lobo Antunes, un roman singulier qui dit le manque',
              },
              {
                isP: true,
                text: 'Contrainte de visiter son encombrant domaine, sous la direction méprisante du meunier, elle se surprend à caresser sa terre au risque de se salir les doigts. A cette occasion, le secret de famille qui pesait sur les siens lui est révélé. Elle comprend enfin pourquoi la grand-mère tenait toujours à préciser que «ce n’était pas un mauvais homme» quand il était, rarement, question du grand-père trop tôt disparu. Que fera-t-elle de ce domaine éparpillé? Terres minuscules n’est pas une fable écologique sur le retour à la terre. Mais l’histoire met en évidence les tensions entre le monde rural archaïque en voie de disparition et celui, aseptisé et technologique, de Claudia.',
              },
              { isPub: true, text: '' },
              { isP: true, text: '• * *' },
              {
                isP: true,
                text: 'Terres minuscules. Un roman de Catarina Gomes. Traduit du portugais par Hélène Mello. Chandeigne & Lima, 312 p.',
              },
            ],
          },
          544262: {
            id: 544262,
            title: 'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
            chapo:
              "Kiev subit depuis fin août des frappes russes quotidiennes sur ses infrastructures civiles, créant une atmosphère de guerre permanente avec des alertes aériennes jusqu'à 21 heures sur 24. Moscou déploie une nouvelle génération de drones rapides que l'Ukraine ne peut intercepter, ciblant ponts, entrepôts, centres commerciaux et même fournisseurs Internet pour paralyser l'économie. Face à la perspective d'un hiver rigoureux, les habitants hésitent entre rester dans la capitale assiégée ou un exil temporaire à la campagne, sans pour autant envisager de quitter le pays.",
            authors: [
              { name: "Thomas d'Istria (Le Monde)", initials: 'TM' },
              { name: 'Rémy Ourdan (Le Monde)', initials: 'RO' },
            ],
            location: '',
            published: 'Publié le 6 octobre 2026 à 06:33',
            modified: '',
            readTime: '8 min. de lecture',
            rub: 'Europe',
            partner: false,
            url: 'https://www.letemps.ch/article/a-kiev-une-atmosphere-de-guerre-permanente-l-ennemi-est-en-train-de-detruire-la-ville',
            blocks: [
              {
                isP: true,
                text: 'Une capitale presque coupée en deux. Ce qu’avaient craint les Kiéviens pendant la bataille de Kiev, en 2022, est arrivé en quelques jours, à la suite de frappes répétées de drones russes contre deux des principaux ponts enjambant le fleuve Dniepr, en plein trafic, depuis le 1er octobre. Les images des engins volants s’abattant dans une explosion sur les haubans des piliers ou sur les voies ont fait le tour des médias du pays. Les ouvrages sont certes loin d’avoir été détruits, mais les assauts, suivis de fermetures temporaires de la circulation, ont provoqué d’immenses embouteillages, ainsi que, chez certains habitants, un sentiment de profonde angoisse.',
              },
              {
                isP: true,
                text: 'Il en faut beaucoup, cela dit, pour que les Kiéviens cèdent à la peur. Depuis l’intensification des attaques contre la ville en 2025, suivie des bombardements en plein jour sur le centre-ville depuis la fin août, nulle trace de panique ou de nouvel exode, pour le moment. Si la crainte se lit parfois dans le regard des passants, si certains se ruent vers l’abri le plus proche à chaque alerte, désormais innombrables de jour comme de nuit, beaucoup continuent de vaquer à leurs occupations, comme si de rien n’était. En Ukraine, le calme est aussi un terreau de la résistance.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'A Kramatorsk, en pleine «kill zone», où les civils vivent la peur au ventre et les yeux rivés au ciel',
              },
              {
                isP: true,
                text: 'Et si les annonces des frappes contre les ponts du Dniepr ont choqué, elles n’ont pas pour autant surpris les habitants. Peut-être parce qu’elles ne sont que la nouvelle étape d’une intensification majeure des bombardements russes contre les infrastructures civiles de la capitale, et plus largement du pays. Depuis des semaines, les missiles et drones de l’armée de Moscou frappent des entrepôts, centres commerciaux, services postaux, installations ferroviaires, énergétiques et même plus récemment les centres de données et fournisseurs d’accès à Internet.',
              },
              {
                isP: true,
                text: 'La Russie a annoncé, dimanche 4 octobre, qu’elle allait encore «intensifier» ses attaques contre les infrastructures, en réponse à des déclarations du président ukrainien, Volodymyr Zelensky, qui a promis d’accroître les offensives de Kiev contre les raffineries russes, et alors que son armée venait de frapper de nouveau un pont pendant la visite du chancelier allemand, Friedrich Merz. La veille, samedi 3 octobre, fidèle à sa stratégie de pressions accrues contre les alliés de Kiev, Moscou avait appelé une nouvelle fois, comme au mois de mai, les diplomates étrangers à quitter la ville. «La capitale est dans une situation très difficile, avait reconnu vendredi son maire, Vitali Klitschko. L’ennemi est en train de détruire Kiev. »',
              },
              {
                isP: true,
                text: 'Pour Volodymyr Zelensky, le président russe, Vladimir Poutine, a décidé d’agir «sans plus aucune règle» contre des cibles civiles, afin de «pousser la population à fuir les villes», a-t-il déclaré au Financial Times. Aux yeux des analystes ukrainiens, l’objectif russe est de créer de nouveaux défis logistiques pour le pays et de paralyser son économie, tout en tentant de casser le moral de la population. En difficulté sur le front, où son armée n’avance pas et a même récemment subi une contre-offensive ukrainienne dans la région de Lyman, la Russie concentre désormais une majeure partie de ses efforts sur l’arrière ukrainien.',
              },
              {
                isLire: true,
                text: '«L’UE doit imposer un coût plus élevé à la Russie»: tirs de fusées éclairantes, drones suspects, les menaces hybrides russes poussent les Européens à bout',
              },
              {
                isP: true,
                text: 'L’arrivée dans le ciel d’Ukraine d’une nouvelle génération de drones russes à réaction, très rapides, produits en masse, met Kiev, qui ne dispose pour le moment pas de moyens pour les intercepter, dans une situation délicate. Les vagues d’assauts, de jour comme de nuit, désorganisent complètement la capitale en imposant des alertes aériennes incessantes. A titre d’exemple, pour la pire journée récente, le 30 septembre, les alertes se sont étalées durant 21 heures sur 24. «Un nombre relativement restreint [de drones] peut désormais maintenir une ville de plusieurs millions d’habitants, comme Kiev, prisonnière pendant des heures d’un cycle d’alertes aériennes», constate amèrement le média ukrainien Texty.',
              },
              {
                isP: true,
                text: 'Les alertes constantes et les frappes ont d’ores et déjà des conséquences importantes sur l’organisation de la ville. Les retards de transports en commun sont de plus en plus longs. Plusieurs festivals ont été obligés d’annuler leurs événements en raison de la menace. Même la Verkhovna Rada, le Parlement ukrainien, ne sait plus comment siéger, alors que les députés sont obligés de rejoindre les abris à chaque menace aérienne. Même chose pour les entreprises, qui hésitent à rester ouvertes ou fermées lors des alertes, ou pour les supermarchés, dont certains ont été frappés ces dernières semaines.',
              },
              {
                isP: true,
                text: '!Dans la région de Kiev, une mère enterre son fils de 14 ans, Illia Honcharenko, tué par une roquette russe sur sa maison le 30 septembre — © Evgeniy Maloletka / AP Photo/Evgeniy Maloletka',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'Rester? Partir? Où aller?' },
              {
                isP: true,
                text: 'Si la ville continue, pour le moment, de maintenir autant que possible une apparence de capitale fonctionnelle, cette nouvelle réalité vient porter un rude coup au moral de la population, alors que cette dernière se prépare à un hiver annoncé comme extrêmement dur. La menace crée une atmosphère de guerre permanente. Les habitants restent scotchés à leurs téléphones pour suivre les mouvements de missiles et de drones.',
              },
              {
                isP: true,
                text: '«Désormais, quand je vais dans un supermarché, je me renseigne toujours à l’avance pour savoir s’il y a bien tout ce dont j’ai besoin pour ne pas perdre de temps à l’intérieur», explique par exemple Arina Vlodikina, 21 ans, étudiante en cinéma. «Le simple fait de se rendre de la rive gauche à la rive droite» du Dniepr devient dangereux, déplore Oksana Sbytnieva, 33 ans, responsable marketing. «Attaquer les ponts et couper une ville en deux est tellement cruel. Ça revient à compliquer le trafic des services de secours, l’approvisionnement en médicament, en nourriture… »',
              },
              {
                isLire: true,
                text: 'Intensément bombardée par la Russie, l’Ukraine a un plan pour contrer «95%» des attaques aériennes',
              },
              {
                isP: true,
                text: 'Au lendemain d’une frappe en plein centre-ville, dans le quartier de la Porte dorée, sur l’Académie nationale des sciences, le 28 septembre, l’université Taras Chevtchenko, parmi les plus prestigieuse du pays, a annoncé la fin de ses cours en présentiel «en raison de la détérioration de la situation sécuritaire à Kiev».',
              },
              {
                isP: true,
                text: 'L’enseignement dans les écoles de la ville est aussi grandement impacté, sachant que les enfants sont obligés de descendre dans les abris à chaque alerte aérienne. Un de ces établissements a d’ailleurs été touché par un drone, le 1er octobre, sans faire de victimes, augmentant encore la crainte des parents. Une évolution que la directrice adjointe de l’école privée «Athènes», Svitlana Biryukova, peut constater jour après jour. Désormais, chaque matin, les parents l’appellent pour lui demander si tout le personnel enseignant est là, s’ils peuvent déposer les enfants.',
              },
              {
                isP: true,
                text: '!Le chancelier allemand Friedrich Merz et le président ukrainien Volodymyr Zelensky devant le mémorial aux soldats tombés, à Kiev le dimanche 4 octobre — © Press Service of The President o / Press Service of The President of Ukraine via AP',
              },
              {
                isP: true,
                text: '«Pour tout le monde aujourd’hui, la sécurité est devenue la priorité, dit-elle. Et pour beaucoup de parents, savoir que leurs enfants sont à l’école est presque devenu un gage de protection. » La professeure de musique fait référence au bunker construit sous l’établissement après le déclenchement de l’invasion russe, et dans lequel, ce jour-là, les enfants présents participent à des activités. La veille encore, raconte l’enseignante, une jeune mère est venue déposer son enfant en larmes, exténuée, après que son quartier a été touché par un bombardement dans la nuit. Elle lui a annoncé qu’elle quitterait la capitale dans les prochains jours.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: '«C’est un génocide culturel»: près de 10 millions de livres ukrainiens ont été détruits depuis le début de l’été dans des frappes russes',
              },
              {
                isP: true,
                text: 'Car la question, qui ne se posait guère, malgré la dureté des hivers, depuis l’exode initial de février 2022 et la fin de la bataille de Kiev, est en effet sur toutes les lèvres. Rester? Partir? Et surtout, où aller? Les sites de location annoncent déjà de fortes hausses des prix dans les régions de l’ouest de l’Ukraine, plus épargnées par les bombardements. Ceux qui possèdent des maisons de campagne songent à s’y installer, d’autres à rejoindre leurs familles dans les villages, d’autant plus à l’approche de l’hiver.',
              },
              {
                isP: true,
                text: 'Tant qu’à manquer d’électricité et de chauffage, autant aller à la campagne et utiliser un générateur et une cheminée. Et plutôt que de descendre aux abris dix fois par jour, autant faire suivre aux enfants des cours à distance. Ainsi vont les réflexions, même parmi ceux qui n’envisagent à aucun moment de fuir le pays. L’Ukraine ne risque donc a priori pas, à ce stade de la guerre, de connaître un nouvel exode. Les Kiéviens parlent plutôt d’«exil temporaire» à la campagne, y compris avec un membre de la famille passant quelques jours par semaine à Kiev pour travailler et veiller sur l’appartement.',
              },
              {
                isLire: true,
                text: 'Pour sortir d’une guerre «sans victoire», les Ukrainiens bombardent le «Davos russe» de Saint-Pétersbourg',
              },
              {
                isP: true,
                text: 'Le souvenir de l’hiver 2025 reste gravé dans les mémoires, lorsque les frappes russes sur les infrastructures énergétiques, combinées à des températures extrêmement basses, jusqu’à -27 °C, avaient imposé de longues coupures de courant et de chauffage, durant plusieurs semaines. Or le Kremlin a déjà affirmé son intention d’augmenter les attaques dans la perspective de l’hiver. Et si les infrastructures de Kiev sont mieux préparées, la masse de missiles russes face à un manque criant d’intercepteurs fait planer le risque de conséquences dramatiques.',
              },
              {
                isP: true,
                text: 'Face à cette perspective, l’expert en communication de crise et ancien conseiller du gouvernement Yuriy Sak ne sait plus quoi penser. Car s’il considère que la population s’est endurcie par cinq années de guerre, au point que «plus personne aujourd’hui, après une nuit de bombardements, ne se demande comment ça va, parce que c’est notre normalité», cela ne l’empêche pas de s’interroger sur les limites de la population avant qu’elle ne se décide à partir. «Jusqu’où est-ce que les gens peuvent endurer? Le froid, sans chauffage ni électricité, on a connu. Mais si les Russes détruisent par exemple le système d’approvisionnement en eau, que les canalisations sont explosées, est-ce que les gens vont tenir? »',
              },
              {
                isP: true,
                text: 'Du côté des étrangers, appelés par Moscou à quitter l’Ukraine, la volonté est aussi plutôt de tenir bon, après la débandade des ambassades et de l’ONU en 2022, qui a beaucoup marqué les esprits. «Kiev est devenue une ville en première ligne, avec des attaques de jour comme de nuit», a déploré Katarina Mathernova, l’ambassadrice de l’Union européenne en Ukraine, sans évoquer de réduction du personnel. Si certaines ambassades prennent des mesures de sécurité, elles restent pour le moment discrètes. Face au Kremlin, l’ambition politique est de ne pas céder.',
              },
              {
                isLire: true,
                text: 'Trente morts à Kiev, riposte sur Moscou en vue: derrière l’asymétrie des images, une escalade inéluctable',
              },
              {
                isP: true,
                text: 'Au quartier général de l’ONU, l’imperturbable représentant des Nations unies en Ukraine, Matthias Schmale, un vétéran allemand de la diplomatie humanitaire, se veut philosophe: «Espérer le meilleur, se préparer au pire». Alors que «40 entrepôts» utilisés par l’ONU ont, selon lui, été récemment visés par des frappes russes, ce responsable de 2000 employés se refuse à «un départ précipité, comme en 2022». «Moscou nous a demandé de quitter Kiev, et nous avons refusé», précise-t-il. Alors M. Schmale va gérer la crise comme les Ukrainiens, en autorisant son personnel local, qui représente 70% des effectifs, à travailler à distance, derrière un ordinateur, si possible depuis la campagne. Pour les autres, il adopte le calme des vieilles troupes: «C’est la guerre, et nous devons accepter une part de risque. »',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'A Kiev, dans le panthéon des héros ordinaires de l’Ukraine en guerre' },
            ],
          },
          548282: {
            id: 548282,
            title: 'Programme TGV Lyria Business pour les déplacements professionnels à Paris',
            chapo:
              'Les sociétés dont les collaborateurs voyagent régulièrement entre la Suisse et Paris peuvent adhérer gratuitement au programme TGV Lyria Business. Ce programme permet aux entreprises le suivi de la consommation et l’accès au bilan carbone sur un portail dédié, ainsi que l’accès à des conditions tarifaires préférentielles tout comme à d’autres avantages, pour la société et ses voyageurs.',
            authors: [{ name: 'Le Temps', initials: 'LT' }],
            location: '',
            published: 'Publié le 23 novembre 2026 à 00:30',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Économie',
            partner: true,
            url: 'https://www.letemps.ch/article/programme-tgv-lyria-business-pour-les-deplacements-professionnels-a-paris',
            blocks: [
              {
                isP: true,
                text: 'Avec 17 allers-retours quotidiens reliant les villes de Genève, Lausanne, Bâle et Zurich à la capitale française, les déplacements professionnels entre la Suisse et la France à bord des TGV Lyria deviennent du temps productif. Wi-Fi, prises électriques, confort à bord et restauration franco-suisse de saison: tout est là pour travailler efficacement.',
              },
              {
                isP: true,
                text: 'Et en classe Première Signature, les voyageurs profitent d’un espace exclusif et d’un personnel dédié pour travailler ou se détendre dans les meilleures conditions, tout en savourant un menu raffiné servi à la place (inclus dans le prix du billet).',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: '!En classe Première Signature, les voyageurs profitent d’un espace exclusif et d’un personnel dédié. — © DR',
              },
              {
                isP: true,
                text: 'Différents services enrichissent l’expérience de voyage, notamment le portail TGV Lyria donnant accès à une multitude de contenus, comme la presse nationale et internationale ou une sélection de podcasts captivants. Le portail permet aussi de commander en ligne les produits de la voiture-bar avec la livraison à la place pour la classe Première. Les clients peuvent en outre prolonger l’expérience grâce à des tarifs préférentiels dans des espaces de coworking près des gares principales desservies par TGV Lyria à Paris et en Suisse.',
              },
              {
                isP: true,
                text: '!Le portail TGV Lyria donne accès à une multitude de contenus, comme la presse nationale et internationale ou une sélection de podcasts. — © DR',
              },
              {
                isP: true,
                text: 'Les entreprises peuvent adhérer gratuitement à TGV Lyria Business en complétant ce formulaire: Formulaire TGV Lyria Business',
              },
              { isP: true, text: '• * *' },
              {
                isP: true,
                text: 'Plus d’informations sur les déplacements professionnels avec TGV Lyria sont disponibles ici: Votre voyage d’affaires avec TGV Lyria',
              },
            ],
          },
          544210: {
            id: 544210,
            title:
              'Le géant français des équipements électriques Schneider Electric annonce un rachat record et s’effondre en bourse',
            chapo:
              'Ce n’est pas la première fois ces derniers mois que Schneider Electric casse sa tirelire. Mais l’opération dévoilée dimanche par le Financial Times éclipse les précédentes. Le géant français spécialisé dans la gestion de l’énergie et l’automatisation industrielle a confirmé lundi son intention de racheter PTC (anciennement Parametric Technology Corporation), un éditeur de logiciels américain spécialisé dans les outils de conception et de gestion du cycle de vie des produits industriels.',
            authors: [{ name: 'Etienne Meyer-Vacherand', initials: 'EM' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 16:49',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Économie',
            partner: false,
            url: 'https://www.letemps.ch/article/le-geant-francais-des-equipements-electriques-schneider-electric-annonce-un-rachat-record-et-s-effondre-en-bourse',
            blocks: [
              {
                isP: true,
                text: 'L’opération prévoit une acquisition à 205 dollars par action pour un total de 22,6 milliards de dollars (18,7 milliards de francs), soit une prime de 42% par rapport au cours de clôture de vendredi. Pour Schneider Electric, qui emploie 160 000 personnes et est présent en Suisse, notamment à Crissier (VD), il s’agit du rachat le plus coûteux de son histoire. Mais l’annonce a été mal accueillie en bourse. Dans l’après-midi, le titre du géant français reculait de près de 9,5%. Ce revers boursier marque un sérieux recul alors que le titre progressait jusque-là de 28% depuis le début de l’année.',
              },
              {
                isP: true,
                text: '«Il s’agit d’une opération conforme à la stratégie, mais le marché pourrait s’inquiéter de la capacité de l’entreprise à absorber l’acquisition et à réduire son endettement après sa finalisation», souligne Kulwinder Rajpal, analyste pour le cabinet indépendant AlphaValue. Celle-ci doit encore être validée par les autorités de la concurrence.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: '«Les opérations sont conclues plus rapidement aux Etats-Unis»: 2026, le temps des fusions-acquisitions à plusieurs milliards',
              },
              {
                isP: true,
                text: 'Porté par les besoins des centres de données utilisés pour les développements de l’intelligence artificielle, Schneider Electric a enchaîné les résultats record. En 2025, le groupe affichait un chiffre d’affaires historique à 40,1 milliards d’euros (37,2 milliards de francs) en hausse de 5,2%, une marge Ebita (bénéfice avant intérêts, impôts et amortissement) de 18,7% et un bénéfice net de 4,3 milliards d’euros (4 milliards de francs), en légère baisse en comparaison annuelle. Et au premier semestre, le groupe affichait un chiffre d’affaires à un plus haut historique à 21,2 milliards d’euros (19,7 milliards de francs), et un bénéfice net ajusté de 2,7 milliards d’euros (2 milliards de francs).',
              },
              { isH: true, text: 'Une stratégie également adoptée par la concurrence' },
              {
                isP: true,
                text: 'Cette acquisition s’inscrit dans une stratégie de transformation mise en place depuis quelques années par Schneider Electric pour se développer dans le domaine des logiciels industriels. «L’acquisition de PTC représente une étape importante dans notre ambition de devenir le leader de la nouvelle ère de l’intelligence énergétique et industrielle. Ensemble, nous créons un des portefeuilles les plus complets et qualitatifs du marché dans les logiciels industriels et l’IA», affirme Olivier Blum, son directeur général, cité dans un communiqué.',
              },
              { isLire: true, text: 'La fièvre de l’IA abat les logiciels à la bourse' },
              {
                isP: true,
                text: 'En 2023, Schneider s’était emparé d’Aveva, un spécialiste britannique des logiciels à destination de l’industrie, dont il détenait déjà près de 60% depuis 2017. Un rachat, le premier d’une série, pour lequel le groupe avait déboursé 4 milliards d’euros (3,7 milliards de francs). Dernière opération en date: la prise de contrôle en juin de Cognite, une entreprise d’origine norvégienne et basée aux Etats-Unis, active dans le domaine de l’IA et de la gestion des données opérationnelles dans l’industrie. Coût de l’opération: 3,1 milliards de dollars (2,6 milliards de francs).',
              },
              {
                isP: true,
                text: 'Cette politique de rachat tranche avec le climat entourant le secteur des logiciels qui a vu son marché des fusions-acquisitions nettement ralentir face aux craintes générées par les risques pour leur revenu liés à l’émergence de l’IA. Dans le même temps, les entreprises cotées dans le domaine ont vu leurs cours boursiers chahutés ces derniers mois.',
              },
              {
                isLire: true,
                text: 'Insatiable, ABB ambitionne de réaliser la plus grande acquisition de son histoire en lançant une OPA sur le britannique Rotork',
              },
              {
                isP: true,
                text: 'Mais Schneider Electric n’est pas le seul à miser sur les acquisitions dans le secteur. Son concurrent allemand Siemens est lui aussi passé à la caisse l’an passé, en rachetant l’éditeur américain Altair pour 10,6 milliards de dollars (8,8 milliards de francs). De son côté, ABB a noué un partenariat avec le français Dassault Systèmes en 2019 pour proposer des solutions logicielles sur le suivi du cycle de vie des produits. Mais en 2024, le groupe zurichois a également pris une participation majoritaire dans le prestataire de services logiciels et d’automatisation industrielle bosniaque Meshmind pour un montant non communiqué.',
              },
            ],
          },
          544188: {
            id: 544188,
            title: 'Le Conseil fédéral veut relever la TVA de 0,4 point pour financer la 13e rente AVS',
            chapo:
              'Le financement de la 13e rente AVS doit passer par un relèvement de la TVA, selon le Conseil fédéral. Celui-ci défend un rehaussement de 0,4 point de pourcentage, de 8,1 à 8,5%. Lors de la votation du 29 novembre, la double majorité du peuple et des cantons sera requise comme il s’agit d’une modification de la Constitution.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 16:19',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/le-conseil-federal-veut-relever-la-tva-de-0-4-point-pour-financer-la-13e-rente-avs',
            blocks: [
              {
                isP: true,
                text: '«Dans deux mois, un peu plus de 2,5 millions de personnes toucheront pour la première fois une 13e rente AVS», a rappelé lundi la ministre des assurances sociales Élisabeth Baume-Schneider devant les médias à Berne. Et de parler de l’extension la plus importante de ces dernières années en matière de prestations sociales.',
              },
              {
                isP: true,
                text: 'Concrètement, le montant moyen de la 13e rente AVS est estimé à 1600 francs. «2000 francs pour un retraité en Suisse, 700 francs pour un retraité à l’étranger», a détaillé la conseillère fédérale. Cette 13e rente AVS a été acceptée en votation populaire en mars 2024. «La population a voulu cette rente. On a toujours dit que cela aurait un prix», a déclaré la Jurassienne.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'En 2026, 4,2 milliards de francs seront nécessaires. Ce montant devrait s’élever à environ 4,5 milliards en 2030 et à 5,4 milliards en 2040. «Pour garantir un financement stable et sûr, y compris pour les générations futures, l’AVS a besoin de recettes supplémentaires dans les meilleurs délais», a continué Élisabeth Baume-Schneider.',
              },
              { isH: true, text: '«La solution retenue est un bon compromis»' },
              {
                isP: true,
                text: 'Le Parlement a opté pour un financement unique via la TVA, refusant une augmentation des cotisations salariales de 0,2 point en parallèle. Le relèvement de 0,4 point de la TVA représente un apport de 1,5 milliard par an. S’il est accepté le 29 novembre, il sera effectif dès janvier 2028.',
              },
              {
                isP: true,
                text: 'Le taux réduit, qui s’applique en particulier aux biens de première nécessité, restera à 2,6%. La hausse de la TVA pour le secteur de l’hébergement sera de 0,2 point, passant de 3,8 à 4%. La Jurassienne a rappelé que les loyers et les primes maladies ne sont pas concernés, car ces dépenses sont exemptées de la TVA.',
              },
              { isLire: true, text: '13e rente AVS: le parlement vote une hausse de la TVA et un financement partiel' },
              {
                isP: true,
                text: 'Selon les estimations de la Confédération, les ménages avec un revenu mensuel brut de moins de 4600 francs devront débourser en moyenne 7 francs de plus par mois, a précisé Élisabeth Baume-Schneider. La charge supplémentaire pour les ménages de la classe moyenne sera de 15 francs par mois.',
              },
              {
                isP: true,
                text: '«La solution retenue est un bon compromis», selon la ministre. La charge supplémentaire sera répartie sur l’ensemble de la population. Et de citer les personnes actives et les retraités qui bénéficieront de cette prestation, mais aussi les touristes de passage en Suisse.',
              },
              { isH: true, text: '20% à la charge de la Confédération' },
              {
                isP: true,
                text: 'Les recettes supplémentaires liées à ce relèvement de la TVA seront exclusivement affectées au fonds AVS et donc au paiement des rentes, a assuré la ministre. Ce fonds est alimenté à 71% par les cotisations salariales des employeurs et des employés, à 20% par la Confédération et à 9% par la TVA et l’impôt sur les maisons de jeux.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Et d’indiquer que la Confédération participera aussi aux efforts. Comme elle finance un cinquième du fonds AVS, elle financera aussi un cinquième des coûts de la 13e rente. Cela représente plus de 800 millions supplémentaires par an dès l’entrée en vigueur de la prestation, et jusqu’à plus d’un milliard dès 2035.',
              },
              {
                isP: true,
                text: 'La Jurassienne a encore souligné que l’AVS est l’assurance sociale la plus importante. De nombreuses personnes en dépendent pour vivre dignement à la retraite. Or la hausse de la TVA et la participation de la Confédération ne suffiront pas à couvrir l’entier des dépenses sur le long terme. D’autres mesures seront nécessaires pour éviter un déficit croissant du fonds AVS. Si rien n’est fait, le fonds ne couvrira plus que la moitié des dépenses annuelles en 2035.',
              },
              { isH: true, text: 'Projet de réforme AVS2030 mis en consultation' },
              {
                isP: true,
                text: 'Le Conseil fédéral a justement mis en consultation son projet de réforme AVS2030, qui inclut un scénario de financement supplémentaire pour la 13e rente. Celui-ci pourrait reposer sur une nouvelle hausse de la TVA ou sur un mixte entre TVA et cotisations salariales.',
              },
              {
                isP: true,
                text: 'Lors de cette consultation, qui vient de se terminer, autant la gauche que la droite a émis des critiques. Le gouvernement doit présenter son message d’ici au printemps prochain.',
              },
              {
                isP: true,
                text: 'Concernant la votation du 29 novembre, la modification ne convainc pas non plus l’échiquier politique. La ministre dit faire confiance au pragmatisme du peuple. Si la hausse de la TVA est refusée dans les urnes, il faudra des années avant qu’une nouvelle solution ne soit présentée, alors que le fonds AVS continuera de se réduire dans le même temps.',
              },
            ],
          },
          543473: {
            id: 543473,
            title: 'Un succès qui émancipe l’équipe de Suisse de l’affaire Xhaka',
            chapo:
              'Affaire Granit Xhaka, suite: plusieurs médias ont mis en évidence ces derniers jours que le capitaine de l’équipe de Suisse avait profité du faux certificat qu’il dit avoir obtenu auprès d’une médecin lucernoise, qui nie, pour voyager aux Etats-Unis.',
            authors: [{ name: 'Lionel Pittet', initials: 'LP' }],
            location: '',
            published: 'Publié le 27 septembre 2026 à 10:40',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Football',
            partner: false,
            url: 'https://www.letemps.ch/article/un-succes-qui-emancipe-l-equipe-de-suisse-de-l-affaire-xhaka',
            blocks: [
              {
                isP: true,
                text: 'En juillet 2022, il a participé à une tournée de préparation avec son équipe d’Arsenal et disputé plusieurs matchs amicaux sur sol américain. Problème: un certificat vaccinal était obligatoire pour y pénétrer. Deux autres joueurs de clubs anglais, N’Golo Kanté et Ruben Loftus-Cheek, avaient cet été-là renoncé au voyage outre-Atlantique faute d’en avoir un à présenter, note Le Matin Dimanche.',
              },
              {
                isP: true,
                text: 'Voilà qui donne une épaisseur sportive à la démarche illicite du milieu de terrain de 34 ans, et qui rapproche immanquablement son cas de celui de Patrick Fischer, sélectionneur de l’équipe de Suisse de hockey sur glace, déchu pour avoir fait usage d’un faux certificat afin de participer aux Jeux olympiques de Pékin en 2022.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: "Après les polémiques, le succès très tranquille de l'équipe de Suisse en Macédoine du Nord",
              },
              {
                isP: true,
                text: 'La perspective d’un retour rapide de Xhaka en équipe de Suisse se pare d’incertitude. Sur le terrain, la sélection de Murat Yakin a donné l’impression qu’elle pouvait s’en passer. Pour son premier match de Ligue des nations, elle a facilement dominé la Macédoine du Nord à Skopje sur le score de 0-3. Remo Freuler a inscrit le premier but (22e), avant que Zeki Amdouni ne s’offre un joli doublé. Tir précis à la conclusion d’un centre du néophyte Zachary Athekame (41e), petit numéro «perso» dans la défense adverse (74e), le tout avec dans le dos le numéro 10 laissé libre par… Granit Xhaka.',
              },
              {
                isP: true,
                text: 'Le vrai symbole d’une transition possible ne se situait toutefois pas là, car les deux hommes ne jouent pas du tout au même poste, mais plus bas sur le terrain. Aligné au milieu de terrain à la place du capitaine absent, à côté de l’intouchable Remo Freuler, Ardon Jashari a signé une prestation quasi impeccable, régnant sur le milieu de terrain avec justesse technique et impact. On l’avait rarement vu prendre autant de place dans le jeu de la Nati, ce qui s’explique sans doute par le fait que son registre est semblable à celui de Granit Xhaka et qu’en sa présence, il doit se contenter d’un rôle de lieutenant.',
              },
              { isLire: true, text: 'Granit Xhaka peut-il rester le capitaine de l’équipe de Suisse?' },
              {
                isP: true,
                text: 'Il ne faut pas surinterpréter la performance réalisée contre une sélection macédonienne qui n’est pas parvenue à adresser le moindre tir au gardien Gregor Kobel. Néanmoins, relevons le sérieux, la sérénité et la constance d’une équipe pourtant assez largement renouvelée, au sein de laquelle pas moins de quatre joueurs ont obtenu leur première «cape» en match officiel, et sont donc, en tant que binationaux, définitivement liés à l’équipe de Suisse: Zachary Athekame, titulaire au poste de latéral droit, mais aussi Sascha Britschgi et Winsley Boteli, entrés en deuxième mi-temps en défense centrale et en attaque, ainsi qu’Alvyn Sanches. Le Lausannois de Young Boys comptait déjà trois sélections, mais uniquement lors de matchs amicaux.',
              },
              {
                isP: true,
                text: 'Tout ce petit monde fait souffler le vent du renouveau sur la Nati. Beaucoup des joueurs cités portent un bagage de créativité, de percussion, voire d’insouciance, qui redéfinit son identité de jeu et appelle à regarder l’avenir avec enthousiasme. Prochain arrêt: l’Ecosse, mardi, pour un match certainement plus difficile.',
              },
            ],
          },
          544170: {
            id: 544170,
            title: 'Les inégalités extrêmes résultent de choix politiques, et il est possible d’y remédier',
            chapo:
              'Nous nous sommes habitués à considérer les inégalités extrêmes comme une caractéristique regrettable mais inévitable des économies modernes, ainsi que comme un compromis nécessaire à la performance économique. Elles ne sont ni l’une ni l’autre.',
            authors: [{ name: 'Joseph E. Stiglitz', initials: 'JE' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 13:06',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Opinions',
            partner: false,
            url: 'https://www.letemps.ch/article/les-inegalites-extremes-resultent-de-choix-politiques-et-il-est-possible-d-y-remedier',
            blocks: [
              {
                isP: true,
                text: 'Les inégalités sont la conséquence directe de choix politiques, en matière de fiscalité, de marchés du travail, d’investissements publics et de règles régissant nos économies. Au cours des dernières décennies, bon nombre de ces choix ont affaibli la force du travail face au capital, permis aux grandes entreprises et aux super-riches d’exploiter les échappatoires fiscales et sapé les investissements publics.',
              },
              {
                isP: true,
                text: 'En tant que président du Comité extraordinaire d’experts indépendants du G20 sur les inégalités, mis sur pied à la demande de la présidence sud-africaine du G20, j’ai passé la dernière année aux côtés d’économistes, d’experts et expertes de renom à examiner l’état des inégalités dans le monde. Nos conclusions révèlent une crise d’une ampleur considérable et dont la trajectoire est dangereuse.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'IA et discrimination au travail: quand le progrès amplifie les inégalités' },
              {
                isP: true,
                text: 'C’est pourquoi notre comité propose officiellement la création d’un _«_Panel international sur les inégalités (PII)», un organisme mondial s’inspirant en partie du Groupe d’experts intergouvernemental sur l’évolution du climat (GIEC). Ce panel produirait des évaluations périodiques et scientifiquement rigoureuses de l’ampleur et de l’évolution des inégalités, de leurs facteurs déterminants et conséquences, ainsi que de l’efficacité des politiques menées pour y faire face à travers le monde. De telles connaissances seraient d’une valeur inestimable pour les décideurs politiques, les gouvernements et les agences multilatérales soucieux de réduire les inégalités.',
              },
              { isH: true, text: 'Les grandes entreprises et les élites fortunées exercent une influence démesurée' },
              {
                isP: true,
                text: 'Certaines statistiques mettent en lumière la situation. De toute la richesse créée depuis 2000, 41% est allée au 1% les plus riches. La moitié la plus pauvre de l’humanité n’en a obtenu que 1%. Ainsi, à un extrême, les fortunes individuelles se chiffrent en centaines de milliards de dollars, tandis qu’à l’autre extrême, 2,3 milliards de personnes (soit une sur quatre) sautent régulièrement des repas.',
              },
              {
                isP: true,
                text: 'Dans certains pays, on observe clairement un effondrement de la classe moyenne, ce qui signifie que de plus en plus de personnes qui travaillent chaque jour n’ont pas les moyens d’acheter des médicaments ou de chauffer leur logement. Les citoyens sont, à juste titre, frustrés qu’un système économique qui génère tant de richesses laisse tant de gens lutter pour joindre les deux bouts.',
              },
              { isLire: true, text: 'L’Afrique du Sud, «nation arc-en-ciel» foudroyée par les inégalités' },
              {
                isP: true,
                text: 'Les inégalités ne nuisent pas seulement à la performance économique; elles constituent également une menace profonde et directe pour la démocratie. Un milliardaire peut acheter un yacht ou un jet privé, mais l’achat le plus lourd de conséquences est celui du pouvoir d’influencer de manière disproportionnée les décisions et de façonner les programmes politiques. Partout dans le monde, les grandes entreprises et les élites fortunées exercent une influence démesurée, façonnant les lois, les règlements et les politiques monétaires et fiscales à leur avantage.',
              },
              { isH: true, text: 'Etudier l’évolution avec rigueur' },
              {
                isP: true,
                text: 'Il est tout aussi important de relever que les inégalités de la richesse se traduisent par le contrôle des canaux par lesquels nous comprenons notre monde. Six personnes extrêmement riches contrôlent neuf des dix plus grandes plateformes de réseaux sociaux au monde, tandis que la moitié du paysage médiatique mondial appartient à des milliardaires. La place publique du XXIe siècle n’appartient plus au public, mais à une poignée d’êtres humains. Cela fragilise nos sociétés et érode notre vie politique.',
              },
              {
                isP: true,
                text: 'Pourtant, les inégalités extrêmes ne sont pas une fatalité. Elles résultent de choix politiques délibérés de la part des gouvernements, et comme ces inégalités extrêmes sont le résultat de décisions politiques, on peut y remédier par d’autres décisions politiques.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Lucas Chancel, économiste: «En matière énergétique, la puissance publique doit revenir sur le devant de la scène»',
              },
              {
                isP: true,
                text: 'La première étape consiste à étudier l’évolution de la crise des inégalités avec une rigueur scientifique, et c’est précisément ce que ferait le PII. Cela revêt une importance cruciale, car malgré le travail impressionnant accompli par des chercheurs partout dans le monde, il n’existe toujours pas de consensus sur la façon dont les inégalités (tant au sein des pays qu’entre eux) évoluent, sur leurs causes et sur leurs conséquences. Il n’y a pas non plus de consensus sur la manière dont les inégalités s’enchevêtrent avec l’origine ethnique, la classe sociale et le genre ni sur les politiques qui parviennent à les réduire.',
              },
              { isH: true, text: 'Nous espérons pouvoir compter sur le soutien de la Suisse' },
              {
                isP: true,
                text: 'Cela est important, car différentes politiques peuvent entraîner des conséquences redistributives très différentes. Une réforme fiscale peut réduire les inégalités dans un domaine tout en les accroissant dans un autre. Un accord commercial peut générer des gains pour des entreprises tout en réduisant les revenus réels des travailleurs. Les progrès technologiques peuvent stimuler la productivité tout en compromettant l’environnement.',
              },
              {
                isP: true,
                text: 'Les gouvernements doivent connaître ces conséquences avant de prendre leurs décisions, et non des décennies plus tard.',
              },
              { isLire: true, text: 'La lutte contre les inégalités et ses alliés de pacotille' },
              {
                isP: true,
                text: 'C’est là que des pays comme la Suisse peuvent jouer un rôle important. La Suisse compte parmi les pays les plus riches au monde et jouit depuis longtemps d’une stabilité sociale relativement élevée. Elle n’est pourtant pas à l’abri des forces qui alimentent les inégalités. Aujourd’hui, le 1% le plus riche de la population détient un tiers de la fortune totale du pays, tandis que la moitié la moins aisée n’en possède pas plus de 4%.',
              },
              {
                isP: true,
                text: 'Au cours de la dernière année, notre comité a travaillé en étroite collaboration avec les gouvernements de l’Afrique du Sud, du Brésil, de l’Espagne et de la Norvège afin d’élaborer une feuille de route concrète pour la création du PII, une initiative qui bénéficie aujourd’hui d’un fort soutien de la part de gouvernements, d’organismes internationaux et du secrétaire général de l’ONU. Les quatre gouvernements fondateurs réuniront des dirigeants mondiaux à l’Assemblée générale de l’ONU plus tard ce mois-ci, afin de discuter de la proposition de création du PII. En s’engageant pour la mise en place rapide d’un tel panel, le président de la Confédération, Guy Parmelin, a l’occasion de jouer un rôle moteur dans la lutte mondiale contre les inégalités extrêmes. Nous espérons pouvoir compter sur son soutien, et sur celui de la Suisse.',
              },
            ],
          },
          544148: {
            id: 544148,
            title: 'Le calvaire de deux tiers des Suisses: en 20 ans, les loyers ont augmenté de 32%',
            chapo:
              'Les loyers en Suisse ont augmenté de quelque 32% en 20 ans, selon l’Association des locataires, l’Asloca. A l’occasion de la Journée internationale des locataires, lundi, l’organisation attire l’attention sur la charge financière croissante qui pèse sur les locataires en Suisse. Elle réclame des mesures.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 07:35',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Immobilier',
            partner: false,
            url: 'https://www.letemps.ch/article/le-calvaire-de-deux-tiers-des-suisses-en-20-ans-les-loyers-ont-augmente-de-32',
            blocks: [
              {
                isP: true,
                text: "Dans aucun autre pays européen, la proportion de personnes vivant en location n’est aussi élevée qu’en Suisse. Deux tiers des ménages sont locataires de leur logement. L'Asloca précise que 64% des logements en Suisse sont des logements locatifs, ce qui signifie donc que deux tiers des ménages sont des ménages locataires. «Viennent ensuite l’Allemagne avec 55%, le Danemark avec 47% et l’Autriche avec 44%. A l’autre bout du classement se trouvent les pays d’Europe de l’Est. En Slovaquie et en Roumanie, environ 93% des ménages vivaient en 2024 dans leur propre logement.»",
              },
              {
                isP: true,
                text: 'Selon l’association, l’indice des loyers a augmenté de 32,1% entre 2005 et 2025. Au cours de la même période, les taux hypothécaires ont atteint un plus bas historique. Le taux de référence s’élève aujourd’hui à 1,25%. Les loyers étant légalement indexés sur ce taux, beaucoup d’entre eux auraient dû baisser. Or, dans les faits, ils ont continué à augmenter, déplore l’association.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Un récent vote à Genève: L’Asloca dissuade la population d’assouplir la loi pour accéder à la propriété et reste prophète en son pays',
              },
              { isH: true, text: 'Jusqu’à plus de 40% du revenu' },
              {
                isP: true,
                text: 'Ce sont surtout les ménages à faibles et moyens revenus qui ressentent cette lourde charge, poursuit-elle. Les personnes dont le revenu brut ne dépasse pas 4000 francs y consacrent 37,8% de leurs revenus.',
              },
              {
                isP: true,
                text: 'Selon les données de l’OCDE dans huit pays, dont la Suisse, un ménage locataire à faibles revenus sur deux consacre plus de 40% de son revenu disponible au loyer. Parallèlement, les logements abordables se font de plus en plus rares.',
              },
              { isH: true, text: 'Des sociétés propriétaires, qui font de juteux profits' },
              {
                isP: true,
                text: 'La structure de la propriété des logements locatifs a par ailleurs évolué. Alors qu’en 2000, 57,3% des logements locatifs appartenaient encore à des particuliers, ce chiffre n’était plus que de 43,2% en 2024. Au cours de la même période, la part des sociétés d’investissement propriétaires est passée de 28,7% à 44,4%. Celles-ci ont réalisé des rendements élevés grâce à l’immobilier, analyse l’Asloca.',
              },
              {
                isP: true,
                text: 'L’Association de défense des locataires exige donc un changement de cap de la part des responsables politiques. Il faut en outre appliquer le principe du «loyer basé sur les coûts», selon elle. Il faudrait en outre renforcer la Lex Koller afin de freiner l’afflux de capital financier sur le marché du logement. Enfin, l’association souhaite davantage de «logements d’utilité publique».',
              },
              {
                isP: true,
                text: 'L’Asloca critique également le contre-projet indirect prévu par le Conseil fédéral à l’initiative sur les loyers abusifs qu’elle a déposée. Le contre-projet entraînerait une «hausse encore plus forte des loyers», estime l’association de défense des locataires.',
              },
            ],
          },
          543458: {
            id: 543458,
            title: "Après les polémiques, le succès très tranquille de l'équipe de Suisse en Macédoine du Nord",
            chapo:
              "L'équipe de Suisse de football a parfaitement entamé sa campagne dans la Ligue des nations 2026-2027. A Skopje, la Nati s'est imposée devant la Macédoine du Nord sur le score de 0-3 (mi-temps 0-2). Elle prend la tête du groupe 1 de la Ligue B, où elle a été reléguée l'an dernier. Mardi, les joueurs de Murat Yakin iront jouer à Glasgow contre l'Ecosse, qui est allée faire match nul en Slovénie (0-0). La Suisse jouera ensuite les 3 et 6 octobre à Lucerne contre la Slovénie puis la Macédoine du Nord.",
            authors: [{ name: 'Laurent Favre', initials: 'LF' }],
            location: '',
            published: 'Publié le 26 septembre 2026 à 22:45',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Football',
            partner: false,
            url: 'https://www.letemps.ch/article/apres-les-polemiques-le-succes-tres-tranquille-de-l-equipe-de-suisse-en-macedoine-du-nord',
            blocks: [
              {
                isP: true,
                text: "La Macédoine est un adversaire que l'équipe de Suisse découvrait. Cette première contre le 89e pays affronté sur un terrain de football s'est révélée sans piège pour une Nati dominatrice et sûre d'elle. La première mi-temps, particulièrement, a vu une maîtrise totale de la Nati, avec 17 tirs au but, 7 cadrés, un sur le poteau (Dan Ndoye, 28e) et deux buts, inscrits par Remo Freuler (22e) et Zeki Amdouni (41e). En face, Gregor Kobel n'a jamais été inquiété. Dans une seconde mi-temps plus décousue, où Murat Yakin a offert leur première sélection à Sascha Britschgi et Winsley Botelli, après avoir titularisé le Genevois Zachary Athekame au poste de latéral droit, Amdouni a marqué son second but personnel (74e).",
              },
              { isLire: true, text: 'Granit Xhaka peut-il rester le capitaine de l’équipe de Suisse?' },
              {
                isP: true,
                text: "Récupérant haut tous les ballons, attaquant sans cesse, la Suisse a presque surpris par sa capacité à combiner dans des petits espaces, alors que quatre titulaires étaient absents: Denis Zakaria et Ruben Vargas (blessés), Granit Xhaka et Breel Embolo (qui était de toute manière suspendu) en raison de la révélation en début de semaine d'ennuis judiciaires en lien avec la production de faux certificats de vaccination au Covid-19 en 2022. Malgré cela, ou peut-être à cause de ces turbulences, les joueurs suisses se sont montrés très sérieux, ne tombant jamais dans la facilité, cherchant souvent la passe ou la remise plutôt que l'exploit individuel.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Les deux buts de la première mi-temps résultent ainsi de jolis mouvements collectifs: centre de Dan Ndoye, remise de la tête de Zeki Amdouni, contrôle-tir de Remo Freuler sur le premier; montée de Nico Elvedi, centre en retrait d'Athekame et reprise d'Amdouni sur le deuxième. Le troisième but était à nouveau genevois: centre ras de terre de la droite d'Athekame, contrôle puis double contact pour effacer un adversaire d'Amdouni, qui ouvrait son pied gauche pour placer le ballon hors de portée du gardien macédonien.",
              },
              {
                isLire: true,
                text: '«Ils laissent la place à d’autres»: Murat Yakin ne pleure pas les joueurs qui tournent le dos à l’équipe de Suisse',
              },
              {
                isP: true,
                text: "Si la Suisse a aussi bien manœuvré, c'est aussi parce que Murat Yakin a simplement mis à la place des absents leurs remplaçants naturels. On est tenté d'écrire: leurs successeurs. Sur le flanc droit de la défense, Zachary Athekame a parfaitement animé son couloir, à la manière de Denis Zakaria, même si le travail défensif samedi soir était très minime. Si Ardon Jashari a déjà montré qu'il était difficilement compatible avec Granit Xhaka, en raison de style de jeu trop similaire, le Lucernois n'a pas manqué l'occasion de se profiler en (futur) patron de l'équipe. En attaque, Zeki Amdouni a rempli le même rôle d'attaquant de pivot que Breel Embolo avec ses armes à lui: moins d'ancrage au sol mais plus de technique et de mobilité.",
              },
              {
                isP: true,
                text: "Johan Manzambi, qui effectuait son grand retour après sa blessure avant le huitième de finale de la Coupe du monde contre la Colombie, a sans doute encore besoin de quelques matchs pour retrouver sa force de pénétration. Dan Ndoye, lui, a semblé en jambes mais a manqué un peu de réussite dans la finition. Tout ceci demande confirmation contre un adversaire supérieur, ce qui devrait être le cas dès mardi soir à Glasgow, dans la chaude ambiance d'Hampden Park.",
              },
              { isLire: true, text: 'La Nati perd Alessandro Romano, qui jouera pour l’Italie' },
            ],
          },
          544156: {
            id: 544156,
            title: 'Chaleurs estivales: construisons-nous à partir de normes déjà dépassées?',
            chapo:
              'Les données climatiques utilisées pour construire en Suisse sont pour certaines déjà dépassées. L’architecte Philippe Rahm préconise de s’inspirer du sud de l’Italie et de l’Afrique du Nord pour construire aujourd’hui à Genève ou à Lausanne. Le droit du bail ne fixe pas de température maximale mais le Tribunal fédéral juge que des écarts de 3 à 5 °C peuvent constituer un défaut.',
            authors: [{ name: "Monica D'Andrea", initials: 'MD' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 10:56',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Économie',
            partner: false,
            url: 'https://www.letemps.ch/article/chaleurs-estivales-construisons-nous-a-partir-de-normes-deja-depassees',
            blocks: [
              {
                isP: true,
                text: 'Durant des décennies, construire en Suisse signifiait penser d’abord à se protéger du froid. La multiplication et l’installation des fortes chaleurs changent évidemment la donne. Dans ce contexte, la Société des ingénieurs et des architectes fournit les données climatiques de référence utilisées pour les calculs de physique du bâtiment, d’énergie et d’installations techniques (SIA 4028). Les scénarios climatiques suisses de MétéoSuisse décrivent, eux, l’évolution possible du climat suisse.',
              },
              {
                isP: true,
                text: 'Mais certaines de ces données ont déjà été rattrapées par la réalité. Ainsi, le nombre de jours de chaleur et de nuits tropicales ou encore la durée des épisodes chauds décomptés par certaines stations météorologiques correspondent déjà aux valeurs projetées pour 2035. «Prendre la moyenne des trente dernières années signifie présenter un climat de 2008», estime Gerhard Zweifel, professeur émérite à la haute école de Lucerne (HSLU) et chargé du dossier SIA 4028.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'A Malley, des immeubles Minergie neufs en surchauffe soulèvent la question du refroidissement des logements',
              },
              {
                isP: true,
                text: 'Face à ces changements, un bâtiment conforme aujourd’hui risque donc de devenir à l’avenir inadapté aux futures conditions climatiques. Matteo Favero, chercheur au Human-Oriented Built Environment Lab de l’EPFL et au Smart Living Lab de Fribourg, déconseille pourtant d’installer dès maintenant des systèmes de chauffage et de refroidissement plus puissants. Il préconise plutôt de commencer par identifier d’autres stratégies pouvant se révéler efficaces sur la température dans les logements comme des protections solaires, des vitrages adaptés ou des systèmes de ventilation.',
              },
              { isH: true, text: 'Latitude de Tunis' },
              {
                isP: true,
                text: 'De son côté, Philippe Rahm, architecte suisse EPFL/FAS et figure de l’architecture climatique, va plus loin: «Quand on construit un bâtiment, on doit imaginer qu’il est là pour au moins cent ans.» Lors de la Biennale d’architecture et de paysage d’Île-de-France de 2025, l’exposition 4° Celsius entre toi et moi, dont il assurait le commissariat avec Sana Frini, il invitait déjà l’Europe du Nord à changer de références.',
              },
              {
                isP: true,
                text: 'Pour construire aujourd’hui à Lausanne ou à Genève, l’architecte propose de regarder vers le sud de l’Italie et l’Afrique du Nord. Soit moins de verre et plus d’ombre: persiennes, stores, moucharabiehs laissant circuler l’air, brise-soleil et balcons débordants. Des façades et toitures claires limitent l’absorption du rayonnement sachant que la brique, la pierre ou le béton peuvent au contraire emmagasiner la chaleur du jour et la restituer la nuit, «ce qu’il faut éviter».',
              },
              {
                isP: true,
                text: 'Philippe Rahm défend aussi les logements traversants et les ouvertures hautes permettant d’évacuer naturellement l’air chaud. Mais ce principe suppose que les températures nocturnes permettent effectivement de rafraîchir le bâtiment. Ce qui n’est pas toujours le cas, notamment dans les centres urbains.',
              },
              { isH: true, text: 'Penser le temps long' },
              {
                isP: true,
                text: 'Construire pour 2100 ne signifie pas de tout figer en 2026. Au contraire, de nouvelles solutions vont apparaître avec le temps, comme le recours à de nouveaux matériaux ou de nouvelles installations techniques. Et certaines structures seront amenées à être changées avec les années. Le professeur de la HSLU propose donc de soigner aujourd’hui ce qui sera difficile à modifier dans le futur, et de permettre au reste d’évoluer.',
              },
              {
                isP: true,
                text: 'Jakob Rager, ingénieur impliqué dans les travaux de la SIA 4028, plaide, lui aussi, pour des bâtiments adaptables et une collaboration accrue entre propriétaires, architectes, ingénieurs et usagers. Il rappelle que le confort dépend de la combinaison de la température et de l’humidité et que la chaleur n’est qu’un défi parmi d’autres (sécheresse, fortes pluies, inondations…).',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'La climatisation peut apporter une réponse mais elle a l’inconvénient de déplacer l’air chaud vers l’extérieur et donc d’accentuer les îlots de chaleur en ville. Philippe Rahm alerte par ailleurs sur une possible «précarité énergétique estivale» pour les ménages qui n’auraient pas les moyens de refroidir leur logement.',
              },
              { isH: true, text: 'Les locataires au bout de la chaîne' },
              {
                isP: true,
                text: 'Le problème devient alors social et juridique. Xavier Rubli, avocat spécialiste du droit du bail et président de l’ASLOCA Régions, l’une des cinq sections de l’ASLOCA Vaud, rappelle qu’il n’existe pas dans le Code des obligations de température maximale unique rendant automatiquement un logement défectueux. Le Tribunal fédéral a toutefois jugé que les locataires peuvent généralement s’attendre à 20-21 °C, voire 19-20 °C dans un bâtiment Minergie, et que des températures de 3 à 5 °C supérieures peuvent constituer un défaut.',
              },
              {
                isP: true,
                text: 'Construire pour demain ne consiste donc pas à prédire exactement le climat de 2100. Il s’agit de concevoir aujourd’hui des bâtiments efficients et adaptables, capables d’affronter des conditions plus chaudes et des événements climatiques plus extrêmes.',
              },
              { isP: true, text: 'Lire enfin: Quand le climat redéfinit la valeur immobilière' },
            ],
          },
          544258: {
            id: 544258,
            title: 'Donald Trump autorise tous les Américains à acheter du diesel détaxé',
            chapo:
              'Donald Trump a signé lundi un décret autorisant n’importe qui à acheter du diesel exonéré de taxes, normalement réservé aux machines agricoles et autres véhicules non routiers. S’exprimant lors d’un rassemblement dans le Nebraska, le président américain a déclaré que ce décret «permettrait à tout le monde d’acheter du diesel rouge exonéré de taxes».',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 04:02',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Économie',
            partner: false,
            url: 'https://www.letemps.ch/article/donald-trump-autorise-tous-les-americains-a-acheter-du-diesel-detaxe',
            blocks: [
              {
                isP: true,
                text: 'Le diesel rouge, ou le gazole non routier, est un carburant teinté d’une couleur rouge qui indique sa fiscalité avantageuse. Le républicain a admis qu’il ne connaissait pas ce carburant: «Je ne sais pas ce que c’est, mais peu importe, c’est censé être très bon», a-t-il plaisanté devant la foule.',
              },
              {
                isLire: true,
                text: 'Malgré le pétrole qui coule à flots au Moyen-Orient, les prix à la pompe continuent de flamber en Suisse',
              },
              {
                isP: true,
                text: 'Mais une note publiée par la Maison Blanche lundi décrivait une mesure plus limitée que celle annoncée par le président sur scène. Plutôt que de supprimer la taxe, le décret charge le ministre des Finances Scott Bessent et le ministre de la Défense Pete Hegseth de reporter à la fin de l’année le paiement de la taxe sur le diesel rouge par les automobilistes, sans intérêts ni pénalités, et de tenter d’annuler la taxe.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Selon la Maison Blanche, les autorités fédérales et les gouverneurs des Etats pourront choisir de suspendre les contrôles et exonérer les conducteurs de cette obligation fiscale.',
              },
              { isH: true, text: "Pas de mention de l'Iran" },
              {
                isP: true,
                text: 'Les prix à la pompe ont atteint un record en raison de la guerre en Iran, ce qui pèse sur le Parti républicain à quelques semaines seulement des élections législatives de mi-mandat. Mais la note publiée par la Maison Blanche n’a fait aucune mention de l’Iran, évoquant plutôt la guerre en Ukraine et une pénurie mondiale de capacités de raffinage. Elle accuse également les démocrates de fermer des raffineries, en faveur de politiques écologiques.',
              },
              {
                isP: true,
                text: 'Lors du rassemblement dans le Nebraska, Donald Trump a également salué un accord conclu avec l’Europe visant à libérer 100 millions de barils raffinés provenant des réserves stratégiques au cours des quatre prochains mois. Il avait aussi évoqué auparavant l’interdiction des exportations américaines de diesel, qui alimente les camions, les machines agricoles et les engins de chantier.',
              },
              { isLire: true, text: 'Sur l’Amérique des aires d’autoroute, les prix du diesel étouffent les routiers' },
              {
                isP: true,
                text: 'Les prix du diesel aux États-Unis ont atteint des niveaux records, dépassant les 6 dollars le gallon ces dernières semaines. Les restrictions à l’exportation imposées par la Russie, principal fournisseur, à la suite des attaques ukrainiennes contre ses installations pétrolières, ont accentué la pression sur les marchés mondiaux.',
              },
            ],
          },
          544251: {
            id: 544251,
            title:
              'A Genève, on apprend comment les animaux, ces êtres malins, puissants et créatifs, nous dépassent en tout',
            chapo:
              'L’être vivant qui a la meilleure vue? L’aigle, capable de percevoir sa proie jusqu’à 3 kilomètres de distance, mais aussi la libellule dotée de cinq yeux. Le plus rapide? Le guépard, et ses pointes de vitesse à 120 km/h, tandis que, dans les airs, le faucon pèlerin fonce à 389 km/h, terrassant le plus rapide des hommes, Usain Bolt, et ses 44,7 km/h. Le plus futé? Le poulpe qui a neuf cerveaux et trois cœurs. Quant au chien, avec ses 300 millions de récepteurs olfactifs, il remporte la palme du meilleur odorat. Etc., etc. En revanche, direz-vous, seul l’homme est doué de créativité, n’est-ce pas? Eh bien non. Pour séduire sa belle, le poisson-globe réalise, au fond de la mer, un mandala des sables sidérant de beauté.',
            authors: [{ name: 'Marie-Pierre Genecand', initials: 'MP' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 21:09',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Scènes',
            partner: false,
            url: 'https://www.letemps.ch/article/a-geneve-on-apprend-comment-les-animaux-ces-etres-malins-puissants-et-creatifs-nous-depassent-en-tout',
            blocks: [
              {
                isP: true,
                text: 'Diffusée sur un rideau pailleté (scénographie de Michel Faure), l’image de cette inventivité amoureuse suscite les exclamations des enfants et de leurs parents, ce dimanche d’automne, au Théâtre Am Stram Gram, à Genève. Vivant, spectacle de sciences et de contes imaginé par Patrick Mohr, a ce talent: initier le public au merveilleux animal pour remettre l’homme a sa juste place.',
              },
              {
                isP: true,
                text: 'Le spectacle de Marion Thomas: «L’homme est un mouton pour l’homme.» Au far°, à Nyon, Marion Thomas corrige l’idée reçue de rivalité innée ### Totem animal',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Mon totem animal? Un axolotl, petite salamandre qui a la «capacité exceptionnelle à régénérer ses membres, ses organes (comme le cœur ou les yeux) et même des parties de son cerveau». Non, en réalité, mon totem animal est le colibri, qui tente de faire sa part pour changer le monde.',
              },
              {
                isP: true,
                text: 'En regardant les spectateurs droit dans les yeux, Patrick Mohr pose à chacune et chacun, petits et grands, la question de son jumeau, et les réponses fusent, joyeuses et animées, avant que les cris desdits emblèmes tout sauf bêtes prennent le relais.',
              },
              {
                isP: true,
                text: 'Il y a de l’ambiance à Vivant, ce mélange d’érudition et de contes qui montre que l’homme et l’animal se sont toujours mélangés et entraidés. D’ailleurs, l’homme est un animal, rappelle Patrick Mohr, et même s’il a décidé, un jour, de se dissocier des dix millions d’autres espèces et de les considérer comme «ses choses», de plus en plus de philosophes, à l’image de Baptiste Morizot, l’invitent à redescendre d’un étage et à «regarder les habitants de la Terre comme dix millions de façons différentes d’être vivant».',
              },
              {
                isLire: true,
                text: '«Au fascisme culturel de Sylvain Tesson, je préfère mon humanimalité aux côtés de Totor, mon fidèle compagnon»',
              },
              {
                isP: true,
                text: 'C’est bien ce qu’il se passe, à Am Stram Gram avant La Parfumerie où le spectacle se poursuit sous une autre forme. Avec Olivier Sidore qui compose un chien formidable, Deidre Foster qui en pince pour les tortues, Cathy Sarr qui hennit à merveille ou encore Patrick Mohr en coq obtus, les histoires fusent et ravissent les jeunes spectateurs et leurs parents.',
              },
              {
                isP: true,
                text: 'Celle-ci, par exemple, que l’on doit au Malien Amadou Hampaté Bâ. Dans une ferme, deux lézards se disputent au-dessus du lit de la vieille mère malade. Le chien, qui doit tenir la garde sans bouger, demande successivement au coq, au bouc et au cheval de régler le différend. Ils déclinent, refusant «cette basse besogne». Mal leur en a pris, car, faute d’être intervenus au début, les trois orgueilleux vont faire les frais du développement tragique de la dispute. Moralité: il n’y a pas de petit conflit, ni de petit feu et mieux vaut intervenir avant que ne se déclarent les guerres et les incendies.',
              },
              {
                isLire: true,
                text: '«Un monde écologique est un monde plus agréable»: dix ans après son film phénomène «Demain», Cyril Dion ne lâche rien',
              },
              {
                isP: true,
                text: 'Plus tard, et toujours avec l’accompagnement musical inspiré de Denis Favrichon, on suit les amours japonaises d’un pêcheur et d’une tortue géante, la quête mystique d’un varan scintillant ou les aventures hybrides d’une femme-abeille de Bornéo. Le voyage est géographique, mais il est aussi, surtout, philosophique. Avec, lancinante, cette question qu’on ne peut plus ne plus se poser: «Pourquoi, alors que l’état de la planète prouve le contraire, l’homme continue-t-il à se considérer comme supérieur au monde animal?»',
              },
              { isPub: true, text: '' },
              { isP: true, text: '• * *' },
              {
                isP: true,
                text: 'Vivant Théâtre Am Stram Gram, jusqu’au 11 octobre. Théâtre de la Parfumerie, du 14 au 25 octobre.',
              },
            ],
          },
          543456: {
            id: 543456,
            title:
              'Demi Vollering sacrée championne du monde, Marlen Reusser quatrième: deux cyclistes presque parfaites',
            chapo:
              'La néerlandaise Demi Vollering a remporté la course en ligne des Mondiaux de Montréal après avoir attaqué à 38 km de l’arrivée, et malgré un retour de ses adversaires à 14 kilomètres du but. Marlen Reusser a mené la poursuite, dominé de l’arrière et manqué de revenir à trois reprises, mais a échoué au sprint pour trois places. Demi Vollering parachève une saison exceptionnelle avec ce titre mondial, qui s’ajoute à ses victoires sur le Tour de France, le Giro et les classiques belges.',
            authors: [{ name: 'Pierre Carrey', initials: 'PC' }],
            location: '',
            published: 'Publié le 26 septembre 2026 à 21:53',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Cyclisme',
            partner: false,
            url: 'https://www.letemps.ch/article/demi-vollering-sacree-championne-du-monde-marlen-reusser-quatrieme-deux-cyclistes-presque-parfaites',
            blocks: [
              {
                isP: true,
                text: 'Elles s’étaient séparées en août sur le Tour de France, après un duel sans vraie gagnante, dans la rocaille du Mont Ventoux. Elles se sont retrouvées ce samedi sur la course en ligne des Championnats du monde, dans les collines de Montréal. Un duel à distance, passionnant. Demi Vollering, la Néerlandaise installée en Suisse, s’empare du premier titre mondial de sa carrière. Marlen Reusser, la Bernoise, cueille la quatrième place. La maestra de l’offensive contre une artiste de la défensive. Une vainqueure qui a failli tout perdre et une perdante qui a donné l’impression de retourner le cours des événements, trois fois, dix fois, vingt fois – ou zéro. Ce cyclisme-là reste hautement subtil.',
              },
              {
                isP: true,
                text: 'De Montréal, la photo souvenir est aussi grandiose que menteuse. Elle situe presque sur une même ligne Demi Vollering, Kasia Niewiadoma, qui prend la deuxième place, Elisa Longo Borghini, médaillée de bronze, Marlen Reusser enfin. Comme s’il s’agissait d’un sprint à quatre, qui se serait joué dans le dernier faux plat. Quatre oiseaux sur une même branche, la skyline de Montréal, ses immeubles de bureaux, ses reflets d’acier et d’aluminium, qui complètent un échantillon de métaux. Mais c’est une illusion d’optique, tant les quatre favorites se sont malmenées, piégées, transcendées, dans d’incessants chavirages.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'A Montréal, la cycliste bernoise Marlen Reusser reste championne du monde du contre-la-montre',
              },
              {
                isP: true,
                text: 'Tout s’emballe à 38 kilomètres de l’arrivée, lorsque Vollering choisit d’attaquer telle qu’en elle-même, de loin, seule, en force. Marlen Reusser ne fait que du Reusser: généreuse, obstinée, elle mène le groupe de chasse. Puis, fatiguée de se faire utiliser par ses rivales, qui s’abritent dans sa roue et se reposent d’autant, elle coupe l’effort. Quitte à se faire expulser de ce groupe de championnes battues et résignées. Reusser se retrouve alors à poursuivre les poursuivantes…',
              },
              {
                isP: true,
                text: 'En réalité, la Bernoise les domine de l’arrière. Une accélération et elle peut à tout moment croquer ce groupe sans panache. Dans un championnat du monde où les transmissions par oreillettes sont interdites, il faut juger les écarts d’instinct. Or Marlen Reusser excelle dans ce domaine. Magistrale dans le contre-la-montre, elle a été une nouvelle fois sacrée championne du monde dans l’exercice, le week-end précédent, à Montréal. Ce n’est pas un hasard si la caméra de télévision vient se coller à elle: le centre de gravité de la course, c’est elle, même rejetée en troisième rideau.',
              },
              {
                isP: true,
                text: "Rebondissement à quatorze kilomètres de l’arrivée. Pas si souveraine, Demi Vollering est rejointe par ses concurrentes et, pas si enterrée dans le sable, Marlen Reusser manque de revenir, ce qui aurait regroupé toutes les grandes favorites et recommencé l'épreuve à zéro. Mais l’Italienne Elisa Longo Borghini relance l’allure, puis Demi Vollering et la Polonaise Kasia Niewiadoma se projettent à l’avant. Le duo a course gagnée, ou c’est tout comme. Donnée à vingt secondes de retard, Marlen Reusser se rapproche, quand les deux échappées ralentissent, à 3,6 kilomètres du but, qu’elles tentent de reprendre leur souffle et le contrôle de leurs jambes, noyées sous l’acide lactique. Une dernière fois, la Suissesse paraît recoller, au moment du sprint, dans les 600 derniers mètres. Si seulement Vollering et Niewiadoma s’étaient observées dix secondes de plus… Ce samedi, Marlen Reusser «a failli», ce qui signifie, au choix, «presque» ou «avoir perdu».",
              },
              {
                isLire: true,
                text: 'Demi Vollering, favorite du Tour de France: «En Suisse, j’ai fait le plus beau voyage à vélo de ma vie»',
              },
              {
                isP: true,
                text: '«Je pense que la quatrième place, c’était mon ticket de participation pour pouvoir jouer la première place», déclare la battante, dans une interview aigre-douce. En clair: «j’avais l’impression que j’étais la seule à viser la victoire. Tout le monde courait pour la deuxième place.» La Bernoise se désole à bon droit de cet attentisme, tout en reconnaissant qu’elle n’aurait peut-être pas dû rouler autant dans le groupe de poursuite: «C’est mon choix, c’est mon erreur… D’un autre côté, si on ne roulait pas, on était certaines que Vollering allait l’emporter.» Elle regrette de ne pas avoir pu accompagner la Néerlandaise lors de sa première offensive, à cause d’un problème de chaîne: «J’ai raté le moment le plus important, c’est vraiment idiot… »',
              },
              {
                isP: true,
                text: 'A 29 ans, Demi Vollering parachève une saison de rêve. Tour de France et Tour d’Italie, les classiques pavées du Tour des Flandres et du Nieuwsblad, la Flèche Wallonne et Liège-Bastogne-Liège sur les montées sèches de la Belgique francophone, et, désormais, le Mondial. L’une des seules victoires qui manquaient à sa panoplie. «Il y a eu plein de moments où je pensais que j’étais partie trop tôt. [Mes adversaires] étaient très près de moi, je n’osais même plus me retourner. Il y avait 20 secondes, 22, 15… et puis elles sont revenues dans ma roue. Je me suis dit «mince! », mais toujours en continuant d’y croire. Je me disais: «C’est pour moi! » ». Bonne joueuse, malgré une déception d’envergure, Marlen Reusser lui lance: «Bravo! »',
              },
              { isLire: true, text: 'Marlen Reusser, le rêve inachevé du Tour de France' },
            ],
          },
          544281: {
            id: 544281,
            title:
              'Elodie Emery: «Les violences ont traversé l’histoire du yoga. Autour d’elles, c’est l’omerta généralisée»',
            chapo:
              'Dans La Face cachée du yoga (Buchet-Chastel), la journaliste Elodie Emery révèle l’ampleur des violences dans le milieu du yoga, loin de son image de pratique inoffensive et bienveillante. Elle décrit un système favorisé par trois facteurs: un lourd héritage de violences sexuelles jamais véritablement remis en cause, l’aura positive du yoga qui rend la parole des victimes difficile et l’absence d’instance permettant recours et sanctions. Son enquête met notamment en cause un maître spirituel suisse, enseignant une forme de tantrisme. Il est accusé de viols durant des retraites.',
            authors: [{ name: 'Agathe Seppey', initials: 'AS' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 10:21',
            modified: '',
            readTime: '7 min. de lecture',
            rub: 'Société',
            partner: false,
            url: 'https://www.letemps.ch/article/elodie-emery-les-violences-ont-traverse-l-histoire-du-yoga-autour-d-elles-c-est-l-omerta-generalisee',
            blocks: [
              {
                isP: true,
                text: 'Une bulle hors du temps, un chemin vers soi, un refuge. Pour les centaines de millions de personnes qui le pratiquent, des studios branchés aux retraites tout en sobriété, le yoga représente un espace de paix et de bienveillance. Pourtant, sous les tapis, se cachent aussi la violence et la souffrance.',
              },
              {
                isP: true,
                text: 'Durant trois ans, la journaliste d’investigation Elodie Emery a enquêté sur ce monde «au-dessus de tout soupçon». Après son travail très remarqué sur les dérives dans le bouddhisme – elle signait en 2022 Bouddhisme, la loi du silence (JC Lattès), et son documentaire du même titre (Arte) recevait la mention spéciale du Prix Albert Londres en 2023 –, elle publie cet automne La Face cachée du yoga (Buchet-Chastel).',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Un livre dans lequel elle décrit implacablement les violences graves que relatent les témoignages de 40 personnes, dont 36 femmes, victimes de 19 maîtres de yoga différents. Il est question de viols, d’agressions sexuelles, de dommages physiques, d’emprise psychologique, de harcèlement sexuel et moral, d’extorsion et de travail dissimulé. Parmi ces pages saisissantes, Elodie Emery révèle les accusations de violences sexuelles pesant sur un maître spirituel suisse. Elle livre ses principales découvertes au Temps.',
              },
              {
                isP: true,
                text: 'Trois cents millions d’individus font du yoga. Qu’est-ce qui attire autant de monde dans cette pratique?',
              },
              {
                isP: true,
                text: 'Elodie Emery: Une des qualités du yoga est de s’adresser à énormément d’individus différents cherchant des bénéfices différents. Que l’on s’adonne à l’ashtanga, très physique, au kundalini, plus focalisé sur la respiration, ou au tantrisme, avec danses et massages: tout cela s’appelle du yoga. Aussi, la pratique est attirante car on imagine qu’elle ne peut pas nous faire de mal. On lui attribue même des qualités quasi miraculeuses dépassant le seul bénéfice physique. Un mal de dos, des migraines, une rupture amoureuse, un burn-out, un deuil? Quelle que soit la situation, une petite musique nous glisse que le yoga nous viendra en aide.',
              },
              {
                isP: true,
                text: 'Malgré cette réputation très positive, vous levez le voile sur un véritable système de violences. Selon vous, le yoga rassemble de nombreux ingrédients qui favorisent ces dérives, le silence autour d’elles et le maintien d’un statu quo. Quels sont-ils?',
              },
              {
                isP: true,
                text: 'Le premier, c’est le passif de violences sexuelles que charrie l’histoire du yoga. Tous les grands maîtres indiens ayant importé la pratique en Occident en ont été accusés. Il s’agit de piliers: l’inventeur du kundalini, celui du yoga ashtanga, celui du yoga bikram, le fondateur de l’organisation Sivananda… Pourtant, ce passé très documenté n’a fait l’objet d’aucune prise de parole ferme dans le milieu. On fait comme si ces accusations n’avaient jamais existé. Sur les sites internet, dans les salles de yoga, les références à ces maîtres yogis sont toujours élogieuses. Si on ne prend pas la peine de dire: ces violences ont existé et voilà comment on va s’en distancier, on n’a aucune chance de rompre avec elles. Aujourd’hui, par exemple, des maîtres pratiquent encore des ajustements de postures sur leurs élèves s’apparentant à des agressions sexuelles et ils appellent ces gestes une «tradition».',
              },
              { isP: true, text: 'L’aura de paix qui entoure le yoga constitue-t-elle aussi un facteur de silence?' },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'C’est selon moi le deuxième ingrédient qui fait perdurer une chape de plomb. Le yoga est vu comme un endroit si bienveillant par nature qu’il est d’autant plus difficile pour les personnes – des femmes en majorité – à qui il arrive des choses graves de les dénoncer. Elles se disent qu’on ne les croira pas, tant cette image unanimement positive est difficile à rompre.',
              },
              {
                isP: true,
                text: 'Enfin, il y a à mon sens un troisième ingrédient faisant perdurer les violences: l’absence totale de régulation de la discipline. Il n’y a aucun organisme international officiel qui l’encadre. Aucun contrôle de la pratique et des enseignants n’est donc à l’œuvre, et il en résulte un manque de voies de recours et de sanctions. Les victimes ne savent pas vers qui se tourner. D’ailleurs, tous les professeurs dénoncés dans mon enquête sont encore en activité.',
              },
              { isP: true, text: 'Vous épinglez un maître spirituel suisse. De quels faits est-il accusé?' },
              {
                isP: true,
                text: 'Il s’agit de viols. Plusieurs femmes m’ont rapporté leur expérience avec cet homme auréolé d’un certain charisme, mystérieux et spirituel. Il joue la proximité dans son enseignement avec ses disciples. Il prétend récuser la posture de maître, bien qu’il glisse dans son discours des anecdotes laissant penser qu’il posséderait des qualités qui dépassent le commun des mortels. Cet homme organise des retraites où il enseigne une forme de tantrisme, partout en Europe. On y pratique des massages qui se reçoivent nus ou en sous-vêtements.',
              },
              {
                isP: true,
                text: 'Selon mon enquête, il a achevé des massages prodigués à des disciples femmes par une pénétration digitale ou avec son sexe, sans le consentement de l’autre personne. Il a été confronté au gré des années par des femmes en rébellion. Elles se sont retrouvées expurgées du groupe. Outre les témoignages que j’ai pu relater dans le livre, il existe de nombreuses autres femmes racontant exactement les mêmes faits, mais qui ne sont pas encore prêtes à partager leurs récits publiquement. Les victimes pourraient se compter par dizaines. Lui conteste fermement les accusations.',
              },
              {
                isP: true,
                text: 'Dans quelle mesure cette affaire est représentative des violences systémiques que votre livre dénonce?',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Elle l’est absolument. Le maître utilise ici, comme dans les autres affaires, sa position ascendante pour exercer sur ses disciples emprise et violences. Aussi, comme très souvent, les victimes sont arrivées dans le monde du yoga dans un moment de vulnérabilité, avec l’espoir de se réparer. L’ironie tragique est que cet espace d’espoir est devenu pour elles un nouvel espace de danger. Enfin, dans cette histoire comme dans les autres, il y a toujours une justification spirituelle aux violences. Une douleur physique? On vous répond qu’un traumatisme est en train de se débloquer. On vous invite à un contact rapproché avec le maître? C’est une occasion de progresser spirituellement. Vous vous êtes «sentie violée»? C’est votre chemin, une épreuve que vous deviez traverser. Il y a tout un discours qui détourne complètement les agresseurs de leur responsabilité.',
              },
              { isLire: true, text: 'Camille Teste: «On aura beau faire tout le yoga du monde, ça ne suffira jamais»' },
              {
                isP: true,
                text: 'S’agissant des victimes: d’aucuns imaginent parfois que le piège de l’emprise est réservé à des profils de personnes naïves, un peu «bêtes», qui se font avoir… Vous notez que c’est justement l’inverse.',
              },
              {
                isP: true,
                text: 'Les femmes auxquelles j’ai parlé se sentaient parfois idiotes d’être «tombées dans le panneau». J’avais au contraire l’impression qu’elles étaient dotées d’une grande intelligence. Deux psychologues spécialistes de l’emprise m’ont confirmé que l’intelligence n’est pas un rempart contre l’emprise, et qu’elle peut même être un facteur vulnérabilisant. C’est-à-dire que quelqu’un qui a l’habitude de remettre en question ses propres jugements, de se mettre à la place des autres sera peut-être plus enclin à accepter des choses sortant de son ordinaire, à chercher la nuance, voire des justifications. J’ai tenu à consacrer un chapitre au profil de ces femmes, car non seulement elles ont été victimes de violences qui ont détruit leur vie, mais en plus, il faudrait qu’elles écopent du soupçon d’être bêtes…',
              },
              {
                isP: true,
                text: 'Votre enquête fait du bruit dans le monde du yoga. Les premières critiques à propos des violences y ayant cours, ces dernières années, n’ont pas été forcément très bien reçues. Quels retours avez-vous aujourd’hui?',
              },
              {
                isP: true,
                text: 'Il y a les critiques habituelles réservées aux violences sexuelles: un réflexe de défense du milieu concerné, et de défense des agresseurs, sans doute au nom de l’attachement très sincère qu’ont les personnes au yoga. C’est aussi dû partiellement au fait qu’il s’agit d’un business, et que nuire à l’image du yoga, c’est aussi nuire à ce marché. Mais en parallèle de cela, une armée de femmes enseignant le yoga se lèvent et soutiennent le propos défendu par le livre et s’en font l’écho. Cela me fait penser qu’une large partie du milieu était prête à recevoir ces révélations.',
              },
              {
                isLire: true,
                text: "Florence Porcel, première femme à avoir déposé plainte contre Patrick Poivre d'Arvor: «Nous avons une défiance de principe pour les victimes»",
              },
              { isP: true, text: 'Sommes-nous à l’orée d’un #MeToo yoga, jusque-là absent?' },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Il y a eu des tentatives de faire éclater la parole depuis plusieurs années. Mais je pense que le verrou tient grâce à la réputation du yoga: personne n’a envie de l’égratigner. C’est l’endroit de respiration par excellence, dans un contexte global anxiogène. De plus, la concurrence et la précarité qui font rage dans ce milieu aspiré par le capitalisme n’encouragent pas à la prise de parole. Car parler, pour celles qui enseignent, c’est prendre le risque de perdre leur travail. Je ne sais pas si on est au début d’un #MeToo, mais ce qui est sûr, c’est que la parole va finir par se libérer de manière beaucoup plus vaste.',
              },
              {
                isP: true,
                text: 'Encadrer, institutionnaliser, contrôler le yoga: serait-ce une solution pour contrer les violences?',
              },
              {
                isP: true,
                text: 'Les avis sont très partagés dans le milieu. J’estime que ce n’est pas mon rôle de donner le mien. En revanche, il me paraît évident que le vide existant est dommageable pour les victimes. Et qu’il y a un cruel manque d’information sur tout ce sur quoi nous avons échangé. Les violences ont traversé l’histoire du yoga, elles ont été présentées comme des dérives isolées, mais il ne s’agit pas de ça. Elles ne sont pas un épiphénomène. Une omerta généralisée les entoure. J’espère que mon livre contribuera à tirer les fils de ce système.',
              },
            ],
          },
          540478: {
            id: 540478,
            title:
              'TikTok solde 400 millions de dollars de poursuites aux Etats-Unis pour avoir collecté illégalement des données de mineurs',
            chapo:
              'TikTok a accepté de payer jusqu’à 400 millions de dollars pour solder des accusations de collecte illégale de données d’enfants, a annoncé vendredi la justice américaine, en pleine offensive contre les autorités aux Etats-Unis et en Europe, accusés de mal protéger les mineurs sur les réseaux sociaux.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 22 août 2026 à 10:11',
            modified: '',
            readTime: '3 min. de lecture',
            rub: 'Données personnelles',
            partner: false,
            url: 'https://www.letemps.ch/article/tiktok-solde-400-millions-de-dollars-de-poursuites-aux-etats-unis-pour-avoir-collecte-illegalement-des-donnees-de-mineurs',
            blocks: [
              {
                isP: true,
                text: 'Depuis une plainte de 2024, «TikTok a connu des changements importants dans son actionnariat, sa direction, ses procédures de conformité et ses pratiques en matière de vie privée», a déclaré le ministère de la Justice dans un communiqué, citant des mesures «destinées à renforcer les garde-fous pour les jeunes utilisateurs» et «le contrôle parental».',
              },
              {
                isLire: true,
                text: 'Accusé des pires tromperies, Meta risque-t-il de gigantesques sanctions voire un changement majeur de ses réseaux? Les clés pour comprendre',
              },
              {
                isP: true,
                text: 'Propriété du groupe chinois ByteDance au moment de la plainte, TikTok est passé en janvier sous le contrôle d’une coentreprise à majorité américaine pour éviter une interdiction votée par le Congrès, qui l’aurait coupé de ses 200 millions d’utilisateurs aux Etats-Unis. ByteDance en détient désormais un peu moins de 20%.',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Selon la plainte déposée en août 2024 par le ministère et l’autorité de protection des consommateurs (FTC), TikTok a «sciemment» laissé des millions d’enfants de moins de 13 ans créer des comptes et collecté leurs informations personnelles sans en informer leurs parents ni obtenir leur consentement. Y compris sur les comptes créés en «Kids Mode», censé leur être réservé. Ces enfants ont aussi «interagi avec des utilisateurs adultes et accédé à des contenus pour adultes», accusait le ministère. Il reprochait également à l’entreprise de ne pas avoir honoré les demandes de suppression de comptes formulées par les parents.',
              },
              {
                isLire: true,
                text: '«C’est un tournant pour tous les parents inquiets»: le géant de la tech Meta déclaré responsable de mise en danger de mineurs par un tribunal américain',
              },
              {
                isP: true,
                text: 'L’accord, qui n’emporte aucune admission de responsabilité, prévoit que TikTok verse 300 millions de dollars immédiatement. Un versement de 100 millions supplémentaires est prévu, à condition qu’un tribunal annule une ordonnance de 2019 qui encadrait ses pratiques depuis un précédent accord avec la FTC. Ce dernier avait été conclu, pour 5,7 millions de dollars, par son précurseur Musical.ly, une application rachetée par ByteDance et fusionnée dans TikTok.',
              },
              {
                isP: true,
                text: 'A lire: Tiktok visé par une enquête européenne en matière de protection des mineurs',
              },
              {
                isP: true,
                text: 'TikTok reste sous pression en Europe sur le même terrain: la Commission européenne l’a accusé fin juillet de manquer à ses obligations de protection des mineurs, faisant planer la menace d’une forte amende. Bruxelles reproche à l’application d’avoir mis en place des paramètres de confidentialité pour adolescents qui ne les protègent pas suffisamment des risques de cyberharcèlement et d’exposition à d’éventuels prédateurs.',
              },
              {
                isP: true,
                text: 'Aux Etats-Unis, TikTok est aussi concerné par le vaste contentieux national, qui englobe aussi Meta (Facebook et Instagram), Snapchat et YouTube, tous poursuivis par des familles, des collectivités scolaires et une coalition d’Etats américains qui les accusent d’avoir dégradé la santé mentale des adolescents.',
              },
              {
                isLire: true,
                text: 'Accusé d’être ultra-toxique pour les ados, TikTok fait l’objet de plaintes de plus en plus nombreuses',
              },
              {
                isP: true,
                text: 'Le ministère présente cet accord comme «l’un des plus importants jamais obtenus» dans un dossier lié à la loi COPPA (Children’s Online Privacy Protection Act), qui protège depuis 1998 les données personnelles des moins de 13 ans en ligne. Nombre de poursuites judiciaires contre les réseaux sociaux aux Etats-Unis, comme le procès en cours contre Meta à Oakland (Californie), s’appuient sur ce texte législatif. Le communiqué ne précise pas la destination des fonds. En mai, la chaîne américaine ABC News, citant des sources proches des discussions, avait rapporté que l’administration Trump envisageait d’utiliser ces 400 millions pour financer ses projets d’embellissement de Washington.',
              },
            ],
          },
          544279: {
            id: 544279,
            title: 'Après le Hamas, la Suisse s’apprête à interdire le Hezbollah',
            chapo:
              'Après le Hamas, le Hezbollah libanais devrait être interdit en Suisse. Au terme de la consultation lundi, le projet récolte le soutien des partis bourgeois. Les Vert-e-s s’y opposent clairement tandis que le PS et les Juristes démocrates de Suisse (JDS) ont des réserves.',
            authors: [{ name: 'Le Temps avec l’ATS', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 10:02',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Berne',
            partner: false,
            url: 'https://www.letemps.ch/article/apres-le-hamas-la-suisse-s-apprete-a-interdire-le-hezbollah',
            blocks: [
              {
                isP: true,
                text: 'Le projet du Conseil fédéral répond à un mandat du Parlement. Il complète la loi qui interdit déjà depuis 2024 le Hamas palestinien. Il est non seulement prévu d’interdire ces deux mouvements, mais aussi les organisations leur servant de couverture, celles qui en émanent ainsi que les organisations et groupements qui agissent sur leur ordre ou en leur nom.',
              },
              {
                isP: true,
                text: 'Les partis bourgeois soutiennent le projet. Le Centre justifie cette position par le fait que le Hezbollah a attaqué Israël aux côtés du Hamas après l’attentat terroriste du 7-Octobre 2023. Pour le Centre et le PLR, l’intégration proposée de l’interdiction du Hezbollah dans la loi sur l’interdiction du Hamas est appropriée en raison du lien étroit qui existe entre les deux organisations.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'Le Conseil fédéral veut interdire le Hamas en Suisse pendant cinq ans' },
              {
                isP: true,
                text: 'À long terme, le Centre aspire toutefois à une réglementation générale qui permette au Conseil fédéral d’interdire de manière autonome des organisations sur la base des informations fournies par les services de renseignement. Le PLR estime lui aussi que, comme dans le cas du Hamas, la Confédération doit prendre des mesures fermes pour empêcher que des représentants ou des personnes appartenant au Hezbollah puissent trouver refuge en Suisse.',
              },
              {
                isP: true,
                text: 'Pour l’UDC, cette interdiction comble une lacune importante en matière de sécurité pour la protection de la Suisse. Elle facilite la mise en place de mesures policières, renforce la sécurité juridique et améliore la coordination entre la prévention et les poursuites pénales. Elle facilite notamment les poursuites pénales en matière de propagande, de recrutement, de soutien financier et d’autres activités menées au profit de l’organisation, pour autant que les conditions prévues à l’article 260ter du Code pénal (CP) soient remplies, souligne l’UDC.',
              },
              {
                isP: true,
                text: 'L’interdiction contribue à ce que la Suisse ne puisse être utilisée ni comme refuge, ni comme plateforme de financement, de recrutement ou de soutien pour le Hezbollah et les organisations qui lui sont proches, ajoute l’UDC, tout comme l’Union démocratique fédérale (UDF). L’UDF demande toutefois que la loi soit adoptée pour une durée indéterminée, plutôt que d’être limitée jusqu’en 2035. Le Conseil fédéral devrait plutôt réexaminer périodiquement la nécessité de cette interdiction. Les Verts libéraux n’ont pas pris position.',
              },
              { isH: true, text: 'Craintes pour la marge de manœuvre de la Suisse' },
              {
                isP: true,
                text: 'Les Vert-e-s, en revanche, s’opposent à une interdiction. Ils critiquent les formulations de la loi, qu’ils jugent trop floue, ce qui donnerait aux autorités une grande marge d’appréciation et pourrait conduire à une application arbitraire. Cela est délicat au regard du principe de la légalité.',
              },
              {
                isP: true,
                text: 'De plus, le parti craint un «effet dissuasif» sur l’engagement humanitaire en faveur de la population civile. Avec cette loi, le Conseil fédéral contourne la loi sur les services de renseignement, qui exige une décision de sanctions de l’ONU pour pouvoir interdire une organisation, ce qui n’est pas le cas pour le Hezbollah.',
              },
              {
                isP: true,
                text: 'Les Juristes démocrates de Suisse (JDS) formulent des critiques de fond. Au nom de la séparation des pouvoirs, ils s’opposent à ce que le Conseil fédéral propose d’établir «une présomption légale irréfutable selon laquelle le Hezbollah serait une organisation interdite au sens de l’article 260ter du Code pénal suisse».',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'En effet, il appartient en principe aux tribunaux de déterminer si les éléments constitutifs de l’infraction sont réunis dans chaque cas particulier. Cela ne saurait être simplement «prouvé» par l’adoption d’une loi. Dans le projet de loi proposé, la notion de «soutien» est en outre extrêmement large et englobe, par exemple, même un chauffeur de taxi occasionnel.',
              },
              { isLire: true, text: 'Interdire le Hamas en Suisse: la pression sur le Conseil fédéral augmente' },
              {
                isP: true,
                text: 'Le PS s’abstient de se prononcer définitivement en faveur ou contre cette proposition. Il condamne les actes du Hezbollah, mais maintient «sa réserve de principe à l’égard des interdictions d’organisations». Une interdiction ne doit pas restreindre la marge de manœuvre de la Suisse en matière de politique étrangère. Les canaux de communication doivent rester ouverts afin de permettre l’aide humanitaire et la promotion de la paix. Le parti demande donc une disposition légale explicite qui distingue clairement les contacts à des fins humanitaires, diplomatiques et de promotion de la paix d’un soutien punissable.',
              },
              { isH: true, text: 'Le Conseil fédéral s’est laissé convaincre' },
              {
                isP: true,
                text: 'À l’origine, le Conseil fédéral s’était, lui aussi, prononcé contre le passage à une «culture de l’interdiction», d’autant plus que celle-ci risquait d’affaiblir le rôle de la Suisse en tant que médiatrice dans les conflits armés. Concernant l’interdiction du Hamas, il avait toujours souligné que celle-ci devait rester une exception. Cette mesure se justifiait par le caractère sans précédent des attentats terroristes du 7 octobre 2023.',
              },
              {
                isP: true,
                text: 'Finalement, le gouvernement fédéral a estimé que l’uniformité et la cohérence des deux interdictions étaient garanties. Étant donné que le contexte est lié à un événement spécifique – à savoir l’attaque terroriste ainsi que l’escalade qui en a résulté entre le Hezbollah et Israël –, il est judicieux d’interdire ces organisations dans la même loi. Le Parlement avait adopté l’interdiction du Hamas fin 2024. Peu après, il s’était prononcé en faveur de l’interdiction du Hezbollah, milice chiite libanaise, alliée de Téhéran.',
              },
            ],
          },
          543467: {
            id: 543467,
            title: 'Andy Burnham, des tribunes d’Everton au 10 Downing Street',
            chapo:
              'Le travailliste Andy Burnham est le premier ministre du gouvernement britannique depuis le 20 juillet 2026. Il assume être un fan de longue date de l’équipe d’Everton. Il a construit une partie de sa carrière politique en prenant la défense des familles des victimes du drame de Hillsborough, survenu en 1989 et qui tua 97 supporters de Liverpool, contre la version de la police et de l’Etat. Cette expérience lui a donné une véritable crédibilité auprès des supporters, ainsi que la conscience qu’il fallait rééquilibrer le rapport de force entre les citoyens ordinaires et le pouvoir.',
            authors: [{ name: 'Jérémy Docteur', initials: 'JD' }],
            location: '',
            published: 'Publié le 27 septembre 2026 à 09:07',
            modified: '',
            readTime: '5 min. de lecture',
            rub: 'Football',
            partner: false,
            url: 'https://www.letemps.ch/article/andy-burnham-des-tribunes-d-everton-au-10-downing-street',
            blocks: [
              {
                isP: true,
                text: 'A la veille de son invitation au Parlement européen, où il a vanté les liens de son pays avec l’Union européenne, le premier ministre canadien Mark Carney était assis mercredi 16 septembre dans les tribunes du Hill Dickinson Stadium de Liverpool. A ses côtés, écharpe bleue des Toffees sur les épaules, son homologue britannique Andy Burnham a apprécié la victoire de son équipe de cœur sur Wolverhampton (1-0) au troisième tour de la Coupe de la Ligue. Nommé à la tête du gouvernement travailliste le 20 juillet dernier, Burnham (56 ans) est un authentique fan de football, un sport qui a joué un rôle important dans sa carrière politique.',
              },
              {
                isP: true,
                text: 'Le 15 avril 2009, celui qui est alors ministre de la Culture et des Sports du gouvernement de Gordon Brown prend la parole dans le stade d’Anfield Road, où l’équipe locale du Liverpool FC commémore les vingt ans de la catastrophe d’Hillsborough, la bousculade qui a coûté la vie à 97 de ses supporters avant une demi-finale de Cup contre Nottingham Forest. Pourtant natif de la ville, Burnham est vite conspué par la foule aux cris de «Justice for the 96!» (la 97e victime ne sera reconnue qu’en 2021). «C’est un moment déterminant de sa vie, qui a façonné le responsable politique qu’il est devenu. Il a été sincèrement ébranlé», estime Adrian Goldberg, qui a notamment rencontré plusieurs fois le désormais premier ministre pour son livre Where’s the Money Gone: The Battle for the Soul of English Football («Où est passé l’argent? La bataille pour l’âme du football anglais»).',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Le 15 avril 1989, jour du drame, Andy Burnham assistait à l’autre demi-finale entre Norwich et son équipe d’Everton. «C’est un fan authentique, il assiste aux matchs en famille, pas pour se pavaner en loges. Il appartient à cette génération qui a grandi avec le sentiment d’être ciblé par la police et ignoré par des politiques ne comprenant pas les milieux populaires», soutient Niall Couper, qui dirige Football Action Network, une plateforme fédérant les associations qui utilisent le sport comme levier social. Ce militant associatif se souvient de conversations passionnées, notamment via Fair Game, un collectif prônant un football plus équitable. «On passait l’essentiel des réunions à disséquer de vieux matchs entre Everton et Wimbledon, mon club, avant de parler de ce qui était prévu.»',
              },
              {
                isP: true,
                text: 'En 2009, les fans de Liverpool ne reprochent pas à Andy Burnham d’aimer Everton (les deux clubs ont de bons rapports de voisinage) mais de représenter l’establishment. «Cet épisode l’a convaincu qu’un homme politique doit prendre des risques. On lui avait demandé de ne rien promettre: il s’est engagé à mener ce combat au nom des victimes», poursuit Adrian Goldberg. Député de Leigh (2001-2017), il a plusieurs fois tenté de relancer le dossier, en vain. Après le discours d’Anfield, Gordon Brown soutient son souhait d’ouvrir les archives, ce qui contribuera à la création du Hillsborough Independent Panel, dont le rapport de 2012 contredira nettement le récit initial.',
              },
              { isH: true, text: '«Rééquilibrer le rapport entre les citoyens et l’Etat»' },
              {
                isP: true,
                text: 'De retour à Anfield en 2014, il est applaudi. «Vous m’avez appris davantage que toute une vie en politique. Vous avez fait entendre vos voix jusqu’au cœur du pouvoir. Je savais que vous aviez raison et qu’ils avaient tort. Vous m’avez aidé à trouver le courage d’agir.» Deux ans plus tard, de nouvelles enquêtes concluent que les supporters n’étaient pas responsables et que les 96 avaient été unlawfully killed (victimes d’homicides) à la suite de défaillances policières. Devant les Communes, Andy Burnham dénonce une police «qui a fait passer sa protection avant celle des victimes» et la «collusion avec une presse complice». A ce jour, le projet de loi Hillsborough Law, ou Public Office (Accountability) Bill, qui renforcerait l’obligation de sincérité des agents publics, poursuit son parcours parlementaire.',
              },
              {
                isP: true,
                text: 'Cette bataille a renforcé sa volonté de «rééquilibrer le rapport entre les citoyens ordinaires et l’Etat», selon Adrian Goldberg. Un principe applicable au rectangle vert. Face aux inquiétudes sur la «commercialisation» excessive de la Premier League, le gouvernement de Tony Blair crée en 1997 une Football Task Force. Andy Burnham y participe, avant de présider Supporters Direct, organisation aidant les supporters à administrer un club en proie à des difficultés.',
              },
              { isLire: true, text: 'Ancien personnage le plus puissant du cyclisme, Igor Makarov raccroche le vélo' },
              {
                isP: true,
                text: 'En 2002, le «King of the North» signe une tribune dans The Guardian réclamant davantage de démocratie interne. Il défendra ensuite des modèles semblables à celui des socios du FC Barcelone: une propriété collective protégeant de décisions individuelles néfastes. «Pour lui, le football est une composante de notre patrimoine et du tissu social, donc il faut le protéger. Il soutenait toutes les initiatives visant à améliorer sa gouvernance», explique Niall Couper. Depuis longtemps, Andy Burnham réclame un régulateur indépendant du football anglais, finalement créé en 2025. «Le foot doit être économiquement viable. Il aurait d’abord probablement préféré qu’il s’autorégule, avec des instances assez fortes pour le faire, mais il est apparu que ça ne fonctionnait pas.» D’après Adrian Goldberg, Burnham suit le même principe en football et en politique: «Le marché a son utilité, mais l’Etat doit en contenir les excès les plus graves pour protéger les gens.»',
              },
              { isH: true, text: 'Une expérience sociale' },
              {
                isP: true,
                text: 'Tout au long de son parcours, Andy Burnham n’a cessé de marteler que le football pouvait avoir des bénéfices concrets pour la communauté. «Il croit sincèrement qu’il peut être une force positive et a toujours cherché à impliquer les supporters. C’est dans son ADN. Il voit ça comme une institution communautaire, avec un héritage et des traditions. C’est l’antithèse de Margaret Thatcher, qui affirmait: «There is no such thing as society!», la société n’existe pas. Pour lui, elle est centrale et cette vision sous-tend toutes ses convictions.»',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: 'Cette semaine, Andy Burnham a laissé entendre qu’il était favorable à une réintroduction de la vente d’alcool dans les stades en Angleterre, interdite pour le football depuis 1985. «Cette législation remonte à une époque où le football était très différent. Et je pense qu’il y a lieu de mettre fin à cette discrimination», a-t-il déclaré à Sky News alors qu’il était en déplacement à New York pour une conférence à l’ONU le 24 septembre. «Je ne vois pas comment il peut être juste que les supporters d’un sport soient traités différemment de ceux d’un autre.»',
              },
              { isLire: true, text: 'Granit Xhaka peut-il rester le capitaine de l’équipe de Suisse?' },
            ],
          },
          544256: {
            id: 544256,
            title: 'En Ethiopie, Abiy Ahmed reconduit au pouvoir alors que les frappes continuent au Tigré',
            chapo:
              'Le premier ministre éthiopien Abiy Ahmed a été reconduit à l’unanimité lundi à la tête du gouvernement fédéral d’Éthiopie par la chambre basse du parlement issue des législatives de juin, contrôlée à 90% par le Parti de la Prospérité (PP) qu’il a fondé et dirige.',
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 03:51',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Afrique',
            partner: false,
            url: 'https://www.letemps.ch/article/en-ethiopie-abiy-ahmed-reconduit-au-pouvoir-alors-que-les-frappes-continuent-au-tigre',
            blocks: [
              {
                isP: true,
                text: 'Sa reconduction intervient alors qu’une source humanitaire et un témoin ont fait état de frappes sur un camp de déplacés ayant fait au moins huit morts au Tigré.',
              },
              {
                isP: true,
                text: 'Après des mois de tensions, des combats ont repris fin septembre dans le nord de l’Éthiopie, opposant l’armée fédérale aux forces du Front de libération du peuple du Tigré (TPLF), qui dirigeait de fait cet État régional et défiait à nouveau son autorité. Les affrontements se déroulent dans un contexte de tensions extrêmes avec l’Érythrée voisine, accusée par Addis Abeba de soutenir le TPLF.',
              },
              { isPub: true, text: '' },
              { isH: true, text: 'L’accès à la mer Rouge, crucial pour l’Ethiopie' },
              {
                isP: true,
                text: 'Samedi, l’armée fédérale éthiopienne s’est emparée sans combats de Mekele, capitale régionale du Tigré, désertée par les dirigeants et combattants du TPLF.',
              },
              {
                isLire: true,
                text: "En Ethiopie, l'armée fédérale est entrée dans Mekele, la capitale du Tigré désertée par les autorités rebelles",
              },
              {
                isP: true,
                text: 'Deux jours plus tard la candidature d’Abiy Ahmed, présentée par le PP, a été approuvée à l’unanimité par les applaudissements des députés. Abiy Ahmed, premier ministre depuis 2018, était le seul candidat.',
              },
              {
                isP: true,
                text: 'Dans une Ethiopie fracturée par une multitude de conflits d’intensités variables, aux dynamiques diverses mais souvent liées à des revendications politico-identitaires, le premier ministre reconduit a appelé à la tribune les groupes armés à sortir «des forêts» pour «participer à des mécanismes de paix».',
              },
              {
                isP: true,
                text: 'Mais il a également réitéré la nécessité pour son pays de 130 millions d’habitants, d’un accès à la mer Rouge, dont l’a privé l’indépendance, en 1993, de l’Érythrée, ancienne colonie italienne progressivement annexée par l’Éthiopie dans les années 1950.',
              },
              { isH: true, text: '«Actes d’hostilité»' },
              {
                isP: true,
                text: 'Cette revendication réitérée par Abiy Ahmed exacerbe les tensions avec l’Érythrée qui l’accuse de lorgner son port d’Assab sur la mer Rouge. Vendredi, Addis Abeba a dénoncé des «actes d’hostilité et de belligérance d’Asmara» entraînant la rupture de relations diplomatiques rétablies seulement en 2018 après deux ans de guerre frontalière meurtrière et suivie de 18 ans de rapports glaciaux.',
              },
              {
                isP: true,
                text: '«La modernisation de l’Éthiopie ne peut réussir totalement sans accès à la mer», a martelé Abiy Ahmed aux députés, tout en répétant «être déterminé à l’obtenir par des moyens pacifiques». Il a également accusé sans les nommer «les traîtres de l’intérieur et les ennemis de l’extérieur de travailler ensemble […] à entraver le progrès» de l’Éthiopie.',
              },
              { isPub: true, text: '' },
              {
                isLire: true,
                text: 'Au Tigré, la sécheresse historique s’ajoute à la menace d’une nouvelle guerre contre Addis-Abeba',
              },
              {
                isP: true,
                text: 'Lundi, les banques, fermées depuis la reprise des hostilités, ont rouvert à Mekele, mais l’argent liquide n’était pas disponible aux guichets. Les transports publics fonctionnent, mais continuent de dépendre du carburant de contrebande, les stations-service restant fermées faute d’approvisionnement, coupé depuis plusieurs mois par le gouvernement fédéral. Quelques boutiques ont rouvert mais la majorité sont restées fermées lundi.',
              },
              {
                isP: true,
                text: 'Le conflit dans le Nord éthiopien est toutefois loin d’être terminé. Les forces fédérales ne contrôlent qu’une partie du Tigré et le TPLF a fait vœu de basculer vers la guérilla.',
              },
              { isH: true, text: 'Peu d’informations' },
              {
                isP: true,
                text: 'Des drones ont frappé durant le week-end au Tigré un camp de déplacés – tuant au moins huit personnes, selon une source humanitaire – et une localité. Dimanche matin, «huit personnes, dont un enfant, ont été tuées lors d’une frappe […] contre un centre pour déplacés» à Adi Abay, proche de la frontière érythréenne, à plus de 150 kilomètres au nord-ouest de Mekele, a déclaré à l’AFP une source humanitaire, ajoutant que six personnes avaient également été grièvement blessées. Un témoin a confirmé ce tir, faisant état de neuf morts, dont six membres d’une même famille.',
              },
              {
                isP: true,
                text: 'Des frappes éthiopiennes ont également touché durant le weekend la localité d’Adwa, à environ 100 km à vol d’oiseau au nord-ouest de Mekele, ont indiqué à l’AFP deux sources sécuritaires, sans fournir de bilan.',
              },
              {
                isP: true,
                text: 'Peu d’informations filtrent du Tigré et les récentes perturbations des réseaux de télécommunications et l’accès difficile à la région rendent leur vérification difficile. Les observateurs craignent désormais une extension du conflit hors de l’Éthiopie, particulièrement en Érythrée, qui partage une longue frontière avec le Tigré au nord.',
              },
              {
                isP: true,
                text: 'Le gouvernement fédéral et le TPLF se sont déjà affrontés entre 2020 et 2022 lors d’un conflit à grande échelle, extrêmement destructeur au Tigré. Il fut aussi l’un des plus meurtriers récemment dans le monde, faisant au moins 600 000 morts, selon l’Union africaine, estimation jugée basse par plusieurs observateurs. Un accord avait fait taire les armes fin 2022, mais plusieurs dispositions clés n’ont jamais été mises en œuvre, alimentant les tensions.',
              },
            ],
          },
          544278: {
            id: 544278,
            title:
              'A un mois des «midterms», les républicains transpirent et Donald Trump agite une possible contestation du résultat',
            chapo:
              'A moins d’un mois des élections de mi-mandat, Donald Trump promet 5000 dollars aux électeurs et refuse d’écarter l’état d’urgence, ravivant la crainte d’une contestation du scrutin. Les républicains, au plus bas dans les sondages, sont menacés de perdre leurs bastions historiques au Texas, au Kansas et en Caroline du Nord malgré des investissements massifs. Les démocrates sont en position de reprendre le Sénat et la Chambre des représentants, où ils espèrent faire élire plus de 100 femmes pour la première fois de leur histoire.',
            authors: [{ name: 'Boris Busslinger', initials: 'BB' }],
            location: '',
            published: 'Publié le 6 octobre 2026 à 09:20',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Amériques',
            partner: false,
            url: 'https://www.letemps.ch/article/a-un-mois-des-midterms-les-republicains-transpirent-et-donald-trump-agite-une-possible-contestation-du-resultat',
            blocks: [
              {
                isP: true,
                text: 'Le compte à rebours avant les «midterms» a cette fois commencé. Aux Etats-Unis, les dernières primaires se sont terminées mi-septembre, les candidats sont connus dans les 50 Etats et, là où il est déjà possible de le faire, le vote par correspondance et le vote anticipé (avant le 3 novembre) ont débuté. Chaque jour, les aspirants à un siège au Congrès participent à des débats, podcasts, émissions et tables rondes. Les électeurs sont soumis à un feu roulant de mails, SMS et communiqués leur demandant de l’argent, de se mobiliser, de «sauver le pays» (côté démocrate comme républicain). Les abords des routes sont hérissés de panneaux promotionnels. L’habituelle frénésie politique bisannuelle s’est emparée du pays. Le chaos est cependant particulièrement intense cette année, puisqu’il s’accompagne de manœuvres jamais vues auparavant de la part du président en fonction.',
              },
              { isLire: true, text: 'Tout comprendre aux élections de mi-mandat aux Etats-Unis' },
              {
                isP: true,
                text: 'Le week-end passé, Donald Trump a promis qu’il donnerait 5000 dollars à «tous les Américains adultes» si – et seulement si – les républicains gardent le contrôle du Sénat et de la Chambre des représentants. Dimanche, le locataire de la Maison-Blanche a également répété sur ses réseaux sociaux que les élections américaines étaient «corrompues». Enfin, dans une interview accordée au Time la semaine dernière, il a refusé d’exclure la possibilité de déclarer l’état d’urgence avant le 3 novembre. Au plus bas dans les sondages, les républicains tentent leur va-tout en déboursant des sommes colossales dans certains Etats pivots. Si la campagne se poursuit dans une apparente normalité, tout le monde retient son souffle en attendant de voir ce que Donald Trump, qui n’a jamais accepté le résultat des élections de 2020, fera avant et après le 3 novembre.',
              },
              { isPub: true, text: '' },
              { isLire: true, text: 'Au Texas, les élections de mi-mandat se jouent entre la mosquée et le barbecue' },
              {
                isP: true,
                text: "«Pour être honnête avec vous, depuis que nous avons organisé cette convention, les résultats de tout le monde ont baissé.» Candidat républicain au Sénat, Ken Paxton (Texas) n’a que modérément apprécié l'«aide» fournie par le président il y a quelques semaines à Dallas, révélait récemment le New York Times. Donald Trump, qui ne cesse de demander aux conservateurs américains de «prétendre qu’il est sur le bulletin de vote», ne l’entend toutefois pas de cette oreille: il y retourne ce mercredi. Cette fois-ci à San Antonio (Texas). Toujours pour «soutenir» Ken Paxton, dont la presse américaine révélait ce lundi qu’il avait admis «ne pas contrôler» sa propre campagne. Environ 600 millions de dollars ont été investis par les républicains dans l’Etat afin de conserver le siège qu’ils occupent depuis des décennies.",
              },
              {
                isLire: true,
                text: 'A la convention républicaine des élections de mi-mandat, Donald Trump promet 5000 dollars à toute la population si son parti reste au pouvoir',
              },
              {
                isP: true,
                text: 'Les rallies du président réunissent cependant toujours moins de monde. Et, face à des prix de l’essence historiquement élevés, les républicains de certains des Etats les plus «rouges» du pays semblent douter que Donald Trump puisse encore y changer grand-chose. Au Texas, envers et contre tout, James Talarico, le candidat démocrate, fait la course en tête. Au Kansas, qui n’a pas élu un sénateur démocrate depuis plus de cent ans, les deux candidats en course sont au coude-à-coude et le prétendant républicain fait ce qu’il peut pour se distancier du président. Et pour cause: centrée sur l’agriculture, l’économie de l’Etat est secouée par les prix de l’essence, l’afflux de viande importée voulue par l’administration Trump, une pénurie de main-d’œuvre due aux expulsions massives d’immigrés, les tarifs douaniers qui ont fait plonger les ventes de soja… et une sécheresse.',
              },
              { isLire: true, text: 'Montée de l’autoritarisme aux Etats-Unis: «On est dans le pétrin»' },
              {
                isP: true,
                text: 'En Caroline du Nord, le remplacement d’un sénateur républicain, Thom Tillis, par un membre de son propre parti est tellement compromis (10 points de retard) que l’un des plus importants comités de financement politique conservateur a décidé d’interrompre ses financements pour les rediriger vers d’autres Etats. Enfin, les démocrates mènent également la course à la reprise de sièges républicains au Sénat en Alaska, en Iowa et en Ohio. Or, les républicains ne disposent aujourd’hui que d’une majorité de 53 sièges contre 47. Et, avec le vice-président, J. D. Vance, qui fait pencher la balance en cas d’égalité, les conservateurs ne peuvent se permettre de perdre plus de trois sièges pour garder le contrôle de la Chambre haute.',
              },
              {
                isLire: true,
                text: '«Ils sont en mode panique»: ces candidats républicains qui prennent leurs distances avec Donald Trump avant les «midterms»',
              },
              {
                isP: true,
                text: 'Celle-ci semble désormais à portée de main pour les démocrates, qui sont aussi largement en tête dans les sondages pour reprendre la Chambre des représentants – où ils souhaitent faire élire plus de 100 femmes dans leurs rangs pour la première fois de leur histoire. Le Cook Political Report, une organisation non partisane très respectée aux Etats-Unis, estimait fin septembre que de nombreux bastions conservateurs étaient désormais envisageables pour les libéraux dans des zones rurales du Nevada ou de l’Oklahoma et que certaines circonscriptions de Floride, du Tennessee et du Texas pourraient tourner au bleu… alors même qu’elles ont récemment été redécoupées en faveur des républicains. «Les sondages sont faux. Ils ne tiennent pas compte du fait que Trump est en campagne», a déclaré Donald Trump la semaine dernière. Le président a annoncé son intention de se déplacer dans tout le pays pour soutenir des républicains qui n’en demandent pas tant. Et si cela ne devait pas fonctionner?',
              },
            ],
          },
          543748: {
            id: 543748,
            title: 'Notre graphique: voici la hausse des primes maladie, assureur par assureur',
            chapo:
              "Comme chaque année, la hausse des primes diffère largement d’un assureur à l’autre. En considérant les différentes franchises, classes d'âge, lieux de domicile et modèles d’assurance, l’Office fédéral de la santé publique (OFSP) répertorie près de 220 000 tarifs pour l’assurance de base en 2027.",
            authors: [{ name: 'Duc-Quang Nguyen', initials: 'DQ' }],
            location: '',
            published: 'Publié le 29 septembre 2026 à 20:17',
            modified: '',
            readTime: '2 min. de lecture',
            rub: 'Suisse',
            partner: false,
            url: 'https://www.letemps.ch/article/notre-graphique-voici-la-hausse-des-primes-maladie-assureur-par-assureur',
            blocks: [
              {
                isP: true,
                text: "Pour s’y retrouver dans cette jungle, le graphique ci-dessus montre la hausse moyenne des primes des adultes par assureur. Selon nos calculs, elle varie du simple au triple parmi les principales caisses, et CSS, l’un des deux géants du secteur avec Helsana, figure en tête. Une moyenne nationale à manier avec prudence, la hausse effective pouvant largement différer selon la franchise, le modèle d'assurance ou le lieu de domicile.",
              },
              {
                isP: true,
                text: "Dans le graphique en tête d'article, la sélection d’un canton affiche, pour chaque assureur, la prime mensuelle en francs de 2026 et celle de 2027, pour un adulte avec une franchise de 300 francs et le modèle standard. Les primes y sont détaillées région par région, car dans plusieurs cantons elles dépendent aussi de la commune de domicile, comme le montre la carte ci-dessous.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Partout en Suisse romande, l'écart entre la caisse la plus chère et la moins chère dépasse la hausse de l'assureur qui augmente le plus. De quoi relativiser l'annonce: pour les assurés de la plupart des caisses, changer d'assureur d’ici à la fin novembre suffirait à effacer la hausse.",
              },
              {
                isP: true,
                text: "Reste que chaque situation est particulière. Avant de résilier, mieux vaut calculer sa propre prime, selon sa commune, sa franchise et son modèle, à l’aide d'un comparateur comme celui de la Confédération, l’assurance de base offrant les mêmes prestations d’une caisse à l’autre.",
              },
              {
                isLire: true,
                text: 'En graphiques – Avec une hausse de 5% en 2027, la prime maladie moyenne dépasse les 400 francs',
              },
            ],
          },
          544142: {
            id: 544142,
            title: "Un sommet en amont de la COP31 aux Fidji pour attirer l'attention internationale sur le Pacifique",
            chapo:
              "Les dirigeants du Pacifique comptent attirer l'attention du monde entier sur la réalité vécue en première ligne face au réchauffement climatique, lors d'une réunion préparatoire à la COP31 qui s'est ouverte lundi aux Fidji. L'archipel appelle notamment les pays développés à soutenir une «transition juste» vers les énergies renouvelables en aidant les Etats les plus exposés aux conséquences du changement climatique.",
            authors: [{ name: 'Le Temps avec l’AFP', initials: 'LT' }],
            location: '',
            published: 'Publié le 5 octobre 2026 à 05:26',
            modified: '',
            readTime: '4 min. de lecture',
            rub: 'Sciences',
            partner: false,
            url: 'https://www.letemps.ch/article/un-sommet-en-amont-de-la-cop31-pour-attirer-l-attention-internationale-sur-le-pacifique',
            blocks: [
              {
                isP: true,
                text: "Ministres, négociateurs et une poignée de dirigeants mondiaux sont réunis jusqu'à jeudi dans la ville de Nadi pour cette pré-COP visant à faire avancer les négociations climatiques. Ces discussions doivent préparer le terrain pour la COP31, grande conférence mondiale sur le climat sous l'égide de l'ONU qui doit se tenir en novembre à Antalya, en Turquie.",
              },
              {
                isP: true,
                text: 'A lire: L’Australie cède la COP31 à la Turquie mais veut en mener les négociations ### Un déficit de financement',
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "La ministre fidjienne du Climat Lynda Tabuya, qui s'adressait à des journalistes à Nadi, a réclamé des «engagements de la part de nos pays développés en matière de réduction des émissions de gaz à effet de serre» et dit vouloir «une transition juste pour sortir des combustibles fossiles».",
              },
              {
                isP: true,
                text: "«Notre premier ministre transmettra cette semaine trois messages clairs aux dirigeants: maintenir l'objectif de 1,5°C à portée de main, faire en sorte que les financements parviennent aux communautés qui en ont besoin et accorder à l'océan la place qui lui revient dans le régime climatique», a ajouté Lynda Tabuya, lors de la cérémonie d'ouverture.",
              },
              {
                isP: true,
                text: "Le niveau de la mer s'élève à un rythme record, sous l'effet du réchauffement des océans et de la fonte des glaciers, selon un rapport du Secrétariat général de l'ONU publié en août. Cela pourrait contraindre 1,2 milliard de personnes dans le monde à être déplacées d'ici 2050, les pays insulaires étant confrontés à une élévation du niveau de la mer deux fois supérieure à la moyenne mondiale.",
              },
              {
                isP: true,
                text: "Le rapport pointe aussi un déficit de financement: les pays en développement, qui auraient besoin de 310 à 365 milliards de dollars (257 à 303,2 milliards de francs suisses) pour s'adapter, ne disposaient que de 26 milliards de dollars (21,6 milliards de francs suisses) à ce titre en 2023.",
              },
              {
                isLire: true,
                text: 'La finance durable sort de l’ornière: les investisseurs misent sur la rentabilité de la transition climatique',
              },
              {
                isP: true,
                text: "Les dirigeants régionaux, menés par l'Australie, ont présenté la pré-COP comme une occasion d'attirer l'attention du monde entier sur le Pacifique. Chris Bowen, ministre australien chargé du climat et président des négociations de la COP31, a souligné que les discussions porteraient sur «la collecte, la valorisation et la mise en oeuvre des connaissances de ceux qui sont en première ligne face au changement climatique, à la pointe de la lutte».",
              },
              {
                isP: true,
                text: "Le chef de l'ONU Climat, Simon Stiell, a également mis en avant dans un discours lundi l'impact des vagues de chaleur sur les grossesses. «Les vagues de chaleur extrême liées au changement climatique pendant la grossesse sont de plus en plus souvent associées à des naissances prématurées, à des mort-nés, à un faible poids à la naissance et à des complications maternelles», a-t-il relevé.",
              },
              { isPub: true, text: '' },
              {
                isP: true,
                text: "Moins d'une douzaine de dirigeants mondiaux ont cependant publiquement confirmé leur présence. Et dans les rues de Nadi, la plupart des habitants semblent largement ignorer qu'un sommet mondial s'y tient. L'Australie a indiqué en septembre que 4000 personnes de 60 pays participeraient. Parmi les participants, figurera le ministre des Affaires étrangères du Népal, Shisir Khanal, dont le pays est encore sous le choc après la crue dévastatrice survenue dans l'Himalaya le 26 août.",
              },
              { isH: true, text: 'La montée du niveau de la mer, «une réalité du présent»' },
              {
                isP: true,
                text: 'Au programme des principaux délégués, une journée est prévue à Tuvalu, petit Etat insulaire qui prépare des plans de déplacement de sa population face à la montée des eaux. Deux des neuf atolls coralliens du pays sont déjà en grande partie submergés.',
              },
              {
                isP: true,
                text: "«La montée du niveau de la mer n'est pas une menace future, c'est une réalité du présent», a souligné à l'ONU la semaine dernière le premier ministre du pays, Feleti Teo.",
              },
              {
                isLire: true,
                text: 'Le chef de l’ONU lance un «SOS mondial» sur la montée des eaux dans le Pacifique',
              },
              {
                isP: true,
                text: "L'Australie, chef de file des négociations climatiques, est taxée d'hypocrisie et accusée de «double langage» par les militants écologistes, en tant que producteur majeur de gaz et charbon, des énergies fossiles qui contribuent au réchauffement. «Le Pacifique ne doit pas devenir une zone sacrifiée pour les grands pollueurs et les entreprises de combustibles fossiles», a déclaré Shiva Gounden, de Greenpeace.",
              },
            ],
          },
        },
        k: {
          resterpartirakievsouslesfrappesrussesuneatmospheredeguerrepermanente: 544262,
          lavulnerabilitedelexclavedekaliningradestdevenueunargumentpolitiquepourmoscou: 544274,
          elodieemerylesviolencesonttraverselhistoireduyogaautourdellescestlomertageneralisee: 544281,
          aunmoisdesmidtermslesrepublicainstranspirentetdonaldtrumpagiteunepossiblecontestationduresultat: 544278,
          donaldtrumpapprouveunemiseamortparpelotondexecution: 544257,
          enethiopieabiyahmedreconduitaupouvoiralorsquelesfrappescontinuentautigre: 544256,
          auxelectionsquebecoisescelundilesindependantistessontdonnesfavoris: 544171,
          frappeeparunecrisedulogementsansprecedentleuropeserebellecontreseselites: 544239,
          droitdusoloudroitdusangenfranceetsuisseletrangerdissousouletrangerdurableundebatpolitiquefausseenpleinecampagnepresidentielle: 544153,
          apreslehamaslasuissesappreteainterdirelehezbollah: 544279,
          leconseilfederalveutreleverlatvade04pointpourfinancerla13erenteavs: 544188,
          unelanguenationaledesleprimairelesdivisionssetalentaugrandjour: 544155,
          lesmaconsvaudoisobtiennentdavantagedevacancespourlesapprentisetunemeilleureprotectionfaceauxconditionsmeteorologiques: 544176,
          danslesrangsdeludcmarceldettlingetsylvainfreymondrenoncentasuccederaguyparmelinquiseditfavorableaunefemmepoursasuccession: 544135,
          donaldtrumpautorisetouslesamericainsaacheterdudieseldetaxe: 544258,
          legeantfrancaisdesequipementselectriquesschneiderelectricannonceunrachatrecordetseffondreenbourse: 544210,
          letourismesuisseveutfairedelautomneunenouvellesaisonforte: 544229,
          chaleursestivalesconstruisonsnousapartirdenormesdejadepassees: 544156,
          tamediasupprimeencore34postesdanssesredactions: 544174,
          leprixnobeldemedecinecouronnekarldeisserothpeterhegemannetgeorgnagelpionniersdeloptogenetique: 544163,
          unsommetenamontdelacop31auxfidjipourattirerlattentioninternationalesurlepacifique: 544142,
          afribourgleconfortthermiquedespietonsaucurduneetudescientifique: 543895,
          lesperancedeviemondialeretrouvesonniveaudavantcovidmaislesanneesenbonnesantestagnent: 543975,
          datacentersdanslespacelaphysiquenesyopposepasmaisleurtailleetleursconsequencesposentquestion: 544114,
          lapopaboutportantdeleilalabernoiseauxmillionsdestreams: 544288,
          lecrivainbritanniquejeffreyarcherestdecede: 544254,
          ageneveonapprendcommentlesanimauxcesetresmalinspuissantsetcreatifsnousdepassententout: 544251,
          klodinerboulartdebrouillerlesfrontieresduvivant: 544260,
          avecterresminusculescatarinagomessigneunpremierromanquiinterrogecequelesgenerationsprecedentesnoustransmettent: 544249,
          mortviolentedunejeunecyclistelafolieroutierejugeeageneve: 544224,
          lasurduparraindelamafiacalabraisendranghetacontestedesaccusationsdeblanchimentdargent: 544231,
          ensuisseromandenotreselectiondesspectaclesdetheatredecirqueetdhumourquienchanterontlautomne: 544070,
          lestonieaccuselesservicessecretsrussesdetrederrierelincendieduneusinededrones: 543714,
          alasourcedespectaculairespenuriesencrimeelutilisationtactiquedesdronesparlukraine: 543221,
          amoratfribourgunmondequicourt: 544121,
          rajeunierenforceeregenereelanatiapleinementprofitedesonsejourdanslaliguebdesnations: 544119,
          dansladouleurlequipedesuissebatlaslovenieetpoursuitsonsansfaute: 544093,
          lesponsoringclassiquenesuffitpluslesstarsdusportveulentsimpliquerdanslesaffaires: 544101,
          auxchampionnatsdeuropedecyclismeunpelotonsanstadejpogacaretsansoreillettes: 544087,
          permisetseniorslesmethodesdevaluationdelaconduiteapres75ansdeplusenpluscontestees: 544125,
          lecalvairededeuxtiersdessuissesen20anslesloyersontaugmentede32: 544148,
          notregraphiquevoicilahaussedesprimesmaladieassureurparassureur: 543748,
          lesinegalitesextremesresultentdechoixpolitiquesetilestpossibledyremedier: 544170,
          livrergeneveetlausannepouravoirlapaixcequecederdesterritoiressignifieraitpourlukraine: 544261,
          incertitudeconfianceetcooperationpourquoicertainessocietesresistentellesmieuxauxchocs: 544225,
          demivolleringsacreechampionnedumondemarlenreusserquatriemedeuxcyclistespresqueparfaites: 543456,
          apreslespolemiqueslesuccestrestranquilledelequipedesuisseenmacedoinedunord: 543458,
          andyburnhamdestribunesdevertonau10downingstreet: 543467,
          unsuccesquiemancipelequipedesuissedelaffairexhaka: 543473,
          lesmodelesdiamoinschersbousculentopenaietanthropic: 543565,
          pressionsfinancieresetconcurrencelesmotivationsdesgeantsdeliaderrierelediscoursalarmiste: 542412,
          tiktoksolde400millionsdedollarsdepoursuitesauxetatsunispouravoircollecteillegalementdesdonneesdemineurs: 540478,
          cetteetrangeimpressionquetoutserepete: 544284,
          decryptagelesentreesenboursedesgeantsdeliavontellescoutercherauxpetitsporteurs: 531252,
          liabouleverselesmarchescommentconstruireunportefeuillereellementdiversifie: 549768,
          permisetseniorsalorsquelapopulationvieillitlesmethodesdevaluationdelaconduiteapres75anssontdeplusenpluscontestees: 544125,
          decryptagelesentreesenboursedesgeantsdeliavontnouscoutercher: 531252,
          enroutepourlundeshautsplateauxlesplusimpressionnantsdesuisse: 548994,
          bateauxsolairesvignoblesetchateaudechillonuneescapadeaurythmetranquilleatraversquatreregionslacustres: 548015,
          programmetgvlyriabusinesspourlesdeplacementsprofessionnelsaparis: 548282,
        },
      });
    const id = D.k[VideoPrototype.realKey(title)];
    return id ? D.a[id] : null;
  }
  // Article réel (Le Temps, 8.12.2026) utilisé pour tester les « Voir aussi » vidéo.
  elecArticle() {
    const { IMG } = this.d();
    const P = (text) => ({ isP: true, text });
    const H = (text) => ({ isH: true, text });
    const PUB = { isPub: true, text: '' };
    const LIRE = (text) => ({ isLire: true, text });
    const VOIR = (k) => ({ isVoir: true, text: '', vk: k });
    return {
      key: 'elec',
      title: 'Bilatérales III: l’accord sur l’électricité avec l’Union européenne est-il déjà condamné?',
      img: 'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
      shots: [
        'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
        'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
        'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
      ],
      fx: 'lt-fx-still',
      teaser: [
        'media/2582ae0245d30581c7e77c791e9dbc9d.jpg',
        'media/83c7f5e9d07968dce4eebbd15ee127b4.jpg',
        'media/caac85f88a3b44a7598499b6c9a8c7cd.jpg',
      ],
      dur: '0:20',
      rub: 'Suisse',
      caption:
        'Le conseiller fédéral Albert Rösti a défendu sans succès l’accord sur l’électricité, lundi soir au Conseil des Etats. Ici, en pleine discussion avec le centriste grison Stefan Engler. — © ALESSANDRO DELLA VALLE / keystone-sda.ch',
      chapo:
        'Coup de tonnerre sous la Coupole: le Conseil des Etats a rejeté de justesse lundi soir l’accord sur l’électricité avec Bruxelles. Pris en étau entre la défense de l’hydroélectricité des cantons alpins et le refus de la libéralisation à gauche, le texte en sort fragilisé avant le traitement au National',
      authors: [{ name: 'Yan Pauchard', initials: 'YP' }],
      location: 'Berne',
      published: 'Publié le 8 décembre 2026 à 20:12',
      modified: 'Modifié le 9 décembre 2026 à 10:40',
      readTime: '3 min. de lecture',
      blocks: [
        P(
          'La Suisse est au cœur du réseau électrique européen, avec 41 lignes transfrontalières, mais elle pourrait bien rester à l’écart de ses mécanismes de coordination. Lundi tard dans la soirée, après plus de six heures de débat, le Conseil des Etats a rejeté de justesse l’accord sur l’électricité avec l’Union européenne (UE), par 21 voix contre 19, et 5 abstentions. Sous la Coupole fédérale, le vote provoque une véritable secousse, même s’il n’est pas totalement une surprise. Pour les partisans des bilatérales III, la défaite est douloureuse. Dorénavant traité par le Conseil national, cet accord semble plus menacé que jamais.',
        ),
        PUB,
        P(
          'Fruit d’une longue négociation entamée en 2006 à la demande de la Suisse, le texte doit permettre d’intégrer le marché européen de l’électricité afin de sécuriser l’approvisionnement hivernal. Il fait aujourd’hui partie des trois accords de développement qui accompagnent l’accord de stabilisation, véritable cœur des bilatérales III. Mais ce volet a toujours été le plus contesté. A l’opposition intrinsèque de l’UDC, qui y voit une nouvelle perte de souveraineté, s’ajoute celle d’une partie de la gauche, qui refuse l’ouverture du marché de l’électricité allant de pair avec le traité.',
        ),
        P(
          'Pour le sénateur socialiste Pierre-Yves Maillard, c’est un combat «historique», lui qui était le fer de lance de la victoire de la gauche en 2002 contre la libéralisation du marché de l’électricité. «Je ne comprends pas que le Conseil fédéral se soit entêté à vouloir entrer dans cette fiction de marché libre. Après la libéralisation de leur marché, l’Allemagne, l’Autriche et la France ont vu leurs tarifs exploser. Ils sont restés beaucoup plus stables en Suisse.» Au vu des oppositions, Pierre-Yves Maillard espère que le parlement confirme ses choix passés et renonce à cette libéralisation.',
        ),
        LIRE(
          'Laurent Favre, conseiller d’Etat neuchâtelois: «Sans accord avec l’Europe, la Suisse reste fragile pour son approvisionnement en électricité»',
        ),
        H('Garanties jugées insuffisantes'),
        P(
          'Lors du débat aux Etats, un autre front s’est confirmé avec la levée de boucliers des cantons alpins, inquiets pour leurs installations hydrauliques. Le centriste valaisan Beat Rieder ne croit en effet pas aux garanties présentées par l’UE. «On nous assure par e-mail ou dans des interviews que nos concessions et redevances sont protégées, mais dans le traité, chaque exception reste soumise au droit européen», tranche le sénateur. Son opposition est également plus fondamentale. «Nos ancêtres ont bâti des barrages au prix de paysages et de villages engloutis pour produire de l’électricité et garantir l’approvisionnement de la Suisse, et aujourd’hui nous voulons céder toute notre compétence législative à Bruxelles, appuie-t-il. On nous laisse formellement la propriété des barrages, mais on nous dicte les règles selon lesquelles nous avons le droit de les utiliser.»',
        ),
        PUB,
        P(
          'Du côté des partisans de l’accord, on accuse le coup. Si elle reconnaît que «la contrepartie de l’intégration de la Suisse au marché intérieur de l’électricité n’est pas une pilule facile à avaler», la socialiste jurassienne Mathilde Crevoisier Crelier appelle néanmoins à réaliser une pesée d’intérêts. «En l’absence d’un accord, nous prenons le chemin d’une autarcie, qui ne peut que s’accompagner de coûts faramineux pour de nouvelles centrales à gaz de réserve – le parlement traitera d’un crédit de 2 milliards de francs à cet effet – ainsi que la prolongation et la construction de nouvelles centrales nucléaires, alors même que nous devrions prendre congé de cette énergie», relève la sénatrice.',
        ),
        VOIR('nuc26'),
        H('Enjeu du référendum'),
        P(
          '«Quelle est l’alternative si nous finissons par rejeter l’accord?» se demande encore la centriste Isabelle Chassot. «Je n’en ai pas entendu de la part des opposants, poursuit la Fribourgeoise. Certains estiment qu’un accord purement technique et non pas institutionnel est envisageable, alors que l’UE a d’ores et déjà exclu cette option.» Ce qui inquiète particulièrement l’élue, c’est la décision du Conseil des Etats d’imposer un vote à la double majorité du peuple et des cantons sur ce volet électricité des bilatérales III, ce qui n’est pas prévu par la Constitution. «Je défends le fédéralisme, mais cela ne doit pas se faire au détriment de l’équilibre institutionnel. On ne peut pas changer le type de référendum en fonction du résultat que l’on espère», regrette-t-elle. A Berne, tout le monde en est conscient: une confirmation par le Conseil national de la double majorité pour l’accord électricité signerait certainement son échec dans les urnes.',
        ),
        VOIR('ue21'),
      ],
    };
  }
  openLong(id, from) {
    this.go({ screen: 'long', longId: id, longFrom: from || 'home' });
  }
  watched() {
    clearTimeout(this.adT);
    this.vidCount = (this.vidCount || 0) + 1;
    if (this.vidCount % 3 !== 0) return;
    const scr = this.state.screen,
      idx = this.state.idx,
      cat = this.state.cat;
    this.adT = setTimeout(() => {
      const st = this.state;
      if (st.screen !== scr || st.idx !== idx || st.cat !== cat || (scr !== 'reader' && scr !== 'horiz')) return;
      this.setState({ adShow: { kind: scr === 'horiz' ? 'video' : 'short', left: 5, n: this.vidCount / 3 } });
    }, 5000);
  }
  step(d) {
    {
      const a = this.state.adShow;
      if (
        a &&
        a.left > 0 &&
        ((a.kind === 'short' && this.state.screen === 'reader') ||
          (a.kind === 'video' && this.state.screen === 'horiz'))
      )
        return;
    }
    const { CATS } = this.d();
    const cat = CATS.find((c) => c.id === this.state.cat) || CATS[0];
    const n = cat.items.length + (this.state.lead != null ? 1 : 0);
    const k = Math.max(0, Math.min(n - 1, this.state.idx + d));
    if (k !== this.state.idx) {
      const L0 =
        this.state.lead === -1 && this.state.leadItem
          ? [this.state.leadItem]
          : this.state.lead != null && this.state.lead >= 0
            ? [this.d().VIDEOS[this.state.lead]]
            : [];
      const it = L0.concat(cat.items)[k];
      const toShort = this.curDev() !== 'desktop' && this.state.screen === 'horiz' && it && !!it.clipV;
      const desk = this.curDev() === 'desktop';
      const deskShort = desk && this.state.screen === 'horiz' && it && !!it.clipV && !it.clipH;
      const deskNormal = this.state.screen === 'reader' && it && !!it.clipH && !it.clipV;
      const ph = this.curDev() === 'phone';
      this.setState(
        Object.assign(
          { hzDir: d > 0 ? 'up' : 'dn', idx: k, adShow: null },
          toShort || deskShort
            ? { screen: 'reader', rBack: false, hzIn: false }
            : deskNormal
              ? { screen: 'horiz', hzIn: false, hzCtrl: false }
              : {},
        ),
        () => {
          this.watched();
          this.syncOrientFormat();
          this.deskDefaultFormat();
        },
      );
    }
  }

  renderVals() {
    const { IMG, VIDEOS, LONGS, CAR, fmtT, PAGE, CATS } = this.d();
    const s = this.state;
    if (!CATS[0].allItems) CATS[0].allItems = CATS[0].items;
    CATS[0].items = s.testMode && s.hideNew ? CATS[0].allItems.slice(s.hideNew) : CATS[0].allItems;
    const isLong = s.screen === 'long';
    const isHoriz = s.screen === 'horiz';
    const land = !!s.landscape;
    const DEV = this.curDev() || 'phone';
    const isTab = DEV === 'tablet',
      isDesk = DEV === 'desktop',
      wide = DEV !== 'phone';
    const fw = isDesk ? 1440 : isTab ? (land ? 1180 : 820) : land ? 852 : 393;
    const fh = isDesk ? 860 : isTab ? (land ? 820 : 1180) : land ? 393 : 852;
    const rdWide = isDesk || (isTab && land);
    const colW = isDesk ? Math.round(((s.fs ? fh + 40 : 540) * 9) / 16) : Math.round((fh * 9) / 16);
    const hzLand = s.landscape || isDesk;
    const navShown = s.screen === 'catalog';
    const stopAnd = (fn) => (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      fn();
    };

    const menuDefs = [
      ['Home', 'home', () => this.go({ screen: 'home', active: 'une' })],
      ['Vidéo', 'video', () => this.openVideoPage()],
      [
        'Push',
        'push',
        () =>
          this.curDev() === 'desktop'
            ? this.go({ screen: 'home', deskPush: Date.now(), searching: false })
            : this.go({ screen: 'push', pushOS: 'ios', pushExp: false }),
      ],
      ['Revue du matin / du soir', 'revue', () => this.openRevue()],
      ['Mode test (usager)', 'test', () => this.enterTest()],
    ];
    const VSCR = ['reader', 'horiz', 'long', 'mosaic', 'catalog', 'videos'];
    const cur =
      this.curDev() === 'desktop' && s.deskPush && s.screen === 'home'
        ? 'push'
        : s.screen === 'revue'
          ? 'revue'
          : VSCR.indexOf(s.screen) >= 0
            ? 'video'
            : s.screen === 'push' && s.pushOS === 'android'
              ? 'pushA'
              : s.screen;
    this.menuFns = {};
    menuDefs.forEach(([l, k, fn]) => {
      this.menuFns[k] = fn;
    });
    this.menuFns.mosaic = () => this.openMosaic();
    this.menuFns.reader = () => this.openReader(0, false);
    this.menuFns.horiz = () => {
      this.setState({ cat: 'latest' });
      this.openReader(0, false, 'page');
      this.setState({ screen: 'horiz' });
    };
    this.menuFns.long = () => this.openLong('glacier', 'home');
    this.menuFns.revue = () => this.openRevue();
    const onVideoPage = cur === 'video';
    const protoMenu = menuDefs.map(([label, key, fn]) => ({
      label,
      cur: cur === key ? 'page' : 'false',
      style:
        'height: 32px; padding: 0 12px; border-radius: 9999px; display: flex; align-items: center; font-size: var(--text-sm-font-size); text-decoration: none; font-family: var(--font-sans); ' +
        (cur === key
          ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
          : 'background: transparent; color: var(--content-base-enable); font-weight: 500;'),
      go: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        fn();
      },
    }));
    const menu = menuDefs.map(([label, key, fn]) => ({
      label,
      go: fn,
      on: cur === key,
      style:
        'height: 36px; padding: 0 12px; border: 0; border-radius: 9999px; text-align: left; font-family: var(--font-sans); font-size: var(--text-sm-font-size); cursor: pointer; ' +
        (cur === key
          ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
          : 'background: transparent; color: var(--content-base-enable); font-weight: 500;'),
    }));

    const uneOn = s.screen === 'home' && s.active === 'une';
    const carItems = CAR.map((vi, k) => ({
      title: VIDEOS[vi].title,
      dur: VIDEOS[vi].dur,
      img: VIDEOS[vi].img,
      aria: 'Regarder la vidéo : ' + VIDEOS[vi].title,
      playing: s.active === 'car' && s.car === k,
      open: () => this.openReader(vi, false),
    }));

    const CAT = CATS.find((c) => c.id === s.cat) || CATS[0];
    const LIST = (
      s.lead === -1 && s.leadItem ? [s.leadItem] : s.lead != null && s.lead >= 0 ? [VIDEOS[s.lead]] : []
    ).concat(CAT.items);
    const adR = !!(s.adShow && s.adShow.kind === 'short' && s.screen === 'reader');
    const slides = LIST.map((v, i) => {
      const L = v.long ? LONGS[v.long] : null;
      return {
        active: i === s.idx,
        wide: false,
        sprite: false,
        sx: v.sx || '0%',
        sy: v.sy || '0%',
        tall: true,
        sponsor: v.sponsor || '',
        hasSponsor: !!v.sponsor,
        img: v.vimg || VideoPrototype.fixSrc(v.img) || v.img,
        rub: v.rub,
        fmt: v.fmt,
        dur: v.dur,
        title: v.title,
        kb: i === s.idx ? 'lt-kb' : '',
        isGta: !!(v.clipV || v.clipH || (L && L.clip)),
        clipV: v.clipV || v.clipH || (L && L.clip) || '',
        clipFit: v.clipV ? 'cover' : 'contain',
        onStr: i === s.idx && !adR ? '1' : '0',
        subOn: i === s.idx && v.subs.length > 0 && !adR,
        subIn: i === s.idx && v.subs.length > 0 && !adR && !rdWide,
        adOn: i === s.idx && adR,
        sub: v.subs.length ? v.subs[s.tick % v.subs.length] : '',
        hasLong: !!L,
        longTitle: L ? L.title : '',
        longDur: L ? L.dur.toLowerCase() : '',
        hasArt: VideoPrototype.hasArt(v),
        openLong: () => this.openLong(v.long, 'reader'),
        readArt: (() => {
          const im = VideoPrototype.fixSrc(v.himg || v.thumb || v.img) || v.himg || v.thumb || v.img;
          return () => this.openArticle({ title: v.title, img: im, dur: v.dur, shots: [im, im, im], fx: 'lt-fx-none' });
        })(),
        openHoriz: () => {
          this.state.hzCtrl = false;
          this.state.hzDir = null;
          this.state.hzIn = false;
          this.setState({ screen: 'horiz', idx: i, adShow: null }, () => this.watched());
        },
        horizDur: v.dur || '',
        hasHoriz: !!v.clipH === !!v.clipV && (!v.sameLen || this.curDev() === 'desktop'),
        horizLabel: v.sameLen ? 'Voir en horizontal' : 'Voir la version longue',
        label:
          (v.rub && v.rub !== 'VIDÉO' ? v.rub + ' · ' : '') +
          (v.clipH && !v.clipV ? 'VIDÉO · ' + (v.dur || '') : 'COURT · ' + (v.sdur || v.dur || '')),
      };
    });
    const HC = LIST[s.idx] || LIST[0];
    const hzSecs = (() => {
      const p = String(HC.dur || '3:00')
        .split(':')
        .map(Number);
      return p.length === 2 ? p[0] * 60 + p[1] : 180;
    })();
    const hzEl = Math.min(hzSecs, 8 + s.tick * 2);
    const HL = HC.long ? LONGS[HC.long] : null;
    const hz = {
      title: HC.title,
      rub: HC.rub || 'VIDÉO',
      total: fmtT(hzSecs),
      elapsed: fmtT(hzEl),
      pct: ((hzEl / hzSecs) * 100).toFixed(1) + '%',
      isGta: !!(HC.clipH || (HL && HL.clip)),
      clipH: HC.clipH || (HL && HL.clip) || '',
      isSprite: !(HC.clipH || (HL && HL.clip)) && !HC.himg && !!HC.sprite,
      isImg: !(HC.clipH || (HL && HL.clip)) && (!!HC.himg || !HC.sprite),
      img:
        HC.himg ||
        (HC.sprite
          ? HC.img
          : HC.wide && !HC.vimg
            ? VideoPrototype.fixSrc(HC.img) || HC.img
            : HC.vimg || VideoPrototype.fixSrc(HC.img) || HC.img),
      sx: HC.sx || '0%',
      sy: HC.sy || '0%',
      hasSub: !!(HC.subs && HC.subs.length) && !(s.adShow && s.adShow.kind === 'video' && s.screen === 'horiz'),
      sub: HC.subs && HC.subs.length ? HC.subs[s.tick % HC.subs.length] : '',
      hasLong: !!HL,
      hasArt: VideoPrototype.hasArt(HC),
      openLong: () => this.openLong(HC.long, 'horiz'),
      readArt: (() => {
        const im = VideoPrototype.fixSrc(HC.himg || HC.thumb || HC.img) || HC.himg || HC.thumb || HC.img;
        return () => this.openArticle({ title: HC.title, img: im, dur: HC.dur, shots: [im, im, im], fx: 'lt-fx-none' });
      })(),
      hasShort: !!(HC && (HC.clipV || !HC.clipH) && (!HC.sameLen || this.curDev() === 'desktop')),
      shortLabel: HC && HC.sameLen ? 'Voir en vertical' : 'Voir la version courte',
      shortDur: (HC && (HC.sdur || HC.dur)) || fmtT(20 + (hzSecs % 40)).replace(/^0(?=\d:)/, ''),
    };
    const segs = VIDEOS.map((v, i) => ({
      cls: i === s.idx ? 'lt-prog' : '',
      w: i < s.idx ? '100%' : i === s.idx ? '0%' : '0%',
    }));

    const L = LONGS[s.longId];
    const toS = (t) => {
      const p = String(t).split(':').map(Number);
      return p[0] * 60 + (p[1] || 0);
    };
    const sk = s.longSeek && s.longSeek.id === s.longId ? s.longSeek : null;
    const el = Math.min(L.secs, sk ? sk.at + (s.tick - sk.t0) * 2 : 252 + s.tick * 2);
    const chS = L.chapters.map((c) => toS(c.t));
    const curCh = chS.reduce((a, t, i) => (el >= t ? i : a), 0);
    const longChaps = L.chapters.map((c, i) => {
      const a = chS[i],
        b = i + 1 < chS.length ? chS[i + 1] : L.secs;
      const on = i === curCh;
      return {
        t: c.t,
        label: c.label,
        on: on ? 'true' : 'false',
        icon: on ? 'Pause' : 'Play',
        aria: 'Aller au chapitre ' + (i + 1) + ' : ' + c.label + ' (' + c.t + ')',
        go: () => this.setState({ longSeek: { id: s.longId, at: a, t0: this.state.tick } }),
        grow: String(Math.max(1, b - a)),
        fill: Math.max(0, Math.min(100, ((el - a) / Math.max(1, b - a)) * 100)).toFixed(1) + '%',
        weight: on ? '600' : '400',
        col: on ? 'var(--content-base-enable)' : 'var(--content-secondary-enable)',
        mark: on ? 'var(--background-primary-enable)' : 'transparent',
        bgD: on ? 'color-mix(in srgb, var(--content-static-light) 10%, transparent)' : 'transparent',
      };
    });

    const sec = (name, hint, w, h, items) => ({ name, hint, w, h, items });
    const vItem = (i) => ({
      title: VIDEOS[i].title,
      dur: VIDEOS[i].dur,
      img: VIDEOS[i].img,
      open: () => this.openReader(i, true),
    });
    const lItem = (id) => ({
      title: LONGS[id].title,
      dur: LONGS[id].total.replace(':00', ' min'),
      img: LONGS[id].img,
      open: () => this.openLong(id, 'catalog'),
    });
    const catalog = [
      sec('Courts', 'Moins de 90 secondes', 132, 234, [vItem(0), vItem(1), vItem(3), vItem(4), vItem(5)]),
      sec('Explainers', 'Comprendre en 3 minutes', 232, 131, [
        vItem(2),
        {
          title: 'Initiative sur les rentes : les enjeux du vote',
          dur: '3:05',
          img: IMG.vines,
          open: () => this.openReader(2, true),
        },
        {
          title: 'Pourquoi le franc reste une valeur refuge',
          dur: '2:58',
          img: IMG.port,
          open: () => this.openReader(1, true),
        },
      ]),
      sec('Grands formats', 'Documentaires et enquêtes', 280, 158, [
        lItem('glacier'),
        lItem('geneve'),
        lItem('energie'),
      ]),
      sec('Podcasts filmés', 'Les épisodes en vidéo', 160, 160, [
        {
          title: 'Le Point éco · La semaine économique',
          dur: '28:40',
          img: IMG.finance,
          open: () => this.openLong('energie', 'catalog'),
        },
        {
          title: 'Brise-Glace · Climat et montagnes',
          dur: '34:12',
          img: IMG.train,
          open: () => this.openLong('glacier', 'catalog'),
        },
        {
          title: 'Genève, carrefour du monde',
          dur: '31:05',
          img: IMG.lake,
          open: () => this.openLong('geneve', 'catalog'),
        },
      ]),
    ];

    const tabDefs = this.navBottom()
      .map((t) => [t.label, t.icon, t.id === 'alaune' ? 'home' : t.id === 'videos' ? 'video' : t.id])
      .concat([['Explorer', 'Search', 'explore']]);
    const curTab = s.screen === 'home' ? 'home' : 'video';
    const tabs = tabDefs.map(([label, icon, key]) => {
      const on = key === curTab;
      return {
        label,
        icon: icon || 'Home',
        isVideo: !icon,
        isGlyph: !!icon,
        current: on ? 'page' : 'false',
        pill:
          'width: 64px; height: 32px; border-radius: 16px; display: flex; align-items: center; justify-content: center;' +
          (on ? ' background: var(--background-invert-enable); color: var(--content-invert-enable);' : ''),
        labelStyle:
          'font-size: var(--text-xs-font-size); line-height: var(--text-xs-line-height); ' +
          (on ? 'font-weight: 600;' : 'font-weight: 500;'),
        go:
          key === 'home'
            ? () => this.go({ screen: 'home', active: 'une' })
            : key === 'video'
              ? () => {
                  this.setState({ vidSeen: true });
                  this.openVideoPage();
                }
              : () => {},
      };
    });

    let avAll = [];
    return {
      menu,
      protoMenu,
      fw,
      fh,
      yes: true,
      sheetStr: s.sheet ? '1' : '0',
      selfBoard: isDesk ? 'Desktop.dc.html' : isTab ? 'Tablet.dc.html' : 'Main.dc.html',
      sceneCls: isDesk ? 'lt-wide lt-desk' : isTab ? 'lt-wide lt-tab' : 'lt-phonedev',
      editorsItems: (() => {
        const A4 = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const ea = this.elecArticle();
        return [
          { title: ea.title, time: 'Il y a 14 h.', image: ea.img },
          {
            title: 'Crise politique en Espagne: le coup de poker électoral de Pedro Sánchez',
            time: 'Il y a 5 h.',
            image: A4('choix-sanchez.jpg'),
          },
          {
            title:
              'Malgré le pétrole qui coule à flots au Moyen-Orient, les prix à la pompe continuent de flamber en Suisse',
            time: 'Hier',
            image: A4('choix-petrole.jpg'),
          },
          {
            title: 'Défense antimissile: l’achat d’un deuxième système prend déjà du retard',
            time: 'Hier',
            image: A4('choix-antimissile.jpg'),
          },
        ];
      })(),
      editorsTap: (e) => {
        const sec = e && e.currentTarget;
        const im = sec && sec.querySelector('img[src*="2582ae0245d30581c7e77c791e9dbc9d"]');
        if (!im) return;
        let card = im;
        for (let k = 0; k < 4 && card.parentElement; k++) {
          card = card.parentElement;
          if (card.style && card.style.flexShrink === '0') break;
        }
        const r = card.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)
          this.openArticle(this.elecArticle());
      },
      artCaption:
        s.artData && s.artData.caption ? s.artData.caption : 'Image d’illustration du prototype. — © Le Temps',
      artRub: s.artData && s.artData.rub ? s.artData.rub : 'Monde',
      artAudio: '4:12',
      artNext: (() => {
        if (!isDesk) return [];
        const { VB } = this.d();
        const pick = [
          ['suisse', 1],
          ['economie', 3],
          ['monde', 4],
          ['sciences', 0],
          ['culture', 3],
          ['sport', 2],
        ];
        return pick.map(([k, i]) => {
          const it = VB[k].items[i];
          return {
            title: it.title,
            img: it.img,
            meta: (it.readTime || '4') + ' min. de lecture',
            read: () =>
              this.openArticle({
                title: it.title,
                img: it.img,
                gif: '',
                dur: '0:20',
                shots: [it.img, it.img, it.img],
                fx: 'lt-fx-none',
              }),
          };
        });
      })(),
      avVids: (avAll = CATS[0].items.map((v, i) => {
        const on = (s.screen === 'article' || s.screen === 'mosaic') && s.avHover === i;
        return {
          i: String(i),
          title: v.title,
          dur: v.dur,
          rub: v.tag2 || v.rub,
          aria: 'Regarder la vidéo : ' + v.title,
          poster: v.img || v.himg,
          hasClip: !!(v.clipV || v.clipH),
          clip: v.clipV || v.clipH || '',
          smallDur: false,
          bigPlay: !on,
          subOn: on,
          showTitle: !on,
          sub: v.subs && v.subs.length ? v.subs[(s.tick + i) % v.subs.length] : '',
          open: () => {
            this.setState({ cat: 'latest', avHover: null });
            this.openReader(i, false, 'page');
          },
        };
      })),
      mosDays: (() => {
        if (!isDesk) return [];
        const now = new Date();
        const J = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
        const MO = [
          'janvier',
          'février',
          'mars',
          'avril',
          'mai',
          'juin',
          'juillet',
          'août',
          'septembre',
          'octobre',
          'novembre',
          'décembre',
        ];
        const out = [];
        const by = {};
        CATS[0].items.forEach((v, i) => {
          const d = new Date(now.getTime() - (v.ageMin || 0) * 60000);
          const key = d.toDateString();
          if (!by[key]) {
            by[key] = { label: J[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()], items: [] };
            out.push(by[key]);
          }
          by[key].items.push(i);
        });
        return out.map((g) => ({
          label: g.label,
          count: g.items.length + (g.items.length > 1 ? ' vidéos' : ' vidéo'),
          items: g.items.map((i) => avAll[i]),
        }));
      })(),
      artAlso: (() => {
        if (!isDesk) return [];
        const { VB } = this.d();
        const pick = [
          ['economie', 0],
          ['monde', 2],
          ['suisse', 3],
          ['sciences', 4],
          ['culture', 4],
          ['sport', 3],
        ];
        return pick.map(([k, i]) => {
          const it = VB[k].items[i];
          return {
            title: it.title,
            img: it.img,
            meta: (it.readTime || '4') + ' min. de lecture',
            read: () =>
              this.openArticle({
                title: it.title,
                img: it.img,
                gif: '',
                dur: '0:20',
                shots: [it.img, it.img, it.img],
                fx: 'lt-fx-none',
              }),
          };
        });
      })(),
      deskHome: isDesk,
      tabHome: isTab,
      notTabHome: !isTab,
      notDeskHome: !isDesk,
      notDesk: !isDesk,
      no: false,
      artPadTop: isDesk ? 32 : 50,
      artPageBg: isDesk ? 'var(--background-page-base)' : 'transparent',
      artMax: isDesk ? '1040px' : 'none',
      artHeadMax: isDesk ? '1040px' : 'none',
      artPubM: isDesk ? '4px 0 24px' : '4px -20px 24px',
      artTxtMax: isDesk ? '820px' : 'none',
      artWrapPad: isDesk ? '0 0 64px' : '0',
      artCol: isDesk ? '720px' : 'none',
      artInPad: isDesk ? '0' : '20px 20px 0',
      artFigM: isDesk ? '12px 0 4px' : '4px -20px 0',
      artBodyPad: isDesk ? '24px 0 0' : '16px 20px 0',
      artBodyFs: isDesk ? 'var(--text-lg-font-size)' : 'var(--text-md-font-size)',
      dh: (() => {
        if (!isDesk && !isTab) return {};
        const { VB, VPICK: VPICK_ } = this.d();
        const A = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const VI = {};
        Object.keys(VB).forEach((k) => {
          if (k === '__all') return;
          (VB[k].videos || []).concat(VB[k].leads || []).forEach((v) => {
            VI[k + ':' + v.vi] = v;
          });
        });
        const T = (k, i, o) => {
          o = o || {};
          const it = VB[k] && VB[k].items[i];
          if (!it) return null;
          const v = VI[k + ':' + i];
          const isVid = !!v && o.vid !== false && o.text !== true;
          const chapo = o.chapo === false ? '' : it.lead || '';
          return {
            key: v ? v.key : '',
            isVid,
            isImg: !isVid && o.text !== true,
            s1: v ? v.s1 : '',
            s2: v ? v.s2 : '',
            s3: v ? v.s3 : '',
            fx: v ? v.fx : '',
            img: it.img,
            ar: o.ar || '3 / 2',
            title: it.title,
            live: !!it.live,
            hasChapo: !!chapo && !!o.chapoOn,
            chapo,
            fs: o.fs || 'var(--text-lg-font-size)',
            meta: (isVid ? 'Vidéo · ' + v.dur + ' · ' : '') + (it.readTime || '4') + ' min. de lecture',
            read: (e) => {
              if (e && e.target && e.target.closest && e.target.closest('button')) return;
              if (v && v.kiev) this.openArticle();
              else
                this.openArticle({
                  title: it.title,
                  img: it.img,
                  gif: isVid ? v.gif || '' : '',
                  dur: v ? v.dur : '0:20',
                  shots: v ? [v.s1, v.s2, v.s3] : [it.img, it.img, it.img],
                  fx: v ? v.fx : 'lt-fx-none',
                });
            },
          };
        };
        const L = (arr) => arr.filter(Boolean);
        const sec = (name, k, big, cols, wide, extra) =>
          Object.assign(
            {
              name,
              wide: !!wide,
              half: !wide,
              big: L([T(k, big, { ar: wide ? '16 / 9' : '3 / 2', fs: 'var(--text-2xl-font-size)', chapoOn: true })]),
              side: wide ? L(cols.map((i) => T(k, i, { ar: '3 / 2' }))) : [],
              cols: wide
                ? []
                : [
                    L([T(k, cols[0]), T(k, cols[2], { text: true })]),
                    L([T(k, cols[1]), T(k, cols[3], { text: true })]),
                  ].map((items) => ({ items })),
              afterPlusLus: false,
              afterChap: false,
            },
            extra || {},
          );
        const PL = [
          'fort:3',
          'suisse:1',
          'economie:1',
          'monde:3',
          'sciences:3',
          'suisse:2',
          'economie:3',
          'culture:1',
        ].map((x, n) => {
          const [k, i] = x.split(':');
          const it = VB[k].items[+i];
          return {
            n: String(n + 1),
            title: it.title,
            read: () =>
              this.openArticle({
                title: it.title,
                img: it.img,
                gif: '',
                dur: '0:20',
                shots: [it.img, it.img, it.img],
                fx: 'lt-fx-none',
              }),
          };
        });
        const TS = (k) => {
          const vp = VPICK_[k] || [];
          const lead = k === 'dossier' ? [0] : vp.find((p) => p[2]) || vp[0];
          const sm = k === 'dossier' ? [2, 1] : vp.filter((p) => p !== lead).map((p) => p[0]);
          const items = VB[k].items;
          const used = [lead[0]].concat(sm);
          while (sm.length < 2) {
            const j = items.findIndex((_, x) => used.indexOf(x) < 0);
            if (j < 0) break;
            sm.push(j);
            used.push(j);
          }
          const more = items
            .map((_, x) => x)
            .filter((x) => used.indexOf(x) < 0)
            .slice(0, 3);
          return [
            {
              big: L([T(k, lead[0], { ar: '16 / 9', fs: 'var(--text-2xl-font-size)', chapoOn: true })]),
              side: L(sm.slice(0, 2).map((i) => T(k, i, { ar: '16 / 9', fs: 'var(--text-md-font-size)' }))),
              more: L(more.map((i) => T(k, i, { text: true, fs: 'var(--text-md-font-size)' }))),
              hasMore: more.length > 0,
            },
          ];
        };
        if (isTab) {
          const o = { t_fort: L([1, 2, 3, 4].map((i) => T('fort', i, { vid: false }))) };
          ['dossier', 'monde', 'suisse', 'economie', 'sciences', 'culture', 'sport'].forEach((k) => {
            o['t_' + k] = TS(k);
          });
          return o;
        }
        const ED = (n, t) => ({
          name: n,
          initials: n
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 2),
          hasImg: false,
          noImg: true,
          avatar: '',
        });
        const OPR = (title, name, av, rt) =>
          Object.assign(ED(name), av ? { hasImg: true, noImg: false, avatar: A(av) } : {}, {
            title,
            meta: rt + ' min. de lecture',
            read: () =>
              this.openArticle({
                title,
                img: A('sugg-societes-chocs.jpg'),
                dur: '0:20',
                shots: [A('sugg-societes-chocs.jpg'), A('sugg-societes-chocs.jpg'), A('sugg-societes-chocs.jpg')],
                fx: 'lt-fx-none',
              }),
          });
        const DHX = {
          top: (() => {
            const CI = CATS[0].items;
            const di = CI.findIndex((x) => x.key === 'diet');
            const dv = CI[di] || (CATS[0].allItems || []).find((x) => x.key === 'diet') || {};
            const R = (title) => () =>
              this.openArticle({ title, img: '', gif: '', dur: '0:20', shots: ['', '', ''], fx: 'lt-fx-none' });
            return [
              {
                title: 'Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive',
                live: true,
                meta: 'Il y a 2 h.',
                isVid: false,
                notVid: true,
                read: R(
                  'En direct, Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive',
                ),
              },
              {
                title: 'De Weight Watchers à l’Antiquité, histoire des injonctions alimentaires',
                live: false,
                meta: 'Vidéo · 4:50',
                isVid: true,
                notVid: false,
                rub: 'Société',
                subs: [
                  { from: 0, to: 3, text: 'Compter les calories, bannir le gras, manger cru…' },
                  { from: 3, to: 6, text: 'Les injonctions alimentaires ne datent pas d’hier.' },
                  { from: 6, to: 9, text: 'Déjà dans l’Antiquité, on prescrivait des régimes.' },
                  { from: 9, to: 999, text: 'Retour sur deux mille ans de diètes.' },
                ],
                img: 'media/2d91147b4a35e2a3dbfe79694594ef32.jpg',
                clip: dv.clipH || dv.clipV || '',
                dur: '4:50',
                read: (e) => {
                  if (e && e.target && e.target.closest && e.target.closest('button')) return;
                  if (di < 0) {
                    this.setState({ leadItem: dv });
                    this.openReader(-1, false);
                    return;
                  }
                  this.setState({ cat: 'latest' });
                  this.state.cat = 'latest';
                  this.openReader(di, false, 'page');
                },
              },
              {
                title: 'Suivez la BNS en direct : le taux directeur maintenu, la conférence commence',
                live: false,
                meta: 'Il y a 35 min.',
                isVid: false,
                notVid: true,
                read: R('Suivez la BNS en direct : le taux directeur maintenu, la conférence commence'),
              },
              {
                title: 'Tour de France, étape 12 : les échappés résistent dans les Pyrénées',
                live: false,
                meta: 'Il y a 12 min.',
                isVid: false,
                notVid: true,
                read: R('Tour de France, étape 12 : les échappés résistent dans les Pyrénées'),
              },
            ];
          })(),
          ops: [
            OPR('Cette étrange impression que tout se répète', 'Nicolas Jutzet', 'nicolas-jutzet.png', '5'),
            OPR(
              'Le conseiller fédéral Guy Parmelin et la «paix perpétuelle» de Fribourg',
              'François Nordmann',
              'francois-nordmann.png',
              '4',
            ),
          ],
          edito: [OPR('Bilatérales III: le temps des hésitations est révolu', 'Claire Morel', '', '3')],
        };
        DHX.ops[0].role = 'Directeur adjoint de l’Institut libéral';
        DHX.ops[1].role = 'Ancien diplomate, chroniqueur';
        const RD = (title, img, gif) => () =>
          this.openArticle({ title, img, gif: gif || '', dur: '0:20', shots: [img, img, img], fx: 'lt-fx-none' });
        const CH =
          'Après des semaines de pourparlers, les positions se sont rapprochées. Reste à convaincre une majorité, et le dossier pourrait encore évoluer d’ici à la fin de l’année.';
        const AR = (k, i, loc) => {
          const it = VB[k] && VB[k].items[i];
          if (!it) return null;
          return {
            title: it.title,
            img: it.img,
            chapo: it.lead || CH,
            meta: (it.readTime || '4') + ' min. de lecture',
            loc: loc || '',
            hasLoc: !!loc,
            read: RD(it.title, it.img),
          };
        };
        const hide = s.dhHide || {};
        DHX.sh = {};
        [
          'regions',
          'choix',
          'flux2',
          'flux3',
          'flux4',
          'mostread',
          'chappatte',
          'gal',
          'part',
          'pods',
          'events',
          'dash',
        ].forEach((k) => {
          DHX.sh[k] = !hide[k];
        });
        DHX.shOps = !hide.ops;
        DHX.shEdito = !hide.edito;
        DHX.svOnly = { save: true };
        DHX.svPl = { save: true, playlist: true };
        DHX.regions = L([
          AR('regions', 0, 'Genève'),
          AR('regions', 1, 'Tessin'),
          AR('regions', 2, 'Vaud'),
          AR('suisse', 3, 'Valais'),
        ]);
        DHX.f2 = { name: 'Monde', lead: L([AR('monde', 3, 'Bruxelles')]), side: L([AR('monde', 2)]) };
        DHX.f3 = { name: 'Suisse', lead: L([AR('suisse', 0, 'Berne')]), side: L([AR('suisse', 1), AR('suisse', 2)]) };
        DHX.f4 = {
          name: 'Économie',
          lead: L([AR('economie', 0, 'Zurich')]).map((x) =>
            Object.assign(x, { authors: ['SL', 'TD', 'AD'], byline: 'Sophie Laurent, Thomas Dupont et Ana Delorme' }),
          ),
          side: L([AR('economie', 2), AR('economie', 3), AR('economie', 4)]),
        };
        DHX.mostRead = [
          ['Mort violente d’une jeune cycliste: la folie routière jugée à Genève', 'mostread-cycliste.jpg'],
          [
            'Permis et seniors: les méthodes d’évaluation de la conduite après 75 ans de plus en plus contestées',
            'mostread-permis.jpg',
          ],
          [
            'Frappée par une crise du logement sans précédent, l’Europe se rebelle contre ses élites',
            'mostread-europe.jpg',
          ],
          ['Le calvaire de deux tiers des Suisses: en 20 ans, les loyers ont augmenté de 32%', 'mostread-loyers.jpg'],
          ['Notre graphique: voici la hausse des primes maladie, assureur par assureur', 'mostread-primes.png'],
          ['Les Suisses dorment moins bien qu’il y a dix ans', 'sci-esperance.jpg'],
        ].map(([title, f], n) => ({
          n: String(n + 1),
          title,
          img: A(f),
          meta: 4 + (n % 3) + ' min. de lecture',
          read: RD(title, A(f), f === 'mostread-permis.jpg' ? 'media/0fec980eba0f140d4707d412e25aee11.mp4' : ''),
        }));
        DHX.chapSz = 34;
        DHX.chap = ['publié aujourd’hui', 'publié hier', 'publié lundi'].map((meta) => ({
          title: 'Le départ de Guy Parmelin',
          img: A('chappatte-parmelin.jpg'),
          meta,
        }));
        DHX.gal = [
          ['sport', 0, 'Morat', '32 images'],
          ['sciences', 1, 'Belém', '24 images'],
          ['culture', 2, 'Lausanne', '18 images'],
        ]
          .map(([k, i, loc, count]) => Object.assign(AR(k, i, loc), { count }))
          .map((x) => Object.assign(x, { title: 'En images – ' + x.title }));
        DHX.part = { lead: L([AR('culture', 0, 'Berne')]), side: L([AR('culture', 1), AR('culture', 3)]) };
        DHX.pods = [
          [
            'Brise-Glace',
            'Dimitri, 26 ans, vierge jusqu’au mariage: «Ce qui me motive à attendre, c’est pouvoir offrir ça à ma future femme»',
            'pod-dimitri.jpeg',
            '26 min. d’écoute',
            'var(--color-accent-podcast-brise-glace)',
            false,
          ],
          [
            'The Olympic Museum Podcast',
            'Jordan Temongbom-Tombidam: le flag football, du terrain lausannois au rêve olympique',
            'pod-olympic.jpeg',
            '24 min. d’écoute',
            'var(--color-accent-podcast-monde-sonore)',
            true,
          ],
          [
            'Feu sacré',
            'Raymond Knigge, cofondateur d’Interiman Group: «C’est durant les crises que j’ai fait les meilleures affaires»',
            'pod-knigge.jpeg',
            '31 min. d’écoute',
            'var(--color-accent-podcast-feu-sacre)',
            false,
          ],
          [
            'Sous la coupole',
            'Bataille sur les 12%, course au Conseil d’Etat: dans le canton de Vaud, une fin de législature tendue',
            'pod-coupole.avif',
            '28 min. d’écoute',
            'var(--color-accent-podcast-sous-coupole)',
            false,
          ],
          [
            'Brise-Glace',
            'Retenter sa chance en amour après une (ou plusieurs) décennie(s) de mariage… et un divorce',
            'pod-amour.jpeg',
            '22 min. d’écoute',
            'var(--color-accent-podcast-brise-glace)',
            false,
          ],
        ].map(([series, title, f, dur, bg, partner]) => ({ series, title, cover: A(f), dur, bg, partner }));
        DHX.events = [
          [
            '27',
            'Oct.',
            '2026',
            'Forum des 100',
            'La Suisse est-elle toujours en sécurité?',
            'SwissTech Convention Center, Lausanne',
            'media/069eaaf330faa2d44dc9e998f1fabb2e.jpg',
          ],
          [
            '24',
            'Nov.',
            '2026',
            'Forum Santé',
            'Innover pour mieux soigner',
            'Théâtre de Beaulieu, Lausanne',
            'media/c9e841998dcace8c0ab42547879819b3.jpg',
          ],
          [
            '27',
            'Avr.',
            '2027',
            'FORWARD, le rendez-vous des PME',
            'Entreprendre dans un monde incertain',
            'SwissTech Convention Center, Lausanne',
            A('eco-2.jpg'),
          ],
        ].map(([d, m, y, title, sub, place, img]) => ({ d, m, y, title, sub, place, img }));
        DHX.dash = [
          ['Analyse', 'L’inflation', 'Suivez l’indice des prix et l’évolution du pouvoir d’achat.'],
          ['Language', 'Commerce', 'Analysez les flux d’import-export et la balance commerciale.'],
          ['Database', 'PIB', 'Mesurez la croissance économique et la production nationale.'],
          ['Search', 'Chômage', 'Consultez les derniers taux et l’évolution du marché de l’emploi.'],
          ['Pin', 'Tourisme', 'Analysez la fréquentation hôtelière et la provenance des visiteurs.'],
        ].map(([ic, title, txt]) => ({ ic, title, txt }));
        return Object.assign(DHX, {
          left: L([
            T('fort', 1, { text: true, fs: 'var(--text-lg-font-size)' }),
            T('fort', 3, { text: true }),
            T('fort', 4, { text: true }),
            T('suisse', 4, { text: true }),
          ]),
          lead: L([T('fort', 0, { ar: '16 / 9', fs: 'var(--text-3xl-font-size)', chapoOn: true })]),
          related: L([
            T('dossier', 0, { text: true, fs: 'var(--text-md-font-size)' }),
            T('dossier', 1, { text: true, fs: 'var(--text-md-font-size)' }),
          ]),
          grid: L([
            T('economie', 2, { fs: 'var(--text-md-font-size)' }),
            T('monde', 3, { fs: 'var(--text-md-font-size)' }),
            T('culture', 0, { fs: 'var(--text-md-font-size)' }),
            T('suisse', 2, { fs: 'var(--text-md-font-size)' }),
          ]),
          choix: L([
            (() => {
              const ea = this.elecArticle();
              return {
                key: 'elec',
                isVid: true,
                isImg: false,
                s1: ea.teaser[0],
                s2: ea.teaser[1],
                s3: ea.teaser[2],
                fx: 'lt-fx-none',
                img: ea.img,
                ar: '3 / 2',
                title: ea.title,
                live: false,
                hasChapo: false,
                chapo: '',
                fs: 'var(--text-md-font-size)',
                meta: 'Vidéo · 0:20 · ' + ea.readTime,
                read: (e) => {
                  if (e && e.target && e.target.closest && e.target.closest('button')) return;
                  this.openArticle(ea);
                },
              };
            })(),
            T('economie', 1, { fs: 'var(--text-md-font-size)' }),
            T('monde', 1, { fs: 'var(--text-md-font-size)' }),
            T('sciences', 3, { fs: 'var(--text-md-font-size)' }),
            T('sport', 1, { fs: 'var(--text-md-font-size)' }),
            T('culture', 4, { fs: 'var(--text-md-font-size)' }),
          ]).map((x) => Object.assign(x, { spons: 'Avec le soutien d’un partenaire' })),
          secs: [
            sec('Guerre en Ukraine', 'dossier', 2, [1, 0], true, { afterPlusLus: true }),
            sec('Monde', 'monde', 0, [2, 4, 1, 3], false, { afterChap: true }),
            sec('Suisse', 'suisse', 0, [3, 1, 2, 4]),
            sec('Économie', 'economie', 0, [2, 4, 1, 3]),
            sec('Sciences', 'sciences', 1, [4, 2, 0, 3]),
            sec('Culture', 'culture', 0, [2, 4, 1, 3]),
            sec('Sport', 'sport', 1, [0, 4, 2, 3]),
          ],
          plus: PL,
        });
      })(),
      ...(() => {
        const t = s.tCfg || {};
        const T = !!s.testMode;
        const app = (t.chan || 'app') === 'app';
        const notifOk = app && (t.dev || 'phone') !== 'desktop';
        const seg = (label, key, opts, hint) => ({
          label,
          value: t[key],
          options: opts,
          change: (v) => this.setTCfg(key, v),
          hasHint: !!hint,
          hint: hint || '',
        });
        const A = (label, icon, bg, fg) => ({
          label,
          icon,
          isGlyph: true,
          isLT: false,
          bg: bg || 'var(--background-base-enable)',
          fg: fg || 'var(--content-base-enable)',
          go: () => {},
          cursor: 'default',
        });
        const LT = {
          label: 'Le Temps',
          icon: '',
          isGlyph: false,
          isLT: true,
          bg: 'var(--background-primary-enable)',
          fg: 'var(--content-static-light)',
          go: () => this.openFromHome(),
          cursor: 'pointer',
        };
        const n = s.vidNew || 0;
        return {
          startOn: T && !!s.startScr,
          startTest: () => this.startTest(),
          tGroups: [
            seg('Appareil', 'dev', [
              { value: 'phone', label: 'iPhone' },
              { value: 'tablet', label: 'iPad' },
              { value: 'desktop', label: 'Ordinateur' },
            ]),
            seg(
              'Support',
              'chan',
              [
                { value: 'app', label: 'App' },
                { value: 'web', label: 'Web', disabled: false },
              ].map((o) => Object.assign(o, { disabled: o.value === 'app' && t.dev === 'desktop' })),
            ),
            seg(
              'Premier lancement',
              'notif',
              [
                { value: 'on', label: 'Avec notification', disabled: !notifOk },
                { value: 'off', label: 'Sans notification' },
              ],
              notifOk
                ? 'La notification arrive sur l’écran d’accueil du téléphone, 3 secondes après « Commencer ».'
                : 'La notification n’existe qu’avec l’app, sur iPhone ou iPad.',
            ),
          ],
          cadMin: 0,
          cadMax: 5,
          cadStep: 1,
          cadIdx: +t.cadI || 0,
          setCadIdx: (v) => this.setTCfg('cadI', Math.round(+v || 0)),
          cadLabel: (VideoPrototype.CAD[+t.cadI || 0] || [])[0],
          cadNews: (() => {
            const c = VideoPrototype.CAD[+t.cadI || 0] || ['', '', 0];
            return 'Au retour, on dit : ' + c[1];
          })(),
          sbOn: s.screen === 'push' && !!s.homeScr,
          sbCols: isTab ? 6 : 4,
          sbApps: [
            A('Météo', 'Analyse'),
            A('Agenda', 'Database'),
            A('Photos', 'Collection', 'var(--background-secondary-enable)'),
            A('Plans', 'Pin'),
            A('Notes', 'EPaper', 'var(--background-secondary-enable)'),
            LT,
            A('Musique', 'Audio', 'var(--background-static-dark-raised)', 'var(--content-static-light)'),
            A('Vidéos', 'Video', 'var(--background-static-dark-raised)', 'var(--content-static-light)'),
            A('Fichiers', 'Save'),
            A('Horloge', 'Language', 'var(--background-static-dark-raised)', 'var(--content-static-light)'),
            A('Réglages', 'User', 'var(--background-secondary-enable)'),
            A('Recherche', 'Search'),
          ],
          sbDock: [A('Téléphone', 'User'), A('Messages', 'Language'), A('Navigateur', 'Search'), A('Mail', 'Save')],
          homeBarOn: T && !s.startScr && !s.homeScr && !s.tApplied && app && !isDesk,
          goPhoneHome: () => this.goPhoneHome(),
          facZoneOn: T && !s.startScr,
          facOn: T && !!s.facOpen,
          facDown: () => {
            clearTimeout(this.facT);
            this.facT = setTimeout(() => this.setState({ facOpen: true }), 2000);
          },
          facUp: () => clearTimeout(this.facT),
          facCtx: (e) => {
            if (e && e.preventDefault) e.preventDefault();
          },
          facNewOpts: ['0', '1', '2', '3', '4', '5', '6'].map((x) => ({ value: x, label: x })),
          facNewVal: String(n),
          facSetNew: (v) => {
            const k = +v || 0;
            this.setState(s.tApplied ? { vidNew: k, vidSeen: !(k > 0) } : { vidNew: k, hideNew: k });
          },
          facActions: [
            notifOk ? ['Envoyer la notification', () => this.sendNotif()] : null,
            ['Recommencer le test', () => this.restartTest()],
            ['Appliquer le retour maintenant', () => this.setState(Object.assign({ facOpen: false }, this.retPatch()))],
            ['Réglages de la session', () => this.setState({ startScr: true, facOpen: false, homeScr: false })],
            ['Quitter le mode test', () => this.quitTest()],
            ['Fermer', () => this.setState({ facOpen: false })],
          ]
            .filter(Boolean)
            .map(([label, go]) => ({ label, go })),
          facStatus:
            (s.tApplied ? 'Retour appliqué' : 'Retour pas encore appliqué') +
            ' · ' +
            n +
            (n > 1 ? ' nouvelles vidéos' : ' nouvelle vidéo'),
          awayBtnsOn: T && !s.startScr && !s.tCompact && !s.tApplied,
          restartOn: T && !s.startScr && !s.tCompact,
          testAttr: T ? '1' : '0',
          seeAllOn: T && !s.tCompact,
          seeAll: () => this.quitTest(),
          restartTest: () => this.restartTest(),
          webAwayOn: T && !!s.webAway,
          awayBtns: (() => {
            const away = !!s.homeScr || !!s.webAway;
            const B = (label, go, on, primary) => ({
              label,
              go,
              off: !on,
              op: on ? 1 : 0.4,
              bg: primary && on ? 'var(--background-invert-enable)' : 'var(--background-base-enable)',
              fg: primary && on ? 'var(--content-invert-enable)' : 'var(--content-base-enable)',
            });
            return [
              B(
                app && (t.dev || 'phone') !== 'desktop' ? 'Partir : quitter l’app' : 'Partir : quitter le site',
                () => this.leaveApp(),
                !away,
                !away,
              ),
              B('Revenir ' + this.awayWhen() + ' dans l’app', () => this.openFromHome(), away, away),
            ].map((b, k) =>
              k === 1 && !(app && (t.dev || 'phone') !== 'desktop')
                ? Object.assign(b, { label: 'Revenir ' + this.awayWhen() + ' sur le site' })
                : b,
            );
          })(),
          awayWhenCap: (() => {
            const w = this.awayWhen();
            return w.charAt(0).toUpperCase() + w.slice(1) + '…';
          })(),
          awayHint:
            s.homeScr || s.webAway
              ? 'Dites « ' +
                (() => {
                  const w = this.awayWhen();
                  return w.charAt(0).toUpperCase() + w.slice(1);
                })() +
                '… », puis touchez « Revenir ».'
              : 'La personne quitte l’app comme si elle fermait son téléphone.',
          navD: T ? 'none' : 'flex',
          rcolD: T && s.tCompact ? 'none' : 'flex',
          ctlD: T ? 'none' : 'flex',
        };
      })(),
      showIsland: !land && !wide && !(s.screen === 'push' && s.pushOS === 'android'),
      andLock: s.screen === 'push' && s.pushOS === 'android',
      iosLock: !(s.screen === 'push' && s.pushOS === 'android') && !s.homeScr,
      dpOn: isDesk && !!s.deskPush && s.screen === 'home',
      dpClose: () => this.setState({ deskPush: null }),
      openVideoPageFn: () => this.openVideoPage(),
      tabSelect: (i) => {
        const l = (this.navTabs()[i] || {}).label;
        if (l === 'Vidéos') this.openVideoPage();
        else if (i === 0) this.go({ screen: 'home', active: 'une', fs: false });
      },
      goHomeDesk: () => this.go({ screen: 'home', active: 'une', fs: false, deskPush: null }),
      deskTab:
        ['mosaic', 'reader', 'horiz', 'long', 'videos', 'catalog'].indexOf(s.screen) >= 0
          ? Math.max(
              0,
              this.navTabs().findIndex((t) => t.label === 'Vidéos'),
            )
          : 0,
      navTabItems: this.navTabs(),
      isDeskDev: isDesk,
      devCls: isDesk ? 'lt-wide lt-desk' : isTab ? 'lt-wide lt-tab' : 'lt-phonedev',
      rootW: s.testMode && s.tCompact ? fw : isDesk ? 2240 : isTab ? 1960 : 1180,
      rootH: s.testMode && s.tCompact ? fh + (isDesk ? 40 : 0) : isDesk ? 1060 : isTab ? 1320 : 960,
      framePad: s.testMode && s.tCompact ? 0 : isDesk ? 0 : isTab ? 16 : 11,
      frameR: s.testMode && s.tCompact ? 0 : isDesk ? 12 : isTab ? 40 : 56,
      innerR: s.testMode && s.tCompact ? '0' : isDesk ? '0 0 12px 12px' : isTab ? '26px' : '46px',
      touchCls: isDesk ? '' : 'lt-touch',
      inputMode: isDesk ? 'mouse' : 'touch',
      fsCls: '',
      fsStr: isDesk && s.fs && ['reader', 'horiz', 'long'].indexOf(s.screen) >= 0 ? '1' : '0',
      fsOn: isDesk && !!s.fs && ['reader', 'horiz', 'long'].indexOf(s.screen) >= 0,
      longSide: isDesk && !s.fs,
      longOv: isDesk && !s.fs ? 'auto' : 'hidden',
      longBg: isDesk && !s.fs ? 'var(--background-static-dark)' : 'transparent',
      hzArrows: false,
      dplOn: isDesk && !s.fs && (s.screen === 'reader' || s.screen === 'horiz'),
      dplFs: s.screen === 'horiz',
      dp: (() => {
        const v = LIST[s.idx] || LIST[0] || {};
        const im = VideoPrototype.fixSrc(v.himg || v.thumb || v.img) || v.himg || v.thumb || v.img;
        return {
          title: v.title || '',
          rub: v.tag2 || v.rub || 'Vidéo',
          dur: v.dur || '',
          hasArt: VideoPrototype.hasArt(v),
          readArt: () =>
            this.openArticle({ title: v.title, img: im, dur: v.dur, shots: [im, im, im], fx: 'lt-fx-none' }),
        };
      })(),
      toggleFs: () => this.setState({ fs: !s.fs, sheet: false }),
      chromeTop: isDesk ? 40 : 16,
      swipeHint: isDesk ? 'Flèches ↑ ↓ ou molette pour changer de vidéo' : 'Glissez vers le haut',
      rotateHint: isTab
        ? 'Tournez la tablette pour regarder en plein écran.'
        : 'Tournez le téléphone pour regarder en plein écran.',
      navArrows: rdWide,
      goPrev: () => this.step(-1),
      goNext: () => this.step(1),
      arrowsR: 'calc(50% - ' + (colW / 2 + 76) + 'px)',
      tlBtnR: 'calc(50% + ' + (colW / 2 + 24) + 'px)',
      chanOpts: ['App', 'Web'],
      chanVal: s.chan === 'web' || isDesk ? 'Web' : 'App',
      fmtOpts: ['Mobile', 'Tablette', 'Desktop'],
      fmtVal: isDesk ? 'Desktop' : isTab ? 'Tablette' : 'Mobile',
      setChan: (o) => {
        const chan = o === 'Web' ? 'web' : 'app';
        const d = chan === 'app' && isDesk ? 'tablet' : DEV;
        this.switchDev(d, chan);
      },
      setFmtDev: (o) => {
        const d = o === 'Desktop' ? 'desktop' : o === 'Tablette' ? 'tablet' : 'phone';
        this.switchDev(d, d === 'desktop' ? 'web' : s.chan);
      },
      appTabs: !isDesk && s.chan !== 'web',
      webSmall: !isDesk && s.chan === 'web',
      recLayout: isTab ? 'tablet' : 'carousel',
      recOpen: (it) => {
        if (it && it.type === 'webinar' && it.key) {
          const { CATS } = this.d();
          const c = CATS.find((x) => x.items.some((v) => v.key === it.key));
          if (c) {
            const k = c.items.findIndex((v) => v.key === it.key);
            this.setState({ cat: c.id });
            this.state.cat = c.id;
            this.openReader(k, false, 'page', true);
            return;
          }
        }
        this.openArticle({ title: it.title, img: it.img, gif: '', shots: [it.img, it.img, it.img], fx: 'lt-fx-none' });
      },
      devLinks: [
        ['phone', 'iPhone · app', 'Main.dc.html'],
        ['tablet', 'iPad · app', 'Tablet.dc.html'],
        ['desktop', 'Desktop · web', 'Desktop.dc.html'],
      ].map(([k, l, h]) => ({
        label: l,
        href: h,
        cur: k === DEV ? 'page' : 'false',
        style:
          'height: 32px; padding: 0 12px; border-radius: 9999px; display: flex; align-items: center; font-size: var(--text-sm-font-size); text-decoration: none; font-family: var(--font-sans); ' +
          (k === DEV
            ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
            : 'background: transparent; color: var(--content-base-enable); font-weight: 500;'),
      })),
      colWpx: colW + 'px',
      mob: !wide,
      isHoriz,
      isHorizLand: isHoriz && hzLand,
      isHorizPort: isHoriz && !hzLand,
      toggleOrient: () => this.setState({ landscape: !s.landscape }, () => this.syncOrientFormat()),
      topPad: isDesk ? 0 : isTab ? 24 : land ? 12 : 54,
      orientOff: isDesk,
      orientOpacity: 1,
      landPressed: land ? 'true' : 'false',
      orientLabel: land ? 'Passer en portrait' : 'Passer en paysage',
      orientHint: 'Simule la rotation du téléphone, sur tous les écrans',
      isHome:
        s.screen === 'home' ||
        s.screen === 'article' ||
        ((s.screen === 'reader' || (s.screen === 'horiz' && s.hzIn)) &&
          (s.readerFrom === 'home' || s.readerFrom === 'article')),
      isArticle:
        s.screen === 'article' ||
        ((s.screen === 'reader' || (s.screen === 'horiz' && s.hzIn)) && s.readerFrom === 'article'),
      articleAnim: s.artClosing ? 'lt-push-out' : s.artIn ? 'lt-push-in' : '',
      openKiev: () => {
        const A = s.artData;
        if (A) {
          this.setState({
            leadItem: {
              title: A.title,
              img: A.img,
              wide: true,
              rub: 'VIDÉO',
              fmt: 'COURT',
              dur: A.dur,
              subs: [],
              long: null,
            },
          });
          this.openReader(-1, false);
        } else this.openReader(0, false);
        this.toVideo();
      },
      closeArticle: () => this.closeArticle(),
      no: false,
      twelve: 12,
      audioIcon:
        window.LeTempsDesignSystem_96fa2c && window.LeTempsDesignSystem_96fa2c.Glyph
          ? React.createElement(window.LeTempsDesignSystem_96fa2c.Glyph, { name: 'Audio', size: 18 })
          : null,
      art:
        !s.artData &&
        this.realArt('Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente')
          ? (() => {
              const r = this.realArt(
                'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
              );
              return {
                title: r.title,
                chapo: r.chapo,
                authors: r.authors,
                location: 'Kiev',
                published: r.published,
                modified: r.modified,
                readTime: r.readTime,
              };
            })()
          : s.artData && s.artData.blocks
            ? {
                title: s.artData.title,
                chapo: s.artData.chapo,
                authors: s.artData.authors,
                location: s.artData.location,
                published: s.artData.published,
                modified: s.artData.modified,
                readTime: s.artData.readTime,
              }
            : s.artData
              ? {
                  title: s.artData.title,
                  chapo:
                    'Texte d’illustration pour le prototype : le chapeau de cet article reprendra l’essentiel du sujet en deux phrases.',
                  authors: [{ name: 'La rédaction', initials: 'LT' }],
                  location: '',
                  published: 'Publié aujourd’hui à 07:30',
                  modified: 'Modifié aujourd’hui à 10:05',
                  readTime: '4 min. de lecture',
                }
              : {
                  title: 'Rester ? Partir ? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
                  chapo:
                    'Entre les alertes nocturnes et les coupures d’électricité, les habitants de la capitale ukrainienne s’organisent pour tenir. Et beaucoup se posent chaque jour la même question.',
                  authors: [{ name: 'La rédaction', initials: 'LT' }],
                  location: 'Kiev',
                  published: 'Publié aujourd’hui à 06:00',
                  modified: 'Modifié aujourd’hui à 09:15',
                  readTime: '6 min. de lecture',
                },
      artBlocks:
        !s.artData &&
        this.realArt('Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente')
          ? this.realArt(
              'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
            ).blocks.map((b) =>
              Object.assign({ isP: false, isH: false, isPub: false, isLire: false, isVoir: false, text: '' }, b),
            )
          : s.artData && s.artData.blocks
            ? s.artData.blocks.map((b) => {
                const o = Object.assign(
                  { isP: false, isH: false, isPub: false, isLire: false, isVoir: false, text: '' },
                  b,
                );
                if (!b.isVoir) return o;
                const { IMG: I2 } = this.d();
                const A3 = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
                const YT = {
                  nuc26: {
                    sum: 'La Suisse avait décidé de sortir du nucléaire. Pourquoi le débat sur de nouvelles centrales revient aujourd’hui, en trois minutes.',
                    title: 'La Suisse va-t-elle relancer le nucléaire?',
                    dur: '2:59',
                    date: '8 juin 2026',
                    views: '17 100 vues',
                    poster: 'media/44051efd36ba73634166cf8cf8852102.jpg',
                    clip: 'media/f28761b7b576c4c784ee01deda3c8da1.mp4',
                    vert: true,
                    fmt: 'Format court',
                  },
                  ue21: {
                    sum: 'Du non à l’Espace économique européen en 1992 aux accords bilatéraux: retour sur trente ans de relations entre la Suisse et l’Union européenne.',
                    title: 'Suisse-UE : une relation compliquée',
                    dur: '8:39',
                    date: '30 avril 2021',
                    views: '745 vues',
                    poster: 'media/5d272df88f065dc800986854994cdb01.jpg',
                    clip: 'media/98e8509f03ffa465dbda11c615f27084.mp4',
                    vert: false,
                    fmt: 'Vidéo',
                  },
                };
                const y = YT[b.vk];
                const playing = !!y && s.voirPlay === b.vk;
                const ci = CATS[0].items.findIndex((x) => x.key === b.vk);
                const v = y
                  ? {
                      sum: y.sum,
                      watch: () => {
                        if (ci < 0) return;
                        this.setState({ cat: 'latest', avHover: null });
                        this.state.cat = 'latest';
                        this.openReader(ci, false, 'page', true);
                      },
                      vfmt: 'normal',
                      vrub: (CATS[0].items[ci] || {}).tag2 || (CATS[0].items[ci] || {}).rub || 'Vidéo',
                      vstill: (CATS[0].items[ci] || {}).himg || y.poster,
                      vclip: y.clip,
                      vsubs: (CATS[0].items[ci] || {}).subs || '',
                      get avs() {
                        if (!(ci >= 0 && avAll[ci])) return [];
                        const it = CATS[0].items[ci];
                        return [
                          Object.assign({}, avAll[ci], {
                            poster: y.vert ? it.vimg || it.img : it.himg || it.thumb || it.img,
                          }),
                        ];
                      },
                      label: y.fmt,
                      ar: '16 / 9',
                      mw: '100%',
                      clip: y.clip,
                      rub: 'LE TEMPS · ' + y.date.toUpperCase(),
                      title: y.title,
                      desc: 'Vidéo du Temps · ' + y.date + ' · ' + y.views,
                      dur: y.dur,
                      poster: y.poster,
                      playing,
                      idle: !playing,
                      aria: (playing ? 'Mettre en pause : ' : 'Lire la vidéo : ') + y.title,
                      open: () => this.setState({ voirPlay: playing ? null : b.vk }),
                      tap: (e) => {
                        if (playing) return;
                        this.setState({ voirPlay: b.vk });
                      },
                    }
                  : null;
                return Object.assign(o, { isVoir: !!v, voir: v || {} });
              })
            : s.artData
              ? [
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: 'Texte d’illustration pour le prototype. Le corps de l’article s’affichera ici, sous la vidéo qui résume le sujet.',
                  },
                  { isP: false, isH: false, isPub: true, isLire: false, text: '' },
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: 'La vidéo en tête d’article se lance en silence ; un toucher l’ouvre en plein écran, avec le son.',
                  },
                ]
              : [
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: 'La nuit, les sirènes se déclenchent souvent plusieurs fois. Dans les stations de métro transformées en abris, des familles installent matelas et couvertures, et les plus jeunes finissent par y dormir.',
                  },
                  { isP: false, isH: false, isPub: true, isLire: false, text: '' },
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: 'Au matin, la ville reprend son rythme. Les cafés rouvrent, les bureaux fonctionnent avec des générateurs, et chacun consulte les applications d’alerte avant de sortir.',
                  },
                  {
                    isP: false,
                    isH: false,
                    isPub: false,
                    isLire: true,
                    text: 'En Ukraine, l’hiver de tous les dangers pour le réseau électrique',
                  },
                  { isP: false, isH: true, isPub: false, isLire: false, text: 'Partir ou rester' },
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: '« On ne s’habitue pas, on s’adapte », résume une habitante. Partir, beaucoup y ont pensé. Rester reste pour d’autres une manière de résister.',
                  },
                  {
                    isP: true,
                    isH: false,
                    isPub: false,
                    isLire: false,
                    text: 'Texte d’illustration pour le prototype.',
                  },
                ],
      pourVous: (() => {
        const { VB } = this.d();
        const cur = VideoPrototype.realKey(
          s.artData
            ? s.artData.title
            : 'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
        );
        const pool = [];
        Object.keys(VB).forEach((k) => {
          if (k === '__all') return;
          VB[k].items.forEach((it) => {
            const r = this.realArt(it.title);
            if (
              r &&
              !r.partner &&
              !it.live &&
              VideoPrototype.realKey(r.title) !== cur &&
              VideoPrototype.realKey(it.title) !== cur &&
              !pool.some((p) => p.title === r.title)
            )
              pool.push({ title: r.title, img: it.img });
          });
        });
        let h = 0;
        for (let q = 0; q < cur.length; q++) h = (h * 31 + cur.charCodeAt(q)) >>> 0;
        const out = [];
        for (let q = 0; q < 4 && pool.length; q++) out.push(pool[(h + q * 7) % pool.length]);
        return out;
      })(),
      partenaires: [
        {
          type: 'webinar',
          key: 'webprev1',
          title: 'Pour une prévoyance apaisée',
          meta: 'Replay',
          img: 'media/31af3239714c511dcf79fc03a917433b.jpg',
          video: 'media/f3e61e3bb26dea3fee2d5afa78c7b040.mp4',
          duration: '53 min',
        },
        {
          type: 'webinar',
          key: 'webprev2',
          title: 'Prévoyance professionnelle: vous avez aussi un rôle à jouer',
          meta: 'Replay',
          img: 'media/83f7b876faf3d35df2e2b1b094eae1ff.jpg',
          video: 'media/46848278766da8b4245322b070cebb1d.mp4',
          duration: '50 min',
        },
        {
          title:
            'Bateaux solaires, vignobles et château de Chillon: une escapade au rythme tranquille à travers quatre régions lacustres',
          img: VideoPrototype.dsBase() + 'assets/images/eco-3.jpg',
        },
        {
          title: 'L’IA bouleverse les marchés: comment construire un portefeuille réellement diversifié?',
          img: VideoPrototype.dsBase() + 'assets/images/sugg-ia-moins-chers.jpg',
        },
      ],
      ...(() => {
        const A2 = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const pgv = s.artData
          ? s.artData.gif && VideoPrototype.POSTER[s.artData.gif]
          : VideoPrototype.POSTER['media/1eab0d4e5f7fb33f4fa5611c48a12236.mp4'];
        const sh = pgv
          ? [pgv, pgv, pgv]
          : s.artData
            ? s.artData.shots || [s.artData.img, s.artData.img, s.artData.img]
            : [A2('kiev-abri.jpg'), A2('moscou.jpg'), A2('estonie.jpg')];
        return { artS1: sh[0], artS2: sh[1], artS3: sh[2], artFx: 'lt-fx-none' };
      })(),
      ...(() => {
        const all = this.d().VB.__all;
        const gv = s.artData ? s.artData.gif || '' : (all.vb_fort_0 && all.vb_fort_0.gif) || '';
        return {
          artGv: gv,
          artPoster: VideoPrototype.POSTER[gv] || '',
          artHasGv: !!gv,
          artFigD: gv || !s.artData || s.artData.img ? 'block' : 'none',
        };
      })(),
      artGif: s.artData && s.artData.gif ? s.artData.gif : 'media/cd4b83736be04d0bc5e8690988c33880.mp4',
      kievImg: s.artData ? s.artData.img : VideoPrototype.fixSrc(VIDEOS[0].img) || VIDEOS[0].img,
      kievSub: s.artData
        ? (() => {
            const w = String(s.artData.title).split(/\s+/);
            const c = [];
            for (let q = 0; q < w.length; q += 5) c.push(w.slice(q, q + 5).join(' '));
            return c[s.tick % c.length];
          })()
        : VIDEOS[0].subs[s.tick % VIDEOS[0].subs.length],
      isReader: s.screen === 'reader',
      readerAnim: s.closing ? 'lt-sheet-out' : s.rBack ? '' : 'lt-sheet-in',
      hzAnim: s.hzDir ? 'lt-' + s.hzDir + (s.idx % 2 ? 'A' : 'B') : '',
      vb: (() => {
        const { VB } = this.d();
        const o = {};
        Object.keys(VB).forEach((k) => {
          if (k === '__all') return;
          const m = (v) => ({
            gif: v.gif,
            s1: v.s1,
            s2: v.s2,
            s3: v.s3,
            fx: v.fx,
            key: v.key,
            vtitle: v.title,
            vdur: v.dur,
            vstill: v.img,
            rt: v.rt,
            dl: '-' + ((v.key.length * 7 + v.key.charCodeAt(3) * 3) % 9) + 's',
            read: (e) => {
              if (e && e.target && e.target.closest && e.target.closest('button')) return;
              if (v.kiev) this.openArticle();
              else this.openArticle({ title: v.title, img: v.img, dur: v.dur, shots: [v.s1, v.s2, v.s3], fx: v.fx });
            },
          });
          const big = VB[k].leads.length || k === 'regions' ? VB[k].leads : VB[k].videos.slice(0, 1);
          const small = VB[k].videos.filter((v) => big.indexOf(v) < 0);
          o[k] = { rest: VB[k].rest, list: small.map(m), leads: big.map(m) };
        });
        return o;
      })(),
      hzOpen: s.hzIn ? 'lt-sheet-in' : '',
      cardShow: { save: true, playlist: true, audio: true },
      ...(() => {
        const P = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const M = (srcs, fx) => {
          const a = srcs.map(P);
          while (a.length < 3) a.push(a[a.length - 1]);
          return { s1: a[0], s2: a[1], s3: a[2], fx: 'lt-fx-' + fx };
        };
        const mode = s.revMode || (new Date().getHours() < 14 ? 'matin' : 'soir');
        const DATA = {
          matin: [
            [
              'MONDE',
              'Nuit d’alertes sur Kiev',
              'Des centaines de drones ont visé l’Ukraine hier soir. À Kiev, les habitants ont de nouveau passé la nuit dans les abris.',
              ['kiev-abri.jpg', 'moscou.jpg', 'estonie.jpg'],
              'war',
              null,
            ],
            [
              'SUISSE',
              'Plus de vacances pour les apprentis maçons',
              'La nouvelle convention vaudoise accorde une semaine de plus aux apprentis et protège mieux les équipes face aux intempéries.',
              ['suisse-4.jpg'],
              'rain',
              'Les maçons vaudois obtiennent davantage de vacances pour les apprentis et une meilleure protection face aux conditions météorologiques',
            ],
            [
              'ÉCONOMIE',
              'Le tourisme mise sur l’automne',
              'Les stations veulent faire de l’automne une saison forte, après un été record dans les Alpes.',
              ['eco-3.jpg'],
              'sun',
              'Le tourisme suisse veut faire de l’automne une nouvelle saison forte',
            ],
            [
              'SCIENCES',
              'Le Pacifique sonne l’alarme',
              'Avant la COP31, les États insulaires réunis aux Fidji demandent des engagements chiffrés sur la montée des eaux.',
              ['sci-cop31.jpg'],
              'sun',
              'Un sommet en amont de la COP31 aux Fidji pour attirer l’attention internationale sur le Pacifique',
            ],
            [
              'SPORT',
              'Morat-Fribourg, la foule des grands jours',
              'Plus de 9000 coureurs ont pris le départ dimanche, sous un soleil d’automne.',
              ['sport-morat.jpg'],
              'none',
              'A Morat-Fribourg, un monde qui court',
            ],
          ],
          soir: [
            [
              'MONDE',
              'Ukraine : la journée en bref',
              'Les frappes se sont poursuivies sur les infrastructures énergétiques ; Kiev annonce de nouvelles coupures pour la nuit.',
              ['crimee.jpg', 'kiev-abri.jpg', 'estonie.jpg'],
              'war',
              null,
            ],
            [
              'SUISSE',
              'TVA : le Conseil fédéral avance',
              'Le gouvernement propose une hausse de 0,4 point pour financer la 13e rente AVS ; les partis réagissent.',
              ['suisse-2.jpg'],
              'none',
              'Le Conseil fédéral veut relever la TVA de 0,4 point pour financer la 13e rente AVS',
            ],
            [
              'MONDE',
              'Québec : dernière ligne droite',
              'À la veille du vote, les indépendantistes restent en tête des sondages.',
              ['monde-3.jpg'],
              'none',
              'Aux élections québécoises ce lundi, les indépendantistes sont donnés favoris',
            ],
            [
              'CULTURE',
              'L’automne sur les scènes romandes',
              'Théâtre, cirque et humour : notre sélection des spectacles à ne pas manquer cette saison.',
              ['spectacles-automne.jpg'],
              'sun',
              'En Suisse romande, notre sélection des spectacles de théâtre, de cirque et d’humour qui enchanteront l’automne',
            ],
            [
              'SPORT',
              'Un peloton sans oreillettes',
              'Aux Européens de cyclisme, les coureurs ont roulé sans radio : une course plus ouverte que prévu.',
              ['sport-cyclisme.jpg'],
              'none',
              'Aux Championnats d’Europe de cyclisme, un peloton sans Tadej Pogačar, et sans oreillettes',
            ],
          ],
        };
        const L = DATA[mode];
        const ri = s.revI || 0;
        return {
          rev: {
            name: mode === 'matin' ? 'La revue du matin' : 'La revue du soir',
            badge: 'Résumé généré par l’IA',
            sub:
              (mode === 'matin' ? 'L’essentiel de l’actualité d’hier' : 'L’essentiel de la journée') +
              ' · 5 sujets · 30 s',
            homeSub:
              (mode === 'matin' ? 'L’essentiel d’hier' : 'L’essentiel de la journée') + ' en 5 sujets et en images',
            cover: M(L[0][3], L[0][4]),
          },
          revItems: L.map(([rub, title, text, srcs, fx, art], i) =>
            Object.assign(M(srcs, fx), {
              on: i === ri,
              n: i + 1 + '/5',
              rub,
              title,
              text,
              cur: i === ri ? 'true' : 'false',
              op: i === ri ? '1' : '.7',
              ring: i === ri ? 'var(--content-static-light)' : 'transparent',
              go: () => {
                this.setState({ revI: i });
                this.revSchedule();
              },
              read: () => {
                clearTimeout(this.revT);
                if (!art) this.openArticle();
                else
                  this.openArticle({
                    title: art,
                    img: P(srcs[0]),
                    shots: M(srcs, fx) && [P(srcs[0]), P(srcs[1] || srcs[0]), P(srcs[2] || srcs[0])],
                    fx: 'lt-fx-' + fx,
                  });
              },
            }),
          ),
          revSegs: L.map((_, i) => ({
            w: i < ri ? '100%' : '0%',
            cls: i === ri ? (ri % 2 ? 'lt-segA' : 'lt-segB') : '',
          })),
          isRevue: s.screen === 'revue',
          openRevue: () => this.openRevue(),
          closeRevue: () => this.closeRevue(),
          revPrev: () => this.revGo(-1),
          revNext: () => this.revGo(1),
          revModes: [
            ['matin', 'Matin'],
            ['soir', 'Soir'],
          ].map(([k, l]) => ({
            label: l,
            on: mode === k ? 'true' : 'false',
            go: () => this.setState({ revMode: k, revI: 0 }),
            style:
              'height: 32px; padding: 0 12px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: var(--text-sm-font-size); font-weight: 500; cursor: pointer; ' +
              (mode === k
                ? 'background: var(--background-base-enable); color: var(--content-base-enable);'
                : 'background: transparent; color: var(--content-secondary-enable);'),
          })),
        };
      })(),
      hzBtnB: s.hzCtrl || isDesk ? 64 : 16,
      ctrlOp: s.hzCtrl || isDesk ? 1 : 0,
      ctrlPe: s.hzCtrl || isDesk ? 'auto' : 'none',
      hz,
      backToShort: () => this.setState({ screen: 'reader', rBack: true, adShow: null }),
      ad: (() => {
        const a = s.adShow;
        const okScreen =
          a && ((a.kind === 'short' && s.screen === 'reader') || (a.kind === 'video' && s.screen === 'horiz'));
        const ADS = [
          [
            'media/7bb73044cc49fd717cea2d74aeca0e3b.jpg',
            'Maison Aurèle · annonce fictive',
            'Le temps, à votre poignet.',
          ],
          [
            'media/c1f9f985107f6098dcf8a77a715a50df.jpg',
            'Rail Alpin · annonce fictive',
            'Traversez les Alpes cet hiver.',
          ],
          ['media/0645ed8721ac34bb03e67b347ddc0d36.jpg', 'Festival du Lac · annonce fictive', 'Billetterie ouverte.'],
        ];
        const A = ADS[(a ? a.n : 0) % ADS.length];
        const lft = a ? Math.max(0, a.left) : 0;
        const land = s.landscape && s.screen === 'horiz';
        return {
          on: !!okScreen,
          img: A[0],
          brand: A[1],
          line: A[2],
          left: '0:' + String(Math.max(0, a ? a.left + 8 : 0)).padStart(2, '0'),
          top: land ? 16 : 60,
          bottom: land ? 20 : 48,
          locked: lft > 0,
          skipOpacity: lft > 0 ? 0.7 : 1,
          skipLabel: lft > 0 ? 'Passer dans ' + lft + ' s' : 'Passer la publicité ›',
          skip: () => {
            if (lft <= 0) this.setState({ adShow: null });
          },
        };
      })(),
      isLongPortrait: isLong && !hzLand,
      isLongLandscape: isLong && hzLand,
      isCatalog: s.screen === 'catalog',
      isPush: s.screen === 'push',
      isVideos: s.screen === 'videos' || (s.screen === 'reader' && s.readerFrom === 'videos'),
      pageVids: PAGE.map((v, i) => ({
        img: v.thumb || v.img,
        drawn: !v.thumb,
        tag1: v.tag1,
        tag2: v.tag2,
        th: v.th,
        title: v.title,
        dur: v.dur,
        views: v.views,
        ago: v.ago,
        hasProg: v.prog > 0,
        prog: v.prog + '%',
        aria: 'Regarder la vidéo : ' + v.title,
        open: () => this.openReader(i, false, 'page'),
      })),
      muted: s.muted,
      unmuted: !s.muted,
      muteLabel: s.muted ? 'Activer le son' : 'Couper le son',
      toggleMute: stopAnd(() => this.setState({ muted: !s.muted })),
      uneRef: this.uneRef,
      carRef: this.carRef,
      uneKb: uneOn ? 'lt-kb' : '',
      unePulse: uneOn ? 'lt-pulse' : '',
      unePlaying: uneOn,
      uneState: uneOn ? 'Lecture muette' : 'En pause',
      uneSubOn: uneOn,
      uneSub: VIDEOS[0].subs[s.tick % VIDEOS[0].subs.length],
      hvDown: (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        e.stopPropagation();
        const sc = e.currentTarget;
        if (sc._snapT) clearTimeout(sc._snapT);
        sc.style.scrollSnapType = 'none';
        sc.style.cursor = 'grabbing';
        this.hvd = { x: e.clientX, left: sc.scrollLeft, moved: false };
        try {
          sc.setPointerCapture(e.pointerId);
        } catch (_) {}
      },
      hvMove: (e) => {
        const d = this.hvd;
        if (!d) return;
        e.stopPropagation();
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 4) d.moved = true;
        e.currentTarget.scrollLeft = d.left - dx;
      },
      hvUp: (e) => {
        const d = this.hvd;
        if (!d) return;
        this.hvd = null;
        e.stopPropagation();
        const sc = e.currentTarget;
        sc.style.cursor = 'grab';
        try {
          sc.releasePointerCapture(e.pointerId);
        } catch (_) {}
        const c0 = sc.children[0];
        const step = c0 ? c0.offsetWidth + 10 : sc.clientWidth;
        const dx = e.clientX - d.x;
        const n = sc.children.length;
        let i = Math.round(sc.scrollLeft / step);
        if (dx < -40) i = Math.max(i, Math.floor(d.left / step + 0.5) + 1);
        else if (dx > 40) i = Math.min(i, Math.floor(d.left / step + 0.5) - 1);
        i = Math.max(0, Math.min(n - 1, i));
        sc.scrollTo({ left: i * step, behavior: 'smooth' });
        sc._snapT = setTimeout(() => {
          sc.style.scrollSnapType = 'x mandatory';
        }, 500);
        if (d.moved) {
          const sw = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            sc.removeEventListener('click', sw, true);
          };
          sc.addEventListener('click', sw, true);
          setTimeout(() => sc.removeEventListener('click', sw, true), 400);
        }
      },
      hvOnScroll: (e) => {
        const sc = e.currentTarget;
        const max = sc.scrollWidth - sc.clientWidth;
        const p = max > 0 ? sc.scrollLeft / max : 0;
        const v = sc.clientWidth / (sc.scrollWidth || 1);
        if (Math.abs(p - (this.state.hvPos || 0)) > 0.01 || Math.abs(v - (this.state.hvVis || 0)) > 0.01)
          this.setState({ hvPos: p, hvVis: v });
      },
      hvBar: (() => {
        const n = CATS[0].items.length;
        const v = Math.min(1, Math.max(1 / n, s.hvVis || 1 / n));
        const p = s.hvPos || 0;
        return {
          width: (v * 100).toFixed(1) + '%',
          left: ((1 - v) * p * 100).toFixed(1) + '%',
          label: Math.min(n, Math.round(p * (n - 1)) + 1) + ' / ' + n,
        };
      })(),
      vidLayout: isTab ? 'tablet' : 'mobile',
      topFlex: isTab ? '1 1 0' : '0 0 82%', // tablet: the 4 top cards share the width
      homeVidItems: CATS[0].items
        .slice(0, 5)
        .map((v) => ({
          title: v.title,
          rubric: v.tag2 || v.rub,
          duration: v.dur,
          still: v.img || v.himg,
          video: v.clipV || v.clipH || undefined,
          subtitles:
            v.subs && v.subs.length ? v.subs.map((t, k) => ({ from: k * 3, to: k * 3 + 3, text: t })) : undefined,
        })),
      homeVids: CATS[0].items
        .slice(0, 5)
        .map((v, i) => ({
          i: String(i),
          title: v.title,
          dur: v.dur,
          rub: v.tag2 || v.rub,
          aria: 'Regarder la vidéo : ' + v.title,
          poster: v.img || v.himg,
          hasClip: !!(v.clipV || v.clipH),
          clip: v.clipV || v.clipH || '',
          showDur: !(s.ov && s.ov.act === 'v' + i),
          smallDur: !isDesk && !(s.ov && s.ov.act === 'v' + i),
          showTitle: !(isDesk && s.ov && s.ov.act === 'v' + i) && !(isDesk && v.typo),
          subOn: !!(s.ov && s.ov.act === 'v' + i),
          grad: isDesk && v.typo ? '0' : '1',
          bigPlay: isDesk && !(s.ov && s.ov.act === 'v' + i),
          sub: v.subs && v.subs.length ? v.subs[(s.tick + i) % v.subs.length] : '',
        })),
      railDown: (e) => {
        if (e.pointerType !== 'mouse') return;
        const sc = e.currentTarget;
        this.rail = { x: e.clientX, left: sc.scrollLeft, moved: false };
      },
      railMove: (e) => {
        const r = this.rail;
        if (!r) return;
        const dx = e.clientX - r.x;
        if (Math.abs(dx) > 4) r.moved = true;
        e.currentTarget.scrollLeft = r.left - dx;
      },
      railUp: (e) => {
        const r = this.rail;
        this.rail = null;
        if (r && r.moved) {
          const sc = e.currentTarget;
          const sw = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            sc.removeEventListener('click', sw, true);
          };
          sc.addEventListener('click', sw, true);
        }
      },
      openUne: () => this.openReader(0, false),
      openEnergie: () => this.openReader(5, false),
      openLongGlacier: () => this.openLong('glacier', 'home'),
      goVideoTab: () => this.openVideoPage(),
      goCatalog: stopAnd(() => this.go({ screen: 'videos', iosTab: this.vidTab() })),
      goHome: stopAnd(() => this.closeReader()),
      onHomeScroll: (e) => {
        const sc = e.currentTarget;
        const el = this.navRef.current;
        if (!el) return;
        const y = sc.scrollTop;
        const last = this.lastY || 0;
        el.style.transform = y > last && y > el.offsetHeight ? 'translateY(-100%)' : 'translateY(0)';
        this.lastY = y;
      },
      navRef: this.navRef,
      yes: true,
      zero: 0,
      feedRef: this.feedRef,
      noop: (e) => {
        if (e && e.preventDefault) e.preventDefault();
      },
      dhX: (e) => {
        const k = e.currentTarget.getAttribute('data-sec');
        this.setState({ dhHide: Object.assign({}, this.state.dhHide || {}, { [k]: true }) });
      },
      carGo: (e) => {
        const b = e.currentTarget;
        const r = b.closest('[data-car]');
        const tr = r && r.querySelector('[data-track]');
        if (!tr) return;
        tr.scrollBy({ left: (+b.getAttribute('data-dir') || 1) * tr.clientWidth * 0.75, behavior: 'smooth' });
      },
      carScroll: (e) => {
        const tr = e.currentTarget;
        const th = tr.parentNode.querySelector('[data-cthumb]');
        if (!th || !tr.scrollWidth) return;
        th.style.width = Math.min(100, (tr.clientWidth / tr.scrollWidth) * 100) + '%';
        th.style.left = (tr.scrollLeft / tr.scrollWidth) * 100 + '%';
      },
      topScroll: (e) => {
        const tr = e.currentTarget;
        const r = tr.getBoundingClientRect();
        const c = tr.querySelectorAll('[data-topcard]')[1];
        if (!c) return;
        const b = c.getBoundingClientRect();
        if (!b.width) return;
        const v = Math.max(0, Math.min(b.right, r.right) - Math.max(b.left, r.left)) / b.width;
        const on = v >= 0.85;
        if (on !== !!this.state.topVidVis) this.setState({ topVidVis: on });
      },
      topApp: (() => {
        const A = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const CI = CATS[0].items;
        const di = CI.findIndex((x) => x.key === 'diet');
        const dv = CI[di] || (CATS[0].allItems || []).find((x) => x.key === 'diet') || {};
        const R = (title) => () =>
          this.openArticle({ title, img: '', gif: '', dur: '0:20', shots: ['', '', ''], fx: 'lt-fx-none' });
        return [
          {
            title: 'Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive',
            live: true,
            meta: 'Il y a 2 h.',
            isVid: false,
            notVid: true,
            read: R('En direct, Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive'),
          },
          {
            title: 'De Weight Watchers à l’Antiquité, histoire des injonctions alimentaires',
            live: false,
            meta: 'Vidéo · 4:50',
            isVid: true,
            notVid: false,
            rub: 'Société',
            subs: [
              { from: 0, to: 3, text: 'Compter les calories, bannir le gras, manger cru…' },
              { from: 3, to: 6, text: 'Les injonctions alimentaires ne datent pas d’hier.' },
              { from: 6, to: 9, text: 'Déjà dans l’Antiquité, on prescrivait des régimes.' },
              { from: 9, to: 999, text: 'Retour sur deux mille ans de diètes.' },
            ],
            img: 'media/2d91147b4a35e2a3dbfe79694594ef32.jpg',
            auto: s.topVidVis === undefined ? isTab : !!s.topVidVis,
            clip: dv.clipH || dv.clipV || '',
            dur: '4:50',
            read: (e) => {
              if (e && e.target && e.target.closest && e.target.closest('button')) return;
              if (di < 0) {
                this.setState({ leadItem: dv });
                this.openReader(-1, false);
                return;
              }
              this.setState({ cat: 'latest' });
              this.state.cat = 'latest';
              this.openReader(di, false, 'page');
            },
          },
          {
            title: 'Suivez la BNS en direct : le taux directeur maintenu, la conférence commence',
            live: false,
            meta: 'Il y a 35 min.',
            isVid: false,
            notVid: true,
            read: R('Suivez la BNS en direct : le taux directeur maintenu, la conférence commence'),
          },
          {
            title: 'Tour de France, étape 12 : les échappés résistent dans les Pyrénées',
            live: false,
            meta: 'Il y a 12 min.',
            isVid: false,
            notVid: true,
            read: R('Tour de France, étape 12 : les échappés résistent dans les Pyrénées'),
          },
        ];
      })(),
      svOnly: { save: true },
      topItems: [
        {
          title: 'En direct, Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive',
          time: 'Il y a 2 h.',
        },
        {
          title: 'De Weight Watchers à l’Antiquité, histoire des injonctions alimentaires',
          time: 'Vidéo · 4:50',
          image: 'media/9bc7727cf744200f7dd64635cc6d0bab.jpg',
        },
        {
          title: 'Suivez la BNS en direct : le taux directeur maintenu, la conférence commence',
          time: 'Il y a 35 min.',
        },
        { title: 'Tour de France, étape 12 : les échappés résistent dans les Pyrénées', time: 'Il y a 12 min.' },
      ],
      ovs: (() => {
        const SH = [
          ['scale(1.18)', '30% 40%', 'none'],
          ['scale(1.45)', '68% 35%', 'contrast(1.08) saturate(1.1)'],
          ['scale(1.06)', '50% 50%', 'none'],
          ['scale(1.32)', '25% 65%', 'contrast(1.05)'],
          ['scale(1.6)', '55% 45%', 'saturate(1.15)'],
        ];
        const shotOf = (on) => {
          const sh = on ? SH[s.tick % SH.length] : ['scale(1)', '50% 50%', 'grayscale(.15)'];
          const t = on ? (s.tick * 2.2) % 60 : 0;
          return {
            shot: sh[0],
            origin: sh[1],
            grade: sh[2],
            drift: on ? 'lt-drift' : '',
            cut: s.tick % 2 ? 'lt-flashA' : 'lt-flashB',
            time: '0:' + String(Math.floor(t)).padStart(2, '0'),
          };
        };
        const art = (k) => k === 'kiev' || k[0] === 'a';

        return (s.ov ? Object.keys(s.ov) : [])
          .filter((key) => key !== 'act' && s.ov[key])
          .map((key) => {
            const o = s.ov[key];
            const on = s.ov.act === key;
            if (/^v\d+$/.test(key)) {
              return null;
              const P0 = PAGE[o.vi] || PAGE[0];
              return Object.assign(
                {
                  x: o.x,
                  y: o.y,
                  w: o.w,
                  h: o.h,
                  img: o.src,
                  kb: '',
                  playing: on,
                  paused: !on,
                  dur: P0.dur,
                  hasSub: false,
                  sub: '',
                  aria: 'Regarder la vidéo : ' + P0.title,
                  isArt: false,
                  vc: true,
                  open: () => {
                    this.setState({ cat: 'latest' });
                    this.openReader(o.vi || 0, false, 'page');
                  },
                },
                shotOf(on),
              );
            }
            if (key[0] === 'a' || key.indexOf('vb_') === 0) {
              const item = {
                title: o.title,
                img: o.src,
                wide: true,
                rub: 'VIDÉO',
                fmt: 'COURT',
                dur: o.dur,
                subs: [],
                long: null,
              };
              const words = String(o.title)
                .replace(/^En vidéo\s*[–-]\s*/i, '')
                .split(/\s+/);
              const caps = [];
              for (let w = 0; w < words.length; w += 5) caps.push(words.slice(w, w + 5).join(' '));
              return Object.assign(
                {
                  x: o.x,
                  y: o.y,
                  w: o.w,
                  h: o.h,
                  img: o.src,
                  kb: on ? 'lt-kb' : '',
                  playing: on,
                  paused: !on,
                  dur: o.dur,
                  hasSub: false,
                  sub: caps.length ? caps[s.tick % caps.length] : '',
                  aria: 'Lire l’article : ' + o.title,
                  isArt: true,
                  vc: key.indexOf('vb_') === 0,
                  preview: key.indexOf('vb_') === 0,
                  open: () => {
                    if (key.indexOf('vb_') === 0) {
                      if (o.kiev) this.openArticle();
                      else this.openArticle({ title: o.title, img: o.src, dur: o.dur });
                      return;
                    }
                    this.setState({ leadItem: item });
                    this.openReader(-1, false);
                  },
                },
                shotOf(on),
              );
            }
            if (key.indexOf('cell_') === 0) {
              const CT = {
                cell_sugg:
                  'Incertitude, confiance et coopération: pourquoi certaines sociétés résistent-elles mieux aux chocs?',
                cell_most:
                  'Permis et seniors: alors que la population vieillit, les méthodes d’évaluation de la conduite après 75 ans sont de plus en plus contestées',
              };
              const ttl = CT[key];
              return Object.assign(
                {
                  x: o.x,
                  y: o.y,
                  w: o.w,
                  h: o.h,
                  img: o.src,
                  kb: '',
                  playing: on,
                  paused: !on,
                  dur: '0:20',
                  hasSub: false,
                  sub: '',
                  aria: 'Lire l’article : ' + ttl,
                  isArt: true,
                  topCard: true,
                  vc: true,
                  preview: true,
                  vtitle: ttl,
                  vstill: o.src,
                  vcCls: on ? 'lt-vcon' : '',
                  open: () => this.openArticle({ title: ttl, img: o.src, dur: '0:20' }),
                },
                shotOf(on),
              );
            }
            if (key === 'top2') {
              const it = CATS[0].items;
              const di = Math.max(
                0,
                it.findIndex((x) => x.key === 'diet'),
              );
              const d = it[di];
              return Object.assign(
                {
                  x: o.x,
                  y: o.y,
                  w: o.w,
                  h: o.h,
                  img: d.img,
                  kb: '',
                  playing: on,
                  paused: !on,
                  dur: d.dur,
                  hasSub: false,
                  sub: '',
                  aria: 'Regarder la vidéo : ' + d.title,
                  isArt: false,
                  vc: true,
                  preview: true,
                  topCard: false,
                  vert: true,
                  vposter: d.img,
                  vclip: d.clipV || d.clipH,
                  vtitle: d.title,
                  vrub: 'VIDÉO · ' + (d.tag2 || '').toUpperCase(),
                  vsub: d.subs && d.subs.length ? d.subs[s.tick % d.subs.length] : '',
                  showDur: !on,
                  open: () => {
                    this.setState({ cat: 'latest' });
                    this.openReader(di, false, 'page');
                  },
                },
                shotOf(on),
              );
            }
            const vi = key === 'kiev' ? 0 : VIDEOS.length - 1;
            const v = VIDEOS[vi];
            return Object.assign(
              {
                x: o.x,
                y: o.y,
                w: o.w,
                h: o.h,
                img: v.img,
                kb: on ? 'lt-kb' : '',
                playing: on,
                paused: !on,
                dur: v.dur,
                hasSub: false,
                sub: v.subs.length ? v.subs[s.tick % v.subs.length] : '',
                aria: 'Regarder la vidéo : ' + v.title,
                isArt: key === 'kiev',
                open: () => {
                  if (key === 'top2') {
                    this.setState({ cat: 'latest' });
                    this.openReader(0, false, 'page');
                    this.toVideo();
                    return;
                  }
                  this.openReader(vi, false);
                },
                topCard: key === 'top2',
                vc: key === 'top2',
                vtitle: 'En vidéo – ' + v.title,
                vstill: VideoPrototype.fixSrc(v.img) || v.img,
                vcCls: on ? 'lt-vcon' : '',
                vstyle: { width: '100%', height: '100%', aspectRatio: 'auto' },
              },
              shotOf(on),
            );
          })
          .filter(Boolean);
      })().map((o) =>
        Object.assign(
          o,
          o.vc
            ? {
                full: false,
                bg: 'transparent',
                pe: 'none',
                muteR: o.playing && !o.preview ? 2 : -999,
                muteT: 2,
                eqR: o.preview ? -999 : 14,
                eqT: 52,
              }
            : {
                full: true,
                bg: 'var(--background-static-dark-raised)',
                pe: 'auto',
                muteR: 2,
                muteT: 2,
                eqR: 12,
                eqT: Math.max(0, o.h - 26),
              },
          { pill: false, pausedPill: o.paused && o.full },
        ),
      ),
      iosTabs: this.navBottom().map((t, i) => ({
        label: t.label,
        icon: t.icon,
        hasBadge: t.id === 'videos' && !s.vidSeen && (s.vidNew === undefined ? 3 : s.vidNew) > 0,
        badge: String(s.vidNew === undefined ? 3 : s.vidNew),
        badgeAria: (s.vidNew === undefined ? 3 : s.vidNew) + ' nouvelles vidéos',
        current: s.iosTab === i ? 'page' : 'false',
        weight: s.iosTab === i ? 700 : 500,
        go: () =>
          t.id === 'videos'
            ? (this.setState({ vidSeen: true, iosTab: i }), this.openVideoPage())
            : i === 0
              ? this.go({ screen: 'home', iosTab: 0, searching: false })
              : this.setState({ iosTab: i }),
      })),
      pillX: 6 + Math.max(0, s.iosTab) * 95,
      pillW: 95,
      pillL: 'calc(6px + ' + Math.max(0, s.iosTab) + ' * (100% - 12px) / ' + this.navBottom().length + ')',
      pillWc: s.iosTab < 0 ? '0px' : 'calc((100% - 12px) / ' + this.navBottom().length + ')',
      searching: s.searching,
      notSearching: !s.searching,
      startSearch: () => this.setState({ searching: true }),
      stopSearch: () => this.setState({ searching: false, iosTab: 0 }),

      onCarScroll: (e) => {
        const k = Math.max(0, Math.min(CAR.length - 1, Math.round(e.currentTarget.scrollLeft / 252)));
        if (k !== this.state.car) this.setState({ car: k });
      },
      carItems,
      slides,
      segs,
      stackY: -s.idx * 100 + '%',
      textBottom: navShown ? 56 : 78,
      railBottom: 48,
      hintBottom: navShown ? 30 : 46,
      showSwipeHint: s.idx < LIST.length - 1,
      homeScRef: this.homeScRef,
      homeDown: (e) => {
        const el = this.homeScRef.current;
        if (!el || e.pointerType !== 'mouse' || e.button !== 0) return;
        this.hdrag = {
          tapStop: !!(el._gl && performance.now() - el._gl < 150),
          y: e.clientY,
          top: el.scrollTop,
          moved: false,
          el,
          v: 0,
          t: performance.now(),
          py: e.clientY,
        };
        if (el._raf) cancelAnimationFrame(el._raf);
        el._gl = 0;
        if (e.preventDefault) e.preventDefault();
        const sel = window.getSelection && window.getSelection();
        if (sel && sel.removeAllRanges) sel.removeAllRanges();
      },
      homeMove: (e) => {
        const d = this.hdrag;
        if (!d) return;
        if (e.buttons === 0) {
          this.hdrag = null;
          d.el.style.cursor = '';
          return;
        }
        const r = d.el.getBoundingClientRect();
        const k = r.height / (d.el.offsetHeight || r.height) || 1;
        const dy = (e.clientY - d.y) / k;
        if (!d.moved && Math.abs(dy) > 8) {
          d.moved = true;
          d.el.style.cursor = 'grabbing';
        }
        if (d.moved) {
          d.el.scrollTop = d.top - dy;
          const now = performance.now();
          if (now > d.t) {
            d.v = (e.clientY - d.py) / k / (now - d.t);
            d.t = now;
            d.py = e.clientY;
          }
        }
      },
      homeUp: () => {
        const d = this.hdrag;
        this.hdrag = null;
        if (!d) return;
        if (!d.moved) {
          if (d.tapStop) {
            const sw0 = (ev) => {
              ev.stopPropagation();
              ev.preventDefault();
              d.el.removeEventListener('click', sw0, true);
            };
            d.el.addEventListener('click', sw0, true);
            setTimeout(() => d.el.removeEventListener('click', sw0, true), 300);
          }
          return;
        }
        d.el.style.cursor = '';
        const swallow = (ev) => {
          ev.stopPropagation();
          ev.preventDefault();
          d.el.removeEventListener('click', swallow, true);
        };
        d.el.addEventListener('click', swallow, true);
        setTimeout(() => d.el.removeEventListener('click', swallow, true), 300);
        let v = d.v,
          last = performance.now();
        if (Math.abs(v) > 0.1) {
          const stepF = (now) => {
            const dt = Math.min(32, now - last);
            last = now;
            d.el.scrollTop -= v * dt;
            v *= Math.pow(0.996, dt);
            if (Math.abs(v) > 0.02) {
              d.el._gl = performance.now();
              d.el._raf = requestAnimationFrame(stepF);
            } else d.el._gl = 0;
          };
          d.el._raf = requestAnimationFrame(stepF);
        }
      },
      catName: CAT.name,
      sheet: !!s.sheet,
      readerTouch: s.sheet ? 'pan-y' : 'none',
      rdInset: 0,
      rdLand: s.landscape && !wide ? 'lt-rland' : '',
      mediaL: rdWide ? 'calc(50% - ' + colW / 2 + 'px)' : s.landscape ? 'calc(50% - 111px)' : '0px',
      mediaW: rdWide ? colW + 'px' : s.landscape ? '222px' : '100%',
      textR: rdWide || s.landscape ? 'auto' : '72px',
      textMax: rdWide ? '340px' : s.landscape ? '290px' : 'none',
      railRight: rdWide ? 'calc(50% - ' + (colW / 2 - 8) + 'px)' : '10px',
      barL: rdWide ? 'calc(50% - ' + (colW / 2 - 12) + 'px)' : '16px',
      barW: rdWide ? colW - 24 + 'px' : 'calc(100% - 32px)',
      subWide: rdWide,
      dropRef: this.dropRef,
      dropDown: (e) => {
        e.stopPropagation();
        const el = this.dropRef.current;
        if (!el || e.pointerType !== 'mouse') return;
        this.drag = { y: e.clientY, top: el.scrollTop, moved: false, id: e.pointerId, el };
      },
      dropMove: (e) => {
        const d = this.drag;
        if (!d) return;
        if (e.buttons === 0) {
          this.drag = null;
          return;
        }
        e.stopPropagation();
        const r = d.el.getBoundingClientRect();
        const k = r.height / (d.el.offsetHeight || r.height) || 1;
        const dy = (e.clientY - d.y) / k;
        if (Math.abs(dy) > 4 && !d.moved) {
          d.moved = true;
          try {
            d.el.setPointerCapture(d.id);
          } catch (_) {}
        }
        if (d.moved) d.el.scrollTop = d.top - dy;
      },
      dropUp: (e) => {
        e.stopPropagation();
        const d = this.drag;
        this.drag = null;
        if (d && d.moved) {
          this.justDragged = Date.now();
          try {
            d.el.releasePointerCapture(d.id);
          } catch (_) {}
        }
      },
      catQ: s.catQ || '',
      setCatQ: (v) => this.setState({ catQ: v || '' }),
      get catsEmpty() {
        return !!(s.catQ || '').trim() && this.cats.length === 0;
      },
      openCats: (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        this.setState({ sheet: true }, () => this.railToCurrent());
      },
      toggleCats: (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const open = !s.sheet;
        this.setState({ sheet: open }, () => open && this.railToCurrent());
      },
      // the list follows the video: when the playing video changes while the drawer is open, glide to it
      _railFollow: (() => {
        if (s.sheet && this._railIdx !== s.idx) {
          const first = this._railIdx === undefined;
          this._railIdx = s.idx;
          if (!first) this.railToCurrent(true);
        }
        if (!s.sheet) this._railIdx = undefined;
        return null;
      })(),
      // user menu (behind the user icon): the design system's AccountMenu, with its Notifications page
      navOpen: !!s.navOpen,
      navPe: s.navOpen ? 'auto' : 'none',
      navLayout: isDesk ? 'side' : isTab ? 'center' : 'bottom',
      navWeb: s.chan === 'web' || isDesk,
      navRub: this.navRubrics(),
      navSc: this.navShortcuts(),
      openNavCustom: () => this.setState({ navOpen: true }),
      closeNavCustom: () => this.setState({ navOpen: false }),
      saveNavCustom: (v) =>
        this.setState({
          navOpen: false,
          navRub: v.rubrics,
          navSc: v.shortcuts,
          iosTab: s.screen === 'home' ? 0 : s.iosTab,
        }),
      accOpen: !!s.accOpen,
      accPe: s.accOpen ? 'auto' : 'none',
      openAccount: () => this.setState({ accOpen: true }),
      closeAccount: () => this.setState({ accOpen: false }),
      catsPressed: s.sheet ? 'true' : 'false',
      catsTitle: s.sheet ? 'Fermer En continu' : 'Ouvrir En continu',
      catsBg: s.sheet
        ? 'var(--background-base-enable)'
        : 'color-mix(in srgb, var(--content-static-light) 12%, transparent)',
      catsFg: s.sheet ? 'var(--content-base-enable)' : 'var(--content-static-light)',
      closeCats: () => this.setState({ sheet: false }),
      stop: (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
      },
      isMosaic: s.screen === 'mosaic' || ((s.screen === 'reader' || s.screen === 'horiz') && s.readerFrom === 'mosaic'),
      mosAnim: s.screen === 'mosaic' && s.mosIn && !isDesk ? 'lt-push-in' : '',
      openMosaicArchive: () => this.openMosaic(),
      mosArchStyle:
        'height: 32px; padding: 0 12px; border: 0; border-radius: 9999px; display: flex; align-items: center; font-size: var(--text-sm-font-size); text-align: left; cursor: pointer; font-family: var(--font-sans); ' +
        (s.screen === 'mosaic'
          ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
          : 'background: transparent; color: var(--content-secondary-enable); font-weight: 500;'),
      vpModes: [
        ['feed', 'Fil'],
        ['mosaic', 'Mosaïque'],
      ].map(([k, l]) => {
        const on = (s.vpMode || 'feed') === k;
        return {
          label: l,
          on: on ? 'true' : 'false',
          bg: on ? 'var(--background-base-enable)' : 'transparent',
          fg: on ? 'var(--content-base-enable)' : 'var(--content-secondary-enable)',
          go: () => this.setState({ vpMode: k }, () => this.openVideoPage()),
        };
      }),
      multiBtn: {
        isOn: !!s.multi,
        on: s.multi ? 'true' : 'false',
        label: s.multi ? 'Lecture simultanée : activée' : 'Lecture simultanée : désactivée',
        bg: s.multi ? 'var(--background-invert-enable)' : 'var(--background-base-enable)',
        fg: s.multi ? 'var(--content-invert-enable)' : 'var(--content-base-enable)',
        go: () => this.setState({ multi: !s.multi }, () => this.measureKiev()),
      },
      revueBtn: {
        on: s.screen === 'revue' ? 'true' : 'false',
        bg: s.screen === 'revue' ? 'var(--background-invert-enable)' : 'var(--background-base-enable)',
        fg: s.screen === 'revue' ? 'var(--content-invert-enable)' : 'var(--content-base-enable)',
        go: () => this.openRevue(),
      },
      onRevue: s.screen === 'revue' && !s.testMode,
      onVideoPage,
      onHomePage: cur === 'home',
      onFmt: ['reader', 'horiz', 'long'].indexOf(s.screen) >= 0 && !s.testMode,
      get fmtShown() {
        return (this.fmtModes || []).filter((m) => m.dis !== 'true');
      },
      fmtModes: (() => {
        const it = HC || {};
        const any = !!(it.clipV || it.clipH);
        const has = { short: !!it.clipV || !any, normal: !!it.clipH || !any, long: !!it.long };
        const curF = s.screen === 'reader' ? 'short' : s.screen === 'horiz' ? 'normal' : 'long';
        const act = {
          short: () => this.setState({ screen: 'reader', rBack: true, adShow: null }),
          normal: () => {
            this.state.hzCtrl = false;
            this.state.hzDir = null;
            this.state.hzIn = false;
            this.setState({ screen: 'horiz', adShow: null });
          },
          long: () => this.openLong(it.long, s.screen === 'horiz' ? 'horiz' : 'reader'),
        };
        const sl = VideoPrototype.isSameLen(it) || VideoPrototype.isSameLen(this.curVid());
        return [
          ['short', sl ? 'Vertical' : 'Version courte'],
          ['normal', sl ? 'Horizontal' : 'Version longue'],
          ['long', 'Grand format'],
        ].map(([k, l]) => {
          const on = curF === k;
          const ok = has[k];
          return {
            label: l,
            on: on ? 'true' : 'false',
            dis: ok ? 'false' : 'true',
            bg: on ? 'var(--background-base-enable)' : 'transparent',
            fg: on ? 'var(--content-base-enable)' : 'var(--content-secondary-enable)',
            dbg: on ? 'var(--content-static-light)' : 'transparent',
            dfg: on ? 'var(--background-static-dark-raised)' : 'var(--content-static-light)',
            op: ok ? '1' : '0.38',
            cur: ok ? 'pointer' : 'default',
            go: () => {
              if (ok && !on) act[k]();
            },
          };
        });
      })(),
      chipDown: (e) => {
        if (e.pointerType !== 'mouse') return;
        this.chip = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
      },
      chipMove: (e) => {
        const c = this.chip;
        if (!c) return;
        const dx = e.clientX - c.x;
        if (Math.abs(dx) > 4) c.moved = true;
        e.currentTarget.scrollLeft = c.left - dx;
      },
      chipUp: (e) => {
        const c = this.chip;
        this.chip = null;
        if (c && c.moved) {
          const el = e.currentTarget;
          const sw = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            el.removeEventListener('click', sw, true);
          };
          el.addEventListener('click', sw, true);
        }
      },
      chipWheel: (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) e.currentTarget.scrollLeft += e.deltaY;
      },
      mosCats: CATS.map((c) => {
        const on = c.id === s.cat;
        return {
          name: c.name,
          on: on ? 'true' : 'false',
          bg: on ? 'var(--content-static-light)' : 'transparent',
          fg: on ? 'var(--background-static-dark-raised)' : 'var(--content-static-light)',
          bd: on ? 'transparent' : 'color-mix(in srgb, var(--content-static-light) 33%, transparent)',
          op: c.live ? '1' : '0.38',
          cur: c.live ? 'pointer' : 'default',
          dis: c.live ? 'false' : 'true',
          pick: () => {
            if (c.live) this.setState({ cat: c.id, mosIn: false });
          },
        };
      }),
      mosSecs: (() => {
        if (!isDesk) return [];
        const { IMG: IM } = this.d();
        const B = (u) => VideoPrototype.fixSrc(u) || u;
        const real = (cat, n, f) =>
          (cat ? cat.items : [])
            .map((v, i) => [v, i])
            .filter(([v]) => (f ? f(v) : true))
            .slice(0, n)
            .map(([v, i]) => ({
              img: v.event ? v.himg || v.thumb || B(v.img) : v.vimg || B(v.img),
              ar: v.event ? '16 / 9' : '9 / 16',
              title: v.typo ? '' : v.title,
              dur: v.dur || '',
              hasClip: !!(v.clipV || v.clipH),
              clip: v.clipV || v.clipH || '',
              bd: v.badge === 'WEBINAIRE' ? 'inset 0 0 0 1px var(--border-secondary-enable)' : 'none',
              isEv: !!v.event,
              notEv: !v.event,
              vType: v.badge === 'WEBINAIRE' ? 'webinar' : 'live',
              vTag: v.badge === 'LIVE' ? 'Live' : v.badge === 'ÉVÉNEMENT' ? 'Événement' : '',
              vStill:
                {
                  evbns: 'media/6e591a09ffb7e06db379e3673e990ef9.jpg',
                  evsuisse: 'media/7a6965f623cf53b9826c1b4584f8f6fa.jpg',
                  evberset: 'media/a6b312641e466c1efd32a4ad9dfe9dd7.jpg',
                  evsante: 'media/b464be0f23f3b6c9efdb9f4968534f4e.jpg',
                  evsud: 'media/5b3d901d808b69e45e799ac02ff22cd8.jpg',
                  webprev1: 'media/706ea19c66386860c231cae9a9b9509d.jpg',
                  webprev2: 'media/27472ac0ccf34b2ed25546f88a4bf8e3.jpg',
                }[v.key] ||
                v.himg ||
                B(v.img),
              vTitle: (v.title || '').replace(/^Webinaire\s*:\s*/i, ''),
              vMeta: v.badge === 'WEBINAIRE' ? 'Replay' : v.tag2 || '',
              vClip: v.clipH || v.clipV || '',
              meta: v.event ? '' : [v.tag2 || v.rub, v.ago].filter(Boolean).join(' · '),
              kb: '',
              grad: v.typo ? '0' : '1',
              aria: 'Regarder : ' + v.title,
              fake: '0',
              cur: 'pointer',
              hasBadge: false,
              badge: v.badge || '',
              badgeBg: 'var(--background-scrim)',
              open: () => {
                this.setState({ cat: cat.id, mosIn: false });
                this.state.cat = cat.id;
                this.openReader(i, false, 'page');
              },
            }));
        const fake = (rows, badgeFn) =>
          rows.map(([img, title, dur, meta, b]) => ({
            isEv: false,
            notEv: true,
            img: IM[img],
            title,
            dur,
            hasClip: false,
            clip: '',
            meta,
            kb: '',
            grad: '1',
            bd: 'none',
            ar: '9 / 16',
            aria: title,
            fake: '1',
            cur: 'default',
            hasBadge: !!b,
            badge: b || '',
            badgeBg: b === '● EN DIRECT' ? 'var(--background-primary-enable)' : 'var(--background-scrim)',
            open: () => {},
          }));
        const ca = CATS.find((c) => c.name === 'Actualité');
        const act = real(ca, 4)
          .concat(
            fake([
              ['pylons', 'Énergie : la Suisse se prépare à un hiver électrique tendu', '2:12', 'Énergie · il y a 1 j'],
              [
                'vines',
                'Lavaux : des vendanges précoces, signe d’un climat qui change',
                '1:48',
                'Environnement · il y a 2 j',
              ],
            ]),
          )
          .slice(0, 4);
        return [
          { name: 'Les dernières vidéos', cols: 4, tiles: real(CATS[0], 12, (v) => !v.event) },
          { name: 'Lives et webinaires', cols: 3, tiles: real(CATS[0], 12, (v) => v.event) },
        ];
      })(),
      mosShowSub: false,
      mosCols: isDesk ? 'repeat(4, minmax(0, 1fr))' : '1fr 1fr',
      mosGap: isDesk ? '20px 16px' : '8px',
      mosMax: isDesk ? '1040px' : 'none',
      mosTheme: isDesk ? 'light' : 'dark',
      mosBg: isDesk ? 'var(--background-page-base)' : 'var(--background-static-dark-raised)',
      mosTiles: (CATS.find((c) => c.id === s.cat) || CATS[0]).items.map((v, i) => ({
        img: v.vimg || VideoPrototype.fixSrc(v.img) || v.img,
        title: v.typo ? '' : v.title,
        dur: v.dur || '',
        hasClip: !!(v.clipV || v.clipH),
        clip: v.clipV || v.clipH || '',
        meta: [v.tag2 || v.rub, v.ago].filter(Boolean).join(' · '),
        kb: i === 0 && !v.typo ? 'lt-kb' : '',
        aria: 'Regarder : ' + v.title,
        open: () => {
          this.setState({ mosIn: false });
          this.openReader(i, false, 'page');
        },
      })),
      cats: (() => {
        const AG = (a) => {
          const m = /(\d+)\s*(mois|min|ans?|h|j)/.exec(a || '');
          return m ? +m[1] * { min: 1, h: 60, j: 1440, mois: 43200, an: 525600, ans: 525600 }[m[2]] : 1e6;
        };
        const it = CATS[0].items;
        const off = LIST.length - it.length;
        const now = new Date();
        const MOIS = [
          'janv.',
          'févr.',
          'mars',
          'avr.',
          'mai',
          'juin',
          'juil.',
          'août',
          'sept.',
          'oct.',
          'nov.',
          'déc.',
        ];
        const dk = (d) => d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
        const today = dk(now);
        const yd = new Date(now.getTime() - 864e5);
        let prevDay = null;
        const inReader = s.screen === 'reader';
        const NQ = (t) =>
          String(t || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[’']/g, ' ')
            .toLowerCase();
        const q = NQ(s.catQ).trim();
        const words = q ? q.split(/\s+/) : [];
        return it
          .map((v, i) => ({ v, i, d: new Date(now.getTime() - (v.ageMin || 0) * 60000) }))
          .filter(({ v }) => {
            if (!words.length) return true;
            const hay = NQ([v.title, v.tag2, v.rub, v.sum, (v.tags || []).join(' ')].join(' '));
            return words.every((w) => hay.indexOf(w) >= 0);
          })
          .map(({ v, i, d }, n) => {
            const cur = i + off === s.idx;
            const key = dk(d);
            const newDay = key !== prevDay;
            prevDay = key;
            const dayLabel = d.getDate() + ' ' + MOIS[d.getMonth()];
            const time = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
            return {
              weight: cur ? 700 : 500,
              current: cur ? 'true' : 'false',
              name: v.title,
              dur: v.dur,
              count: (v.tag2 || v.rub || '') + ' · ' + (v.ago || ''),
              img: v.himg || v.thumb || VideoPrototype.fixSrc(v.img) || v.img,
              newDay,
              dayLabel,
              time,
              aria: dayLabel + ' : ' + v.title + (cur ? ' (en cours)' : ''),
              tw: cur ? '4px' : '3px',
              th: cur ? '40px' : '18px',
              tc: cur
                ? 'var(--content-static-light)'
                : 'color-mix(in srgb, var(--content-static-light) 34%, transparent)',
              fg: cur
                ? 'var(--content-base-enable)'
                : 'color-mix(in srgb, var(--content-static-light) 62%, transparent)',
              bg: cur ? 'var(--background-base-enable)' : 'transparent',
              fs: cur ? 'var(--text-md-font-size)' : 'var(--text-sm-font-size)',
              fw: cur ? '700' : '500',
              pad: cur ? '5px 10px' : '2px 0',
              mh: cur ? '54px' : '40px',
              row:
                'display: flex; align-items: center; gap: 10px; width: 100%; min-height: 60px; padding: 6px 10px 6px 6px; border: 0; border-radius: 16px; text-align: left; cursor: pointer; font-family: var(--font-sans); color: var(--content-base-enable); ' +
                (cur
                  ? 'background: color-mix(in srgb, var(--content-base-enable) 8%, transparent);'
                  : 'background: transparent;'),
              pick: () => {
                if (this.justDragged && Date.now() - this.justDragged < 250) return;
                this.setState({ cat: 'latest', idx: i + off, sheet: true, adShow: null });
              },
            };
          });
      })(),
      rtextL: rdWide ? 'calc(50% + ' + (colW / 2 + 28) + 'px)' : (s.sheet && s.screen === 'reader' ? 164 : 16) + 'px',
      railTop: isDesk ? 16 : s.screen === 'horiz' && s.landscape ? 16 : isTab ? 40 : 58,
      railBot: isDesk ? 8 : s.screen === 'horiz' && s.landscape ? 12 : isTab ? 24 : 34,
      vSearch: () => this.go({ screen: 'home', sheet: false, searching: true }),
      seekL: !!(s.seekFx && s.seekFx.side === 'l'),
      seekR: !!(s.seekFx && s.seekFx.side === 'r'),
      x2On: !!s.x2 && !s.x2Lock,
      x2Locked: !!s.x2 && !!s.x2Lock,
      x2Unlock: () => this.setState({ x2: false, x2Lock: false }),
      onDown: (e) => {
        this.y0 = e.clientY;
      },
      onUp: (e) => {
        if (this.y0 == null) return;
        const dy = e.clientY - this.y0;
        this.y0 = null;
        if (dy < -40) this.step(1);
        else if (dy > 40) this.step(-1);
        else if (
          Math.abs(dy) < 8 &&
          this.state.screen === 'horiz' &&
          !(e.target && e.target.closest && e.target.closest('button, a, [role="menu"]'))
        ) {
          const on = !this.state.hzCtrl;
          clearTimeout(this.ctrlT);
          this.setState({ hzCtrl: on });
          if (on) this.ctrlT = setTimeout(() => this.setState({ hzCtrl: false }), 3500);
        }
      },
      onWheel: (e) => {
        const now = Date.now();
        if (this.wl && now - this.wl < 650) return;
        if (Math.abs(e.deltaY) < 20) return;
        this.wl = now;
        this.step(e.deltaY > 0 ? 1 : -1);
      },
      long: L,
      longHasClip: !!L.clip,
      longClip: L.clip || '',
      longChaps,
      longCurCh: L.chapters[curCh] ? L.chapters[curCh].label : '',
      longReadArt: () =>
        this.openArticle({ title: L.title, img: L.img, dur: L.total, shots: [L.img, L.img, L.img], fx: 'lt-fx-none' }),
      longHasSub: L.subs.length > 0,
      longSub: L.subs.length ? L.subs[s.tick % L.subs.length] : '',
      longElapsed: fmtT(el),
      longPct: ((el / L.secs) * 100).toFixed(1) + '%',
      rotate: () => this.setState({ landscape: true }, () => this.syncOrientFormat()),
      unrotate: () => this.setState({ landscape: false }, () => this.syncOrientFormat()),
      backFromLong: () => {
        if (s.longFrom === 'article') this.setState({ screen: 'article', artIn: false });
        else if (s.longFrom === 'reader') this.setState({ screen: 'reader', rBack: true });
        else if (s.longFrom === 'horiz') this.setState({ screen: 'horiz' });
        else if (s.longFrom === 'catalog') this.go({ screen: 'catalog' });
        else this.go({ screen: 'home', active: 'une' });
      },
      catalog,
      openPush: () => this.openReader(3, false),
      pu: (() => {
        const it = CATS[0].items;
        const pi = Math.max(
          0,
          it.findIndex((x) => x.key === 'india'),
        );
        const v = it[pi] || it[0];
        const os = s.pushOS || 'ios';
        const exp = !!s.pushExp;
        const gif = (s.pushAnd || 'gif') === 'gif';
        const watch = () => {
          clearTimeout(this.pushT);
          this.setState({ pushExp: false, deskPush: null, cat: 'latest', homeScr: false, homeNotif: false });
          this.openReader(pi, false, 'page');
        };
        return {
          title: 'Vidéo · ' + (v.tag2 || 'Actualité'),
          body: v.title + '. En 1 minute, sous-titrée.',
          still: v.himg || v.thumb || v.img,
          clip: v.clipH || v.clipV || '',
          sub: v.subs && v.subs.length ? v.subs[s.tick % v.subs.length] : '',
          iosCol: os === 'ios' && !exp && (!s.homeScr || !!s.homeNotif),
          cardTop: s.homeScr ? '54px' : '300px',
          cardCls: s.homeScr ? 'lt-notif-in' : '',
          hintD: s.testMode ? 'none' : 'block',
          iosExp: os === 'ios' && exp,
          iosVid: (s.pushIos || 'video') === 'video',
          imgOrder: (s.pushIos || 'video') === 'video' ? 0 : 2,
          imgMargin: (s.pushIos || 'video') === 'video' ? '0' : '0 12px 12px',
          imgRadius: (s.pushIos || 'video') === 'video' ? '0' : '12px',
          iosCap:
            (s.pushIos || 'video') === 'video'
              ? 'iOS : clip MP4 muet (≤ 5 Mo conseillé), sous-titres incrustés, lu dans la notification dépliée'
              : 'iOS : appui long → titre puis image de la vidéo en paysage, fixe (comme Android). Un tap ouvre le lecteur',
          iosStill: (s.pushIos || 'video') !== 'video',
          android: os === 'android',
          andCol: !exp,
          andExp: exp,
          chev: exp ? 'ChevronUp' : 'ChevronDown',
          toggleLabel: exp ? 'Réduire' : 'Développer',
          gifCls: gif ? 'lt-kb' : '',
          andAnim: gif && !!(v.clipH || v.clipV),
          andStill: !(gif && !!(v.clipH || v.clipV)),
          andBadge: gif ? 'Aperçu animé · sans son' : 'Image fixe',
          andDur: '1 min · sous-titrée',
          andHint: gif
            ? 'Aperçu animé muet (quelques secondes), selon l’appareil. Un tap ouvre directement le lecteur vertical, la vidéo démarre.'
            : 'Grande image fixe + boutons d’action. Un tap ouvre directement le lecteur vertical.',
          later: () =>
            this.setState({ screen: 'home', active: 'une', pushExp: false, homeScr: false, homeNotif: false }),
          down: () => {
            this.pushLP = false;
            clearTimeout(this.pushT);
            this.pushT = setTimeout(() => {
              this.pushLP = true;
              this.setState({ pushExp: true });
            }, 450);
          },
          up: () => {
            clearTimeout(this.pushT);
            if (this.pushLP) {
              this.pushLP = false;
              return;
            }
            watch();
          },
          cancel: () => clearTimeout(this.pushT),
          close: () => this.setState({ pushExp: false }),
          toggle: () => this.setState({ pushExp: !exp }),
          watch,
          read: () => {
            this.setState({ pushExp: false, deskPush: null, homeScr: false, homeNotif: false });
            this.openArticle({
              title: v.title,
              img: v.himg || v.img,
              dur: v.dur,
              shots: [v.himg || v.img, v.himg || v.img, v.himg || v.img],
              fx: 'lt-fx-none',
            });
          },
        };
      })(),
      onPushAnd: s.screen === 'push' && s.pushOS === 'android',
      onPushIos: s.screen === 'push' && (s.pushOS || 'ios') === 'ios',
      pushIosModes: [
        ['video', 'Vidéo'],
        ['still', 'Image fixe'],
      ].map(([k, l]) => ({
        label: l,
        on: (s.pushIos || 'video') === k ? 'true' : 'false',
        go: () => this.setState({ pushIos: k, pushExp: false }),
        style:
          'height: 32px; padding: 0 12px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: var(--text-sm-font-size); font-weight: 500; cursor: pointer; white-space: nowrap; ' +
          ((s.pushIos || 'video') === k
            ? 'background: var(--background-base-enable); color: var(--content-base-enable);'
            : 'background: transparent; color: var(--content-secondary-enable);'),
      })),
      pushIosHint:
        (s.pushIos || 'video') === 'video'
          ? 'Vidéo jointe à la notification (MP4, max. 50 Mo, téléchargée à la réception). Repliée : vignette fixe. Appui long : la vidéo s’ouvre en grand et se lit. Toutes versions iOS récentes.'
          : 'Comme Android : titre, puis l’image de la vidéo en paysage (▶ + durée), fixe. Sur iOS, cette mise en page n’existe qu’à l’appui long (écran personnalisé dans l’app) : repliée, iOS impose la petite vignette à droite. Un tap ouvre le lecteur.',
      pushAndHintSide:
        (s.pushAnd || 'gif') === 'gif'
          ? 'Aperçu animé sans son (GIF/WebP de quelques secondes) dans la notification dépliée. Android 12+, mais pas sur tous les appareils (ex. certains Samsung) : sinon l’image fixe s’affiche. Pas de vraie vidéo possible dans une notification Android.'
          : 'Grande image fixe + boutons d’action : fonctionne sur tous les Android.',
      pushAndModes: [
        ['gif', 'Animé'],
        ['still', 'Image fixe'],
      ].map(([k, l]) => ({
        label: l,
        on: (s.pushAnd || 'gif') === k ? 'true' : 'false',
        go: () => this.setState({ pushAnd: k, pushExp: true }),
        style:
          'height: 32px; padding: 0 12px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: var(--text-sm-font-size); font-weight: 500; cursor: pointer; white-space: nowrap; ' +
          ((s.pushAnd || 'gif') === k
            ? 'background: var(--background-base-enable); color: var(--content-base-enable);'
            : 'background: transparent; color: var(--content-secondary-enable);'),
      })),
      onPushScr: s.screen === 'push' && !s.testMode,
      pushOSModes: [
        ['ios', 'iOS'],
        ['android', 'Android'],
      ].map(([k, l]) => ({
        label: l,
        on: (s.pushOS || 'ios') === k ? 'true' : 'false',
        go: () => this.setState({ pushOS: k, pushExp: k === 'android' }),
        style:
          'height: 32px; padding: 0 12px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: var(--text-sm-font-size); font-weight: 500; cursor: pointer; ' +
          ((s.pushOS || 'ios') === k
            ? 'background: var(--background-base-enable); color: var(--content-base-enable);'
            : 'background: transparent; color: var(--content-secondary-enable);'),
      })),
      showNav: navShown,
      navTheme: s.screen === 'reader' ? 'dark' : 'light',
      tabs,
    };
  }
}
