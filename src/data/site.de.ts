// ─────────────────────────────────────────────────────────────
//  Deutsche Fassung aller Inhalte (gleiche Struktur wie site.ts).
// ─────────────────────────────────────────────────────────────

export const person = {
  name: 'Faiq Ahmed',
  logo: 'imfaiq',
  short: 'Design · Video · Web',
  now: 'Werkstudent bei EasternGraphics',
  location: 'Dortmund, Deutschland',
  email: 'imfaiq.ahmd@gmail.com',
  cv: '/faiq-ahmed-lebenslauf.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fiqister/' },
    { label: 'GitHub', href: 'https://github.com/imfaiqahmd' },
  ],
};

export type Video = { img: string; title: string; role: string; kind: string; href: string };
export type Project = {
  slug: string;
  title: string;         // the work, e.g. "Website design & UI/UX"
  what: string;          // what it was / who it was for
  year: string;
  client: string;
  platform: string;      // tools used
  summary: string;
  tags: string[];
  overview: string;
  role: string;
  metrics: { value: string; label: string }[];
  gallery: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
  videos?: Video[];
  features?: string[];
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videos: Video[] = [
  { img: '/work/vid/v01.webp', title: 'Seekh-Kebab-Rezept', role: 'Kamera, Schnitt, Motion Graphics, Ton', kind: 'Food · Food Fusion', href: yt('ov13Yr3MLCQ') },
  { img: '/work/vid/v02.webp', title: 'Gebratener Reis', role: 'Kamera, Schnitt, Motion Graphics, Ton', kind: 'Food · Food Fusion', href: yt('WTUz9fOVpiI') },
  { img: '/work/vid/v03.webp', title: '#ReportNotShare', role: 'Idee, Produktion, Animation, Schnitt, Ton', kind: 'Awareness · mit Meta', href: yt('Ai7GDqHA3Sc') },
  { img: '/work/vid/v04.webp', title: 'Ein Tag im Leben', role: 'Idee, Produktion, Schnitt, Ton', kind: 'Awareness', href: yt('t1BzT06Nl-w') },
  { img: '/work/vid/v05.webp', title: 'Unterschätze nie deinen Gegner', role: 'Produktionsassistenz, Schnitt, Ton', kind: 'Awareness', href: yt('VwHNNyGm4is') },
  { img: '/work/vid/v06.webp', title: 'Hilf uns weiterzumachen', role: 'Idee, Kamera, Schnitt, Ton', kind: 'Awareness', href: yt('5A7cfC_wYvg') },
  { img: '/work/vid/v07.webp', title: 'Run For Your Life', role: 'Idee, Schnitt, Grading, Audio', kind: 'Music video', href: yt('-uMUWv5BdWM') },
  { img: '/work/vid/v08.webp', title: 'Lal Shahbaz Qalandar', role: 'Idee, Schnitt, Grading, Audio', kind: 'Music video', href: yt('d-CNXhsIgBk') },
  { img: '/work/vid/v09.webp', title: 'Fair living wage', role: 'Kamera, Schnitt, Grading, Ton', kind: 'Podcast · Unilever', href: yt('-Di2c88K5cc') },
  { img: '/work/vid/v10.webp', title: 'Ein schwieriges Gespräch', role: 'Kamera, Schnitt, Grading, Ton', kind: 'Podcast', href: yt('mvAn3oWpHc0') },
  { img: '/work/vid/v11.webp', title: 'Shaping the future', role: 'Schnitt, Grading, Ton', kind: 'Corporate · Unilever', href: yt('Oz85YbIK88I') },
  { img: '/work/vid/v12.webp', title: 'Model villages', role: 'Schnitt, Grading, Ton', kind: 'Corporate · Unilever', href: 'https://www.youtube.com/watch?v=VVZlcG77o0c&t=36s' },
];

// ─── Software I know (About switcher) ───────────────────────
export const software = [
  { n: 'Photoshop', k: 'ps', a: 'Ps', bg: '#001e36', fg: '#31a8ff', use: 'Retusche, Posts, Print', g: 'Design' },
  { n: 'Illustrator', k: 'ai', a: 'Ai', bg: '#330000', fg: '#ff9a00', use: 'Logos, Icons, Illustration', g: 'Design' },
  { n: 'Figma', k: 'figma', a: 'Fi', bg: '#1e1e1e', fg: '#a259ff', use: 'UI, Wireframes, Prototypen', g: 'Design' },
  { n: 'Premiere Pro', k: 'pr', a: 'Pr', bg: '#00005b', fg: '#9999ff', use: 'Schnitt & Farbe', g: 'Video' },
  { n: 'After Effects', k: 'ae', a: 'Ae', bg: '#00005b', fg: '#9999ff', use: 'Motion & 2D-Animation', g: 'Video' },
  { n: 'Final Cut Pro', k: 'finalcut', a: 'Fc', bg: '#1a1a1a', fg: '#e6e6e6', use: 'Schnelle Schnitte', g: 'Video' },
  { n: 'Cubase', k: 'cubase', a: 'Cu', bg: '#c8102e', fg: '#ffffff', use: 'Musik & Sounddesign', g: 'Video' },
  { n: 'WordPress', k: 'wordpress', a: 'W', bg: '#21759b', fg: '#ffffff', use: 'Websites zum Selbstpflegen', g: 'Web' },
  { n: 'Elementor', k: 'elementor', a: 'E', bg: '#92003b', fg: '#ffffff', use: 'Seitenaufbau', g: 'Web' },
];

const P = (n: string) => `/work/items/${n}.webp`;

// ─── 01 Social media & marketing design ─────────────────────
export const social = {
  intro: 'Markengerechte Post-Systeme für Instagram, Facebook und LinkedIn – für eine Recruiting-Plattform, eine Non-Profit-Organisation und eine Apotheke, jeweils mit eigenem Look.',
  tools: ['Photoshop', 'Illustrator', 'Figma'],
  posts: [
    { src: P('ab-post-1'), c: 'AusbildungsBridge' }, { src: P('pharma-1'), c: 'Apotheke' }, { src: P('zt-post-5'), c: 'Zindagi Trust' },
    { src: P('ab-post-3'), c: 'AusbildungsBridge' }, { src: P('pharma-3'), c: 'Apotheke' }, { src: P('zt-post-1'), c: 'Zindagi Trust' },
    { src: P('ab-post2-1'), c: 'AusbildungsBridge' }, { src: P('pharma-5'), c: 'Apotheke' }, { src: P('zt-post-7'), c: 'Zindagi Trust' },
    { src: P('ab-post-2'), c: 'AusbildungsBridge' }, { src: P('pharma-7'), c: 'Apotheke' }, { src: P('zt-post-4'), c: 'Zindagi Trust' },
    { src: P('zt-stat-1a'), c: '#ProtectOurChildren' }, { src: P('pharma-2'), c: 'Apotheke' }, { src: P('zt-stat-3a'), c: '#ProtectOurChildren' },
  ],
};

// ─── Digital campaigns ─────────────────────────────────────
export const campaigns = {
  intro: 'Kampagnen, die Zahlen bewegen: Paid Social und Search, YouTube Ads, E-Mail sowie die Filme und Posts dazu – gemessen an Conversions und Return on Ad Spend.',
  tools: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Mailchimp', 'TikTok'],
  items: [
    { slug: 'digital-hifazat', name: 'Digital Hifazat', with: 'mit TikTok', what: 'Online-Sicherheitskampagne für Schulen in ganz Pakistan', img: '/work/dh-events.webp', stats: [['9,6K', 'Schüler geschult'], ['3 Mio.+', 'Menschen erreicht']] },
    { slug: 'safe-connections', name: 'Safe Connections', with: 'mit Meta', what: 'Reels zur Online-Sicherheit für Jugendliche in Pakistan', img: '/work/sc-videos.webp', stats: [['23,8 Mio.', 'Aufrufe'], ['99,7K', 'Interaktionen']] },
    { slug: 'ramadan-giving', name: 'Online-Spenden', with: 'Ramadan', what: 'Conversion-Kampagne für die Diaspora in den USA', img: '/work/od-cover.webp', stats: [['+30 %', 'Spenden pro Jahr'], ['5', 'Ramadans in Folge']] },
    { slug: 'wajah', name: 'Musikvideo', with: 'YouTube Ads', what: 'Paid Promotion für Shehzad Roys „Wajah“', img: '/work/items/wajah-1.webp', stats: [['~10 Mio.', 'Aufrufe'], ['25K+', 'Likes']] },
  ],
};

// ─── 02 Print design ────────────────────────────────────────
export const print = {
  intro: 'Broschüren, ein Jahresbericht, ein Kindercomic und ein CD-Paket – druckfertig aufbereitet (CMYK, Beschnitt, Auflösung).',
  tools: ['Photoshop', 'Illustrator'],
  items: [
    { src: '/work/ab-print.webp', t: 'Falzflyer', c: 'AusbildungsBridge · DE' },
    { src: '/work/zt-report.webp', t: 'Jahresbericht', c: 'Zindagi Trust' },
    { src: '/work/dh-book.webp', t: 'Comicbuch', c: 'Digital Hifazat × TikTok' },
    { src: '/work/dh-spreads.webp', t: 'Comic-Doppelseiten', c: 'Digital Hifazat × TikTok' },
    { src: '/work/dh-comic.webp', t: 'Aktivitätsheft', c: 'Digital Hifazat × TikTok' },
    { src: '/work/zt-trifold.webp', t: 'Falzflyer', c: 'Zindagi Trust' },
    { src: '/work/tb-cd.webp', t: 'CD & Booklet', c: '“Thrash for Justice”' },
    { src: '/work/tb-cd-2.webp', t: 'CD-Tray & Disc', c: '“Thrash for Justice”' },
  ],
};

// ─── 03 Video editing ───────────────────────────────────────
export const reels = [
  { img: P('sc-phone-1'), title: 'False Information', kind: 'Reels', href: 'https://www.instagram.com/reel/Cz-TLgcCiw0/' },
  { img: P('sc-phone-2'), title: 'Privacy Checkup', kind: 'Reels', href: 'https://www.instagram.com/reel/Cz5Y6IiCRzV/' },
  { img: P('sc-phone-3'), title: 'Hidden Comments', kind: 'Reels', href: 'https://www.instagram.com/reel/Cz7yhrNirtO/' },
  { img: P('sc-phone-4'), title: 'Lock Your Profile', kind: 'Reels', href: 'https://www.instagram.com/zindagitrust/reel/Cz2xveXiqXb/' },
];
export const animation = {
  intro: '2D-Animation und Motion Graphics in After Effects – Charakterdesign, Storyboards, Timing und Ton, von Anfang bis Ende.',
  tiktok: [
  { img: P('dh-phone-1'), title: 'Erpressung', kind: 'TikTok · mit TikTok', href: 'https://vm.tiktok.com/ZNeT5UPUM/' },
  { img: P('dh-phone-2'), title: 'Cybermobbing', kind: 'TikTok · mit TikTok', href: 'https://vm.tiktok.com/ZNeT5HTec/' },
  { img: P('dh-phone-3'), title: 'Hacking', kind: 'TikTok · mit TikTok', href: 'https://vm.tiktok.com/ZNeT55Fvt/' },
  { img: P('dh-phone-4'), title: 'Falschinformationen', kind: 'TikTok · mit TikTok', href: 'https://vm.tiktok.com/ZNeT5Hoqg/' },
  ],
  films: [
    { img: '/work/vid/v13.webp', title: 'Ausatmen', kind: 'Corporate-Animation', role: 'Animation, Design, Ton & Motion', href: 'https://youtu.be/vbT45osshAQ' },
    { img: '/work/vid/v14.webp', title: 'Wir bringen alle zusammen', kind: 'Corporate-Animation', role: 'Animation, Design, Ton & Motion', href: 'https://youtu.be/7b-cgADULys' },
  ],
};
export const videoIntro = 'Dreh, Schnitt, Color Grading, Ton und 2D-Animation – für Unilever, Food Fusion, Zindagi Trust mit Meta und TikTok, deutsche Kunden und meine Band.';

// ─── 04 UI/UX ───────────────────────────────────────────────
export const uiux = [
  { slug: 'afterglow', title: 'Afterglow', what: 'Web-App & Marke – eine Weltkarte des Erinnerns', year: '2026', img: '/work/ag-bento.webp', bg: '#07070a', big: true },
  { slug: 'tabahi-web', title: 'Band-Pressekit', what: 'One-Scroll-Website für Labels & Veranstalter', year: '2026', img: '/work/tbw-map.webp', bg: '#111' },
  { slug: 'ab-web', title: 'AusbildungsBridge', what: 'Responsive Website, DE/EN', year: '2025', img: '/work/ab-web.webp', bg: '#e9e9ea' },
  { slug: 'zindagi-web', title: 'Zindagi Trust', what: 'Redesign einer Non-Profit-Website', year: '2018–24', img: '/work/zt-web.webp', bg: '#e9e7e3' },
  { slug: 'datver-web', title: 'DATVER', what: 'Website für ein Lohn- & Buchhaltungsbüro', year: '2025', img: '/work/datver-web.webp', bg: '#e9e9ea' },
];

// Detail panels ("Look closer")
export const cases: Project[] = [
  {
slug: 'afterglow',
    title: 'Web-App & Markenidentität',
    what: 'Afterglow – eine Weltkarte des Erinnerns',
    year: '2026',
    client: 'Eigenes Projekt',
    platform: 'Figma · Web · After Effects',
    summary: 'Konzept, UX/UI, ein komplettes Brand Kit, Printmedien und ein Launchfilm für eine Karte, auf der Menschen ein Licht für jemanden entzünden, den sie vermissen.',
    features: [
      'Weltkarte aus Lichtern – jede Erinnerung ist ein leuchtender Pin, beim Herauszoomen gebündelt, mit Live-Zähler',
      'Eine Erinnerung in drei Schritten teilen: Ort suchen, Pin setzen, Worte schreiben',
      'Spotify-Songs in einer Erinnerung und Beziehungen (Mutter, Vater, Freund, Mentor) mit eigener Farbe',
      'Private Memory Circles – eine Familienkarte, geteilt per Link oder QR-Code, mit Kommentaren',
      'Story-Export: jede Erinnerung als Bild in 1080 × 1920',
      'Englisch & Deutsch, hell & dunkel, Desktop & Mobil – kein Konto, kein Feed, keine Likes',
    ],
    tags: ['Konzept', 'UX / UI', 'Brand Kit', 'Print', 'Launchfilm'],
    overview: 'Trauer ist meist privat und lokal – ein Grab auf einem Friedhof, ein Foto auf einem Handy, die Menschen, die jemanden geliebt haben, über Länder verteilt. Afterglow entstand im Kurs „Redesign Death“ an der FH Dortmund aus einer Frage: Was, wenn Erinnern nur drei Taps bräuchte und ein Licht auf einer Karte hinterließe, das jeder finden kann?',
    role: 'Konzept, UX und UI in Figma, Markensystem und Logo, die Umsetzung, Poster, NFC-Erinnerungskarten, eine Erinnerungsbox, der Launchfilm, Story-Reels und der Instagram-Account.',
    metrics: [
      { value: 'EN · DE', label: 'zweisprachig, hell & dunkel' },
      { value: '0', label: 'Konten nötig, um ein Licht zu entzünden' },
    ],
    gallery: [
      { src: '/work/ag-bento.webp', alt: 'Afterglow-Funktionen, Bento-Übersicht' },
      { src: '/work/ag-brand.webp', alt: 'Afterglow Brand Kit' },
      { src: '/work/ag-box.webp', alt: 'Erinnerungsbox' },
      { src: '/work/ag-tap.webp', alt: 'NFC-Erinnerungskarte wird angetippt' },
      { src: '/work/ag-kit.webp', alt: 'Print-Kit im Flatlay' },
      { src: '/work/ag-map.webp', alt: 'Die Live-Karte' },
    ],
    links: [
      { label: 'Live-Karte öffnen', href: 'https://imfaiqahmd.github.io/afterglow/' },
      { label: 'Launchfilm', href: 'https://github.com/imfaiqahmd/afterglow/blob/main/media/Afterglow_Launch_Film.mp4' },
      { label: 'Galerie', href: 'https://imfaiqahmd.github.io/afterglow/gallery/' },
      { label: 'Interaktiver Spiegel', href: 'https://imfaiqahmd.github.io/afterglow/mirror/' },
      { label: 'UX in Figma', href: 'https://www.figma.com/design/HEEUQaNoBpEpDli3PRpox6' },
      { label: 'UI in Figma', href: 'https://www.figma.com/design/mxPNTovgKmJ1oRIFaaXrbw' },
      { label: 'Code', href: 'https://github.com/imfaiqahmd/afterglow' },
    ],
  },
  {
slug: 'tabahi-web',
    title: 'Webdesign & UI/UX',
    what: 'Pressekit-Website für eine Thrash-Metal-Band',
    year: '2026',
    client: 'Tabahi',
    platform: 'HTML · CSS · JS',
    summary: 'Eine One-Scroll-Website für Labels und Veranstalter: Geschichte, Alben, Reviews, Videos, Merch und eine private Album-Vorschau. Für Desktop und Mobil.',
    features: [
      'Vollbild-Abschnitte, die wie Folien einrasten, mit schwebender Steuerung für Home, Hoch, Runter und Ton',
      'Geschichte und eine 20-jährige Timeline in sieben Kapiteln',
      'Interaktive Fan-Karte – Pin antippen und lesen, was Hörer in 120+ Ländern geschrieben haben',
      'Diskografie mit Store-Links, eingebetteten Musikvideos, Zahlen und Presse',
      'Ein privater Listening Room für das unveröffentlichte dritte Album',
      'Merch und eine Booking-Mail mit einem Tap',
    ],
    tags: ['UX', 'UI-Design', 'Art Direction', 'Texte'],
    overview: 'Labels, Veranstalter und Presse bekommen einen Link statt eines Ordners voller Dateien – die Geschichte der Band, zwei Alben, 2 Mio.+ Aufrufe und 275K+ Spotify-Streams, Reviews, Videos und eine Vorschau des neuen Albums auf Anfrage.',
    role: 'Informationsarchitektur, UI, Art Direction, Texte und Umsetzung (HTML, CSS, JavaScript).',
    metrics: [{ value: '14', label: 'Abschnitte, ein Scroll' }],
    gallery: [
      { src: '/work/tbw-home.webp', alt: 'Startseite' },
      { src: '/work/tbw-story.webp', alt: 'Die Geschichte' },
      { src: '/work/tbw-history.webp', alt: 'Zwanzig Jahre, sieben Kapitel' },
      { src: '/work/tbw-map.webp', alt: 'Interaktive Fan-Karte, 120+ Länder' },
      { src: '/work/tbw-numbers.webp', alt: 'Zahlen und Reviews' },
    ],
    links: [{ label: 'Code ansehen', href: 'https://github.com/imfaiqahmd/tabahi' }],
  },
  {
slug: 'digital-hifazat',
    title: '2D-Animation & Kampagnendesign',
    what: 'Online-Sicherheit für Schulkinder, mit TikTok',
    year: '2023',
    client: 'Zindagi Trust × TikTok',
    platform: 'After Effects · Illustrator · Photoshop',
    summary: 'Vier animierte Kurzfilme, ein illustriertes Comicbuch und Workshop-Material zu Cybermobbing, Hacking und Falschinformationen.',
    tags: ['Animation', 'Illustration', 'Comicbuch', 'Kampagne'],
    overview: 'Eine gemeinnützige Kampagne mit TikTok für Schüler, Eltern und Lehrkräfte an staatlichen Schulen in ganz Pakistan.',
    role: 'Projektleitung und Kreation: Ideen, die Animationsfilme, das Comicbuch und der Workshop-Rollout.',
    metrics: [
      { value: '9.600', label: 'Menschen geschult' },
      { value: '3 Mio.+', label: 'durch die Filme erreicht' },
    ],
    gallery: [
      { src: '/work/dh-book.webp', alt: 'Comicbuch' },
      { src: '/work/dh-anim.webp', alt: 'Animationsvideos' },
      { src: '/work/dh-spreads.webp', alt: 'Comic-Doppelseiten' },
      { src: '/work/dh-events.webp', alt: 'Workshops' },
    ],
    links: [
      { label: 'Erpressung', href: 'https://vm.tiktok.com/ZNeT5UPUM/' },
      { label: 'Cybermobbing', href: 'https://vm.tiktok.com/ZNeT5HTec/' },
      { label: 'Hacking', href: 'https://vm.tiktok.com/ZNeT55Fvt/' },
      { label: 'Falschinformationen', href: 'https://vm.tiktok.com/ZNeT5Hoqg/' },
      { label: 'Toolkit für Kinder (PDF)', href: 'https://zindagitrust.org/DigitalHifazat/resources/Childrens%20Toolkit%20-%20Digital%20Hifazat%20(HR)_compressed.pdf' },
      { label: 'Leitfaden für Eltern (PDF)', href: 'https://zindagitrust.org/DigitalHifazat/resources/Parents%20Guideline%20-%20PTA%20(HR)_compressed_2.pdf' },
    ],
  },
  {
slug: 'safe-connections',
    title: 'Kurzvideo-Serie',
    what: 'Reels zur Online-Sicherheit, mit Meta',
    year: '2023',
    client: 'Zindagi Trust × Meta',
    platform: 'Premiere · After Effects',
    summary: 'Vier Reels, gedreht mit Schülerinnen und Schülern – jedes macht eines von Metas Sicherheitstools zur Alltagsgewohnheit.',
    tags: ['Konzept', 'Dreh', 'Schnitt', 'Ton'],
    overview: 'Eine Jugendinitiative mit Meta für sicheres Bewegen in digitalen Räumen.',
    role: 'Idee, Produktion, Schnitt und Sounddesign.',
    metrics: [{ value: '23,8 Mio.', label: 'Aufrufe' }],
    gallery: [{ src: '/work/sc-videos.webp', alt: 'Vier Reels' }],
    links: [
      { label: 'False Information', href: 'https://www.instagram.com/reel/Cz-TLgcCiw0/' },
      { label: 'Privacy Checkup', href: 'https://www.instagram.com/reel/Cz5Y6IiCRzV/' },
      { label: 'Hidden Comments', href: 'https://www.instagram.com/reel/Cz7yhrNirtO/' },
      { label: 'Lock Your Profile', href: 'https://www.instagram.com/zindagitrust/reel/Cz2xveXiqXb/' },
    ],
  },
  {
slug: 'ramadan-giving',
    title: 'Kampagnenfilm & Social Design',
    what: 'Ramadan-Fundraising für Bildung von Mädchen',
    year: '2018–24',
    client: 'Zindagi Trust',
    platform: 'Premiere · Photoshop',
    summary: 'Ein jährlicher Film und eine Familie aus Posts und Anzeigen, fünf Jahre lang zu jedem Ramadan erneuert.',
    tags: ['Film', 'Postproduktion', 'Social', 'Ads'],
    overview: 'Die wichtigste jährliche Kampagne der Stiftung für die pakistanische Community in den USA.',
    role: 'Idee, der Kampagnenfilm, Postproduktion und die Visuals für jede Platzierung.',
    metrics: [{ value: '+30 %', label: 'Spenden gegenüber Vorjahr' }],
    gallery: [
      { src: '/work/od-cover.webp', alt: 'Filmstill und Visuals' },
      { src: '/work/zt-social.webp', alt: 'Fundraising-Posts' },
    ],
    links: [
      { label: 'Kampagnenfilm 1', href: 'https://www.youtube.com/watch?v=OHN3TQwolZw' },
      { label: 'Kampagnenfilm 2', href: 'https://www.youtube.com/watch?v=c203upK0x5w' },
      { label: 'Kampagnenfilm 3', href: 'https://www.youtube.com/watch?v=nSjVhZN-Vlo' },
      { label: 'Kampagnenfilm 4', href: 'https://youtu.be/VHf8xQJMVQ0' },
    ],
  },
  {
slug: 'wajah',
    title: 'Performance marketing',
    what: 'YouTube Ads für Shehzad Roys „Wajah“',
    year: '2018–24',
    client: 'Shehzad Roy',
    platform: 'Google Ads · YouTube Ads',
    summary: 'Pre-Roll- und TrueView-In-Stream-Anzeigen zum Launch eines neuen Musikvideos – geplant, geschaltet und optimiert.',
    tags: ['YouTube Ads', 'Pre-roll', 'TrueView', 'Reporting'],
    overview: 'Eine bezahlte YouTube-Kampagne zum Launch von Shehzad Roys Musikvideo „Wajah“.',
    role: 'Mediaplanung, Anzeigen-Setup, Targeting und Optimierung.',
    metrics: [{ value: '~10 Mio.', label: 'Aufrufe' }],
    gallery: [{ src: '/work/wajah.webp', alt: 'Stills aus Wajah' }],
    links: [{ label: 'Wajah ansehen', href: 'https://www.youtube.com/watch?v=qXLj2BiJSKw' }],
  },
  {
slug: 'zindagi-web',
    title: 'Website-Redesign',
    what: 'Für eine Bildungs-Non-Profit',
    year: '2018–24',
    client: 'Zindagi Trust',
    platform: 'WordPress',
    summary: 'Klarere Geschichten, neue Seiten und neue Wege zu spenden.',
    tags: ['UX', 'UI', 'Build'],
    overview: 'Neue Seiten, neue Fundraising-Funktionen und eine ruhigere, klarere Struktur.',
    role: 'Design und Umsetzung, von Wireframes bis zu responsiven Seiten.',
    metrics: [],
    gallery: [{ src: '/work/zt-web.webp', alt: 'Website-Seiten' }],
  },
  {
    slug: 'ab-web',
    title: 'Webdesign & Umsetzung',
    what: 'AusbildungsBridge – Pflege-Recruiting, DE/EN',
    year: '2025',
    client: 'AusbildungsBridge',
    platform: 'Figma · WordPress · Elementor',
    summary: 'Von UX-Wireframes zur responsiven, zweisprachigen Website.',
    tags: ['UX', 'UI', 'Elementor'],
    overview: 'Eine Website, die deutsche Pflegeeinrichtungen und internationale Kandidaten anspricht – auf Deutsch und Englisch.',
    role: 'Wireframes, UI-Design und Umsetzung in Elementor.',
    metrics: [],
    gallery: [{ src: '/work/ab-web.webp', alt: 'AusbildungsBridge Website' }],
  },
  {
    slug: 'datver-web',
    title: 'Webdesign',
    what: 'DATVER – Lohn & Buchhaltung, Deutschland',
    year: '2025',
    client: 'DATVER',
    platform: 'Figma · WordPress',
    summary: 'Eine klare, vertrauenswürdige Website für einen Lohn- und Buchhaltungsservice.',
    tags: ['UI', 'Webdesign'],
    overview: 'Startseite, Leistungen und Kundenstimmen für ein deutsches Lohnbüro – ruhig, professionell, schnell erfassbar.',
    role: 'UI-Design und Umsetzung.',
    metrics: [],
    gallery: [{ src: '/work/datver-web.webp', alt: 'DATVER Website' }],
  },
];


export const recognition = [
  { img: '/work/aw-apac.webp', title: 'APAC Youth Safety Summit, Singapur', text: '2023 von Meta eingeladen, für Pakistan über Bildung für Mädchen und Online-Sicherheit von Kindern zu sprechen.' },
  { img: '/work/aw-award.webp', title: 'Auszeichnung', text: 'Für Arbeit zur Social-Media-Kompetenz benachteiligter Mädchen, mit Telenor und der Pakistan Telecommunication Authority (PTA).' },
  { img: '/work/aw-malala.webp', title: 'Schulbesuch mit Malala Yousafzai', text: 'Ihren Besuch an einer Zindagi-Trust-Schule in Karatschi organisiert und geleitet.' },
  { img: '/work/aw-fia.webp', title: 'Combating CSAM Together', text: 'Meta und Pakistans Federal Investigation Agency an einen Tisch gebracht.' },
];

export const experience = [
  { year: '2026 — heute', what: 'EasternGraphics GmbH', role: 'Werkstudent, Marketing', where: 'Ilmenau' },
  { year: '2025', what: 'AusbildungsBridge', role: 'Social Media & Web Designer', where: 'Moers' },
  { year: '2018 — 2024', what: 'Zindagi Trust', role: 'Senior Resource Development Manager', where: 'Karatschi' },
  { year: '2014 — 2018', what: 'Creative Chaos', role: 'Senior Producer', where: 'Karatschi' },
];
export const education = [
  { year: 'heute', what: 'FH Dortmund', role: 'Master, Szenografie & Kommunikation' },
  { year: '2010 — 2014', what: 'Iqra University, Karatschi', role: 'Bachelor of Media Science' },
];
