// Picks the right content and interface text for the page language.
import * as en from './site';
import * as de from './site.de';

export type Lang = 'en' | 'de';
export const langOf = (l?: string): Lang => (l === 'de' ? 'de' : 'en');
export const content = (l: Lang) => (l === 'de' ? de : en);

export const ui = {
  en: {
    metaTitle: 'Faiq Ahmed — Design, Video & Web Portfolio',
    metaDesc: 'Portfolio of Faiq Ahmed: web & UI/UX design, digital campaigns, videography, social media, animation and print. Based in Dortmund, Germany.',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    main: 'Main', menu: 'Menu', copyEmail: 'Copy email', sayHallo: 'Say hallo', copied: 'Copied ✓',
    switchTo: 'Deutsch', switchLabel: 'Diese Seite auf Deutsch',
    hero: {
      rowA: ['Web & UI/UX', 'Campaigns', 'Videography', 'Social media', 'Animation', 'Print design'],
      portfolio: '( portfolio 2014—26 )', tag: 'Design · Video · Web — Dortmund',
      seeWork: 'See the work', aboutMe: 'About me', teamed: 'Teamed up with', hi: 'Hi, I’m', intro: '. I design, film and build things. ',
      h1: 'designer and video editor', some: 'This is some of it.', resume: 'Résumé', cv: 'Download CV', now: 'Now', homeLabel: 'imfaiq, home',
    },
    about: {
      eyebrow: 'About', hi: 'Hi, I’m ', lede: 'Designer and video editor. Twelve years of making things — first in Karachi, now in Dortmund.',
      facts: ['Master’s at FH Dortmund', 'Werkstudent @ EasternGraphics', 'English C1 · German A2', 'Guitar on weekends'],
      groups: { All: 'All', Design: 'Design', Video: 'Video', Web: 'Web' },
      programs: 'programs I use every week', programsShort: 'programs', pick: 'Pick a group, or hover an icon.', software: 'Software',
    },
    work: {
      the: 'The ', work: 'work', by: ', by discipline.', disciplines: 'Disciplines',
      uiux: 'Web & UI/UX design', uiuxIntro: 'Web apps and websites, from wireframes in Figma to the live build.',
      campaigns: 'Digital campaigns', video: 'Videography', social: 'Social media design', animation: 'Animation', print: 'Print design',
      chap: { uiux: 'Web & UI/UX', campaigns: 'Campaigns', video: 'Video', social: 'Social media', animation: 'Animation', print: 'Print' },
      vkinds: { All: 'All', Awareness: 'Awareness', Podcast: 'Podcast', 'Music video': 'Music video', Food: 'Food', Corporate: 'Corporate', Reels: 'Reels' },
      filter: 'Filter videos', reelWith: 'Reel · with Meta', tiktokTitle: 'Digital Hifazat · four shorts for TikTok',
      printScroll: 'Print work, scroll sideways', prev: 'Previous', next: 'Next',
    },
    record: { experience: 'Experience', education: 'Education', good: 'Some good days' },
    foot: { thanks: 'Thanks for ', scrolling: 'scrolling.', clicked: 'If something here clicked, say hallo.', copy: 'Copy my email', top: 'Back to top' },
    cs: { what: 'What it is', role: 'My role', features: 'Features', see: 'See it', close: 'Close case study' },
  },
  de: {
    metaTitle: 'Faiq Ahmed — Portfolio für Design, Video & Web',
    metaDesc: 'Portfolio von Faiq Ahmed: Webdesign & UI/UX, digitale Kampagnen, Video, Social Media, Animation und Print. Aus Dortmund.',
    nav: { work: 'Arbeiten', about: 'Über mich', contact: 'Kontakt' },
    main: 'Hauptmenü', menu: 'Menü', copyEmail: 'E-Mail kopieren', sayHallo: 'Sag hallo', copied: 'Kopiert ✓',
    switchTo: 'English', switchLabel: 'View this page in English',
    hero: {
      rowA: ['Web & UI/UX', 'Kampagnen', 'Video', 'Social Media', 'Animation', 'Printdesign'],
      portfolio: '( Portfolio 2014—26 )', tag: 'Design · Video · Web — Dortmund',
      seeWork: 'Zu den Arbeiten', aboutMe: 'Über mich', teamed: 'Zusammengearbeitet mit', hi: 'Hi, ich bin', intro: '. Ich gestalte, filme und baue Dinge. ',
      h1: 'Designer und Videoeditor', some: 'Hier ist ein Teil davon.', resume: 'Lebenslauf', cv: 'Lebenslauf laden', now: 'Aktuell', homeLabel: 'imfaiq, Startseite',
    },
    about: {
      eyebrow: 'Über mich', hi: 'Hi, ich bin ', lede: 'Designer und Videoeditor. Zwölf Jahre lang Dinge gemacht – erst in Karatschi, jetzt in Dortmund.',
      facts: ['Master an der FH Dortmund', 'Werkstudent @ EasternGraphics', 'Englisch C1 · Deutsch A2', 'Gitarre am Wochenende'],
      groups: { All: 'Alle', Design: 'Design', Video: 'Video', Web: 'Web' },
      programs: 'Programme, die ich jede Woche nutze', programsShort: 'Programme', pick: 'Gruppe wählen oder über ein Icon fahren.', software: 'Software',
    },
    work: {
      the: 'Die ', work: 'Arbeiten', by: ', nach Disziplin.', disciplines: 'Disziplinen',
      uiux: 'Webdesign & UI/UX', uiuxIntro: 'Web-Apps und Websites, von Wireframes in Figma bis zur fertigen Umsetzung.',
      campaigns: 'Digitale Kampagnen', video: 'Video', social: 'Social-Media-Design', animation: 'Animation', print: 'Printdesign',
      chap: { uiux: 'Web & UI/UX', campaigns: 'Kampagnen', video: 'Video', social: 'Social Media', animation: 'Animation', print: 'Print' },
      vkinds: { All: 'Alle', Awareness: 'Awareness', Podcast: 'Podcast', 'Music video': 'Musikvideo', Food: 'Food', Corporate: 'Corporate', Reels: 'Reels' },
      filter: 'Videos filtern', reelWith: 'Reel · mit Meta', tiktokTitle: 'Digital Hifazat · vier Kurzfilme für TikTok',
      printScroll: 'Printarbeiten, seitlich scrollen', prev: 'Zurück', next: 'Weiter',
    },
    record: { experience: 'Berufserfahrung', education: 'Ausbildung', good: 'Ein paar gute Tage' },
    foot: { thanks: 'Danke fürs ', scrolling: 'Scrollen.', clicked: 'Wenn dich hier etwas angesprochen hat, sag hallo.', copy: 'E-Mail kopieren', top: 'Nach oben' },
    cs: { what: 'Worum es geht', role: 'Meine Rolle', features: 'Funktionen', see: 'Ansehen', close: 'Projekt schließen' },
  },
} as const;
