// Generated from the design canvas (ArticleAugmente.dc.html): state and behaviour for ArticleAugmente.
import React from 'react';
import { DCLogic } from '../../../lib/dc';
import ArticleAugmenteView from './ArticleAugmente.view';
import styles from './ArticleAugmente.css?inline';

const IM = {
  hero: 'media/6f9237875b9b866f0c2fb275c27de6b8.jpg',
  berlin: 'media/8615513cc3c892673db270b9b3b7c4b2.jpg',
  eee: 'media/dace79c811179c0c482e8e54723abc4e.jpg',
  lehman: 'media/86cc56fc67809b3da4e154edea96d2f6.jpg',
  chart: 'media/1110ecb8f8af262834f893e546879fd7.jpg',
};
const ART = {
  title:
    'Le monde est-il vraiment devenu plus anxiogène pour les jeunes? Plongée dans les crises vécues par les baby-boomers et les millennials',
  chapo:
    'Depuis le début de la décennie, une succession de crises provoque un climat très anxiogène. Quelles ont été les grandes ruptures de ces 70 dernières années? Plongée dans les archives du «Temps», du «Nouveau Quotidien», du «Journal de Genève» et de la «Gazette de Lausanne»',
  byline:
    'Aline Bassin, Catherine Frammery et Adriana Stimoli · Économie · Publié le 24 novembre 2026 · 8 min. de lecture',
  body: [
    [
      'p0',
      'p',
      'C’est bien connu: «C’était mieux avant.» La rengaine n’a non seulement pas pris une ride, mais elle est également fredonnée par de nombreux jeunes, convaincus que leur avenir sera moins rose qu’il ne l’a été pour les générations précédentes. Comme le montre le deuxième volet de notre série consacrée à la génération Z (personnes âgées de 14 à 29 ans en 2026), les données font encore état pour l’heure d’une situation globalement confortable en Suisse avec les deux gros bémols que sont l’accès au logement et les coûts de la santé.',
    ],
    [
      'p1',
      'p',
      'Entre la pandémie de covid, le retour de la guerre en Europe, l’accélération du changement climatique et les interrogations que l’IA fait planer sur l’évolution du monde du travail, les jeunes ont en tout cas fait face ces cinq dernières années à une succession de crises à fort caractère anxiogène. Quelles autres grandes ruptures ou avancées les générations précédentes ont-elles vécues? Plongeon dans les archives du Temps et de ses ancêtres pour revivre les grands événements qui ont changé le cours de l’Histoire depuis 1970.',
    ],
    ['h1', 'h', '1. La fin des «Trente Glorieuses»'],
    [
      'p2',
      'p',
      'En 1979, l’économiste français Jean Fourastié publie Les Trente Glorieuses, ou la révolution invisible de 1946 à 1975. Même si elle est sujette à controverse, la dénomination fait mouche et trouve rapidement sa place dans les livres d’histoire; elle désigne les trois décennies de forte croissance de la productivité et de l’amélioration du confort qui suivirent la Deuxième Guerre mondiale.',
    ],
    [
      'p3',
      'p',
      'En 1973, un coup d’arrêt brutal met un terme à cette période de relative prospérité. Le monde doit affronter son premier choc pétrolier, suite à un embargo imposé par l’Organisation des pays exportateurs de pétrole, l’OPEP. Selon Wikipédia, il en résulte une chute de 30% de l’or noir à disposition et les conséquences ne tardent pas à se faire sentir en Suisse.',
    ],
    [
      'p4',
      'p',
      'Dans les journaux, la crise énergétique provoquée est partout, jusqu’à cette décision spectaculaire prise par le Conseil fédéral le 22 novembre et relayée par le Journal de Genève: «Dès le 25 novembre prochain, les voitures privées resteront au garage ou à leur parc habituel. Pendant trois dimanches, la circulation des véhicules routiers, des avions et hélicoptères, des bateaux à moteur sera interdite.» Cette mesure forte est assortie d’un contingentement des livraisons de carburants liquides.',
    ],
    [
      'p5',
      'p',
      'Une dizaine de jours plus tôt, dans un commentaire publié en une du Journal de Genève, le journaliste économique Marian Stepczynski relevait que «la dépendance à l’égard du pétrole est devenue trop forte». Avant d’estimer que «l’énergie reprend la place qui est sienne, celle d’un bien précieux». Des propos qui résonnent d’une manière très particulière après la crise énergétique née de l’invasion de l’Ukraine en 2022 par la Russie et le choc pétrolier que la fermeture du détroit d’Ormuz a déclenché fin février.',
    ],
    [
      'p6',
      'p',
      'Si la décennie a été caractérisée par une période inédite de stagflation, phénomène délétère qui voit l’économie stagner et les prix bondir, elle fut le théâtre en Suisse d’un progrès social majeur. Le 7 février 1971, les hommes décidèrent d’octroyer le droit de vote aux femmes, près de trente ans après que les Français en ont fait de même.',
    ],
    [
      't1',
      't',
      'Catherine, 65 ans: «La vie était moins réglementée et nous avions davantage confiance dans l’avenir»',
      'J’ai commencé à travailler à 20 ans comme bijoutière-joaillière, à Carouge. J’étais payée moitié moins que les hommes pour le même travail. En 1989, je me suis associée avec une amie pour lancer un atelier de bijouterie, qui a ouvert le 9 novembre, le jour de la chute du mur de Berlin!',
    ],
    ['h2', 'h', '2. La «décennie perdue» de l’économie suisse'],
    [
      'p7',
      'p',
      '«Le mur de Berlin s’ouvre»! La nouvelle s’expose en première page du JdG le 10 novembre 1989 sans faire le titre de une du journal, car elle est classée dans les informations de «dernière heure» d’une édition qui s’attarde sur deux fléaux ayant plané en Suisse sur les années 1980: la dévastatrice épidémie de sida et la scène ouverte de la drogue au Platzspitz à Zurich.',
    ],
    ['i1', 'i', IM.berlin, 'La chute du mur de Berlin, le 9 novembre 1989. — © IMAGO'],
    [
      'p8',
      'p',
      'La décennie qui suivra n’aura pourtant rien d’une partie de plaisir pour la Suisse. Elle va vivre une phase de stagnation que d’aucuns attribueront en partie à ce court non à l’adhésion à l’Espace économique européen (EEE) sorti des urnes le 6 décembre 1992. Un dimanche que le conseiller fédéral Jean-Pascal Delamuraz qualifiera de «noir»; une journée qui accouche d’une «Suisse isolée et divisée», constate le lendemain Le Nouveau Quotidien.',
    ],
    [
      'i2',
      'i',
      IM.eee,
      '6000 personnes manifestent le 19 décembre 1992 sur la place Fédérale, à Berne, après le non à l’adhésion à l’EEE. — © Keystone',
    ],
    [
      'p9',
      'p',
      'L’éclatement d’une bulle immobilière et une première vague de délocalisations industrielles contribuent au passage à vide de l’économie suisse durant cette «décennie perdue». «Le Conseil national a giflé la jeunesse», s’exclame Xavier Pellegrini dans le NQ du 29 novembre 1996. Au sens de l’Organisation internationale du travail, le taux de sans-emploi dans la classe 15 à 24 ans grimpera jusqu’à 6,3% dans les années 1990. Jusqu’au début des années 2020, il ne redescendra jamais plus bas. La période du «plein-emploi» est définitivement révolue.',
    ],
    [
      'i3',
      'i',
      IM.chart,
      'Taux de chômage des jeunes, des années 1990 à nos jours. Graphique: Etienne Meyer-Vacherand / Sources: BIT, SECO',
    ],
    [
      't2',
      't',
      'Jean, 55 ans: «Durant les vacances, il fallait que j’aide à la ferme»',
      'Dans les années 1990, on n’avait pas toutes ces informations qu’on trouve aujourd’hui sur les réseaux sociaux. Mes parents étaient agriculteurs. La chute du mur de Berlin, j’en avais entendu parler au resto par des gens plus âgés que moi.',
    ],
    ['h3', 'h', '3. La grande crise financière mondiale'],
    [
      'p10',
      'p',
      'Dans les archives du Temps, tout commence par des «Sueurs froides à Wall Street» fin août 2008; cela finit par une «Onde de choc sur les marchés» le 16 septembre. La veille, Lehman Brothers, l’une des plus grandes banques d’affaires américaines, s’est déclarée en faillite. Tout le système bancaire est contaminé. Mi-octobre, la Confédération doit voler au secours d’UBS. Le monde se voit précipité dans une récession sans équivalent depuis la grande dépression de 1929.',
    ],
    [
      'i4',
      'i',
      IM.lehman,
      'La faillite de la banque Lehman Brothers, le 15 septembre 2008, a fait dévisser les bourses mondiales. — © Andrew Winning / Reuters',
    ],
    [
      'p11',
      'p',
      'Très dépendante de la conjoncture mondiale, la Suisse n’est pas épargnée et le chômage monte en flèche. Après la traversée du désert des années 1990, elle avait pourtant réussi à retrouver le chemin de la croissance: réformes structurelles, premiers accords bilatéraux avec l’Union européenne dès 2002, mondialisation. Le mythe du miracle économique suisse est né.',
    ],
    [
      't3',
      't',
      '«Je ne trouvais rien en Suisse»: Léa, 30 ans, a dû partir au Luxembourg pour lancer sa carrière',
      'Aujourd’hui, je gagne très bien ma vie, mais cela n’a pas de sens pour moi. Ai-je vraiment envie d’avoir un enfant dans ce monde à l’avenir si incertain? Comment avoir une vie avec plus de sens sans tomber dans la précarité?',
    ],
    ['h4', 'h', '4. Le terrorisme'],
    [
      'p12',
      'p',
      'L’Etat islamique sème la terreur en Syrie et fait des émules au sein d’une jeunesse européenne en mal de repères. Il sera l’instigateur des attentats de Paris en novembre 2015. Perpétrées de manière simultanée dans plusieurs endroits, dont la salle de concerts le Bataclan, ces attaques font 130 morts et frappent la décennie d’un sceau rouge foncé.',
    ],
    [
      'p13',
      'p',
      'Un an plus tard, la première élection de Donald Trump à la Maison-Blanche met au jour la colère qui couve aux Etats-Unis. Un sentiment d’abandon sur le bas-côté de la croissance mondiale dont les Etats-Unis n’ont pas le monopole et qui nourrit la grogne sociale de cet automne en Europe.',
    ],
  ],
};
const BRICKS = [
  {
    id: 'c1',
    type: 'Contexte',
    src: 'p1',
    value: '',
    text: 'Covid, guerre en Europe, climat, IA: en cinq ans, les jeunes ont fait face à une succession de crises anxiogènes.',
  },
  {
    id: 'd1',
    type: 'Date',
    src: 'p3',
    value: '1973',
    text: 'Premier choc pétrolier: l’embargo de l’OPEP met fin aux Trente Glorieuses.',
    note: 'Le chiffre de 30% vient de Wikipédia: source à confirmer.',
  },
  {
    id: 'd2',
    type: 'Date',
    src: 'p4',
    value: '25 nov. 1973',
    text: 'Premier des trois dimanches sans voitures décidés par le Conseil fédéral.',
  },
  {
    id: 'd3',
    type: 'Date',
    src: 'p6',
    value: '7 fév. 1971',
    text: 'Les hommes suisses accordent le droit de vote aux femmes.',
  },
  { id: 'd4', type: 'Date', src: 'p7', value: '9 nov. 1989', text: 'Chute du mur de Berlin.' },
  {
    id: 'd5',
    type: 'Date',
    src: 'p8',
    value: '6 déc. 1992',
    text: 'Non à l’Espace économique européen, un «dimanche noir».',
  },
  {
    id: 'd6',
    type: 'Date',
    src: 'p10',
    value: '15 sept. 2008',
    text: 'Faillite de Lehman Brothers; mi-octobre, la Confédération vole au secours d’UBS.',
  },
  { id: 'd7', type: 'Date', src: 'p12', value: 'Nov. 2015', text: 'Attentats de Paris: 130 morts.' },
  {
    id: 'n1',
    type: 'Chiffre',
    src: 'p9',
    value: '6,3%',
    text: 'Chômage des 15-24 ans au sens du BIT dans les années 1990. Il n’est jamais redescendu plus bas.',
  },
  {
    id: 'q1',
    type: 'Citation d’archive',
    src: 'p4',
    value: '',
    text: '«Dès le 25 novembre prochain, les voitures privées resteront au garage» · Journal de Genève, 1973',
  },
  {
    id: 'q2',
    type: 'Citation d’archive',
    src: 'p5',
    value: '',
    text: '«L’énergie reprend la place qui est sienne, celle d’un bien précieux» · Marian Stepczynski, Journal de Genève, 1973',
  },
  {
    id: 'q3',
    type: 'Citation d’archive',
    src: 'p8',
    value: '',
    text: '«Une Suisse isolée et divisée» · Le Nouveau Quotidien, 7 décembre 1992',
  },
  {
    id: 'q4',
    type: 'Citation d’archive',
    src: 'p9',
    value: '',
    text: '«Le Conseil national a giflé la jeunesse» · Xavier Pellegrini, Le Nouveau Quotidien, 1996',
  },
  {
    id: 't1',
    type: 'Témoignage',
    src: 't1',
    value: 'Catherine, 65 ans',
    text: '«La vie était moins réglementée et nous avions davantage confiance dans l’avenir»',
  },
  {
    id: 't2',
    type: 'Témoignage',
    src: 't2',
    value: 'Jean, 55 ans',
    text: '«Durant les vacances, il fallait que j’aide à la ferme»',
  },
  {
    id: 't3',
    type: 'Témoignage',
    src: 't3',
    value: 'Léa, 30 ans',
    text: '«Je ne trouvais rien en Suisse»: partie au Luxembourg pour lancer sa carrière',
  },
  { id: 'v1', type: 'Photo', src: 'i1', value: '', text: 'La chute du mur de Berlin, 1989 · IMAGO', thumb: IM.berlin },
  {
    id: 'v2',
    type: 'Photo',
    src: 'i2',
    value: '',
    text: 'Manifestation après le non à l’EEE, Berne, 1992 · Keystone',
    thumb: IM.eee,
  },
  {
    id: 'v3',
    type: 'Photo',
    src: 'i4',
    value: '',
    text: 'Faillite de Lehman Brothers, 2008 · Reuters',
    thumb: IM.lehman,
    note: 'Droits limités au web: vérifier l’usage sur les réseaux sociaux.',
  },
  {
    id: 'g1',
    type: 'Graphique',
    src: 'i3',
    value: '',
    text: 'Chômage des jeunes depuis les années 1990 (BIT, SECO)',
    thumb: IM.chart,
  },
];
const FMTS = [
  {
    k: 'web',
    label: 'Article enrichi',
    agent: 'Rédaction',
    channels: 'Modules dans l’article · web et app',
    time: '05:00',
    uses: [
      'd1',
      'd2',
      'd3',
      'd4',
      'd5',
      'd6',
      'd7',
      'n1',
      'g1',
      'q1',
      'q2',
      'q3',
      'q4',
      't1',
      't2',
      't3',
      'v1',
      'v2',
      'v3',
    ],
    thumb: IM.berlin,
    steps: [
      'Repérage des dates, chiffres et témoignages…',
      'Composition des modules: frise, scrollytelling, graphique…',
      'Placement des modules dans l’article…',
    ],
  },
  {
    k: 'social',
    label: 'Diaporama pour les réseaux sociaux',
    agent: 'Social',
    channels: 'Instagram · LinkedIn',
    time: '18:00',
    uses: ['d1', 'd4', 'd5', 'd6', 'v1', 'v2', 'v3', 'n1', 'c1'],
    thumb: IM.eee,
    steps: [
      'Choix des moments les plus forts…',
      'Composition du carrousel 4:5…',
      'Vérification des droits photo et légendes…',
    ],
  },
  {
    k: 'short',
    label: 'Vidéo 15 s',
    agent: 'Motion',
    channels: 'Reels · TikTok · app',
    time: '12:15',
    uses: ['c1', 'd1', 'd4', 'd5', 'd6', 'n1', 'v1', 'v2', 'v3'],
    thumb: IM.hero,
    steps: [
      'Sélection des photos d’archives…',
      'Montage 9:16 et mouvements de caméra…',
      'Incrustation des sous-titres…',
    ],
  },
  {
    k: 'audio',
    label: 'Audio de l’article',
    agent: 'Voix clonée',
    auto: true,
    channels: 'letemps.ch · app · enceintes',
    time: '05:00',
    uses: [],
    thumb: IM.hero,
    steps: ['Préparation du texte pour la lecture…', 'Lecture avec la voix clonée…', 'Normalisation du son…'],
  },
  {
    k: 'pod',
    label: 'Article podcast',
    agent: 'Podcast',
    channels: 'Spotify · Apple Podcasts · app',
    time: '06:30',
    uses: ['c1', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'n1', 'q1', 'q4', 't1', 't2', 't3'],
    thumb: IM.berlin,
    steps: [
      'Écriture du script à deux voix…',
      'Enregistrement des voix de synthèse…',
      'Mixage, habillage et chapitres…',
    ],
  },
];
const BANK = [
  {
    id: 'bk1',
    kind: 'vid',
    src: 'media/4c6d97533b51536ac6f8004fe5ba3c10.mp4',
    thumb: 'media/1a6afd13d6242ca310d2c4cdf96a4ce8.jpg',
    label: 'Motion · générations et retraite',
    dur: '2:34',
  },
  {
    id: 'bk2',
    kind: 'vid',
    src: 'media/a82d51f1ae92bd520def6257ae12a0d4.mp4',
    thumb: 'media/e40092ea45868645e17e1f916da23990.jpg',
    label: 'Jeunes, téléphones et jeux',
    dur: '2:33',
  },
  {
    id: 'bk3',
    kind: 'vid',
    src: 'media/b2534aa92bbfca8b2f910f7e4ecc7e97.mp4',
    thumb: 'media/02e6f2aa7c6a06a1f57561374c93b681.jpg',
    label: 'Travail et automatisation',
    dur: '3:04',
  },
  {
    id: 'bk4',
    kind: 'vid',
    src: 'media/d28c577ea7db08be03e08fdffe691e07.mp4',
    thumb: 'media/1a5b59f5eaa90a3e62af8ad25eba48e7.jpg',
    label: 'Industrie du jeu vidéo',
    dur: '3:04',
  },
  {
    id: 'bk5',
    kind: 'vid',
    src: 'media/04f338b64a738b587a308b1e3c0a3895.mp4',
    thumb: 'media/5daf2b4b2033843d8b1833df929b5ed0.jpg',
    label: 'Histoire et société',
    dur: '4:50',
  },
  {
    id: 'bk6',
    kind: 'vid',
    src: 'media/70d3efa75d877b82883c1679951f942e.mp4',
    thumb: 'media/ea06113096ca3afcf6bfaa6044c46482.jpg',
    label: 'Tech et IA',
    dur: '2:46',
  },
];
const PHOTOS = [
  { id: 'plain', kind: 'none', src: '', thumb: '', label: 'Fond uni Le Temps' },
  { id: 'ph0', kind: 'img', src: IM.hero, thumb: IM.hero, label: 'Ouverture · années 1970' },
  { id: 'ph1', kind: 'img', src: IM.berlin, thumb: IM.berlin, label: 'Mur de Berlin, 1989' },
  { id: 'ph2', kind: 'img', src: IM.eee, thumb: IM.eee, label: 'Non à l’EEE, 1992' },
  { id: 'ph3', kind: 'img', src: IM.lehman, thumb: IM.lehman, label: 'Lehman Brothers, 2008' },
  { id: 'ph4', kind: 'img', src: IM.chart, thumb: IM.chart, label: 'Graphique chômage des jeunes' },
];
const UPLOAD = {
  id: 'up1',
  kind: 'vid',
  src: 'media/b5bf2c54a3a6f9e5e4bf42db731900fd.mp4',
  thumb: 'media/936cef43b3ec67aadccf38bf2aa56e26.jpg',
  label: 'interview_lausanne.mp4 · votre import',
  dur: '0:35',
};
const PODSCRIPT = [
  ['m', 'Jingle', 'Habillage Le Temps', 8, null],
  [
    'A',
    'Claire',
    'Bonjour et bienvenue dans «Le Temps d’une génération». Aujourd’hui, une question qui revient partout: le monde est-il vraiment devenu plus anxiogène pour les jeunes?',
    14,
    ['c1'],
  ],
  [
    'B',
    'Marc',
    'Covid, guerre en Europe, climat, et maintenant l’IA… La génération Z cumule les crises. Mais on a voulu vérifier: est-ce que c’était vraiment mieux avant?',
    12,
    ['c1'],
  ],
  [
    'A',
    'Claire',
    'Alors on a plongé dans les archives du Temps, du Journal de Genève et de la Gazette de Lausanne. Premier arrêt: 1973.',
    9,
    ['d1'],
  ],
  [
    'x',
    'Archive · Journal de Genève, 1973',
    '«Dès le 25 novembre prochain, les voitures privées resteront au garage ou à leur parc habituel.»',
    7,
    ['q1'],
  ],
  [
    'B',
    'Marc',
    'Trois dimanches sans voitures! Le premier choc pétrolier met fin aux Trente Glorieuses. Et pourtant, certains lecteurs adorent: les autoroutes sont rendues aux piétons et aux vélos.',
    14,
    ['d2'],
  ],
  [
    'A',
    'Claire',
    'Et il y a ce qu’on oublie souvent: en février 1971, les hommes suisses accordent enfin le droit de vote aux femmes.',
    8,
    ['d3'],
  ],
  [
    't',
    'Témoignage · Catherine, 65 ans',
    '«J’étais payée moitié moins que les hommes pour le même travail. Mais la vie était moins réglementée et nous avions davantage confiance dans l’avenir.»',
    11,
    ['t1'],
  ],
  ['m', 'Transition', 'Nappe musicale', 4, null],
  [
    'B',
    'Marc',
    '9 novembre 1989, le mur de Berlin tombe. Le Journal de Genève ne le met même pas en titre de une: c’est une «dernière heure».',
    10,
    ['d4'],
  ],
  [
    'A',
    'Claire',
    'Trois ans plus tard, la Suisse dit non à l’Espace économique européen. Le Nouveau Quotidien parle d’«une Suisse isolée et divisée».',
    9,
    ['d5'],
  ],
  [
    'B',
    'Marc',
    'S’ouvre alors une «décennie perdue». Le chômage des 15-24 ans grimpe à 6,3%, et il ne redescendra jamais plus bas.',
    10,
    ['n1'],
  ],
  ['x', 'Archive · Le Nouveau Quotidien, 1996', '«Le Conseil national a giflé la jeunesse.»', 5, ['q4']],
  [
    't',
    'Témoignage · Jean, 55 ans',
    '«Dans les années 1990, on n’avait pas toutes ces informations. La chute du mur de Berlin, j’en avais entendu parler au resto, par des gens plus âgés que moi.»',
    9,
    ['t2'],
  ],
  ['m', 'Transition', 'Nappe musicale', 4, null],
  [
    'A',
    'Claire',
    'Puis vient 2008. Lehman Brothers fait faillite le 15 septembre, et mi-octobre la Confédération doit voler au secours d’UBS.',
    9,
    ['d6'],
  ],
  [
    't',
    'Témoignage · Léa, 30 ans',
    '«Je ne trouvais rien en Suisse.» Elle est partie au Luxembourg pour lancer sa carrière, et se demande aujourd’hui comment avoir une vie qui a du sens sans tomber dans la précarité.',
    10,
    ['t3'],
  ],
  [
    'B',
    'Marc',
    'Alors, c’était mieux avant? Chaque génération a eu ses crises. Ce qui change peut-être, c’est qu’aujourd’hui on les vit toutes en direct, sur son téléphone.',
    12,
    ['c1'],
  ],
  [
    'A',
    'Claire',
    'Merci de nous avoir écoutés. L’article complet d’Aline Bassin, Catherine Frammery et Adriana Stimoli est à lire sur letemps.ch.',
    9,
    null,
  ],
  ['m', 'Générique', 'Habillage Le Temps', 6, null],
];
const PODCH = [
  [1, 'Introduction'],
  [3, 'Années 1970: le choc pétrolier'],
  [9, '1989-1992: la décennie perdue'],
  [15, '2008: la crise financière'],
  [17, 'Et aujourd’hui?'],
];
const TYPES = [
  ['all', 'Tout'],
  ['Date', 'Dates'],
  ['Chiffre', 'Chiffres'],
  ['Citation d’archive', 'Citations'],
  ['Témoignage', 'Témoignages'],
  ['Photo', 'Photos'],
  ['Graphique', 'Graphiques'],
  ['Contexte', 'Contexte'],
];
const TAGC = {
  Date: 'var(--content-primary-enable)',
  Chiffre: 'var(--content-primary-enable)',
  'Citation d’archive': 'var(--content-info)',
  Témoignage: 'var(--content-info)',
  Photo: 'var(--content-success)',
  Graphique: 'var(--content-success)',
  Contexte: 'var(--content-secondary-enable)',
};
const PROMPT = {
  web: 'Propose des modules pour enrichir l’article',
  social: 'Prépare un carrousel Instagram et un post LinkedIn',
  short: 'Monte une vidéo de 15 secondes avec les photos d’archives',
  audio: 'Génère l’audio de l’article',
  pod: 'Fais un article podcast à deux voix avec les témoignages',
};
const REPLY = {
  web: 'L’agent Rédaction propose cinq modules pour enrichir l’article: frise, scrollytelling, graphique annoté, voix d’archives et témoignages. Deux sont déjà ajoutés, à vous de choisir les autres.',
  social: 'L’agent Social propose un carrousel par décennie et deux légendes, adaptées à Instagram et LinkedIn.',
  short:
    'L’agent Motion a monté une vidéo de 15 secondes avec les photos d’archives, les dates clés et des sous-titres.',
  audio: 'L’article a été lu avec une voix clonée. Le texte est synchronisé avec l’audio.',
  pod: 'L’agent Podcast a écrit et monté un article podcast de 12 minutes à deux voix, en cinq chapitres, avec les trois témoignages, deux archives lues et l’habillage Le Temps.',
};
const INIT = () => ({
  step: 1,
  scan: -1,
  typ: 'all',
  sel: null,
  st: {},
  ap: 'hub',
  fmt: 'web',
  gen: { web: 'idle', social: 'idle', short: 'idle', audio: 'auto', pod: 'idle' },
  gstep: 0,
  chat: [],
  typing: null,
  playing: false,
  at: 0,
  tick: 0,
  shotSel: null,
  slSel: null,
  modSel: 'frise',
  mods: { frise: true, scrolly: true, chart: false, arch: false, wit: false },
  scr: 0,
  pin: 0,
  showOrig: true,
  bank: 'photos',
  bg: {},
  up: 0,
  imports: [],
  speed: 1,
  podLen: 'std',
  podTone: 'conv',
});

