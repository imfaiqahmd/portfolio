// The page lives at /portfolio/, so make image and CV paths relative to it.
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8')
  .replaceAll('"/work/', '"./work/')
  .replaceAll("'/work/", "'./work/")
  .replaceAll('url(/work/', 'url(./work/')
  .replaceAll('"/faiq-ahmed-cv.pdf"', '"./faiq-ahmed-cv.pdf"');
writeFileSync(file, html);
console.log('paths made relative');
