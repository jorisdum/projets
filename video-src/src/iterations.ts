// Each iteration is a frozen copy of the whole prototype (src/iterations/itN), so earlier
// iterations stay viewable exactly as they were shown. The last one in the list is the current one.
import type { ComponentType } from 'react';
import type { ScreenId } from './screens';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loader = () => Promise<{ default: ComponentType<any> }>;

export interface Iteration {
  n: number;
  /** When it was frozen, as shown in the menu. */
  date: string;
  load: Record<ScreenId, Loader>;
  /** What changed since the previous iteration, grouped by screen. */
  changes?: { screen: string; items: string[] }[];
  /** Further sections shown after the changes (open questions, tests…), each with its own heading. */
  notes?: { title: string; items: string[] }[];
  /** One line shown above the changes, with an optional link (e.g. the meeting notes). */
  intro?: { text: string; link?: { label: string; href: string } };
  /** Design-system bundle file (public/ds/…/components/) this iteration was built with. */
  ds?: string;
}

const it2Video: Loader = () => import('./iterations/it2/VideoPrototype/VideoPrototype.jsx');
const it3Video: Loader = () => import('./iterations/it3/VideoPrototype/VideoPrototype.jsx');
const it4Video: Loader = () => import('./iterations/it4/VideoPrototype/VideoPrototype.jsx');
const it5Video: Loader = () => import('./iterations/it5/VideoPrototype/VideoPrototype.jsx');

