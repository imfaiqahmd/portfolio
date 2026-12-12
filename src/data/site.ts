// ─────────────────────────────────────────────────────────────
//  All site copy lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const person = {
  name: 'Faiq Ahmed',
  logo: 'imfaiq',
  short: 'Design · Video · Web',
  now: 'Werkstudent at EasternGraphics',
  location: 'Dortmund, Germany',
  email: 'imfaiq.ahmd@gmail.com',
  cv: '/faiq-ahmed-cv.pdf',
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
  { img: '/work/vid/v01.webp', title: 'Seekh kebab recipe', role: 'DOP, editing, motion graphics, sound', kind: 'Food · Food Fusion', href: yt('ov13Yr3MLCQ') },
  { img: '/work/vid/v02.webp', title: 'Fried rice recipe', role: 'DOP, editing, motion graphics, sound', kind: 'Food · Food Fusion', href: yt('WTUz9fOVpiI') },
  { img: '/work/vid/v03.webp', title: '#ReportNotShare', role: 'Idea, production, animation, edit, sound', kind: 'Awareness · with Meta', href: yt('Ai7GDqHA3Sc') },
  { img: '/work/vid/v04.webp', title: 'A day in the life', role: 'Idea, production, edit, sound', kind: 'Awareness', href: yt('t1BzT06Nl-w') },
  { img: '/work/vid/v05.webp', title: 'Never underestimate your opponent', role: 'Production assistant, edit, sound', kind: 'Awareness', href: yt('VwHNNyGm4is') },
  { img: '/work/vid/v06.webp', title: 'Help us continue', role: 'Idea, camera, edit, sound', kind: 'Awareness', href: yt('5A7cfC_wYvg') },
  { img: '/work/vid/v07.webp', title: 'Run For Your Life', role: 'Idea, edit, grade, audio', kind: 'Music video', href: yt('-uMUWv5BdWM') },
  { img: '/work/vid/v08.webp', title: 'Lal Shahbaz Qalandar', role: 'Idea, edit, grade, audio', kind: 'Music video', href: yt('d-CNXhsIgBk') },
  { img: '/work/vid/v09.webp', title: 'Fair living wage', role: 'DOP, edit, grade, sound', kind: 'Podcast · Unilever', href: yt('-Di2c88K5cc') },
  { img: '/work/vid/v10.webp', title: 'A difficult conversation', role: 'DOP, edit, grade, sound', kind: 'Podcast', href: yt('mvAn3oWpHc0') },
  { img: '/work/vid/v11.webp', title: 'Shaping the future', role: 'Edit, grade, sound', kind: 'Corporate · Unilever', href: yt('Oz85YbIK88I') },
  { img: '/work/vid/v12.webp', title: 'Model villages', role: 'Edit, grade, sound', kind: 'Corporate · Unilever', href: 'https://www.youtube.com/watch?v=VVZlcG77o0c&t=36s' },
];

// ─── Software I know (About switcher) ───────────────────────
export const software = [
  { n: 'Photoshop', k: 'ps', a: 'Ps', bg: '#001e36', fg: '#31a8ff', use: 'Retouching, posts, print', g: 'Design' },
  { n: 'Illustrator', k: 'ai', a: 'Ai', bg: '#330000', fg: '#ff9a00', use: 'Logos, icons, illustration', g: 'Design' },
  { n: 'Figma', k: 'figma', a: 'Fi', bg: '#1e1e1e', fg: '#a259ff', use: 'UI, wireframes, prototypes', g: 'Design' },
  { n: 'Premiere Pro', k: 'pr', a: 'Pr', bg: '#00005b', fg: '#9999ff', use: 'Editing & colour', g: 'Video' },
  { n: 'After Effects', k: 'ae', a: 'Ae', bg: '#00005b', fg: '#9999ff', use: 'Motion & 2D animation', g: 'Video' },
  { n: 'Final Cut Pro', k: 'finalcut', a: 'Fc', bg: '#1a1a1a', fg: '#e6e6e6', use: 'Fast edits', g: 'Video' },
  { n: 'Cubase', k: 'cubase', a: 'Cu', bg: '#c8102e', fg: '#ffffff', use: 'Music & sound design', g: 'Video' },
  { n: 'WordPress', k: 'wordpress', a: 'W', bg: '#21759b', fg: '#ffffff', use: 'Sites people can edit', g: 'Web' },
  { n: 'Elementor', k: 'elementor', a: 'E', bg: '#92003b', fg: '#ffffff', use: 'Page building', g: 'Web' },
];

