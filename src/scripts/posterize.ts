/* Hero portrait "poster cuts": the cutout portrait flips through quick graphic
   treatments (echoes, duotones, frames, dots, stripes, mosaic, slices) and
   rests on the real photo in between. Drawn on a canvas over the <img>. */

type Rect = { x: number; y: number; w: number; h: number };

// site theme: Red Orange #F42902, Snowy White #FDFDFF, Yellow Punk #CCFF00, plus ink and a deep red shade
const INK = '#0d0d0f', WHITE = '#fdfdff', LIME = '#ccff00', RED = '#f42902', DEEP = '#7a1400';
const TAGS = [LIME, WHITE, INK, DEEP];

const START = 1500; // ms after the hero appears before the first cut
const HOLD = 2400;  // ms on the real photo between rounds
const CUT = 380;   // ms per treatment

export function posterize(img: HTMLImageElement, host: HTMLElement) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'me-fx';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d')!;

  const ready = () => {
    // work copies at a modest size: fast to filter, sharp enough on screen
    const W = 520, H = Math.round((W * img.naturalHeight) / img.naturalWidth);
    const base = layer(W, H, (c) => c.drawImage(img, 0, 0, W, H));
    const lum = luminance(base);
    const gray = tone(base, lum, (v) => { const k = Math.min(255, Math.max(0, (v - 128) * 1.45 + 128)); return [k, k, k]; });
    const duo = (a: string, b: string) => { const A = rgb(a), B = rgb(b); return tone(base, lum, (v) => { const t = v / 255; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]; }); };
    const ember = duo('#0d0d0f', '#ff8a66'); // ink to a light red-orange: reads on the red background
    const small = layer(42, Math.round((42 * H) / W), (c) => c.drawImage(img, 0, 0, 42, Math.round((42 * H) / W)));

    let rnd = seed(7);
    const fx: ((r: Rect) => void)[] = [
      // echoes trailing left, with little colour tags
      (r) => { echo(gray, r, 5, 0.13); tags(r, 16); },
      // ink-to-red duotone repeated
      (r) => echo(ember, r, 3, 0.2),
      // grey echoes inside coloured frames
      (r) => { echo(gray, r, 4, 0.12); frames(r); },
      // portrait + scattered dots
      (r) => { draw(gray, r); dots(r, 24); },
      // stripes behind an echo
      (r) => { stripes(r); echo(gray, r, 4, 0.12); },
      // pixel mosaic in the palette
      (r) => mosaic(r),
      // horizontal slices of the real photo
      (r) => slices(r),
    ];

    function draw(src: CanvasImageSource, r: Rect) { ctx.drawImage(src, r.x, r.y, r.w, r.h); }
    function echo(src: CanvasImageSource, r: Rect, n: number, step: number) {
      for (let i = n - 1; i >= 0; i--) draw(src, { ...r, x: r.x - i * r.w * step });
    }
    function tags(r: Rect, n: number) {
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = TAGS[i % TAGS.length];
        const w = r.w * (0.05 + rnd() * 0.05), h = r.w * 0.028;
        ctx.fillRect(r.x - r.w * 0.5 + rnd() * r.w * 1.3, r.y + rnd() * r.h * 0.55, w, h);
      }
    }
    function frames(r: Rect) {
      ctx.lineWidth = Math.max(2, r.w * 0.008);
      [LIME, WHITE, INK, LIME].forEach((c, i) => {
        ctx.strokeStyle = c;
        const w = r.w * (0.3 + rnd() * 0.35), h = r.h * (0.22 + rnd() * 0.3);
        ctx.strokeRect(r.x - r.w * 0.45 + i * r.w * 0.3 + rnd() * r.w * 0.1, r.y + rnd() * r.h * 0.4, w, h);
      });
    }
    function dots(r: Rect, n: number) {
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = [LIME, WHITE, INK][i % 3];
        ctx.beginPath();
        ctx.arc(r.x - r.w * 0.5 + rnd() * r.w * 1.9, r.y + rnd() * r.h, r.w * 0.022, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function stripes(r: Rect) {
      const n = 9, bw = r.w * 0.07;
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = [LIME, WHITE, INK, DEEP][i % 4];
        ctx.fillRect(r.x - r.w * 0.45 + i * r.w * 0.19, r.y - r.h * 0.05, bw, r.h * (0.55 + (i % 3) * 0.15));
      }
    }
    function mosaic(r: Rect) {
      const sw = small.width, sh = small.height, d = small.getContext('2d')!.getImageData(0, 0, sw, sh).data;
      const cw = r.w / sw, ch = r.h / sh, pal = [INK, DEEP, RED, LIME, WHITE];
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
        const i = (y * sw + x) * 4;
        if (d[i + 3] < 120) continue;
        const v = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
        ctx.fillStyle = pal[Math.min(4, Math.floor((v / 256) * 5))];
        ctx.fillRect(r.x + x * cw, r.y + y * ch, cw * 0.9, ch * 0.82);
      }
    }
    function slices(r: Rect) {
      const n = 14, bh = H / n;
      for (let i = 0; i < n; i++) {
        const dx = (rnd() - 0.5) * r.w * 0.14;
        ctx.drawImage(base, 0, i * bh, W, bh, r.x + dx, r.y + (i * r.h) / n, r.w, r.h / n + 1);
      }
    }

    // geometry: the canvas fills the host; the portrait is drawn where the <img> sits
    let dpr = 1;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(host.clientWidth * dpr);
      canvas.height = Math.round(host.clientHeight * dpr);
    };
    const where = (): Rect => {
      const h = host.getBoundingClientRect(), m = img.getBoundingClientRect();
      return { x: (m.left - h.left) * dpr, y: (m.top - h.top) * dpr, w: m.width * dpr, h: m.height * dpr };
    };
    size();
    window.addEventListener('resize', size);

    let step = -1, timer = 0, visible = true;
    const show = (k: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (k < 0) { img.style.visibility = ''; return; }
      rnd = seed(k * 31 + 3);
      fx[k](where());
      img.style.visibility = 'hidden';
    };
    const tick = () => {
      if (!visible || document.hidden) { show(-1); step = -1; timer = window.setTimeout(tick, 600); return; }
      step = step + 1 >= fx.length ? -1 : step + 1;
      show(step);
      timer = window.setTimeout(tick, step < 0 ? HOLD : CUT);
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 }).observe(host);
    timer = window.setTimeout(tick, START);
  };

  if (img.complete && img.naturalWidth) ready(); else img.addEventListener('load', ready, { once: true });
}

/* helpers */
function layer(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d')!); return c;
}
function luminance(src: HTMLCanvasElement) {
  const d = src.getContext('2d')!.getImageData(0, 0, src.width, src.height).data;
  const out = new Uint8ClampedArray(d.length / 4);
  for (let i = 0, j = 0; i < d.length; i += 4, j++) out[j] = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
  return out;
}
function tone(src: HTMLCanvasElement, lum: Uint8ClampedArray, map: (v: number) => number[]) {
  const c = layer(src.width, src.height, (x) => x.drawImage(src, 0, 0));
  const x = c.getContext('2d')!, im = x.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0, j = 0; i < d.length; i += 4, j++) { const [r, g, b] = map(lum[j]); d[i] = r; d[i + 1] = g; d[i + 2] = b; }
  x.putImageData(im, 0, 0); return c;
}
function rgb(h: string) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function seed(s: number) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
