import { useEffect, useRef, useState } from 'react';
import { products } from '@/content/profile';
import { rebuild } from '@/content/site';
import { animateOnScroll, reducedMotion, ScrollTrigger } from '@/lib/motion';

const L = rebuild.labels;
const INK = 'var(--color-ink)';
const RED = 'var(--color-red)';
const app = products.find((p) => p.name === 'Clearbook')!;

// One stroke of the drawing. `at` is the stretch of the scroll in which the pen draws it. A part that
// gets crossed out fades back once `gone` is reached.
type Stroke = { d: string; at: [number, number]; red?: boolean; w?: number; gone?: number; /** Leaves no trace once it is gone. */ clean?: boolean };

const SERVER_GONE = 0.66;
const DB_GONE = 0.58;

const strokes: Stroke[] = [
  // Old setup, in ink.
  { d: 'M24 42 C90 36 180 40 254 38 C259 90 256 150 258 206 C180 212 90 206 22 210 C18 150 22 92 24 42 Z', at: [0, 0.06] },
  { d: 'M23 72 C95 68 180 73 256 70', at: [0.06, 0.08] },
  { d: 'M40 56 L41 56 M56 55 L57 55 M72 56 L73 56', at: [0.08, 0.09], w: 7 },
  { d: 'M270 116 C300 108 332 124 366 114 M352 102 L368 114 L354 127', at: [0.1, 0.13], gone: SERVER_GONE },
  { d: 'M382 52 C440 47 510 53 570 49 C574 90 570 136 573 178 C510 183 440 178 380 181 C376 138 381 92 382 52 Z', at: [0.13, 0.18], gone: SERVER_GONE },
  { d: 'M400 72 L470 71 M400 158 L520 157 M548 72 L549 72 M548 158 L549 158', at: [0.18, 0.2], gone: SERVER_GONE },
  { d: 'M478 194 C484 220 472 250 478 284 M465 270 L478 286 L492 271', at: [0.2, 0.23], gone: DB_GONE },
  { d: 'M402 326 C402 300 556 300 556 326 C556 350 402 350 402 326 C401 370 404 420 402 462 C404 488 556 488 556 462 C557 420 554 370 556 326', at: [0.23, 0.28], gone: DB_GONE },
  { d: 'M372 176 C330 226 286 300 232 372 M231 352 L229 376 L252 368', at: [0.28, 0.31], gone: SERVER_GONE },
  { d: 'M36 434 C30 392 84 374 142 376 C206 377 250 398 246 436 C244 474 190 492 134 490 C80 489 38 470 36 434 Z', at: [0.31, 0.36] },
  // It fell asleep.
  { d: 'M438 394 C446 404 458 404 466 394 M492 394 C500 404 512 404 520 394', at: [0.4, 0.42], red: true, w: 4, gone: DB_GONE },
  { d: 'M470 422 C476 427 482 427 488 422', at: [0.42, 0.43], red: true, w: 4, gone: DB_GONE },
  { d: 'M562 298 L580 296 L564 316 L582 315', at: [0.44, 0.455], red: true, w: 3.6, gone: DB_GONE },
  { d: 'M582 262 L606 259 L584 286 L608 284', at: [0.455, 0.475], red: true, w: 4, gone: DB_GONE },
  { d: 'M112 128 C114 106 154 106 152 132 C150 148 133 148 133 164 M133 180 L133.5 180', at: [0.48, 0.5], red: true, w: 5, gone: 0.76, clean: true },
  // Crossed out.
  { d: 'M388 306 C440 360 510 420 574 486', at: [0.54, 0.56], red: true, w: 6 },
  { d: 'M572 304 C520 362 450 424 386 488', at: [0.565, 0.585], red: true, w: 6 },
  { d: 'M366 40 C430 86 520 138 588 192', at: [0.62, 0.64], red: true, w: 6 },
  { d: 'M588 40 C520 90 430 140 364 194', at: [0.645, 0.665], red: true, w: 6 },
  // How it works now, all in red.
  { d: 'M136 222 C132 234 140 246 137 258 M125 247 L137 261 L150 247', at: [0.74, 0.765], red: true, w: 4.4 },
  { d: 'M68 268 C110 263 164 269 206 266 C210 286 206 306 208 326 C164 330 110 325 66 328 C62 308 67 288 68 268 Z', at: [0.765, 0.8], red: true, w: 4 },
  { d: 'M137 336 C134 346 140 356 137 366 M126 355 L137 369 L149 355', at: [0.8, 0.82], red: true, w: 4.4 },
  { d: 'M42 128 L118 127 M42 150 L104 149 M42 172 L126 171 M42 192 L96 191', at: [0.84, 0.87], w: 3 },
  { d: 'M188 128 L236 127 M200 150 L236 149 M180 172 L236 171 M206 192 L236 191', at: [0.87, 0.9], red: true, w: 3 },
  { d: 'M268 176 C276 184 282 192 287 200 C296 176 310 154 328 138', at: [0.92, 0.95], red: true, w: 7 },
];