const P = (n: string) => `/work/items/${n}.webp`;

// ─── 01 Social media & marketing design ─────────────────────
export const social = {
  intro: 'On-brand post systems for Instagram, Facebook and LinkedIn — a recruitment platform, a non-profit and a pharmacy, each with its own look.',
  tools: ['Photoshop', 'Illustrator', 'Figma'],
  posts: [
    { src: P('ab-post-1'), c: 'AusbildungsBridge' }, { src: P('pharma-1'), c: 'Pharmacy' }, { src: P('zt-post-5'), c: 'Zindagi Trust' },
    { src: P('ab-post-3'), c: 'AusbildungsBridge' }, { src: P('pharma-3'), c: 'Pharmacy' }, { src: P('zt-post-1'), c: 'Zindagi Trust' },
    { src: P('ab-post2-1'), c: 'AusbildungsBridge' }, { src: P('pharma-5'), c: 'Pharmacy' }, { src: P('zt-post-7'), c: 'Zindagi Trust' },
    { src: P('ab-post-2'), c: 'AusbildungsBridge' }, { src: P('pharma-7'), c: 'Pharmacy' }, { src: P('zt-post-4'), c: 'Zindagi Trust' },
    { src: P('zt-stat-1a'), c: '#ProtectOurChildren' }, { src: P('pharma-2'), c: 'Pharmacy' }, { src: P('zt-stat-3a'), c: '#ProtectOurChildren' },
  ],
};

// ─── Digital campaigns ─────────────────────────────────────
export const campaigns = {
  intro: 'Campaigns built to move numbers: paid social and search, YouTube ads, email and the films and posts that run in them — measured against conversions and return on ad spend.',
  tools: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Mailchimp', 'TikTok'],
  items: [
    { slug: 'digital-hifazat', name: 'Digital Hifazat', with: 'with TikTok', what: 'Online-safety campaign for schools across Pakistan', img: '/work/dh-events.webp', stats: [['9,600', 'trained in workshops'], ['3M+', 'reached by the films']] },
    { slug: 'safe-connections', name: 'Safe Connections', with: 'with Meta', what: 'Youth safety reels for Pakistani teens', img: '/work/sc-videos.webp', stats: [['23.8M', 'views'], ['99,729', 'engagements']] },
    { slug: 'ramadan-giving', name: 'Online donations', with: 'Ramadan', what: 'Conversion campaign for the U.S. diaspora, five years running', img: '/work/od-cover.webp', stats: [['1,200%', 'return on ad spend'], ['+30%', 'donations a year']] },
    { slug: 'wajah', name: 'Music video', with: 'YouTube ads', what: 'Paid promotion for Shehzad Roy’s “Wajah”', img: '/work/items/wajah-1.webp', stats: [['~10M', 'views'], ['25K+', 'likes']] },
  ],
};