export default class ArticleAugmente extends DCLogic {
  static View = ArticleAugmenteView;
  static styles = styles;
  // Export autonome : résout images, polices et liens entre artboards quand le canvas est exporté en un seul fichier HTML.
  static {
    try {
      if (typeof window !== 'undefined' && !window.__ltX) {
        window.__ltX = true;
        const BOARD = 'ArticleAugmente.dc.html';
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
  state = INIT();
  chatRef = React.createRef();
  artRef = React.createRef();
  scrRef = React.createRef();
  enrRef = React.createRef();
  componentDidMount() {
    this.timer = setInterval(
      () =>
        this.setState((s) => ({
          tick: s.tick + 1,
          at: s.playing ? s.at + (s.fmt === 'pod' ? 4 * (s.speed || 1) : 1) : s.at,
        })),
      1000,
    );
  }
  componentWillUnmount() {
    clearInterval(this.timer);
    (this.tos || []).forEach(clearTimeout);
  }
  componentDidUpdate(pp, ps) {
    const c = this.chatRef.current;
    if (c && ps.chat !== this.state.chat) c.scrollTop = c.scrollHeight;
    const a = this.artRef.current;
    const s = this.state;
    let pid = null;
    if (s.sel && s.sel !== ps.sel) {
      const b = BRICKS.find((x) => x.id === s.sel);
      pid = b && b.src;
    }
    if (s.scan >= 0 && s.scan !== ps.scan && s.scan < ART.body.length) pid = ART.body[s.scan][0];
    if (a && pid) {
      const el = a.querySelector('[data-pid="' + pid + '"]');
      if (el) a.scrollTo({ top: Math.max(0, el.offsetTop - 120), behavior: 'smooth' });
    }
  }
  later(fn, ms) {
    this.tos = this.tos || [];
    this.tos.push(setTimeout(fn, ms));
  }
  startScan() {
    if (this.state.scan >= 0) return;
    const n = ART.body.length;
    this.setState({ scan: 0 });
    for (let i = 1; i <= n; i++) this.later(() => this.setState({ scan: i }), i * 260);
  }
  keep(id, v) {
    this.setState((s) => {
      const st = Object.assign({}, s.st, { [id]: v });
      const gen = Object.assign({}, s.gen);
      FMTS.forEach((f) => {
        if (f.uses.indexOf(id) >= 0 && gen[f.k] === 'done') gen[f.k] = 'stale';
      });
      return { st, gen };
    });
  }
  generate(k, cb) {
    if (this.state.gen[k] === 'running') return;
    this.setState((s) => ({
      gen: Object.assign({}, s.gen, { [k]: 'running' }),
      gstep: 0,
      fmt: k,
      playing: false,
      at: 0,
    }));
    this.later(() => this.setState({ gstep: 1 }), 800);
    this.later(() => this.setState({ gstep: 2 }), 1600);
    this.later(() => {
      this.setState((s) => ({ gen: Object.assign({}, s.gen, { [k]: 'done' }) }));
      if (cb) cb();
    }, 2400);
  }
  ask(k) {
    if (this.state.typing) return;
    const f = FMTS.find((x) => x.k === k);
    this.setState((s) => ({
      chat: s.chat.concat([{ from: 'user', text: PROMPT[k] }]),
      typing: 'L’agent ' + f.agent + ' travaille…',
    }));
    this.generate(k, () =>
      this.setState((s) => ({ typing: null, chat: s.chat.concat([{ from: 'agent', text: REPLY[k], card: k }]) })),
    );
  }
  pill(st) {
    const base =
      'height: 24px; padding: 0 10px; border-radius: 9999px; display: inline-flex; align-items: center; font-size: 12px; font-weight: 600; white-space: nowrap; ';
    return (
      base +
      {
        idle: 'background: var(--background-secondary-enable); color: var(--content-secondary-enable);',
        running: 'background: var(--background-info); color: var(--content-info);',
        done: 'background: var(--background-success); color: var(--content-success);',
        stale: 'background: var(--background-warning); color: var(--content-warning);',
        auto: 'background: var(--background-success); color: var(--content-success);',
      }[st]
    );
  }
  renderVals() {
    const s = this.state;
    const stOf = (id) => s.st[id] || 'prop';
    const on = (id) => stOf(id) === 'ok';
    const nOk = BRICKS.filter((b) => on(b.id)).length,
      nNo = BRICKS.filter((b) => stOf(b.id) === 'no').length;
    const STATUS = {
      idle: 'À générer',
      running: 'En cours…',
      done: 'Brouillon prêt',
      stale: 'À mettre à jour',
      auto: 'Automatique',
    };
    const DOT = {
      idle: 'var(--border-base-enable)',
      running: 'var(--content-info)',
      done: 'var(--content-success)',
      stale: 'var(--content-warning)',
      auto: 'var(--content-success)',
    };
    const usesTxt = (f) =>
      f.k === 'audio' ? 'le texte intégral de l’article' : f.uses.filter(on).length + ' éléments retenus';
    const F = FMTS.find((x) => x.k === s.fmt);
    const gst = s.gen[s.fmt];
    const bySrc = {};
    BRICKS.forEach((b) => {
      (bySrc[b.src] = bySrc[b.src] || []).push(b);
    });
    const selSrc = s.sel ? (BRICKS.find((b) => b.id === s.sel) || {}).src : null;
    const scanDone = s.scan >= ART.body.length;
    const pillBtn = (onX, kind) =>
      'height: 28px; min-width: 72px; padding: 0 10px; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; ' +
      (onX
        ? kind === 'ok'
          ? 'border: 0; background: var(--background-invert-enable); color: var(--content-invert-enable);'
          : 'border: 0; background: var(--background-secondary-enable); color: var(--content-secondary-enable);'
        : 'border: 1px solid var(--border-base-enable); background: transparent; color: var(--content-base-enable);');
    const fmtT = (x) => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
    const wave = (seed, pct) =>
      Array.from({ length: 60 }, (_, i) => ({
        h: 6 + ((i * 37 + seed * 11) % 23) + ((i * 7) % 5),
        bg: i / 60 < pct ? 'var(--background-primary-enable)' : 'var(--border-secondary-enable)',
      }));
    const APS = [
      ['hub', 'A · Éléments', 'Les éléments retenus à gauche, les formats à droite.'],
      ['chat', 'B · Conversation', 'On demande les formats à un agent rédacteur en chef.'],
      ['plan', 'C · Plan de diffusion', 'Les formats rangés dans la journée de publication.'],
    ];

    // Article (étapes 1-2)
    const artBody = ART.body.map(([id, type, a, b], i) => {
      const bricks = bySrc[id] || [];
      const scanned = s.scan > i;
      const scanningNow = s.scan === i;
      const showMarks = bricks.length > 0 && ((s.step === 1 && scanned) || s.step === 2);
      const isSel = s.step === 2 && selSrc === id;
      const kept = bricks.filter((x) => on(x.id)).length,
        dropped = bricks.filter((x) => stOf(x.id) === 'no').length;
      const markBg =
        s.step === 2 && bricks.length && dropped === bricks.length
          ? 'var(--content-tertiary-enable)'
          : s.step === 2 && kept === bricks.length
            ? 'var(--content-success)'
            : 'var(--background-primary-enable)';
      return {
        id,
        isH: type === 'h',
        isP: type === 'p',
        isI: type === 'i',
        isT: type === 't',
        text: type === 'i' ? b : a,
        img: type === 'i' ? a : '',
        sub: type === 't' ? b : '',
        hasMark: showMarks,
        marks: String(bricks.length),
        markBg,
        wrap:
          'position: relative; padding: 4px 6px; margin: 0 -6px; border-radius: 4px; transition: background .3s; ' +
          (isSel
            ? 'background: var(--background-warning);'
            : scanningNow
              ? 'background: var(--background-info);'
              : showMarks && s.step === 1
                ? 'background: color-mix(in srgb, var(--background-primary-enable) 7%, transparent);'
                : ''),
      };
    });
    const countType = (t) =>
      BRICKS.filter((b, i) => b.type === t && ART.body.findIndex((x) => x[0] === b.src) < s.scan).length;
    const found = [
      ['Date', 'dates'],
      ['Chiffre', 'chiffre'],
      ['Citation d’archive', 'citations d’archives'],
      ['Témoignage', 'témoignages'],
      ['Photo', 'photos'],
      ['Graphique', 'graphique'],
      ['Contexte', 'contexte'],
    ].map(([t, label]) => ({ n: String(countType(t)), label }));

    // Formats
    const dates = [
      ['d3', 1971],
      ['d1', 1973.0],
      ['d2', 1973.9],
      ['d4', 1989],
      ['d5', 1992],
      ['d6', 2008],
      ['d7', 2015],
    ]
      .filter(([id]) => on(id))
      .sort((a, b) => a[1] - b[1]);
    const DIMG = { d1: [IM.hero, null], d4: [IM.berlin, 'v1'], d5: [IM.eee, 'v2'], d6: [IM.lehman, 'v3'] };
    const DQ = { d2: 'q1', d5: 'q3' };
    const frise = dates.map(([id]) => {
      const b = BRICKS.find((x) => x.id === id);
      const im = DIMG[id];
      const hasImg = !!(im && (!im[1] || on(im[1])));
      const q = DQ[id] && on(DQ[id]) ? BRICKS.find((x) => x.id === DQ[id]).text : '';
      return { date: b.value, text: b.text, hasImg, img: hasImg ? im[0] : '', hasQuote: !!q, quote: q };
    });
    const SL = [
      ['d1', '1973', 'Le choc pétrolier met fin aux Trente Glorieuses', IM.hero, null],
      ['d4', '1989', 'Le mur de Berlin tombe', IM.berlin, 'v1'],
      ['d5', '1992', 'La Suisse dit non à l’EEE', IM.eee, 'v2'],
      ['d6', '2008', 'Lehman Brothers fait faillite', IM.lehman, 'v3'],
    ].filter(([id]) => on(id));
    const SH = [
      ['c1', IM.hero, '2026', 'Covid, guerre, climat, IA: les jeunes vivent une succession de crises.'],
      ['d1', IM.hero, '1973', 'Leurs parents ont connu le choc pétrolier et les dimanches sans voitures.'],
      ['d4', IM.berlin, '1989', 'Puis la chute du mur de Berlin.'],
      ['d5', IM.eee, '1992', 'Le non à l’EEE ouvre une «décennie perdue».'],
      ['n1', IM.eee, '6,3%', 'Le chômage des 15-24 ans grimpe à 6,3%.'],
      ['d6', IM.lehman, '2008', 'Lehman Brothers s’effondre, la Suisse sauve UBS.'],
    ].filter(([id]) => on(id));
    const ALLMEDIA = PHOTOS.concat(BANK, s.imports);
    const DEFBG = {
      c1: 'bk2',
      d1: 'ph0',
      d4: 'ph1',
      d5: 'ph2',
      n1: 'ph4',
      d6: 'ph3',
      sl_d1: 'ph0',
      sl_d4: 'ph1',
      sl_d5: 'ph2',
      sl_d6: 'plain',
    };
    const bgOf = (id) => ALLMEDIA.find((m) => m.id === (s.bg[id] || DEFBG[id])) || PHOTOS[0];
    const selIdx = s.shotSel ? SH.findIndex((x) => x[0] === s.shotSel) : -1;
    const shIdx = selIdx >= 0 ? selIdx : SH.length ? Math.floor(s.tick / 3) % SH.length : 0;
    const curBg = SH.length ? bgOf(SH[shIdx][0]) : PHOTOS[0];
    const isSoc = s.fmt === 'social';
    const slKey = SL.length ? (SL.some((x) => x[0] === s.slSel) ? s.slSel : SL[0][0]) : null;
    const pickId = isSoc
      ? slKey
        ? 'sl_' + slKey
        : null
      : selIdx >= 0
        ? SH[selIdx][0]
        : SH.length
          ? SH[shIdx][0]
          : null;
    const selectTarget = (key) => (isSoc ? { slSel: key.slice(3) } : { shotSel: key });
    const slides = SL.map(([id, big, text], i) => {
      const m = bgOf('sl_' + id);
      const o = id === slKey;
      return {
        big,
        text,
        src: m.src,
        isImg: m.kind === 'img',
        isVid: m.kind === 'vid',
        n: i + 1 + '/' + SL.length,
        on: o ? 'true' : 'false',
        pick: () => this.setState({ slSel: id }),
        box:
          'position: relative; width: 168px; height: 210px; flex: none; overflow: hidden; border-radius: 6px; padding: 0; cursor: pointer; font-family: var(--font-sans); background: var(--background-primary-enable); color: var(--content-static-light); ' +
          (o ? 'border: 3px solid var(--border-base-enable);' : 'border: 3px solid transparent;'),
      };
    });
    const bankList = s.bank === 'photos' ? PHOTOS : s.bank === 'bank' ? BANK : s.imports;
    const isPod = s.fmt === 'pod';
    const total = isPod ? 560 : 480;
    const POD = [
      [
        'Voix A',
        'Le monde est-il vraiment devenu plus anxiogène pour les jeunes? On remonte le temps avec les archives du Temps.',
        'c1',
      ],
      ['Voix B', 'Novembre 1973: premier choc pétrolier, et trois dimanches sans voitures en Suisse.', 'd2'],
      [
        'Voix A',
        'Catherine, 65 ans, se souvient d’une vie «moins réglementée», avec «davantage confiance dans l’avenir».',
        't1',
      ],
      ['Voix B', 'Jean, 55 ans, a appris la chute du mur de Berlin au restaurant, par des plus âgés que lui.', 't2'],
      ['Voix A', 'Les années 1990 sont une décennie perdue: le chômage des 15-24 ans grimpe à 6,3%.', 'n1'],
      ['Voix B', '«Le Conseil national a giflé la jeunesse», écrivait Le Nouveau Quotidien en 1996.', 'q4'],
      ['Voix A', 'Puis 2008: Lehman Brothers, et le sauvetage d’UBS.', 'd6'],
      ['Voix B', 'Léa, 30 ans, a dû partir au Luxembourg: «Je ne trouvais rien en Suisse».', 't3'],
    ].filter((l) => on(l[2]));
    const aLines = isPod
      ? POD
      : [
          ['', ART.title],
          ['', ART.chapo],
        ].concat(ART.body.filter((x) => x[1] === 'p' || x[1] === 'h').map((x) => ['', x[2]]));
    const segLen = aLines.length ? total / aLines.length : total;
    const aIdx = Math.min(aLines.length - 1, Math.floor((s.at % total) / segLen));
    const au = isPod
      ? {
          cover: IM.lehman,
          kicker: 'PODCAST · LE TEMPS D’UN SUJET',
          title: '«C’était mieux avant?» Cinquante ans de crises',
          meta: 'Épisode du 24 novembre · 9:20 · deux voix de synthèse, script relu par la rédaction',
          listTitle: 'SCRIPT',
        }
      : {
          cover: IM.hero,
          kicker: 'ÉCOUTER L’ARTICLE',
          title: ART.title,
          meta: 'Créé automatiquement à la publication · lecture intégrale de l’article · voix clonée · 8:00',
          listTitle: 'TEXTE LU',
        };
    Object.assign(au, {
      wave: wave(isPod ? 3 : 1, (s.at % total) / total),
      time: fmtT(s.at % total) + ' / ' + fmtT(total),
      lines: aLines.map(([who, text], i) => ({
        who,
        text,
        hasWho: !!who,
        row:
          'display: flex; gap: 12px; padding: 8px 12px; border-radius: 8px; ' +
          (s.playing && i === aIdx
            ? 'background: var(--background-page-base); box-shadow: var(--shadow-base);'
            : 'opacity: ' + (s.playing ? '.55' : '1') + ';'),
      })),
    });

    const PL = PODSCRIPT.map((l, i) => ({ l, i })).filter(({ l }) => !l[4] || l[4].every(on));
    const MUL = s.podLen === 'short' ? 5 / 3 : s.podLen === 'long' ? 20 / 3 : 4;
    let acc = 0;
    const PT = PL.map(({ l, i }) => {
      const st0 = acc;
      acc += l[3] * MUL;
      return { l, i, st0, en: acc };
    });
    const pTotal = Math.round(acc) || 1;
    const pAt = s.fmt === 'pod' ? s.at % pTotal : 0;
    const pCur = PT.findIndex((x) => pAt >= x.st0 && pAt < x.en);
    const SPK = {
      A: { c: 'var(--background-primary-enable)', av: 'C' },
      B: { c: 'var(--content-info)', av: 'M' },
      x: { c: 'var(--content-warning)', av: '“' },
      t: { c: 'var(--content-success)', av: '•' },
      m: { c: 'var(--border-base-enable)', av: '♪' },
    };
    const podWave = Array.from({ length: 96 }, (_, k) => {
      const t = ((k + 0.5) / 96) * pTotal;
      const seg = PT.find((x) => t >= x.st0 && t < x.en) || PT[PT.length - 1];
      const kind = seg ? seg.l[0] : 'm';
      return {
        h: kind === 'm' ? 6 + (k % 3) * 2 : 8 + ((k * 37) % 21) + ((k * 13) % 7),
        bg: SPK[kind].c,
        op: t < pAt ? '1' : '.35',
      };
    });
    const pod = {
      total: fmtT(pTotal),
      at: fmtT(Math.floor(pAt)),
      pct: ((pAt / pTotal) * 100).toFixed(1) + '%',
      speedLabel: (s.speed || 1) + '×',
      lines: PT.map(({ l, st0 }, k) => {
        const cur = s.playing && k === pCur;
        const sp = SPK[l[0]];
        const isVoice = l[0] === 'A' || l[0] === 'B';
        return {
          who: l[1],
          text: l[2],
          t: fmtT(Math.floor(st0)),
          av: sp.av,
          avBg: sp.c,
          isVoice,
          isCue: !isVoice,
          seek: () => this.setState({ at: Math.ceil(st0), playing: true }),
          row:
            'display: flex; gap: 12px; padding: 10px 12px; border-radius: 10px; text-align: left; font-family: var(--font-sans); color: var(--content-base-enable); cursor: pointer; border: 0; width: 100%; transition: background .3s, opacity .3s; ' +
            (cur
              ? 'background: var(--background-page-base); box-shadow: var(--shadow-base);'
              : 'background: transparent;') +
            (s.playing && !cur ? ' opacity: .6;' : ''),
          textStyle: isVoice
            ? 'font-family: var(--font-serif); font-size: 15px; line-height: 22px;'
            : l[0] === 'm'
              ? 'font-size: 12px; line-height: 18px; font-style: italic; color: var(--content-secondary-enable);'
              : 'font-family: var(--font-serif); font-size: 15px; line-height: 22px; font-style: italic;',
        };
      }),
      chapters: PODCH.map(([li, label]) => {
        const x = PT.find((p) => p.i >= li);
        const st0 = x ? x.st0 : 0;
        const on =
          x &&
          pAt >= st0 &&
          (PT.find((p) => p.i >= (PODCH[PODCH.findIndex((c) => c[0] === li) + 1] || [999])[0]) || { st0: 1e9 }).st0 >
            pAt;
        return {
          label,
          t: fmtT(Math.floor(st0)),
          left: ((st0 / pTotal) * 100).toFixed(1) + '%',
          seek: () => this.setState({ at: Math.ceil(st0), playing: true }),
          style:
            'display: flex; align-items: center; gap: 10px; padding: 6px 10px; border: 0; border-radius: 8px; text-align: left; font-family: var(--font-sans); font-size: 13px; cursor: pointer; color: var(--content-base-enable); ' +
            (on && s.playing
              ? 'background: var(--background-secondary-enable); font-weight: 600;'
              : 'background: transparent;'),
        };
      }),
      wave: podWave,
      curWho: pCur >= 0 && s.playing ? PT[pCur].l[1] : 'En pause',
      liveOn: s.playing,
      eps: [
        ['short', 'Court · 5 min'],
        ['std', 'Standard · 12 min'],
        ['long', 'Long · 20 min'],
      ].map(([k, l]) => ({
        label: l,
        go: () =>
          this.setState((ss) => ({
            podLen: k,
            at: 0,
            playing: false,
            gen: Object.assign({}, ss.gen, { pod: ss.gen.pod === 'done' ? 'stale' : ss.gen.pod }),
          })),
        style:
          'height: 28px; padding: 0 10px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; cursor: pointer; ' +
          (s.podLen === k
            ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
            : 'background: var(--background-secondary-enable); color: var(--content-base-enable);'),
      })),
      tones: [
        ['conv', 'Conversation'],
        ['recit', 'Récit'],
      ].map(([k, l]) => ({
        label: l,
        go: () =>
          this.setState((ss) => ({
            podTone: k,
            gen: Object.assign({}, ss.gen, { pod: ss.gen.pod === 'done' ? 'stale' : ss.gen.pod }),
          })),
        style:
          'height: 28px; padding: 0 10px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; cursor: pointer; ' +
          (s.podTone === k
            ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
            : 'background: var(--background-secondary-enable); color: var(--content-base-enable);'),
      })),
      notes:
        'De 1973 à 2008, chocs pétroliers, chute du mur, «décennie perdue» et crise financière: les jeunes d’hier ont aussi traversé des crises. Avec les témoignages de Catherine, Jean et Léa. D’après l’article d’Aline Bassin, Catherine Frammery et Adriana Stimoli.',
      back: () => this.setState({ at: Math.max(0, Math.floor(pAt) - 15) }),
      fwd: () => this.setState({ at: Math.floor(pAt) + 30 }),
      speed: () => this.setState({ speed: s.speed === 1 ? 1.25 : s.speed === 1.25 ? 1.5 : 1 }),
    };
    const goStep = (n) => {
      if (n === 2 && !scanDone) return;
      if (n === 3 && !nOk) return;
      this.setState({ step: n, sel: null });
    };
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
      steps: [
        [1, 'Article'],
        [2, 'Éléments'],
        [3, 'Formats'],
      ].map(([n, label]) => {
        const cur = s.step === n;
        const ok = n === 1 || (n === 2 && scanDone) || (n === 3 && nOk > 0);
        return {
          n: String(n),
          label,
          cur: cur ? 'step' : 'false',
          go: () => goStep(n),
          style:
            'height: 36px; padding: 0 14px 0 6px; border: 0; border-radius: 9999px; display: flex; align-items: center; gap: 8px; font-family: var(--font-sans); font-size: 14px; cursor: ' +
            (ok ? 'pointer' : 'default') +
            '; opacity: ' +
            (ok ? '1' : '.45') +
            '; ' +
            (cur
              ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
              : 'background: transparent; color: var(--content-base-enable); font-weight: 500;'),
          num:
            'width: 24px; height: 24px; border-radius: 9999px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; ' +
            (cur
              ? 'background: var(--content-invert-enable); color: var(--background-invert-enable);'
              : 'background: var(--background-secondary-enable);'),
        };
      }),
      isS1: s.step === 1,
      isS2: s.step === 2,
      isS3: s.step === 3,
      showArticle: s.step < 3,
      art: ART,
      artBody,
      artRef: this.artRef,
      artWords: '1 950 mots · 4 photos · 1 graphique · 3 témoignages',
      scanIdle: s.scan < 0,
      scanning: s.scan >= 0 && !scanDone,
      scanStarted: s.scan >= 0,
      scanDone,
      scanPct: Math.round((Math.max(0, s.scan) / ART.body.length) * 100) + '%',
      found,
      nBricks: String(BRICKS.length),
      startScan: () => this.startScan(),
      toS2: () => goStep(2),
      typeTabs: TYPES.map(([k, l]) => {
        const n = k === 'all' ? BRICKS.length : BRICKS.filter((b) => b.type === k).length;
        const o = s.typ === k;
        return {
          label: l + ' ' + n,
          on: o ? 'true' : 'false',
          go: () => this.setState({ typ: k }),
          style:
            'height: 28px; padding: 0 10px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; cursor: pointer; ' +
            (o
              ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
              : 'background: var(--background-secondary-enable); color: var(--content-base-enable); font-weight: 500;'),
        };
      }),
      propBricks: BRICKS.filter((b) => s.typ === 'all' || b.type === s.typ).map((b) => {
        const v = stOf(b.id);
        const sel = s.sel === b.id;
        return {
          type: b.type,
          tagColor: TAGC[b.type],
          value: b.value,
          hasValue: !!b.value,
          text: b.text,
          hasThumb: !!b.thumb,
          thumb: b.thumb || '',
          hasNote: !!b.note,
          note: b.note || '',
          isOk: v === 'ok' ? 'true' : 'false',
          isNo: v === 'no' ? 'true' : 'false',
          keepStyle: pillBtn(v === 'ok', 'ok'),
          dropStyle: pillBtn(v === 'no', 'no'),
          keep: (e) => {
            if (e) e.stopPropagation();
            this.keep(b.id, v === 'ok' ? 'prop' : 'ok');
          },
          drop: (e) => {
            if (e) e.stopPropagation();
            this.keep(b.id, v === 'no' ? 'prop' : 'no');
          },
          select: () => this.setState({ sel: b.id }),
          row:
            'display: flex; align-items: center; gap: 12px; padding: 10px 10px 10px 12px; border-radius: 10px; cursor: pointer; background: var(--background-page-base); ' +
            (sel ? 'box-shadow: inset 0 0 0 2px var(--border-base-enable);' : '') +
            (v === 'no' ? ' opacity: .45;' : ''),
        };
      }),
      keepAll: () =>
        this.setState((ss) => {
          const st = Object.assign({}, ss.st);
          BRICKS.forEach((b) => {
            if (!st[b.id] || st[b.id] === 'prop') st[b.id] = 'ok';
          });
          return { st };
        }),
      triNote: nOk + ' gardés · ' + nNo + ' écartés · ' + (BRICKS.length - nOk - nNo) + ' à trier',
      s3Op: nOk ? '1' : '.45',
      toS3: () => goStep(3),
      apName: APS.find((a) => a[0] === s.ap)[1].slice(4),
      isHub: s.ap === 'hub',
      isChat: s.ap === 'chat',
      isPlan: s.ap === 'plan',
      aps: APS.map(([k, label, desc]) => ({
        label,
        desc,
        on: s.ap === k ? 'true' : 'false',
        go: () => this.setState({ ap: k }),
        style:
          'display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 12px; border: 0; border-radius: 12px; text-align: left; font-family: var(--font-sans); cursor: pointer; ' +
          (s.ap === k
            ? 'background: var(--background-invert-enable); color: var(--content-invert-enable);'
            : 'background: transparent; color: var(--content-base-enable);'),
      })),
      resetAll: () => {
        (this.tos || []).forEach(clearTimeout);
        this.tos = [];
        this.setState(Object.assign(INIT(), { ap: s.ap }));
        const a = this.artRef.current;
        if (a) a.scrollTop = 0;
      },
      hubMeta:
        nOk + ' éléments gardés sur ' + BRICKS.length + ' proposés · retirez-en un pour mettre à jour les formats',
      keptBricks: BRICKS.filter((b) => (stOf(b.id) !== 'no' && stOf(b.id) !== 'prop') || s.st[b.id + '_x']).map((b) => {
        const used = FMTS.filter((f) => f.uses.indexOf(b.id) >= 0).length;
        const o = on(b.id);
        return {
          type: b.type,
          tagColor: TAGC[b.type],
          value: b.value,
          hasValue: !!b.value,
          text: b.text,
          hasThumb: !!b.thumb,
          thumb: b.thumb || '',
          usedIn: 'dans ' + used + ' format' + (used > 1 ? 's' : ''),
          onStr: o ? 'true' : 'false',
          btnLabel: o ? 'Retirer' : 'Remettre',
          toggle: () => {
            this.keep(b.id, o ? 'no' : 'ok');
            this.setState((ss) => ({ st: Object.assign({}, ss.st, { [b.id + '_x']: true }) }));
          },
          btn: pillBtn(false, 'ok'),
          row:
            'display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; background: var(--background-page-base); ' +
            (o ? '' : 'opacity: .45;'),
        };
      }),
      chatRef: this.chatRef,
      chat: [
        {
          from: 'agent',
          text:
            'J’ai repris l’article et vos ' +
            nOk +
            ' éléments gardés. L’audio de l’article existe déjà: il est créé automatiquement à la publication. Que voulez-vous produire d’autre?',
        },
      ]
        .concat(s.chat)
        .map((m) => {
          const u = m.from === 'user';
          const f = m.card ? FMTS.find((x) => x.k === m.card) : null;
          return {
            text: m.text,
            wrap:
              'display: flex; flex-direction: column; gap: 8px; align-items: ' + (u ? 'flex-end' : 'flex-start') + ';',
            bubble:
              'max-width: 340px; padding: 10px 14px; border-radius: 14px; font-size: 14px; line-height: 20px; ' +
              (u
                ? 'background: var(--background-invert-enable); color: var(--content-invert-enable);'
                : 'background: var(--background-secondary-enable); color: var(--content-base-enable);'),
            hasCard: !!f,
            thumb: f ? f.thumb : '',
            cardTitle: f ? f.label : '',
            cardMeta: f ? 'Brouillon prêt · ouvrir l’aperçu' : '',
            open: () => f && this.setState({ fmt: f.k }),
          };
        }),
      typing: !!s.typing,
      typingText: s.typing || '',
      prompts: FMTS.filter((f) => !f.auto && s.gen[f.k] !== 'done' && s.gen[f.k] !== 'running').map((f) => ({
        label: s.gen[f.k] === 'stale' ? 'Mets à jour: ' + f.label.toLowerCase() : PROMPT[f.k],
        go: () => this.ask(f.k),
      })),
      genAll: () =>
        FMTS.forEach((f, i) => {
          if (!f.auto && this.state.gen[f.k] !== 'done') this.later(() => this.generate(f.k), i * 300);
        }),
      plan: FMTS.slice()
        .sort((a, b) => a.time.localeCompare(b.time))
        .map((f) => ({
          time: f.time,
          label: f.label,
          agent: f.agent,
          channels: f.channels,
          uses: usesTxt(f),
          status: STATUS[s.gen[f.k]],
          pill: this.pill(s.gen[f.k]),
          dot: DOT[s.gen[f.k]],
          open: () => this.setState({ fmt: f.k }),
          card:
            'flex: 1; margin: 6px 0; padding: 12px 14px; border-radius: 10px; text-align: left; font-family: var(--font-sans); color: var(--content-base-enable); cursor: pointer; display: flex; flex-direction: column; gap: 4px; background: var(--background-page-base); ' +
            (s.fmt === f.k ? 'border: 2px solid var(--border-base-enable);' : 'border: 2px solid transparent;'),
        })),
      planNote:
        FMTS.filter((f) => s.gen[f.k] === 'done' || s.gen[f.k] === 'auto').length +
        ' formats prêts sur ' +
        FMTS.length +
        ' · l’audio de l’article est créé automatiquement à la publication',
      fmtTabs: FMTS.map((f) => ({
        label: f.label,
        dot: DOT[s.gen[f.k]],
        on: s.fmt === f.k ? 'true' : 'false',
        go: () => this.setState({ fmt: f.k, playing: false, at: 0 }),
        style:
          'height: 32px; padding: 0 9px; border: 0; border-radius: 9999px; display: flex; align-items: center; gap: 5px; white-space: nowrap; font-family: var(--font-sans); font-size: 12.5px; cursor: pointer; ' +
          (s.fmt === f.k
            ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
            : 'background: transparent; color: var(--content-base-enable); font-weight: 500;'),
      })),
      cur: {
        label: F.label,
        agent: F.agent,
        agentLabel: F.auto ? F.agent : 'Agent ' + F.agent,
        channels: F.channels,
        usesTxt: usesTxt(F),
        status: STATUS[gst],
        pill: this.pill(gst),
        canGen: gst === 'idle' || gst === 'stale',
        genLabel: gst === 'stale' ? 'Régénérer' : 'Générer',
        gen: () => this.generate(F.k),
        isIdle: gst === 'idle',
        isRun: gst === 'running',
        show: gst === 'done' || gst === 'stale' || gst === 'auto',
        isStale: gst === 'stale',
        step: F.steps[s.gstep] || '',
      },
      origPane: s.step === 3 && s.fmt === 'web' && s.showOrig,
      apPane: !(s.fmt === 'web' && s.showOrig),
      canShowOrig: !s.showOrig,
      enrRef: this.enrRef,
      hideOrig: () => this.setState({ showOrig: false }),
      showOrig: () => this.setState({ showOrig: true }),
      isWeb: s.fmt === 'web',
      isSocial: s.fmt === 'social',
      isShort: s.fmt === 'short',
      isAudio: s.fmt === 'audio',
      isPod: s.fmt === 'pod',
      ...(() => {
        const MODS = [
          ['frise', 'Frise chronologique', 'Sous l’introduction', ['d1', 'd4', 'd6'], 'Il faut au moins 3 dates'],
          [
            'scrolly',
            'Scrollytelling',
            'Entre les parties 1 et 2',
            ['d1', 'd4', 'd5', 'd6'],
            'Il faut les 4 dates clés',
          ],
          [
            'chart',
            'Graphique annoté',
            'Remplace le graphique fixe',
            ['g1', 'n1'],
            'Il faut le graphique et le chiffre',
          ],
          ['arch', 'Voix d’archives', 'Fin de la partie 2', ['q1', 'q3'], 'Il faut des citations d’archives'],
          ['wit', 'Trois générations', 'Avant la conclusion', ['t1', 't3'], 'Il faut les témoignages'],
        ];
        const avail = (ids) =>
          ids.filter(on).length >= Math.min(ids.length, ids.length === 3 ? 2 : ids.length) &&
          (ids.length !== 3 || dates.length >= 3);
        const sel = s.modSel;
        const nOn = MODS.filter(([k, , , ids]) => s.mods[k] && avail(ids)).length;
        const SC = [
          [
            'd1',
            '1973',
            IM.hero,
            'Le premier choc pétrolier met fin aux Trente Glorieuses. En Suisse, trois dimanches sans voitures.',
          ],
          [
            'd4',
            '1989',
            IM.berlin,
            'Le mur de Berlin tombe. Le Journal de Genève en fait une simple «dernière heure».',
          ],
          ['d5', '1992', IM.eee, 'Non à l’EEE: une «Suisse isolée et divisée» entre dans sa «décennie perdue».'],
          ['d6', '2008', IM.lehman, 'Lehman Brothers s’effondre. La Confédération vole au secours d’UBS.'],
        ].filter(([id]) => on(id));
        const scI = Math.min(SC.length - 1, s.scr);
        const PINS = [
          [
            18,
            '1997',
            'Pic des années 1990: jusqu’à 6,3% de chômage chez les 15-24 ans selon le BIT. Réforme de l’assurance chômage.',
          ],
          [52, '2009', 'Après la faillite de Lehman Brothers, le chômage des jeunes remonte.'],
          [93, '2024', 'Il n’est jamais redescendu au niveau d’avant les années 1990.'],
        ];
        const CL = [
          [
            'q1',
            'Journal de Genève',
            '«Dès le 25 novembre prochain, les voitures privées resteront au garage»',
            '22 novembre 1973',
          ],
          [
            'q2',
            'Journal de Genève',
            '«L’énergie reprend la place qui est sienne, celle d’un bien précieux»',
            'Marian Stepczynski · novembre 1973',
          ],
          ['q3', 'Le Nouveau Quotidien', '«Une Suisse isolée et divisée»', 'Édition spéciale · 7 décembre 1992'],
          [
            'q4',
            'Le Nouveau Quotidien',
            '«Le Conseil national a giflé la jeunesse»',
            'Xavier Pellegrini · 29 novembre 1996',
          ],
        ].filter(([id]) => on(id));
        const WT = [
          [
            't1',
            'Baby-boomer',
            '«La vie était moins réglementée et nous avions davantage confiance dans l’avenir»',
            'Catherine, 65 ans',
          ],
          ['t2', 'Génération X', '«Durant les vacances, il fallait que j’aide à la ferme»', 'Jean, 55 ans'],
          ['t3', 'Millennial', '«Je ne trouvais rien en Suisse»', 'Léa, 30 ans'],
        ].filter(([id]) => on(id));
        const cur = MODS.find((m) => m[0] === sel);
        const curOk = cur && avail(cur[3]);
        return {
          modCount: nOn + ' AJOUTÉS À L’ARTICLE SUR ' + MODS.length,
          mods: MODS.map(([k, label, where, ids, why]) => {
            const ok = avail(ids);
            const o = !!s.mods[k] && ok;
            const isSel = sel === k;
            return {
              label,
              where,
              ok,
              ko: !ok,
              why,
              onStr: o ? 'true' : 'false',
              btnLabel: o ? '✓ Ajouté' : 'Ajouter',
              select: () => {
                this.setState({ modSel: k });
                const r = this.enrRef.current;
                const el = r && r.querySelector('[data-mod="' + k + '"]');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              },
              toggle: (e) => {
                if (e) e.stopPropagation();
                this.setState((ss) => ({ modSel: k, mods: Object.assign({}, ss.mods, { [k]: !ss.mods[k] }) }));
              },
              btn:
                'align-self: flex-start; margin-top: 4px; height: 26px; padding: 0 10px; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; font-weight: 600; cursor: pointer; ' +
                (o
                  ? 'border: 0; background: var(--background-invert-enable); color: var(--content-invert-enable);'
                  : 'border: 1px solid var(--border-base-enable); background: transparent; color: var(--content-base-enable);'),
              card:
                'display: flex; flex-direction: column; gap: 2px; padding: 10px; border-radius: 8px; cursor: pointer; background: var(--background-page-base); ' +
                (isSel ? 'box-shadow: inset 0 0 0 2px var(--border-base-enable);' : '') +
                (ok ? '' : ' opacity: .6;'),
            };
          }),
          modKicker: cur
            ? cur[1].toUpperCase() + ' · ' + cur[2].toUpperCase() + (s.mods[sel] && curOk ? ' · AJOUTÉ' : ' · APERÇU')
            : '',
          ...(() => {
            const o = {};
            const item = ([id, type, x, y]) => ({
              id,
              isH: type === 'h',
              isP: type === 'p',
              isI: type === 'i',
              isT: type === 't',
              text: type === 'i' ? y : x,
              img: type === 'i' ? x : '',
              sub: type === 't' ? y : '',
            });
            const SEG = [
              ['p0', 'p1'],
              ['h1', 'p2', 'p3', 'p4', 'p5', 'p6', 't1'],
              ['h2', 'p7', 'i1', 'p8', 'i2', 'p9'],
              ['t2'],
              ['h3', 'p10', 'i4', 'p11', 't3'],
              ['h4', 'p12', 'p13'],
            ];
            SEG.forEach((ids, n) => {
              o['seg' + n] = ids.map((id) => item(ART.body.find((b) => b[0] === id)));
            });
            MODS.forEach(([k, label, where, ids]) => {
              const ok = avail(ids);
              const added = !!s.mods[k] && ok;
              o['slot_' + k] = {
                on: added,
                sugg: ok && !added,
                uses: where + ' · à partir des éléments gardés',
                toggle: () =>
                  this.setState((ss) => ({ modSel: k, mods: Object.assign({}, ss.mods, { [k]: !ss.mods[k] }) })),
              };
            });
            o.chartOrig = !(s.mods.chart && avail(['g1', 'n1'])) && on('g1');
            o.origBody = ART.body.map(item);
            return o;
          })(),
          scrRef: this.scrRef,
          onScrolly: (e) => {
            const el = e.currentTarget;
            const i = Math.max(
              0,
              Math.min(SC.length - 1, Math.floor((el.scrollTop + 120) / (el.scrollHeight / (SC.length + 0.6)))),
            );
            if (i !== this.state.scr) this.setState({ scr: i });
          },
          scrolly: SC.map(([, date, img, text], i) => ({
            date,
            img,
            text,
            op: i === scI ? '1' : '0',
            sc: i === scI ? '1.08' : '1',
            dot: i === scI ? '22' : '8',
          })),
          scrYear: SC.length ? SC[scI][1] : '',
          chartPins: PINS.map(([x, year, text], i) => ({
            n: String(i + 1),
            year,
            text,
            aria: 'Annotation ' + (i + 1) + ' : ' + year,
            go: () => this.setState({ pin: i }),
            style:
              'position: absolute; left: ' +
              x +
              '%; top: 34%; width: 24px; height: 24px; margin-left: -12px; border: 2px solid var(--content-static-light); border-radius: 9999px; background: var(--background-primary-enable); color: var(--content-static-light); font-family: var(--font-sans); font-size: 12px; font-weight: 700; cursor: pointer; box-shadow: var(--shadow-base); ' +
              (s.pin === i ? 'transform: scale(1.25);' : ''),
            row:
              'display: flex; gap: 10px; align-items: flex-start; padding: 8px 10px; border-radius: 6px; cursor: pointer; ' +
              (s.pin === i ? 'background: var(--background-secondary-enable);' : ''),
          })),
          clips: CL.map(([, paper, quote, meta], i) => ({
            paper,
            quote,
            meta,
            box:
              'padding: 14px 16px; background: var(--background-secondary-enable); border-radius: 2px; display: flex; flex-direction: column; gap: 8px; transform: rotate(' +
              (i % 2 ? '0.6' : '-0.6') +
              'deg); box-shadow: var(--shadow-base);',
          })),
          wits: WT.map(([, gen, quote, who]) => ({ gen, quote, who })),
        };
      })(),
      frise,
      slides,
      nSlides: String(slides.length),
      rightsWarn: SL.some((x) => bgOf('sl_' + x[0]).id === 'ph3'),
      igCaption:
        '«C’était mieux avant»? Choc pétrolier, chute du mur, non à l’EEE, crise de 2008: les crises qu’ont traversées les générations d’avant la Gen Z. Article complet: lien en bio.',
      liPost:
        'Les jeunes vivent-ils une époque plus anxiogène que leurs aînés? ' +
        (on('c1') ? 'Covid, guerre, climat, IA: la Gen Z cumule les crises. ' : '') +
        (on('n1') ? 'Mais dans les années 1990 déjà, le chômage des 15-24 ans atteignait 6,3%. ' : '') +
        'Plongée dans cinquante ans d’archives du Temps.',
      shotIsImg: curBg.kind === 'img',
      shotIsVid: curBg.kind === 'vid',
      shotSrc: curBg.src,
      shortPlay: () => this.setState({ shotSel: null }),
      shortPlayLabel: selIdx >= 0 ? 'Lire la vidéo en entier' : 'Lecture en boucle',
      pickName: !pickId
        ? ''
        : isSoc
          ? 'du visuel ' + (SL.findIndex((x) => x[0] === slKey) + 1) + ' · ' + SL.find((x) => x[0] === slKey)[1]
          : SH.findIndex((x) => x[0] === pickId) + 1 + ' · ' + SH.find((x) => x[0] === pickId)[2],
      bankTabs: [
        ['photos', 'Photos de l’article'],
        ['bank', 'Banque vidéo'],
        ['up', 'Importer'],
      ].map(([k, l]) => {
        const o = s.bank === k;
        return {
          label: l,
          on: o ? 'true' : 'false',
          go: () => this.setState({ bank: k }),
          style:
            'height: 30px; padding: 0 12px; border: 0; border-radius: 9999px; font-family: var(--font-sans); font-size: 12px; cursor: pointer; ' +
            (o
              ? 'background: var(--background-invert-enable); color: var(--content-invert-enable); font-weight: 600;'
              : 'background: var(--background-secondary-enable); color: var(--content-base-enable); font-weight: 500;'),
        };
      }),
      bankIsSearch: s.bank === 'bank',
      bankIsUpload: s.bank === 'up',
      upIdle: !s.up,
      upBusy: s.up > 0 && s.up < 100,
      upPct: s.up + '%',
      doUpload: () => {
        this.setState({ up: 10 });
        [35, 60, 85].forEach((v, i) => this.later(() => this.setState({ up: v }), (i + 1) * 400));
        this.later(
          () =>
            this.setState((ss) =>
              Object.assign(
                {
                  up: 0,
                  imports: ss.imports.some((m) => m.id === 'up1') ? ss.imports : ss.imports.concat([UPLOAD]),
                  bg: pickId ? Object.assign({}, ss.bg, { [pickId]: 'up1' }) : ss.bg,
                },
                pickId ? selectTarget(pickId) : {},
              ),
            ),
          1700,
        );
      },
      bankItems: bankList.map((m) => {
        const o = pickId && bgOf(pickId).id === m.id;
        return {
          thumb: m.thumb,
          hasThumb: !!m.thumb,
          isPlain: m.kind === 'none',
          label: m.label,
          isVid: m.kind === 'vid',
          dur: m.dur || '',
          on: o ? 'true' : 'false',
          pick: () => {
            if (pickId)
              this.setState((ss) =>
                Object.assign({ bg: Object.assign({}, ss.bg, { [pickId]: m.id }) }, selectTarget(pickId)),
              );
          },
          style:
            'display: flex; flex-direction: column; gap: 4px; padding: 4px; border-radius: 6px; font-family: var(--font-sans); color: var(--content-base-enable); cursor: pointer; background: transparent; ' +
            (o ? 'border: 2px solid var(--background-primary-enable);' : 'border: 2px solid transparent;'),
        };
      }),
      shortBig: SH.length ? SH[shIdx][2] : '',
      shortSub: SH.length ? SH[shIdx][3] : '',
      shortPct: ((((s.tick % (SH.length * 3 || 3)) + 1) / (SH.length * 3 || 3)) * 100).toFixed(0) + '%',
      shortDur: '0:15',
      shortScript: SH.map(([id, , , text], i) => {
        const m = bgOf(id);
        return {
          t: '0:' + String(Math.round((i * 15) / (SH.length || 1))).padStart(2, '0'),
          text,
          thumb: m.thumb,
          bgLabel: (m.kind === 'vid' ? 'Vidéo · ' : 'Photo · ') + m.label,
          pick: () => this.setState({ shotSel: id }),
          row:
            'display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-radius: 8px; text-align: left; font-family: var(--font-sans); color: var(--content-base-enable); cursor: pointer; ' +
            (id === pickId && selIdx >= 0
              ? 'border: 2px solid var(--background-primary-enable); background: var(--background-page-base);'
              : i === shIdx
                ? 'border: 2px solid transparent; background: var(--background-page-base); box-shadow: var(--shadow-base);'
                : 'border: 2px solid transparent; background: transparent;'),
        };
      }),
      au,
      pod,
      playing: s.playing,
      paused: !s.playing,
      playLabel: s.playing ? 'Mettre en pause' : 'Écouter',
      togglePlay: () => this.setState({ playing: !s.playing }),
    };
  }
}