// Every pen lift is its own path, so an arrow head waits for its line.
const parts = strokes.flatMap((s, of) => s.d.split(/(?=M)/).map((d) => ({ ...s, d: d.trim(), of })));

// Words are written once their part has been drawn.
const words: { text: string; x: number; y: number; size: number; at: number; red?: boolean; gone?: number }[] = [
  { text: L.browser, x: 160, y: 62, size: 25, at: 0.09 },
  { text: L.server, x: 476, y: 127, size: 42, at: 0.18, gone: SERVER_GONE },
  { text: L.database, x: 479, y: 456, size: 36, at: 0.27, gone: DB_GONE },
  { text: L.chain, x: 141, y: 447, size: 42, at: 0.35 },
  { text: L.asleep, x: 479, y: 524, size: 34, at: 0.43, red: true, gone: DB_GONE },
  { text: L.relay[0], x: 137, y: 294, size: 27, at: 0.79, red: true },
  { text: L.relay[1], x: 137, y: 317, size: 27, at: 0.79, red: true },
  { text: L.ledger, x: 140, y: 106, size: 32, at: 0.83, red: true },
];

const STEPS = [0, 0.38, 0.52, 0.72];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const faded = (p: number, gone?: number, clean = false) => (gone === undefined ? 1 : 1 - clamp((p - gone) / 0.05) * (clean ? 1 : 0.8));

