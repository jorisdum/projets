// Generated from the design canvas (Main.dc.html): state and behaviour for VideoPrototype.
import React from 'react';
import { DCLogic } from '../../../lib/dc';
import VideoPrototypeView from './VideoPrototype.view';
import styles from './VideoPrototype.css?inline';

export default class VideoPrototype extends DCLogic {
  static View = VideoPrototypeView;
  static styles = styles;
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
    return !!v && ['muse', 'pogo', 'ladyo', 'nuc26', 'ue21'].indexOf(v.key) < 0;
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
        img: VideoPrototype.dsBase() + 'assets/images/kiev-abri.png',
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
        img: 'media/993c1a3f1f33cca2263962201a3fa16e.jpg',
        long: null,
        title: 'D’Hippocrate à nos assiettes, la longue histoire des régimes',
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
        'Régimes : 2500 ans d’obsession',
        'D’Hippocrate à nos assiettes, la longue histoire des régimes',
        '4:50',
        '3,4 k',
        'il y a 3 h',
        0,
        [
          'Depuis l’Antiquité, on cherche le régime idéal.',
          'Hippocrate conseillait déjà de manger avec mesure.',
          'Aujourd’hui, les régimes sont devenus une industrie.',
        ],
      ],
      [
        'ladyo',
        'Portrait',
        'Musique',
        'Lady O, de The Voice au Forum des 100',
        'Lady O, la Lausannoise qui a gagné The Voice, au Forum des 100',
        '0:35',
        '5,8 k',
        'il y a 9 h',
        0,
        [
          'Lady O était l’invitée du Forum des 100.',
          '« La scène, c’est là où je me sens chez moi. »',
          'Depuis The Voice, sa carrière a changé de dimension.',
        ],
      ],
      [
        'india',
        'Mise à jour',
        'Automatisation',
        'Inde : payés pour être remplacés',
        'En Inde, ils filment leur travail pour entraîner les robots qui les remplaceront',
        '3:04',
        '2,7 k',
        'il y a 2 j',
        0,
        [
          'En Inde, des ouvriers filment leurs gestes avec une caméra frontale.',
          'Ces images servent à entraîner des robots.',
          '« On nous paie pour apprendre à la machine à nous remplacer. »',
        ],
      ],
      [
        'gta',
        'Mise à jour',
        'GTA VI',
        'L’industrie du jeu vidéo est en galère',
        'Malgré le succès de GTA VI, l’industrie du jeu vidéo vit une crise',
        '3:04',
        '864',
        'il y a 3 j',
        0,
        [
          'GTA VI s’annonce comme le plus gros lancement de l’histoire.',
          'Pourtant, les studios licencient en masse.',
          'Les coûts de production ont explosé en dix ans.',
        ],
      ],
    ];
    const CLIP = {
      diet: {
        h: 'media/7337c15a19f9d9ea85412c25ea26087e.mp4',
        v: 'media/04f338b64a738b587a308b1e3c0a3895.mp4',
        hi: 'media/993c1a3f1f33cca2263962201a3fa16e.jpg',
        vi: 'media/5daf2b4b2033843d8b1833df929b5ed0.jpg',
      },
      ladyo: {
        h: 'media/0dee7a90c668e93baed83e5784830d9e.mp4',
        v: 'media/b5bf2c54a3a6f9e5e4bf42db731900fd.mp4',
        hi: 'media/5654ddebd9c329ea36a88663e90e3604.jpg',
        vi: 'media/936cef43b3ec67aadccf38bf2aa56e26.jpg',
      },
      india: {
        h: 'media/75fb1c3e18db656d95c88587ba000d98.mp4',
        v: 'media/b2534aa92bbfca8b2f910f7e4ecc7e97.mp4',
        hi: 'media/f3a564de1fee8799c4eefba6bf43e7d0.jpg',
        vi: 'media/02e6f2aa7c6a06a1f57561374c93b681.jpg',
      },
      gta: {
        h: 'media/ddcdad21e6bb6825060e797781047cbe.mp4',
        v: 'media/d28c577ea7db08be03e08fdffe691e07.mp4',
        hi: 'media/ae002231fa209721361e6c43350bd07c.jpg',
        vi: 'media/1a5b59f5eaa90a3e62af8ad25eba48e7.jpg',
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
      title: 'Lady O, la voix de Lausanne',
      rub: 'MUSIQUE',
      dur: '5 MIN.',
      total: '05:02',
      secs: 302,
      img: 'media/5654ddebd9c329ea36a88663e90e3604.jpg',
      clip: 'media/0dee7a90c668e93baed83e5784830d9e.mp4',
      desc: 'La chanteuse lausannoise, gagnante de The Voice, était l’invitée du Forum des 100 : rencontre avec une artiste qui change de dimension.',
      chapters: [
        { t: '00:00', label: 'Sur la scène du Forum' },
        { t: '01:50', label: 'L’après The Voice' },
        { t: '03:40', label: 'Ce qui vient' },
      ],
      subs: [
        'Lady O était l’invitée du Forum des 100.',
        '« La scène, c’est là où je me sens chez moi. »',
        'Depuis The Voice, sa carrière a changé de dimension.',
      ],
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
            img: 'media/ea06113096ca3afcf6bfaa6044c46482.jpg',
            thumb: 'media/d83496fe0e560d57f7ccf3d649ec3111.jpg',
            himg: 'media/d83496fe0e560d57f7ccf3d649ec3111.jpg',
            drawn: false,
            tag1: 'Little Sister',
            tag2: 'Intelligence artificielle',
            th: 'Meta et les agents IA',
            title: 'Pourquoi Meta se lance dans les agents IA',
            dur: '2:46',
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
            img: 'media/e40092ea45868645e17e1f916da23990.jpg',
            thumb: 'media/28cf2125fe82dac8115a8be931eff894.jpg',
            himg: 'media/28cf2125fe82dac8115a8be931eff894.jpg',
            drawn: false,
            tag1: 'Little Sister',
            tag2: 'Données',
            th: 'Pokémon GO et l’IA',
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
            img: 'media/44051efd36ba73634166cf8cf8852102.jpg',
            vimg: 'media/44051efd36ba73634166cf8cf8852102.jpg',
            thumb: 'media/a88e2c1a03ebe13529ba27f7fa46ab07.jpg',
            himg: 'media/a88e2c1a03ebe13529ba27f7fa46ab07.jpg',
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
          },
          {
            img: 'media/5d272df88f065dc800986854994cdb01.jpg',
            thumb: 'media/5d272df88f065dc800986854994cdb01.jpg',
            himg: 'media/5d272df88f065dc800986854994cdb01.jpg',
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
          },
        ];
        CATS[0].items = PAGE.concat(cd ? cd.items.filter((x) => x.key === 'retraite') : [], cl2 ? cl2.items : [], XV);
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
      }
      CATS.forEach((c) => {
        c.live = c.id === 'latest' || ['Actualité', 'Décryptages', 'Little Sister'].indexOf(c.name) >= 0;
      });
    }
    const A = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
    const SEC = {
      fort: [
        [
          'Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente',
          'kiev-abri.png',
          '6',
          'Six mois de négociations, deux cantons et un fonds souverain: comment l’accord s’est noué loin des regards.',
        ],
        ['«La vulnérabilité de l’exclave de Kaliningrad est devenue un argument politique pour Moscou»', 'monde-2.jpg'],
        [
          'En direct, guerre contre l’Ukraine – Moscou visée par des centaines de drones dans la nuit, l’une des attaques les plus massives',
          'moscou.png',
          null,
          null,
          true,
        ],
        [
          'Élodie Emery: «Les violences ont traversé l’histoire du yoga. Autour d’elles, c’est l’omerta généralisée»',
          'yoga.png',
        ],
        [
          'A un mois des «midterms», les républicains transpirent et Donald Trump agite une possible contestation du résultat',
          'midterms.png',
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
        ['Mort violente d’une jeune cycliste: la folie routière jugée à Genève', 'cycliste-geneve.png', '4'],
        [
          'La sœur du parrain de la mafia calabraise ’Ndrangheta conteste des accusations de blanchiment d’argent',
          'tribunal-penal.png',
          '6',
        ],
        [
          'En Suisse romande, notre sélection des spectacles de théâtre, de cirque et d’humour qui enchanteront l’automne',
          'spectacles-automne.png',
          '3',
        ],
      ],
      dossier: [
        [
          'En direct, guerre contre l’Ukraine – Deux navires attaqués par des drones en mer Noire, dont l’un a coulé',
          'kiev-abri.png',
          '8',
          null,
          true,
        ],
        [
          'L’Estonie accuse les services secrets russes d’être derrière l’incendie d’une usine de drones',
          'estonie.png',
          '5',
        ],
        [
          'A la source de spectaculaires pénuries en Crimée, l’utilisation tactique des drones par l’Ukraine',
          'crimee.png',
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
      vb_fort_0: [['kiev-abri.png', 'moscou.png', 'estonie.png'], 'war'],
      vb_dossier_0: [['crimee.png', 'estonie.png', 'moscou.png'], 'war'],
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
      vb_fort_0: 'media/cd4b83736be04d0bc5e8690988c33880.mp4',
      vb_monde_0: 'media/4471e6e77f518e34a7bb0959115dec86.mp4',
      vb_monde_1: 'media/cc222c4533c2331447a7ffc97e5c9a25.mp4',
      vb_suisse_0: 'media/95d1f626603f918e23c8779f45711028.mp4',
      vb_suisse_1: 'media/150bdedb2b67ca648ee61d6dbd443dce.mp4',
      vb_economie_0: 'media/e926817e42c54d9d2e3809e4dcfec694.mp4',
      vb_economie_1: 'media/bf3070fe398de3fecd9ea328c9addaaa.mp4',
      vb_sciences_0: 'media/b94377db5eea81fbcc767002952cbbd8.mp4',
      vb_sciences_1: 'media/c4c77c8cec3f497095fe9759d54bba8d.mp4',
      vb_culture_0: 'media/bd0c5aeaeeeba95b11f20f1b1be437d5.mp4',
      vb_sport_0: 'media/3862f2471d9475a23d562b40b7b7d37d.mp4',
      vb_sport_1: 'media/fe50195295b15792fa6ddc9b52c0e9f4.mp4',
      vb_regions_0: 'media/c572a9240e04fd016b9fa1b204a046f2.mp4',
      vb_dossier_0: 'media/f5c056c7206049ea95a4a35ac51fb9e1.mp4',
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
        const sh = gs ? gs[0].map(A) : [items[vi].img];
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
  componentDidMount() {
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
      window.scrollTo(0, 0);
    };
    this.fitRoot();
    window.addEventListener('resize', this.fitRoot);
    this.onKey = (e) => {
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

    this.timer = setInterval(() => this.setState((s) => ({ tick: s.tick + 1 })), 2200);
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
        const ti = feed.querySelector('img[src="media/993c1a3f1f33cca2263962201a3fa16e.jpg"]');
        let c = ti;
        while (c && c.parentElement && !(c.parentElement.style && c.parentElement.style.overflowX === 'auto'))
          c = c.parentElement;
        if (c && c.parentElement) {
          const r = c.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
            const tb = t.closest('button');
            if (tb && tb.getAttribute('aria-label') === 'Enregistrer') return;
            e.preventDefault();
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
          this.openArticle({
            title: RT[im.getAttribute('data-railgif')],
            img: im.src,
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
        else this.openArticle({ title: vo.title, img: vo.src, dur: vo.dur });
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
      if (t.closest('button, a, [role="button"]')) return;
      const art = t.closest('article');
      if (art && feed.contains(art) && art.querySelector('img[src$="kiev-abri.png"]')) {
        this.openArticle();
        return;
      }
      for (let el = t; el && el !== feed; el = el.parentElement) {
        if (
          el.style &&
          el.style.cursor === 'pointer' &&
          el.querySelector &&
          el.querySelector('img[src="media/993c1a3f1f33cca2263962201a3fa16e.jpg"]')
        ) {
          this.setState({ cat: 'latest' });
          this.openReader(0, false, 'page');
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
      document.querySelectorAll('.lt-play').forEach((x) => {
        if (x !== box) {
          x.classList.remove('lt-play');
          x.classList.add('lt-frozen');
          const bb = x.querySelector(':scope > .lt-vplay');
          if (bb) bb.setAttribute('aria-label', 'Lire la vidéo');
        }
      });
      document.querySelectorAll('video[data-tvid]').forEach((x) => {
        if (!on || x.parentElement !== box) x.remove();
      });
      box.classList.toggle('lt-play', on);
      box.classList.toggle('lt-frozen', !on);
      b.setAttribute('aria-label', on ? 'Mettre la vidéo en pause' : 'Lire la vidéo');
      if (on) {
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
            (window.__ltRes && window.__ltRes('media/7337c15a19f9d9ea85412c25ea26087e.mp4')) ||
            'media/7337c15a19f9d9ea85412c25ea26087e.mp4';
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
        if (!sm)
          m.insertAdjacentHTML(
            'beforeend',
            '<span class="lt-credit">Vidéo : ' +
              srcOf((m.parentElement && m.parentElement.textContent) || 'x') +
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
      const root = document.querySelector('[data-artroot]');
      if (!root) return;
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
    this.mo = new MutationObserver(() => run(document.body));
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
      ['sugg-societes-chocs.jpg', 'media/e11f1d11891eb3f24dbe95a4fefbd807.mp4'],
      ['mostread-permis.jpg', 'media/303020795276c633d931849ddaf82268.mp4'],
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
        'px;pointer-events:none';
      ['lt-m1', 'lt-m2', 'lt-m3'].forEach((c) => {
        const x = document.createElement('img');
        x.src = im.src;
        x.className = c;
        x.alt = '';
        m.appendChild(x);
      });
      par.appendChild(m);
    });
    const T = [['top2', 'img[src="media/993c1a3f1f33cca2263962201a3fa16e.jpg"]:not([data-ov])']];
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
        if ((this.props.device || 'phone') === 'desktop') {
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
        const mine = box.getAttribute('data-mloop') === '1';
        const want = multi && this.mVis(box, sr);
        if (want && !mine && !box.classList.contains('lt-play')) {
          const h = box.closest('[data-gif]');
          const it = h && this.d().VB.__all[h.getAttribute('data-gif')];
          const src = box.getAttribute('data-gv') || (it && it.gif);
          if (!src) return;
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
  openReader(idx, fromTab, list) {
    const fromCat = list === 'page';
    setTimeout(() => this.watched(), 0);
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
            (this.props.device || 'phone') === 'phone' ? { landscape: true } : {},
          ),
        );
    }
  }
  openVideoPage() {
    if ((this.props.device || 'phone') === 'desktop') {
      this.setState({ cat: 'latest' });
      this.state.cat = 'latest';
      return this.openMosaic();
    }
    this.setState({ cat: 'latest' });
    this.state.cat = 'latest';
    this.openReader(0, true, 'page');
  }
  openMosaic() {
    this.go({ screen: 'mosaic', mosIn: true, cat: this.state.cat || 'latest', closing: false });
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
      const toShort = (this.props.device || 'phone') !== 'desktop' && this.state.screen === 'horiz' && it && !!it.clipV;
      const desk = (this.props.device || 'phone') === 'desktop';
      const deskShort = desk && this.state.screen === 'horiz' && it && !!it.clipV && !it.clipH;
      const deskNormal = this.state.screen === 'reader' && it && !!it.clipH && !it.clipV;
      const ph = (this.props.device || 'phone') === 'phone';
      this.setState(
        Object.assign(
          { hzDir: d > 0 ? 'up' : 'dn', idx: k, adShow: null },
          toShort || deskShort
            ? Object.assign({ screen: 'reader', rBack: false, hzIn: false }, ph ? { landscape: false } : {})
            : deskNormal
              ? Object.assign({ screen: 'horiz', hzIn: false, hzCtrl: false }, ph ? { landscape: true } : {})
              : {},
        ),
        () => this.watched(),
      );
    }
  }

  renderVals() {
    const { IMG, VIDEOS, LONGS, CAR, fmtT, PAGE, CATS } = this.d();
    const s = this.state;
    const isLong = s.screen === 'long';
    const isHoriz = s.screen === 'horiz';
    const land = !!s.landscape;
    const DEV = this.props.device || 'phone' || 'phone';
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
          (this.props.device || 'phone') === 'desktop'
            ? this.go({ screen: 'home', deskPush: Date.now(), searching: false })
            : this.go({ screen: 'push', pushOS: 'ios', pushExp: false }),
      ],
    ];
    const VSCR = ['reader', 'horiz', 'long', 'mosaic', 'catalog', 'videos'];
    const cur =
      (this.props.device || 'phone') === 'desktop' && s.deskPush && s.screen === 'home'
        ? 'push'
        : s.screen === 'revue'
          ? 'home'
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
        hasHoriz: !!v.clipH === !!v.clipV,
        label:
          (v.rub && v.rub !== 'VIDÉO' ? v.rub + ' · ' : '') +
          (v.clipH && !v.clipV
            ? 'VIDÉO · ' + (v.dur || '')
            : 'COURT · ' +
              (() => {
                const p = String(v.dur || '3:00')
                  .split(':')
                  .map(Number);
                const sec = p.length === 2 ? p[0] * 60 + p[1] : 180;
                return '0:' + String(20 + (sec % 40)).padStart(2, '0');
              })()),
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
      hasShort: !!(HC && (HC.clipV || !HC.clipH)),
      shortDur: fmtT(20 + (hzSecs % 40)).replace(/^0(?=\d:)/, ''),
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

    const tabDefs = [
      ['À la une', 'Home', 'home'],
      ['Mes contenus', 'Bookmark', 'mes'],
      ['E-Paper', 'EPaper', 'epaper'],
      ['Explorer', 'Search', 'explore'],
    ];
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
              ? () => this.openReader(0, true)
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
        return {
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
          ]),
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
        };
      })(),
      showIsland: !land && !wide && !(s.screen === 'push' && s.pushOS === 'android'),
      andLock: s.screen === 'push' && s.pushOS === 'android',
      iosLock: !(s.screen === 'push' && s.pushOS === 'android'),
      dpOn: isDesk && !!s.deskPush && s.screen === 'home',
      dpClose: () => this.setState({ deskPush: null }),
      openVideoPageFn: () => this.openVideoPage(),
      tabSelect: (i) => {
        if (i === 13) this.openVideoPage();
        else if (i === 0) this.go({ screen: 'home', active: 'une', fs: false });
      },
      goHomeDesk: () => this.go({ screen: 'home', active: 'une', fs: false, deskPush: null }),
      deskTab: ['mosaic', 'reader', 'horiz', 'long', 'videos', 'catalog'].indexOf(s.screen) >= 0 ? 13 : 0,
      isDeskDev: isDesk,
      devCls: isDesk ? 'lt-wide lt-desk' : isTab ? 'lt-wide lt-tab' : 'lt-phonedev',
      rootW: isDesk ? 2240 : isTab ? 1960 : 1180,
      rootH: isDesk ? 1060 : isTab ? 1320 : 960,
      framePad: isDesk ? 0 : isTab ? 16 : 11,
      frameR: isDesk ? 12 : isTab ? 40 : 56,
      innerR: isDesk ? '0 0 12px 12px' : isTab ? '26px' : '46px',
      touchCls: isDesk ? '' : 'lt-touch',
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
      chromeTop: isDesk ? 40 : isTab ? 28 : 52,
      swipeHint: isDesk ? 'Flèches ↑ ↓ ou molette pour changer de vidéo' : 'Glissez vers le haut',
      rotateHint: isTab
        ? 'Tournez la tablette pour regarder en plein écran.'
        : 'Tournez le téléphone pour regarder en plein écran.',
      navArrows: rdWide,
      goPrev: () => this.step(-1),
      goNext: () => this.step(1),
      arrowsR: 'calc(50% - ' + (colW / 2 + 76) + 'px)',
      tlBtnR: 'calc(50% + ' + (colW / 2 + 24) + 'px)',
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
      toggleOrient: () => this.setState({ landscape: !s.landscape }),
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
        s.artData && s.artData.blocks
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
        s.artData && s.artData.blocks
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
                      if (ci >= 0 && avAll[ci] && avAll[ci].open) avAll[ci].open();
                    },
                    get avs() {
                      return ci >= 0 && avAll[ci] ? [avAll[ci]] : [];
                    },
                    label: y.fmt,
                    ar: y.vert ? '9 / 16' : '16 / 9',
                    mw: y.vert ? '340px' : '100%',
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
                { isP: true, isH: false, isPub: false, isLire: false, text: 'Texte d’illustration pour le prototype.' },
              ],
      pourVous: [
        { title: 'Électricité : la Suisse aborde l’hiver avec des barrages bien remplis', img: IMG.pylons },
        { title: 'À Genève, les organisations internationales se préparent à des budgets réduits', img: IMG.lake },
        { title: 'Taux directeur : ce que la décision de la BNS change pour vous', img: IMG.finance },
        { title: 'Les glaciers suisses ont encore reculé cet été', img: IMG.glacier },
      ],
      partenaires: [
        { title: 'Horlogerie : comment les manufactures suisses forment leur relève', img: IMG.port },
        { title: 'Devenir propriétaire en Suisse : ce qui change en 2027', img: IMG.vines },
        { title: 'Voyager en train à travers les Alpes cet hiver', img: IMG.train },
        { title: 'À la montagne, des stations qui misent sur l’été', img: IMG.lights },
      ],
      ...(() => {
        const A2 = (f) => VideoPrototype.dsBase() + 'assets/images/' + f;
        const sh = s.artData
          ? s.artData.shots || [s.artData.img, s.artData.img, s.artData.img]
          : [A2('kiev-abri.png'), A2('moscou.png'), A2('estonie.png')];
        return {
          artS1: sh[0],
          artS2: sh[1],
          artS3: sh[2],
          artFx: s.artData ? s.artData.fx || 'lt-fx-none' : 'lt-fx-war',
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
              ['kiev-abri.png', 'moscou.png', 'estonie.png'],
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
              ['crimee.png', 'kiev-abri.png', 'estonie.png'],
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
              ['spectacles-automne.png'],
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
          showTitle: !(isDesk && s.ov && s.ov.act === 'v' + i),
          subOn: !!(s.ov && s.ov.act === 'v' + i),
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
      goCatalog: stopAnd(() => this.go({ screen: 'videos', iosTab: 2 })),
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
      topItems: [
        {
          title: 'En direct, Moyen-Orient — Les Etats-Unis ont bombardé l’Iran pour la troisième nuit consécutive',
          time: 'Il y a 2 h.',
        },
        {
          title: 'D’Hippocrate à nos assiettes, la longue histoire des régimes',
          time: 'Vidéo · 4:50',
          image: 'media/993c1a3f1f33cca2263962201a3fa16e.jpg',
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
      iosTabs: [
        ['À la Une', 'Home'],
        ['Mes contenus', 'Collection'],
        ['Vidéo', 'Video'],
      ].map(([label, icon], i) => ({
        label,
        icon,
        current: s.iosTab === i ? 'page' : 'false',
        weight: s.iosTab === i ? 700 : 500,
        go: () =>
          i === 2
            ? this.openVideoPage()
            : i === 0
              ? this.go({ screen: 'home', iosTab: 0, searching: false })
              : this.setState({ iosTab: i }),
      })),
      pillX: 6 + s.iosTab * 95,
      pillW: 95,
      pillL: 'calc(6px + ' + s.iosTab + ' * (100% - 12px) / 3)',
      pillWc: 'calc((100% - 12px) / 3)',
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
        this.hdrag = { y: e.clientY, top: el.scrollTop, moved: false, el, v: 0, t: performance.now(), py: e.clientY };
        if (el._raf) cancelAnimationFrame(el._raf);
        if (e.preventDefault) e.preventDefault();
        const sel = window.getSelection && window.getSelection();
        if (sel && sel.removeAllRanges) sel.removeAllRanges();
      },
      homeMove: (e) => {
        const d = this.hdrag;
        if (!d) return;
        const r = d.el.getBoundingClientRect();
        const k = r.height / (d.el.offsetHeight || r.height) || 1;
        const dy = (e.clientY - d.y) / k;
        if (!d.moved && Math.abs(dy) > 6) {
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
        if (!d || !d.moved) return;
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
            if (Math.abs(v) > 0.02) d.el._raf = requestAnimationFrame(stepF);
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
      openCats: (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        this.setState({ sheet: true });
      },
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
      onRevue: s.screen === 'revue',
      onVideoPage,
      onHomePage: cur === 'home',
      onFmt: ['reader', 'horiz', 'long'].indexOf(s.screen) >= 0,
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
        return [
          ['short', 'Court'],
          ['normal', 'Normal'],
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
        const real = (cat, n) =>
          (cat ? cat.items : []).slice(0, n).map((v, i) => ({
            img: v.vimg || B(v.img),
            title: v.title,
            dur: v.dur || '',
            hasClip: !!(v.clipV || v.clipH),
            clip: v.clipV || v.clipH || '',
            meta: [v.tag2 || v.rub, v.ago].filter(Boolean).join(' · '),
            kb: '',
            aria: 'Regarder : ' + v.title,
            fake: '0',
            cur: 'pointer',
            hasBadge: false,
            badge: '',
            badgeBg: '',
            open: () => {
              this.setState({ cat: cat.id, mosIn: false });
              this.state.cat = cat.id;
              this.openReader(i, false, 'page');
            },
          }));
        const fake = (rows, badgeFn) =>
          rows.map(([img, title, dur, meta, b]) => ({
            img: IM[img],
            title,
            dur,
            hasClip: false,
            clip: '',
            meta,
            kb: '',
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
          { name: 'Les dernières vidéos', tiles: real(CATS[0], 12) },
          { name: 'L’actualité', tiles: act },
          {
            name: 'Lives et webinaires',
            tiles: fake([
              [
                'finance',
                'Débat : faut-il relever la TVA pour financer l’AVS ?',
                '1:02:14',
                'Live · jeudi 18 h 30',
                '● EN DIRECT',
              ],
              ['lights', 'Forum : l’intelligence artificielle au travail', '58:40', 'Live · il y a 3 j', 'REDIFFUSION'],
              [
                'lake',
                'Les rendez-vous économiques : l’immobilier romand',
                '47:05',
                'Live · il y a 1 sem.',
                'REDIFFUSION',
              ],
              [
                'port',
                'Commerce mondial : la Suisse face aux nouveaux droits de douane',
                '52:30',
                'Live · il y a 2 sem.',
                'REDIFFUSION',
              ],
              [
                'glacier',
                'Préparer sa retraite anticipée : les bonnes questions',
                '45:00',
                'Webinaire abonnés · 9 déc.',
                'À VENIR',
              ],
              [
                'lights',
                'Investir durable en 2027 : ce qui change',
                '42:18',
                'Webinaire abonnés · il y a 1 sem.',
                'REPLAY',
              ],
              [
                'train',
                'Mobilité : à quoi ressemblera le rail suisse en 2035 ?',
                '39:52',
                'Webinaire abonnés · il y a 3 sem.',
                'REPLAY',
              ],
              [
                'vines',
                'Immobilier : acheter ou louer en Suisse romande ?',
                '44:10',
                'Webinaire abonnés · il y a 1 mois',
                'REPLAY',
              ],
            ]),
          },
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
        title: v.title,
        dur: v.dur || '',
        hasClip: !!(v.clipV || v.clipH),
        clip: v.clipV || v.clipH || '',
        meta: [v.tag2 || v.rub, v.ago].filter(Boolean).join(' · '),
        kb: i === 0 ? 'lt-kb' : '',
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
        return it
          .map((v, i) => ({ v, i, d: new Date(now.getTime() - (v.ageMin || 0) * 60000) }))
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
              fs: cur ? 'var(--text-sm-font-size)' : 'var(--text-xs-font-size)',
              fw: cur ? '700' : '500',
              pad: cur ? '5px 10px' : '2px 0',
              mh: cur ? '46px' : '40px',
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
      rotate: () => this.setState({ landscape: true }),
      unrotate: () => this.setState({ landscape: false }),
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
          this.setState({ pushExp: false, deskPush: null, cat: 'latest' });
          this.openReader(pi, false, 'page');
        };
        return {
          title: 'Vidéo · ' + (v.tag2 || 'Actualité'),
          body: v.title + '. En 1 minute, sous-titrée.',
          still: v.himg || v.thumb || v.img,
          clip: v.clipH || v.clipV || '',
          sub: v.subs && v.subs.length ? v.subs[s.tick % v.subs.length] : '',
          iosCol: os === 'ios' && !exp,
          iosExp: os === 'ios' && exp,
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
            ? 'Android 12+ : la notification dépliée joue un aperçu animé muet, sous-titres incrustés dans la vidéo. Un tap ouvre directement le lecteur vertical, la vidéo démarre.'
            : 'Android 11 et moins : grande image fixe + boutons d’action. Un tap ouvre directement le lecteur vertical.',
          later: () => this.setState({ screen: 'home', active: 'une', pushExp: false }),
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
            this.setState({ pushExp: false, deskPush: null });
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
      pushAndModes: [
        ['gif', 'Animé (12+)'],
        ['still', 'Fixe (≤ 11)'],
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
      onPushScr: s.screen === 'push',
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
