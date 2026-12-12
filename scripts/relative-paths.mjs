// The pages live at /portfolio/ and /portfolio/de/, so make image and CV paths relative to each page.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const fix = (rel, up) => {
  const file = new URL(`../dist/${rel}`, import.meta.url);
  if (!existsSync(file)) return;
  const html = readFileSync(file, 'utf8')
    .replaceAll('"/work/', `"${up}work/`)
    .replaceAll("'/work/", `'${up}work/`)
    .replaceAll('url(/work/', `url(${up}work/`)
    .replaceAll('"/faiq-ahmed-cv.pdf"', `"${up}faiq-ahmed-cv.pdf"`)
    .replaceAll('"/faiq-ahmed-lebenslauf.pdf"', `"${up}faiq-ahmed-lebenslauf.pdf"`);
  writeFileSync(file, html);
  console.log('paths fixed:', rel);
};
fix('index.html', './');
fix('de/index.html', '../');