// ─── 02 Print design ────────────────────────────────────────
export const print = {
  intro: 'Brochures, an annual report, a children’s comic and a CD package — prepared for commercial print (CMYK, bleed, resolution).',
  tools: ['Photoshop', 'Illustrator'],
  items: [
    { src: '/work/ab-print.webp', t: 'Trifold brochure', c: 'AusbildungsBridge · DE' },
    { src: '/work/zt-report.webp', t: 'Annual review', c: 'Zindagi Trust' },
    { src: '/work/dh-book.webp', t: 'Comic book', c: 'Digital Hifazat × TikTok' },
    { src: '/work/dh-spreads.webp', t: 'Comic spreads', c: 'Digital Hifazat × TikTok' },
    { src: '/work/dh-comic.webp', t: 'Activity book', c: 'Digital Hifazat × TikTok' },
    { src: '/work/zt-trifold.webp', t: 'Trifold brochure', c: 'Zindagi Trust' },
    { src: '/work/tb-cd.webp', t: 'CD & booklet', c: '“Thrash for Justice”' },
    { src: '/work/tb-cd-2.webp', t: 'CD tray & disc', c: '“Thrash for Justice”' },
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
  intro: '2D animation and motion graphics in After Effects — character design, storyboards, timing and sound, start to finish.',
  tiktok: [
  { img: P('dh-phone-1'), title: 'Blackmailing', kind: 'TikTok · with TikTok', href: 'https://vm.tiktok.com/ZNeT5UPUM/' },
  { img: P('dh-phone-2'), title: 'Cyberbullying', kind: 'TikTok · with TikTok', href: 'https://vm.tiktok.com/ZNeT5HTec/' },
  { img: P('dh-phone-3'), title: 'Hacking', kind: 'TikTok · with TikTok', href: 'https://vm.tiktok.com/ZNeT55Fvt/' },
  { img: P('dh-phone-4'), title: 'Misinformation', kind: 'TikTok · with TikTok', href: 'https://vm.tiktok.com/ZNeT5Hoqg/' },
  ],
  films: [
    { img: '/work/vid/v13.webp', title: 'Ausatmen', kind: 'Corporate animation', role: 'Animation, design, sound & motion', href: 'https://youtu.be/vbT45osshAQ' },
    { img: '/work/vid/v14.webp', title: 'Wir bringen alle zusammen', kind: 'Corporate animation', role: 'Animation, design, sound & motion', href: 'https://youtu.be/7b-cgADULys' },
  ],
};
export const videoIntro = 'Shooting, editing, colour grading, sound and 2D animation — for Unilever, Food Fusion, Zindagi Trust with Meta and TikTok, German clients and my band.';

// ─── 04 UI/UX ───────────────────────────────────────────────
export const uiux = [
  { slug: 'afterglow', title: 'Afterglow', what: 'Web app & brand — a memorial world map', year: '2026', img: '/work/ag-bento.webp', bg: '#07070a', big: true },
  { slug: 'tabahi-web', title: 'Band press kit', what: 'One-scroll website for labels & promoters', year: '2026', img: '/work/tbw-map.webp', bg: '#111' },
  { slug: 'ab-web', title: 'AusbildungsBridge', what: 'Responsive website, DE/EN', year: '2025', img: '/work/ab-web.webp', bg: '#e9e9ea' },
  { slug: 'zindagi-web', title: 'Zindagi Trust', what: 'Non-profit website redesign', year: '2018–24', img: '/work/zt-web.webp', bg: '#e9e7e3' },
  { slug: 'datver-web', title: 'DATVER', what: 'Website for a payroll & bookkeeping firm', year: '2025', img: '/work/datver-web.webp', bg: '#e9e9ea' },
];

// Detail panels ("Look closer")
export const cases: Project[] = [
  {
slug: 'afterglow',
    title: 'Web app & brand identity',
    what: 'Afterglow — a memorial world map',
    year: '2026',
    client: 'Personal project',
    platform: 'Figma · Web · After Effects',
    summary: 'Concept, UX/UI, a full brand kit, print pieces and a launch film for a map where people light a memory for someone they miss.',
    features: [
      'World map of lights — every memory is a glowing pin, clustered when you zoom out, with a live counter',
      'Share a memory in three steps: search a place, drop the pin, write your words',
      'Spotify tracks inside a memory, and relations (mother, father, friend, mentor) with their own colour',
      'Private Memory Circles — a family map shared by link or QR code, with comments',
      'Story export: any memory as a 1080 × 1920 image',
      'English & Deutsch, light & dark, desktop & mobile — no account, no feed, no likes',
    ],
    tags: ['Concept', 'UX / UI', 'Brand kit', 'Print', 'Launch film'],
    overview: 'Grief is usually private and local — a grave in one cemetery, a photo on one phone, the people who loved someone spread across countries. Afterglow came out of the course “Redesign Death” at FH Dortmund with one question: what if remembering someone took three taps and left a light on a map anyone could find?',
    role: 'Concept, UX and UI in Figma, the brand system and logo, the build, posters, NFC memory cards, a remembrance box, the launch film, story reels and the Instagram account.',
    metrics: [
      { value: 'EN · DE', label: 'bilingual, light & dark' },
      { value: '0', label: 'accounts needed to light a memory' },
    ],
    gallery: [
      { src: '/work/ag-bento.webp', alt: 'Afterglow features, bento overview' },
      { src: '/work/ag-brand.webp', alt: 'Afterglow brand kit' },
      { src: '/work/ag-box.webp', alt: 'Remembrance box' },
      { src: '/work/ag-tap.webp', alt: 'NFC memory card being tapped' },
      { src: '/work/ag-kit.webp', alt: 'Print kit flat lay' },
      { src: '/work/ag-map.webp', alt: 'The live map' },
    ],
    links: [
      { label: 'Open the live map', href: 'https://imfaiqahmd.github.io/afterglow/' },
      { label: 'Launch film', href: 'https://github.com/imfaiqahmd/afterglow/blob/main/media/Afterglow_Launch_Film.mp4' },
      { label: 'Gallery', href: 'https://imfaiqahmd.github.io/afterglow/gallery/' },
      { label: 'Interactive mirror', href: 'https://imfaiqahmd.github.io/afterglow/mirror/' },
      { label: 'UX in Figma', href: 'https://www.figma.com/design/HEEUQaNoBpEpDli3PRpox6' },
      { label: 'UI in Figma', href: 'https://www.figma.com/design/mxPNTovgKmJ1oRIFaaXrbw' },
      { label: 'Code', href: 'https://github.com/imfaiqahmd/afterglow' },
    ],
  },
  {
slug: 'tabahi-web',
    title: 'Website design & UI/UX',
    what: 'Press kit website for a thrash metal band',
    year: '2026',
    client: 'Tabahi',
    platform: 'HTML · CSS · JS',
    summary: 'A one-scroll website for labels and promoters: story, records, reviews, videos, merch and a private album preview. Desktop and mobile.',
    features: [
      'Full-screen sections that snap like slides, with a floating home / up / down / sound control',
      'Story and a 20-year timeline in seven chapters',
      'Interactive fan map — tap a pin to read what listeners in 120+ countries wrote',
      'Discography with store links, embedded music videos, numbers and press',
      'A private listening room for the unreleased third album',
      'Merch and a one-tap booking email',
    ],
    tags: ['UX', 'UI design', 'Art direction', 'Copy'],
    overview: 'Labels, promoters and press get one link instead of a folder of files — the band’s story, two albums, 2M+ views and 275k+ Spotify streams, reviews, videos and a request-only preview of the new record.',
    role: 'Information architecture, UI, art direction, copy and the build (HTML, CSS, JavaScript).',
    metrics: [{ value: '14', label: 'sections, one scroll' }],
    gallery: [
      { src: '/work/tbw-home.webp', alt: 'Home' },
      { src: '/work/tbw-story.webp', alt: 'The story' },
      { src: '/work/tbw-history.webp', alt: 'Twenty years, seven chapters' },
      { src: '/work/tbw-map.webp', alt: 'Interactive fan map, 120+ countries' },
      { src: '/work/tbw-numbers.webp', alt: 'Numbers and reviews' },
    ],
    links: [{ label: 'View the code', href: 'https://github.com/imfaiqahmd/tabahi' }],
  },
  {
slug: 'digital-hifazat',
    title: '2D animation & campaign design',
    what: 'Online safety for school kids, with TikTok',
    year: '2023',
    client: 'Zindagi Trust × TikTok',
    platform: 'After Effects · Illustrator · Photoshop',
    summary: 'Four animated shorts, an illustrated comic book and workshop material on cyberbullying, hacking and misinformation.',
    tags: ['Animation', 'Illustration', 'Comic book', 'Campaign'],
    overview: 'A public service campaign with TikTok for public-school students, parents and teachers across Pakistan.',
    role: 'Project lead and creative: ideas, the animated films, the comic book and the workshop roll-out.',
    metrics: [
      { value: '9,600', label: 'people trained' },
      { value: '3M+', label: 'reached by the films' },
    ],
    gallery: [
      { src: '/work/dh-book.webp', alt: 'Comic book' },
      { src: '/work/dh-anim.webp', alt: 'Animated videos' },
      { src: '/work/dh-spreads.webp', alt: 'Comic spreads' },
      { src: '/work/dh-events.webp', alt: 'Workshops' },
    ],
    links: [
      { label: 'Blackmailing', href: 'https://vm.tiktok.com/ZNeT5UPUM/' },
      { label: 'Cyberbullying', href: 'https://vm.tiktok.com/ZNeT5HTec/' },
      { label: 'Hacking', href: 'https://vm.tiktok.com/ZNeT55Fvt/' },
      { label: 'Misinformation', href: 'https://vm.tiktok.com/ZNeT5Hoqg/' },
      { label: 'Children’s toolkit (PDF)', href: 'https://zindagitrust.org/DigitalHifazat/resources/Childrens%20Toolkit%20-%20Digital%20Hifazat%20(HR)_compressed.pdf' },
      { label: 'Parents’ guideline (PDF)', href: 'https://zindagitrust.org/DigitalHifazat/resources/Parents%20Guideline%20-%20PTA%20(HR)_compressed_2.pdf' },
    ],
  },
  {
slug: 'safe-connections',
    title: 'Short-form video series',
    what: 'Youth safety reels, with Meta',
    year: '2023',
    client: 'Zindagi Trust × Meta',
    platform: 'Premiere · After Effects',
    summary: 'Four reels shot with students, each turning one of Meta’s safety tools into an everyday habit.',
    tags: ['Concept', 'Shoot', 'Edit', 'Sound'],
    overview: 'A youth initiative with Meta on moving through digital spaces safely.',
    role: 'Idea, production, editing and sound design.',
    metrics: [{ value: '23.8M', label: 'views' }],
    gallery: [{ src: '/work/sc-videos.webp', alt: 'Four reels' }],
    links: [
      { label: 'False Information', href: 'https://www.instagram.com/reel/Cz-TLgcCiw0/' },
      { label: 'Privacy Checkup', href: 'https://www.instagram.com/reel/Cz5Y6IiCRzV/' },
      { label: 'Hidden Comments', href: 'https://www.instagram.com/reel/Cz7yhrNirtO/' },
      { label: 'Lock Your Profile', href: 'https://www.instagram.com/zindagitrust/reel/Cz2xveXiqXb/' },
    ],
  },
  {
slug: 'ramadan-giving',
    title: 'Campaign film & social design',
    what: 'Ramadan fundraising for girls’ education',
    year: '2018–24',
    client: 'Zindagi Trust',
    platform: 'Premiere · Photoshop',
    summary: 'A yearly film and a family of posts and ads, refreshed every Ramadan for five years.',
    tags: ['Film', 'Post-production', 'Social', 'Ads'],
    overview: 'The trust’s main annual campaign for the Pakistani community in the U.S.',
    role: 'Idea, the campaign film, post-production and the visuals for every placement.',
    metrics: [{ value: '+30%', label: 'donations, year on year' }],
    gallery: [
      { src: '/work/od-cover.webp', alt: 'Film still and visuals' },
      { src: '/work/zt-social.webp', alt: 'Fundraising posts' },
    ],
    links: [
      { label: 'Campaign film 1', href: 'https://www.youtube.com/watch?v=OHN3TQwolZw' },
      { label: 'Campaign film 2', href: 'https://www.youtube.com/watch?v=c203upK0x5w' },
      { label: 'Campaign film 3', href: 'https://www.youtube.com/watch?v=nSjVhZN-Vlo' },
      { label: 'Campaign film 4', href: 'https://youtu.be/VHf8xQJMVQ0' },
    ],
  },
  {
slug: 'wajah',
    title: 'Performance marketing',
    what: 'YouTube ads for Shehzad Roy’s “Wajah”',
    year: '2018–24',
    client: 'Shehzad Roy',
    platform: 'Google Ads · YouTube Ads',
    summary: 'Pre-roll and TrueView in-stream ads to launch a new music video — planned, run and optimised.',
    tags: ['YouTube Ads', 'Pre-roll', 'TrueView', 'Reporting'],
    overview: 'A paid YouTube campaign to launch Shehzad Roy’s music video “Wajah”.',
    role: 'Media plan, ad setup, targeting and optimisation.',
    metrics: [{ value: '~10M', label: 'views' }],
    gallery: [{ src: '/work/wajah.webp', alt: 'Stills from Wajah' }],
    links: [{ label: 'Watch Wajah', href: 'https://www.youtube.com/watch?v=qXLj2BiJSKw' }],
  },
  {
slug: 'zindagi-web',
    title: 'Website redesign',
    what: 'For an education non-profit',
    year: '2018–24',
    client: 'Zindagi Trust',
    platform: 'WordPress',
    summary: 'Clearer stories, new pages and new ways to give.',
    tags: ['UX', 'UI', 'Build'],
    overview: 'New pages, new fundraising features and a calmer, clearer structure.',
    role: 'Design and build, from wireframes to responsive pages.',
    metrics: [],
    gallery: [{ src: '/work/zt-web.webp', alt: 'Website pages' }],
  },
  {
    slug: 'ab-web',
    title: 'Website design & build',
    what: 'AusbildungsBridge — nurse recruitment, DE/EN',
    year: '2025',
    client: 'AusbildungsBridge',
    platform: 'Figma · WordPress · Elementor',
    summary: 'From UX wireframes to a responsive bilingual site.',
    tags: ['UX', 'UI', 'Elementor'],
    overview: 'A site that speaks to German care institutions and international candidates, in German and English.',
    role: 'Wireframes, UI design and the Elementor build.',
    metrics: [],
    gallery: [{ src: '/work/ab-web.webp', alt: 'AusbildungsBridge website' }],
  },
  {
    slug: 'datver-web',
    title: 'Website design',
    what: 'DATVER — payroll & bookkeeping, Germany',
    year: '2025',
    client: 'DATVER',
    platform: 'Figma · WordPress',
    summary: 'A clear, trustworthy website for a payroll and bookkeeping service.',
    tags: ['UI', 'Web design'],
    overview: 'Home, services and testimonials for a German payroll firm — calm, professional, easy to scan.',
    role: 'UI design and build.',
    metrics: [],
    gallery: [{ src: '/work/datver-web.webp', alt: 'DATVER website' }],
  },
];


export const recognition = [
  { img: '/work/aw-apac.webp', title: 'APAC Youth Safety Summit, Singapore', text: 'Invited by Meta in 2023 to speak for Pakistan on girls’ education and child online safety.' },
  { img: '/work/aw-award.webp', title: 'Recognition award', text: 'For work on social media literacy for under-served girls, with Telenor and the Pakistan Telecommunication Authority (PTA).' },
  { img: '/work/aw-malala.webp', title: 'School visit with Malala Yousafzai', text: 'Organised and led her visit to a Zindagi Trust school in Karachi.' },
  { img: '/work/aw-fia.webp', title: 'Combating CSAM Together', text: 'Brought Meta and Pakistan’s Federal Investigation Agency to one table.' },
];

export const experience = [
  { year: '2026 — now', what: 'EasternGraphics GmbH', role: 'Werkstudent, Marketing', where: 'Ilmenau' },
  { year: '2025', what: 'AusbildungsBridge', role: 'Social Media & Web Designer', where: 'Moers' },
  { year: '2018 — 2024', what: 'Zindagi Trust', role: 'Senior Resource Development Manager', where: 'Karachi' },
  { year: '2014 — 2018', what: 'Creative Chaos', role: 'Senior Producer', where: 'Karachi' },
];
export const education = [
  { year: 'now', what: 'FH Dortmund', role: 'Master’s, Scenography & Communication Design' },
  { year: '2010 — 2014', what: 'Iqra University, Karachi', role: 'Bachelor of Media Science' },
];