export const ITERATIONS: Iteration[] = [
  {
    n: 2,
    date: '2 décembre 2026',
    load: {
      iphone: it2Video,
      ipad: it2Video,
      desktop: it2Video,
      'article-augmente': () => import('./iterations/it2/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it2/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it2/DeskShort/DeskShort.jsx'),
    },
  },
  {
    n: 3,
    date: '3 décembre 2026',
    load: {
      iphone: it3Video,
      ipad: it3Video,
      desktop: it3Video,
      'article-augmente': () => import('./iterations/it3/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it3/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it3/DeskShort/DeskShort.jsx'),
    },
    changes: [
      {
        screen: 'Home (iPhone, iPad, desktop)',
        items: [
          'Nouveau bouton de démo « Lecture simultanée » : toutes les boucles vidéo visibles jouent en même temps, sans son.',
        ],
      },
      {
        screen: 'Page Vidéo — desktop',
        items: [
          'La mosaïque est organisée en rubriques avec « Voir plus » : Les dernières vidéos, L’actualité, Lives et webinaires.',
        ],
      },
      {
        screen: 'Lecteur vidéo',
        items: ['Historique : chaque entrée affiche le titre de la vidéo (sur deux lignes) au lieu de l’heure.'],
      },
    ],
    notes: [
      {
        title: 'Questionnements qui perdurent',
        items: [
          'Les notifications push vidéo sont-elles pertinentes, et avec quelle granularité ?',
          'Objectif de base : faire découvrir des vidéos à des lecteurs qui viennent pour lire.',
          'Format de la vidéo dans les cartes vidéo.',
        ],
      },
      {
        title: 'Tests utilisateurs',
        items: [
          'Scénario possible : simuler la fréquence de publication — semaine 1, retour trois jours après, puis retour une semaine après avec quatre vidéos de plus.',
          'Proposer aussi des entretiens sur les habitudes vidéo des utilisateurs.',
          'Faire tester un espace vidéo en navigation globale, alors qu’il n’y a que quatre vidéos par semaine ? Risque d’un contenu trop peu renouvelé pour un flux infini.',
          'Afficher le bouton vidéo seulement quand il y a de nouvelles vidéos ?',
        ],
      },
      {
        title: 'Tests A/B',
        items: ['Les teasers animés (boucle de 20 secondes) augmentent-ils les clics ?'],
      },
    ],
  },
  {
    n: 4,
    date: '16 décembre 2026',
    ds: 'bundle-it4.js',
    load: {
      iphone: it4Video,
      ipad: it4Video,
      desktop: it4Video,
      'article-augmente': () => import('./iterations/it4/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it4/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it4/DeskShort/DeskShort.jsx'),
    },
    intro: {
      text: 'Suite de la réunion du 9 décembre',
      link: { label: 'notes', href: 'https://app.notion.com/p/letemps/431ee8be736f8008a97fd1ae0910fa1e' },
    },
    changes: [
      {
        screen: 'Lecture et accessibilité',
        items: [
          'Le prototype assume que plusieurs vidéos peuvent jouer en même temps (le bouton de démo « Lecture simultanée » est retiré). Les tests utilisateurs devront vérifier le pouls des utilisateurs.',
        ],
      },
      {
        screen: 'Formats et production (contexte)',
        items: [
          'Lives et webinaires : live finance d’environ 30 minutes, horizontal, hebdomadaire souhaité ; webinaires (~6 par an) filmés à l’horizontale par des partenaires externes.',
          'Vidéos d’actualité surtout courtes, produites en vertical et en horizontal, souvent de même durée (Instagram pénalise le vertical au-delà de 3 minutes, YouTube favorise le long horizontal).',
        ],
      },
      {
        screen: 'Organisation et découverte des vidéos',
        items: [
          '« Dernières vidéos » / « Actu » redondants ; miniatures Live et Webinaire distinguées : carte Live (personne à l’image, pastille « En direct »), carte Webinaire en affiche (grand titre + image du sujet), en 16:9.',
          'Historique des vidéos : panneau « En continu » (liste avec dates et titres) avec une barre de recherche limitée aux vidéos de la page Vidéo ; la liste suit la vidéo en cours ; sur desktop, le panneau s’ouvre sous le bouton et la vidéo se réduit à droite.',
          '« À voir aussi » dans les articles : carte vidéo 16:9 discrète (quel que soit le format d’origine), qui ouvre le lecteur en portrait ; en bas d’article, carrousels « Pour vous » et « Lire aussi » (contenu partenaire).',
          'Pastille rouge avec un nombre sur le bouton Vidéo quand de nouvelles vidéos sont disponibles ; elle disparaît dès que la page Vidéo a été visitée.',
        ],
      },
      {
        screen: 'Notifications',
        items: [
          'Push vidéo : deux variantes sur iOS et Android — « Vidéo » (iOS : vignette à l’arrivée, vidéo lue à l’appui long ; Android : aperçu animé selon l’appareil) et « Image fixe » (titre puis image de la vidéo en paysage avec ▶ et durée), la plus simple et identique sur les deux systèmes.',
          'Granularité des réglages : nouveau menu du compte (rangées compactes) avec une page « Notifications » — un interrupteur général et un par type : Alertes info, Articles, Vidéos, Lives et webinaires, Événements, Podcasts (composant AccountMenu du Design System).',
        ],
      },
      {
        screen: 'Mise en avant sur la Une',
        items: [
          'Actu chaude : vidéo en 16:9 dans les quatre cartes du haut (2e carte), titre affiché 1 s avant la lecture, sous-titres pendant la lecture.',
          'Prototype desktop passé sur la nouvelle Une.',
          'Boucles de 20 s dans les teasers de la home : 22 extraits (Le Temps et autres médias, pour le prototype et les tests uniquement).',
        ],
      },
      {
        screen: 'Mode test utilisateur',
        items: [
          'Le prototype s’ouvre désormais en mode test, sur l’écran « Réglages de la session », à remplir avec la personne d’après l’entretien préalable : appareil (iPhone, iPad, ordinateur), support (App / Web), premier lancement avec ou sans notification, fréquence de visite et nombre de nouvelles vidéos au retour.',
          'Avec notification, celle-ci arrive sur l’écran d’accueil du téléphone 3 secondes après « Commencer ».',
          'Simulation d’un retour : la personne quitte l’app (ou le site), l’animateur dit la phrase de retour liée à la fréquence choisie (« Quelques heures plus tard… », « Le lendemain… », « Une semaine plus tard… »…), puis elle revient et trouve les nouvelles vidéos (sur la base de 4 vidéos publiées par semaine).',
          'Panneau animateur (appui long de 2 s) : nombre de nouvelles vidéos au retour, envoyer la notification, appliquer le retour, revenir aux réglages, recommencer ou quitter le test.',
          '« Voir tout » quitte le mode test et rouvre le prototype complet ; « Mode test (usager) » dans le menu de démo y revient. Le lien avec « ?test=0 » ouvre directement le prototype complet.',
        ],
      },
      {
        screen: 'Lecteur vidéo — formats (16 décembre)',
        items: [
          'Sélecteur de format du lecteur : « Version courte » / « Version longue » / « Grand format » ; quand les deux versions ont la même durée, il devient « Vertical » / « Horizontal ».',
          'Dans le lecteur horizontal, un bouton « Voir la version courte » (ou « Voir en vertical ») indique la durée de la version courte.',
          'Deux webinaires Prévoyance au catalogue : « Pour une prévoyance apaisée » et « Prévoyance professionnelle : vous avez aussi un rôle à jouer ».',
        ],
      },
      {
        screen: 'Également dans le design en cours',
        items: [
          'Un seul écran de prototype avec deux menus : Support (App / Web) et Format (Mobile / Tablette / Desktop) ; changer de support ou de format garde l’écran en cours.',
          'Section « En vidéos » de la home = composant Carousel du DS (mobile : 1 vidéo en lecture ; tablette : 3 ; desktop : lecture au survol).',
          'Composants du Design System mis à jour ou créés : VideoCard (court, 16:9, live, webinaire), Carousel « En vidéos », CarouselRecirculation, SearchInput sur fond sombre, SegmentedControl, AccountMenu, Mini app (app tablette).',
        ],
      },
    ],
  },
  {
    n: 5,
    date: '18 décembre 2026',
    ds: 'bundle-it5.js',
    load: {
      iphone: it5Video,
      ipad: it5Video,
      desktop: it5Video,
      'article-augmente': () => import('./iterations/it5/ArticleAugmente/ArticleAugmente.jsx'),
      'place-video': () => import('./iterations/it5/PlaceVideo/PlaceVideo.jsx'),
      'desk-short': () => import('./iterations/it5/DeskShort/DeskShort.jsx'),
    },
    changes: [
      {
        screen: 'Une et contenus',
        items: [
          'La home reprend les articles du prototype « Le Temps IA » : vrais titres, images, rubriques, auteurs et dates.',
          'La home évolue au retour : au premier passage (A), quelques heures plus tard 3 à 4 articles changent, dont la Une (AB), et dès le lendemain tout change (B).',
          'Carte vidéo du haut de la home : au retour avec au moins une nouvelle vidéo, elle est remplacée par une nouvelle vidéo.',
          'Sections d’actualité datée retirées ; seule reste la revue du matin (l’actualité de la veille), avec les sujets du briefing du prototype Le Temps IA. Au retour, elle reprend les articles forts de la session précédente.',
          '« Monde » devient « Société et Monde » ; « Suggéré pour vous » passe au carrousel du Design System ; la rubrique Podcasts ne peut plus être masquée.',
          'Une carte vidéo par section : une vidéo du prototype, qui s’ouvre dans le lecteur.',
          'Les emplacements publicitaires affichent des visuels de démonstration.',
        ],
      },
      {
        screen: 'Articles',
        items: [
          'Un clic sur un titre (y compris dans les sections du Design System) ouvre le vrai article quand il en existe un : texte complet avec intertitres, images et légendes, citations.',
          'Bas d’article : « Pour aller plus loin » puise dans l’autre moitié des articles (elle change au retour), « Les plus lus » dans la home du moment.',
          'Sur desktop, « Nos lecteurs ont lu ensuite », « Vidéos » et « Articles les plus lus » sont retirés (redondants avec les deux sections du bas).',
          '« Voir aussi » d’une vidéo sans fiche dédiée : résumé, durée, image et extrait tirés de la vidéo elle-même.',
        ],
      },
      {
        screen: 'Boucles vidéo et recirculation',
        items: [
          'Boucles vidéo des teasers : un seul bouton pause / lecture (ni son ni barre de progression) ; un clic ailleurs sur la boucle ouvre l’article.',
          'Dans chaque rubrique, les articles à boucle vidéo viennent en premier ; deux articles à boucle remontent sous l’article de tête (même ordre sur mobile, tablette et web).',
          'Mobile : une rubrique = un grand article puis 4 petits (titre à gauche, image à droite).',
          '« Les plus lus » : une seule liste, la même sur la home et en bas des articles (4 articles et une carte vidéo en 3e position).',
          'Bas d’article sans doublon avec la home : « Suggéré pour vous » (5), « Divers » (3), puis « Les plus lus » (4).',
          'Vignettes 16:9 des « Voir aussi » sans vignette titrée : titre sur sa couleur, image fondue à droite.',
          'Une vidéo ouverte depuis un article ramène, au retour, à la position de lecture dans l’article.',
        ],
      },
      {
        screen: 'Tablette',
        items: ['Cartes en portrait : la carte vidéo a la place pour son image en haut et son titre en dessous.'],
      },
    ],
  },
];

export const LATEST = ITERATIONS[ITERATIONS.length - 1];
export const iterationByN = (n: string | null) => ITERATIONS.find((i) => String(i.n) === n) ?? null;