/** Clearbook before and after, drawn by a pen that follows the scroll. */
export function Rebuild() {
  const root = useRef<HTMLElement>(null);
  const art = useRef<SVGSVGElement>(null);
  const [still] = useState(reducedMotion);
  const [step, setStep] = useState(still ? STEPS.length : 0);

  useEffect(() => {
    const el = root.current;
    const svg = art.current;
    if (!el || !svg) return;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('[data-stroke]'));
    const texts = Array.from(svg.querySelectorAll<SVGTextElement>('[data-word]'));
    const pen = svg.querySelector<SVGGElement>('[data-pen]')!;
    const lengths = paths.map((path) => path.getTotalLength());
    const ends = paths.map((path, i) => [path.getPointAtLength(0), path.getPointAtLength(lengths[i])]);

    // The parts of a stroke share its stretch of the scroll by length.
    const whole = strokes.map((_, of) => parts.reduce((sum, part, i) => sum + (part.of === of ? lengths[i] : 0), 0));
    let spent = 0;
    const times = parts.map((part, i) => {
      if (parts[i - 1]?.of !== part.of) spent = 0;
      const at = (v: number) => part.at[0] + ((part.at[1] - part.at[0]) * v) / whole[part.of];
      const time = [at(spent), at(spent + lengths[i])];
      spent += lengths[i];
      return time;
    });

    const draw = (p: number) => {
      let tip = ends[0][0];
      let red = false;
      parts.forEach((s, i) => {
        const [from, to] = times[i];
        const k = clamp((p - from) / (to - from));
        paths[i].style.strokeDashoffset = String(lengths[i] * (1 - k));
        // A round cap would leave a dot where a stroke has yet to start.
        paths[i].style.opacity = k === 0 ? '0' : String(faded(p, s.gone, s.clean));
        if (k > 0) {
          tip = k < 1 ? paths[i].getPointAtLength(lengths[i] * k) : ends[i][1];
          red = !!s.red;
          const next = parts[i + 1];
          if (k === 1 && next && p < times[i + 1][0]) {
            // Lift off and travel to where the next stroke begins.
            const t = clamp((p - to) / (times[i + 1][0] - to));
            const a = ends[i][1];
            const b = ends[i + 1][0];
            tip = new DOMPoint(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 26) as unknown as SVGPoint;
            red = t > 0.5 ? !!next.red : red;
          }
        }
      });
      words.forEach((w, i) => {
        texts[i].style.opacity = String(clamp((p - w.at) / 0.025) * faded(p, w.gone));
      });
      pen.style.opacity = String(1 - clamp((p - 0.96) / 0.03));
      pen.style.color = red ? RED : INK;
      pen.setAttribute('transform', `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(28)`);
    };

    paths.forEach((path, i) => {
      path.style.strokeDasharray = `${lengths[i]} ${lengths[i]}`;
    });
    const cleanup = animateOnScroll(el);
    if (still) {
      draw(1);
      return cleanup;
    }

    const state = { p: 0, to: 0, raf: 0 };
    // The pen eases towards the scroll position, so it never jumps with a mouse wheel notch.
    const follow = () => {
      state.p += (state.to - state.p) * 0.14;
      if (Math.abs(state.to - state.p) < 0.0004) state.p = state.to;
      draw(state.p);
      const now = STEPS.filter((s) => state.p >= s).length - 1;
      setStep(Math.max(0, now));
      state.raf = state.p === state.to ? 0 : requestAnimationFrame(follow);
    };
    draw(0);
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      end: 'bottom bottom+=12%',
      // Measured after the pinned project rail so the spacer it adds is counted.
      refreshPriority: -1,
      onUpdate: (self) => {
        state.to = self.progress;
        if (!state.raf) state.raf = requestAnimationFrame(follow);
      },
      onRefresh: (self) => {
        state.to = state.p = self.progress;
        if (!state.raf) state.raf = requestAnimationFrame(follow);
      },
    });
    return () => {
      cancelAnimationFrame(state.raf);
      st.kill();
      cleanup();
    };
  }, [still]);

  return (
    <section ref={root} id="rebuild" className={`rebuild mt-20 md:mt-28 ${still ? 'is-still' : ''}`} aria-label={rebuild.title}>
      <div className="rebuild-stage wrap">
        <div className="sec-head !mb-4">
          <span className="idx reveal">{rebuild.idx}</span>
          <h3 className="h2 is-sub reveal">{rebuild.title}</h3>
          <span className="pen reveal">{rebuild.pen}</span>
        </div>
        <div className="rebuild-body">
          <svg ref={art} className="rebuild-art" viewBox="0 0 620 540" role="img" aria-label={rebuild.alt}>
            {parts.map((s) => (
              <path key={s.d} data-stroke d={s.d} stroke={s.red ? RED : INK} strokeWidth={s.w ?? 2.8} />
            ))}
            {words.map((w) => (
              <text key={w.text} data-word x={w.x} y={w.y} fontSize={w.size} fill={w.red ? RED : INK}>
                {w.text}
              </text>
            ))}
            {/* The pen, with its nib at 0,0. */}
            <g data-pen aria-hidden>
              <path d="M0 0 L-6 -17 L6 -17 Z" style={{ fill: '#f0d3a0' }} stroke={INK} strokeWidth={2} />
              <path d="M-6 -17 L-6 -92 C-6 -98 6 -98 6 -92 L6 -17 Z" style={{ fill: 'currentColor' }} stroke={INK} strokeWidth={2} />
              <path d="M-6 -80 L6 -80 M6 -78 L10 -76 L10 -52" stroke={INK} strokeWidth={2} />
            </g>
          </svg>
          <div>
            <ol className="rebuild-steps">
              {rebuild.steps.map((s, i) => (
                <li key={s.title} className={still || i === step ? 'is-on' : ''}>
                  <span className="hand block text-[1.7rem] text-red">{s.title}</span>
                  <p className="m-0 mt-1 text-[1.05rem] leading-relaxed text-ink-2">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={app.links[0].href} target="_blank" rel="noreferrer" className="box is-small">
                {rebuild.open}
              </a>
              <a href={app.links[1].href} target="_blank" rel="noreferrer" className="box is-small">
                {rebuild.code}
              </a>
            </div>
          </div>
        </div>
        <svg data-perch className="mt-3 h-[3px] w-full shrink-0 overflow-visible" viewBox="0 0 1200 3" preserveAspectRatio="none" aria-hidden>
          <path d="M0 1.5 C 160 0.4, 330 2.6, 520 1.4 S 900 0.5, 1200 1.8" fill="none" stroke="rgba(29,26,22,0.25)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
