import { sumi as copy } from '@/content/site';
import { gsap } from './motion';
import { verdictEvent, type Verdict } from './sumi-store';

/*
 * Sumi, a small ronin whose sword is a red pen. He walks along the top edges of cards, prints and pen
 * lines, hops to the next one as the page scrolls and reacts to the pointer. Positions are kept in
 * viewport pixels while he moves and written as document pixels, so he scrolls with the paper.
 */

type Mode = 'walk' | 'idle' | 'jump' | 'chute' | 'fall' | 'drag' | 'hide' | 'sleep';
type Edge = { el: HTMLElement; x0: number; x1: number; y: (x: number) => number };

export type SumiParts = {
  layer: HTMLElement;
  root: HTMLElement;
  svg: SVGSVGElement;
  say: HTMLElement;
  scrap: HTMLElement;
};

const PERCHES = '[data-perch], .card, .print:not(.is-small), .slip';
const NAV = 60;
const GRAVITY = 2300;
const SWING = 0.5;
const pick = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function startSumi(parts: SumiParts) {
  const { layer, root, svg, say, scrap } = parts;
  const q = <T extends Element>(name: string) => svg.querySelector<T>(`[data-b="${name}"]`)!;
  const body = q<SVGGElement>('body');
  const legL = q('legL');
  const legR = q('legR');
  const armL = q('armL');
  const armR = q('armR');
  const tail = q('tail');
  const lids = q('eyes');
  const pupils = q('pupils');
  const pen = q<SVGElement>('pen');
  const hat = q<SVGElement>('hat');
  const person = q<SVGElement>('person');
  const smile = q<SVGElement>('smile');
  const gasp = q<SVGElement>('gasp');
  const arc = q<SVGElement>('arc');
  const chute = q<SVGElement>('umbrella');
  const sign = q<SVGElement>('sign');

  const small = window.matchMedia('(max-width: 767px)').matches;
  const H = small ? 58 : 78;
  svg.style.height = `${H}px`;

  let mode: Mode = 'idle';
  let edge: Edge | null = null;
  let u = 0; // distance from the left end of the perch, so a moving shelf carries him along
  let x = 0;
  let y = -200;
  let vx = 0;
  let vy = 0;
  let face = 1;
  let speed = 46;
  let step = 0;
  let clock = 0;
  let timer = 1; // seconds left in the current walk or pause
  let stay = rand(8, 13); // seconds before he looks for another perch
  let away = 0; // how long the current perch has been off screen
  let lastActive = 0;
  let squash = 0;
  let spin = 0;
  let blink = 2;
  let wave = 0;
  let scared = 0;
  let slash = 0; // seconds left in the current swing of the pen
  let lid = 0; // how far the hat has dropped, 0 on his head and 1 on the ground
  let pokes: number[] = [];
  let sayFor = 0;
  let quiet = 0;
  let jump = { t: 0, d: 0.6, sx: 0, sy: 0, lift: 80 };
  let signFor = 0;
  let signOn: HTMLElement | null = null; // the one place where what he holds makes sense
  let news: { verdict: Verdict; until: number } | null = null; // an answer he has not reached yet
  let started = false;
  let out = false;
  // The projects shelf slides sideways under him while the page is scrolled.
  const shelf = { el: null as HTMLElement | null, left: 0, v: 0 };
  let turn = 0; // degrees left in a somersault
  let angle = 0;
  const greeted = new Set<string>();
  const pointer = { x: -999, y: -999, vx: 0, near: false, t: 0 };
  const grab = { on: false, moved: false, dx: 0, dy: 0, sx: 0, sy: 0, id: 0 };
  // The one spam slip he deals with, in the Work section.
  const spam = { state: 'waiting' as 'waiting' | 'out' | 'done', x: 0, el: null as HTMLElement | null };

  const seen = (el: HTMLElement) =>
    el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true } as CheckVisibilityOptions) : el.offsetParent !== null;

  const heads = new Map<HTMLElement, HTMLElement[]>();
  function headsNear(el: HTMLElement) {
    let list = heads.get(el);
    if (!list) {
      list = Array.from(el.closest('section')?.querySelectorAll<HTMLElement>('.h2, .pen, .idx, .box') ?? []).filter((h) => h !== el);
      heads.set(el, list);
    }
    return list;
  }

  /** The stretch of an element he can stand on. `all` keeps the parts under a heading, for when he is thrown there. */
  function edgeOf(el: HTMLElement, all = false): Edge {
    const r = el.getBoundingClientRect();
    const w = r.width;
    let x0 = r.left + 16;
    let x1 = r.right - 16;
    let slope = 0;
    if (el.classList.contains('card')) {
      // Hand drawn corners: one end of each card curves away.
      if (el.classList.contains('alt')) x0 = r.left + Math.min(200, w * 0.4);
      else x1 = r.right - Math.min(200, w * 0.4);
    } else if (el.classList.contains('tilt')) {
      slope = Math.tan((parseFloat(getComputedStyle(el).getPropertyValue('--tilt')) || 0) * (Math.PI / 180));
      x0 += 34;
      x1 -= 34;
    }
    const high = slope >= 0 ? r.left : r.right;
    x0 = Math.max(x0, 18);
    x1 = Math.min(x1, window.innerWidth - 24);
    if (!all) {
      // Keep clear of the headings and buttons above. He takes the free stretch he is already on,
      // otherwise the widest one. A few words may be covered for a moment, a button never.
      const top = r.top + (slope ? Math.abs(slope) * w * 0.5 : 0);
      const taken = headsNear(el)
        .map((h) => ({ t: h.getBoundingClientRect(), button: h.classList.contains('box') }))
        .filter(({ t }) => t.width && t.bottom > top - H + 6 && t.top < top - 6 && t.right > x0 - H * 0.5 && t.left < x1 + H * 0.5)
        .sort((a, b) => a.t.left - b.t.left);
      if (taken.length) {
        const free: [number, number][] = [];
        let from = x0;
        for (const { t } of taken) {
          free.push([from, t.left - H * 0.5]);
          from = Math.max(from, t.right + H * 0.5);
        }
        free.push([from, x1]);
        const wide = free.filter(([a, b]) => b - a > 60);
        const best = (edge?.el === el && wide.find(([a, b]) => x >= a - 2 && x <= b + 2)) || wide.sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
        if (best) [x0, x1] = best;
        else if (taken.some((k) => k.button)) x1 = x0;
      }
    }
    return { el, x0, x1, y: (at) => r.top + (at - high) * slope + 1 };
  }

  const usable = (e: Edge) => {
    const top = e.y((e.x0 + e.x1) / 2);
    return e.x1 - e.x0 > 50 && top > NAV + H + 14 && top < window.innerHeight - 26;
  };

  function perches(all = false) {
    return Array.from(layer.querySelectorAll<HTMLElement>(PERCHES))
      .filter((el) => !el.closest('[inert]') && seen(el))
      .map((el) => edgeOf(el, all))
      .filter(usable);
  }

  /** Spare perches are tight spots, used only when there is nowhere better. */
  function choices() {
    // Unfinished business comes first: the spam slip, while it is still lying around in view.
    if (spam.state === 'out' && spam.el && edge?.el !== spam.el) {
      const job = edgeOf(spam.el);
      if (usable(job)) return [job];
    }
    const list = perches().filter((e) => e.el !== edge?.el);
    const good = list.filter((e) => e.el.dataset.perch !== 'spare');
    return good.length ? good : usableEdge() ? [] : list;
  }
  const sectionOf = (el?: HTMLElement | null) => el?.closest('section[id]')?.id ?? '';
  const usableEdge = () => edge !== null && usable(edgeOf(edge.el));

  function talk(line: string, secs = 2.6) {
    say.textContent = line;
    say.classList.add('is-on');
    sayFor = secs;
    quiet = 5;
  }

  function hush() {
    say.classList.remove('is-on');
    sayFor = 0;
  }

  /** What he holds belongs to one spot. Leaving that spot puts it away. */
  function hold(kind: Verdict | 'mail', on: HTMLElement) {
    sign.setAttribute('data-kind', kind);
    signFor = 9;
    signOn = on;
  }

  function putAway() {
    sign.setAttribute('data-kind', '');
    signFor = 0;
    signOn = null;
  }

  function announce(verdict: Verdict, slip: HTMLElement) {
    news = null;
    greeted.add('try');
    hold(verdict, slip);
    talk(copy.verdicts[verdict], 3.6);
  }

  /** Steps out while there is no clear spot for him. He comes back by umbrella. */
  function vanish(next: boolean) {
    if (next === out) return;
    out = next;
    root.classList.toggle('is-out', next);
    if (!next) return;
    hush();
    if (mode === 'hide') setMode('idle');
  }

  function setMode(next: Mode) {
    mode = next;
    root.dataset.mode = next;
    chute.style.display = next === 'chute' ? '' : 'none';
    svg.classList.toggle('is-asleep', next === 'sleep');
    if (next !== 'fall') spin = 0;
  }

  function landOn(e: Edge) {
    edge = e;
    if (signOn && signOn !== e.el) putAway();
    u = x - e.el.getBoundingClientRect().left;
    squash = 1;
    away = 0;
    stay = rand(8, 13);
    setMode('idle');
    timer = rand(0.3, 0.8);
    if (news && e.el.classList.contains('slip')) announce(news.verdict, e.el);
    else greet(e.el);
  }

  function greet(el: HTMLElement) {
    const id = sectionOf(el);
    const line = copy.places[id];
    if (line && !greeted.has(id)) {
      greeted.add(id);
      talk(line, 3.4);
      wave = id === 'top' || id === 'contact' ? 2.4 : 0;
      if (id === 'contact') hold('mail', el);
    }
    if (id === 'work' && spam.state === 'waiting' && el.classList.contains('card')) dropSpam(el);
  }

  function dropSpam(el: HTMLElement) {
    const e = edgeOf(el);
    if (e.x1 - e.x0 < 240) return;
    spam.state = 'out';
    spam.el = el;
    const far = x < (e.x0 + e.x1) / 2 ? e.x1 - 60 : e.x0 + 60;
    spam.x = far - el.getBoundingClientRect().left;
    scrap.textContent = copy.spam;
    scrap.dataset.text = copy.spam;
    scrap.className = 'sumi-scrap is-on';
  }

  function goTo(e: Edge, toX = rand(e.x0, e.x1)) {
    if (signOn && signOn !== e.el) putAway();
    if (sectionOf(e.el) !== sectionOf(edge?.el)) hush();
    const offscreen = y < -10 || y > window.innerHeight + 90 || x < -40 || x > window.innerWidth + 40;
    edge = e;
    u = clamp(toX, e.x0, e.x1) - e.el.getBoundingClientRect().left;
    if (offscreen || out || !started) {
      vanish(false);
      x = clamp(toX, e.x0, e.x1);
      y = -30;
      setMode('chute');
      started = true;
      return;
    }
    const ty = e.y(toX);
    const far = Math.hypot(toX - x, ty - y);
    jump = { t: 0, d: clamp(far / 620, 0.45, 1.05), sx: x, sy: y, lift: clamp(far * 0.28, 50, 170) };
    face = toX >= x ? 1 : -1;
    squash = 0.7;
    setMode('jump');
  }

  const onShelf = (el?: HTMLElement | null) => !!el?.closest('.rail-track') && window.innerWidth >= 900;

  /** How fast the photo under him slides, in pixels a second. */
  function feelShelf(el: HTMLElement, left: number, dt: number) {
    const v = shelf.el === el ? (left - shelf.left) / dt : 0;
    shelf.v += (v - shelf.v) * Math.min(1, dt * 14);
    shelf.el = el;
    shelf.left = left;
  }

  /** The photo to be on while the shelf slides: the one with the most time left on screen. */
  function nextPhoto(dir: number, not?: HTMLElement) {
    const vw = window.innerWidth;
    const want = dir < 0 ? vw * 0.68 : vw * 0.32;
    const spot = (e: Edge) => clamp(want, e.x0 + 12, e.x1 - 12);
    return perches()
      .filter((e) => e.el !== not && onShelf(e.el))
      .map((e) => ({ e, at: spot(e) }))
      .filter(({ at }) => at > 70 && at < vw - 70)
      .sort((a, b) => Math.abs(a.at - want) - Math.abs(b.at - want))[0];
  }

  function leap(e: Edge, toX: number) {
    const far = Math.abs(toX - x);
    goTo(e, toX);
    if (mode !== 'jump') return;
    jump.d = clamp(far / 900, 0.55, 0.95);
    jump.lift = clamp(far * 0.2, 80, Math.max(90, Math.min(190, y - NAV - H - 20)));
    if (far > 330) turn = 360;
  }

  /** While the shelf slides he runs against it, then leaps to the next photo before his own is gone. */
  function ride(dt: number, e: Edge, left: number) {
    const vw = window.innerWidth;
    const dir = Math.sign(shelf.v);
    const fast = Math.abs(shelf.v);
    if (fast < 40 || mode === 'hide') return false;
    const room = dir < 0 ? x : vw - x; // distance to the side he is being carried to
    if (room > vw * 0.55) return false;
    const next = nextPhoto(dir, e.el);
    const end = dir < 0 ? e.x1 - x : x - e.x0;
    if (next && (dir < 0 ? next.at > x + 120 : next.at < x - 120) && (room < clamp(130 + fast * 0.22, 130, vw * 0.34) || end < 8)) {
      leap(next.e, next.at);
      return true;
    }
    face = -dir;
    if (mode !== 'walk') setMode('walk');
    speed = clamp(fast * 0.8, 90, 300);
    timer = Math.max(timer, 0.35);
    u = clamp(x + face * speed * dt, e.x0, e.x1) - left;
    step += (speed * dt) / 8;
    return true;
  }

  /** Looks for somewhere else to stand. Returns false when nothing suitable is on screen. */
  function move() {
    const list = choices();
    if (!list.length) return false;
    const mid = window.innerHeight * 0.55;
    list.sort((a, b) => Math.abs(a.y(a.x0) - mid) - Math.abs(b.y(b.x0) - mid));
    goTo(pick(list.slice(0, 3)));
    return true;
  }

  /** Poked once too often: he pulls the hat down over himself and waits. */
  function hide() {
    setMode('hide');
    timer = 2.6;
    pokes = [];
    talk(copy.hiding, 2);
  }

  function swing() {
    slash = SWING;
  }

  function poke() {
    const now = performance.now();
    pokes = pokes.filter((t) => now - t < 4500);
    pokes.push(now);
    if (pokes.length >= 6 && edge) return hide();
    if (pokes.length === 2) swing();
    talk(copy.pokes[Math.min(pokes.length - 1, copy.pokes.length - 1)], 1.8);
    wave = pokes.length === 1 ? 1.6 : 0;
    if (edge && (mode === 'idle' || mode === 'walk' || mode === 'sleep')) {
      jump = { t: 0, d: 0.42, sx: x, sy: y, lift: 34 + pokes.length * 8 };
      setMode('jump');
    }
  }

  // Pointer. The page keeps its own clicks; only his body takes them.
  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    const dt = Math.max(8, now - pointer.t) / 1000;
    pointer.vx = Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) / dt;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.t = now;
    lastActive = clock;
    if (!grab.on || e.pointerId !== grab.id) return;
    if (!grab.moved && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 6) {
      grab.moved = true;
      setMode('drag');
      edge = null;
      putAway();
      talk(copy.lifted, 1.4);
    }
  };
  const onDown = (e: PointerEvent) => {
    if (mode === 'hide') return;
    e.preventDefault();
    root.setPointerCapture(e.pointerId);
    Object.assign(grab, { on: true, moved: false, id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: x - e.clientX, dy: y - e.clientY });
    vx = 0;
    vy = 0;
  };
  const onUp = () => {
    if (!grab.on) return;
    grab.on = false;
    if (!grab.moved) return poke();
    vx = clamp(vx, -1500, 1500);
    vy = clamp(vy, -1500, 1200);
    if (Math.hypot(vx, vy) > 500) talk(copy.thrown, 1.2);
    setMode('fall');
  };
  const onScroll = () => {
    lastActive = clock;
  };
  const onVerdict = (e: Event) => {
    const verdict = (e as CustomEvent<Verdict | null>).detail;
    if (signOn?.classList.contains('slip')) {
      putAway();
      hush();
    }
    // He carries the answer to the slip himself. If he cannot get there soon, it is old news.
    news = verdict && { verdict, until: clock + 6 };
  };

  function deliver() {
    if (!news) return false;
    if (clock > news.until) {
      news = null;
      return false;
    }
    const slip = layer.querySelector<HTMLElement>('.slip');
    if (!slip) return false;
    if (edge?.el === slip) {
      announce(news.verdict, slip);
      return true;
    }
    const target = edgeOf(slip);
    if (!usable(target) || !seen(slip)) return false;
    goTo(target, target.x0 + (target.x1 - target.x0) * 0.25);
    return true;
  }

  function fall(dt: number) {
    const before = y;
    vy += GRAVITY * dt;
    x += vx * dt;
    y += vy * dt;
    spin += vx * dt * 0.5;
    if (x < 14 || x > window.innerWidth - 20) {
      x = clamp(x, 14, window.innerWidth - 20);
      vx *= -0.55;
    }
    if (vy > 0) {
      const hit = perches(true).find((e) => x > e.x0 - 12 && x < e.x1 + 12 && before <= e.y(x) + 6 && y >= e.y(x));
      if (hit) {
        const hard = vy > 1250;
        y = hit.y(x);
        vx = 0;
        vy = 0;
        landOn(hit);
        if (hard) {
          squash = 1.7;
          timer = 1.2;
          talk(copy.hit, 1.3);
        }
        return;
      }
    }
    if (y > window.innerHeight + 140) {
      edge = null;
      vx = 0;
      vy = 0;
      setMode('idle');
      timer = 0.6;
    }
  }

  function onEdge(dt: number) {
    if (mode !== 'hide' && deliver()) return;
    if (!edge) {
      timer -= dt;
      if (timer <= 0 && !move()) timer = 0.5;
      return;
    }
    const e = edgeOf(edge.el);
    edge = e;
    const left = e.el.getBoundingClientRect().left;
    x = left + u;
    y = e.y(x);
    feelShelf(e.el, left, dt);
    if (onShelf(e.el) && usable(e) && ride(dt, e, left)) return;
    // The page moved on: follow it. A short grace keeps him from hopping on every small scroll.
    if (!usable(e) || x < 4 || x > window.innerWidth - 4) {
      away += dt;
      if (away > 0.28 && !move()) {
        away = 0.1;
        vanish(true);
      }
      return;
    }
    away = 0;
    vanish(false);
    if (mode === 'hide') {
      timer -= dt;
      if (timer <= 0) {
        squash = -0.7;
        talk(copy.back, 1.6);
        setMode('idle');
        timer = 1;
      }
      return;
    }

    const near = Math.hypot(pointer.x - x, pointer.y - (y - H / 2));
    const over = near < H * 0.62;
    if (mode === 'sleep') {
      if (clock - lastActive < 0.3 || near < 90) {
        setMode('idle');
        timer = 0.8;
        squash = 0.5;
      }
      return;
    }
    // Something rushes at him: run the other way.
    if (near < 130 && pointer.vx > 1700 && scared <= 0 && !grab.on) {
      scared = 1.1;
      face = pointer.x > x ? -1 : 1;
      talk(copy.scared, 0.9);
    }
    if (over && scared <= 0) {
      if (wave <= 0 && quiet <= 0) wave = 1.4;
      setMode('idle');
      timer = 0.5;
      return;
    }

    let goal: number | null = null;
    if (spam.state === 'out' && spam.el === e.el) {
      goal = left + spam.x;
      // Stops at arm's length, so the slip is in reach of the pen.
      if (Math.abs(goal - x) < scrap.offsetWidth / 2 + H * 0.42) {
        spam.state = 'done';
        face = goal > x ? 1 : -1;
        swing();
        scrap.classList.add('is-cut');
        talk(copy.cut, 2.8);
        goal = null;
        setMode('idle');
        timer = 2.2;
      } else {
        face = goal > x ? 1 : -1;
        if (mode !== 'walk') setMode('walk');
        timer = 1;
      }
    }

    timer -= dt;
    stay -= dt;
    if (mode === 'walk') {
      speed = scared > 0 ? 210 : goal !== null ? 105 : 46;
      // Thrown under a heading, he walks out of there instead of turning on the spot.
      if (x < e.x0 - 1) face = 1;
      else if (x > e.x1 + 1) face = -1;
      const from = x;
      let next = x + face * speed * dt;
      if ((face > 0 && next > e.x1 && from <= e.x1) || (face < 0 && next < e.x0 && from >= e.x0)) {
        next = clamp(next, e.x0, e.x1);
        face *= -1;
      }
      u = next - left;
      step += (speed * dt) / 7;
    }
    if (scared > 0) {
      if (mode !== 'walk') setMode('walk');
      return;
    }
    if (timer > 0) return;
    if (clock - lastActive > 24) {
      setMode('sleep');
      return;
    }
    if (stay <= 0 && goal === null) {
      stay = rand(8, 13);
      if (move()) return;
    }
    if (mode === 'walk') {
      setMode('idle');
      timer = rand(0.8, 2.6);
      const mood = Math.random();
      if (mood < 0.3 && quiet <= -6) talk(pick(copy.idle), 2.6);
      else if (mood > 0.82) swing();
    } else {
      setMode('walk');
      if (Math.random() < 0.45) face *= -1;
      timer = rand(1.6, 4.2);
    }
  }

  // Above his head when that is clear, otherwise beside him, so he never talks over a heading or a button.
  function placeSay() {
    const w = say.offsetWidth;
    const h = say.offsetHeight;
    const up = -H - (mode === 'chute' ? H * 0.62 : mode === 'hide' ? 10 - H * 0.55 : 8);
    const spots = [
      [clamp(-w / 2, 12 - x, window.innerWidth - 20 - w - x), up],
      [H * 0.6, -H * 0.16],
      [-H * 0.6 - w, -H * 0.16],
    ];
    const text = Array.from(layer.querySelectorAll('.h2, .pen, .type, .box, .note, .prose')).map((el) => el.getBoundingClientRect());
    const free = spots.find(([l, b]) => {
      const left = x + l;
      const top = y + b - h;
      if (left < 8 || left + w > window.innerWidth - 16 || top < NAV) return false;
      return !text.some((r) => r.width && r.left < left + w && r.right > left && r.top < top + h && r.bottom > top);
    });
    const [l, b] = free ?? spots[0];
    say.style.transform = `translate(${l.toFixed(0)}px, ${b.toFixed(0)}px)`;
  }

  function draw(dt: number) {
    const air = mode === 'jump' || mode === 'fall' || mode === 'chute' || mode === 'drag';
    const walking = mode === 'walk';
    const swing = walking ? Math.sin(step) : 0;
    const flap = Math.sin(clock * (walking || air ? 13 : 3));

    // Squash settles like a small spring.
    squash += -squash * Math.min(1, dt * 9);
    let sx = 1 + squash * 0.17;
    let sy = 1 - squash * 0.22;
    if (air) {
      sx = 0.96;
      sy = 1.04;
    } else if (mode !== 'sleep') sy += Math.sin(clock * 3.2) * 0.01;

    const bob = walking ? Math.abs(Math.cos(step)) * -3.6 : 0;
    const sit = mode === 'sleep' ? 15 : 0;
    body.setAttribute('transform', `translate(60 ${120 + bob + sit}) rotate(${walking ? swing * 2.6 : 0}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-60 -120)`);

    // The hat drops over him when he hides, lifts off a little in the air and slips down in his sleep.
    lid += ((mode === 'hide' ? 1 : 0) - lid) * Math.min(1, dt * 13);
    const gone = lid > 0.55;
    person.style.display = gone ? 'none' : '';
    sign.style.display = gone || slash > 0 ? 'none' : '';
    const legs = gone || mode === 'sleep' ? 'none' : '';
    (legL as SVGElement).style.display = legs;
    (legR as SVGElement).style.display = legs;
    const float = mode === 'fall' ? -13 : mode === 'drag' ? -5 : mode === 'jump' ? -4 : mode === 'sleep' ? 7 : 0;
    const tilt = mode === 'sleep' ? 8 : mode === 'hide' ? Math.sin(clock * 22) * (Math.sin(clock * 2.4) > 0.4 ? 2.4 : 0) : flap * (air ? 3 : walking ? 1.4 : 0);
    hat.setAttribute('transform', `translate(0 ${(float + lid * 74 - bob * 0.35).toFixed(1)}) rotate(${tilt.toFixed(1)} 60 40)`);

    const kick = air ? Math.sin(clock * 16) * 22 : swing * 27;
    legL.setAttribute('transform', `rotate(${kick.toFixed(1)} 52 104)`);
    legR.setAttribute('transform', `rotate(${(-kick).toFixed(1)} 68 104)`);

    // One swing: the pen leaves his back, cuts down in front of him and goes home.
    slash = Math.max(0, slash - dt);
    const cut = slash > 0 ? 1 - slash / SWING : 0;
    const blade = slash > 0;
    pen.setAttribute('transform', blade ? `translate(88 92) rotate(${(-195 + Math.min(1, cut * 1.7) ** 2 * 123).toFixed(0)}) scale(.82) translate(-60 -30)` : 'rotate(57 60 88)');
    pen.parentNode!.insertBefore(pen, blade ? null : pen.parentNode!.firstChild);
    arc.style.opacity = cut > 0.25 && cut < 0.85 ? String(1 - Math.abs(cut - 0.55) * 2.6) : '0';

    const up = mode === 'drag' || mode === 'fall';
    armL.setAttribute('transform', `rotate(${(up ? 100 + flap * 10 : -swing * 22).toFixed(1)} 43 86)`);
    const greeting = wave > 0 ? -118 + Math.sin(clock * 15) * 20 : 0;
    const right = blade ? -60 + cut * 60 : mode === 'chute' ? -112 : signFor > 0 ? -50 + Math.sin(clock * 6) * 3 : up ? -100 - flap * 10 : greeting || swing * 22;
    armR.setAttribute('transform', `rotate(${right.toFixed(1)} 77 86)`);
    tail.setAttribute('transform', `rotate(${((walking ? 6 : air ? 20 : 0) + flap * (walking || air ? 8 : 3)).toFixed(1)} 44 80)`);

    // Eyes follow the pointer, otherwise the way he is heading.
    blink -= dt;
    if (blink < 0) blink = rand(1.6, 5);
    const shock = scared > 0 || mode === 'drag' || mode === 'fall' || squash > 0.9;
    const open = mode === 'sleep' ? 0.1 : blink < 0.12 ? 0.12 : shock ? 1.18 : 1;
    lids.setAttribute('transform', `translate(0 57) scale(1 ${open}) translate(0 -57)`);
    smile.style.display = shock ? 'none' : '';
    gasp.style.display = shock ? '' : 'none';
    const dx = pointer.x - x;
    const dy = pointer.y - (y - H * 0.5);
    const d = Math.hypot(dx, dy) || 1;
    const look = d < 420 && pointer.x > 0 ? [(dx / d) * 4 * face, (dy / d) * 2.6] : [walking ? 3 : Math.sin(clock * 0.7) * 2.6, 0];
    pupils.setAttribute('transform', `translate(${look[0].toFixed(2)} ${look[1].toFixed(2)})`);

    svg.classList.toggle('is-left', face < 0);
    // A somersault on the long leaps, turning around his middle.
    if (mode !== 'jump') turn = angle = 0;
    else if (turn > 0) {
      const by = Math.min(turn, (400 / jump.d) * dt);
      turn -= by;
      angle += by * face;
    }
    svg.style.transformOrigin = mode === 'jump' || mode === 'fall' ? '50% 55%' : '50% 100%';
    const sway = mode === 'jump' ? angle : mode === 'chute' ? Math.sin(clock * 2.6) * 9 : mode === 'drag' ? clamp(vx * -0.02, -32, 32) : spin;
    const top = layer.getBoundingClientRect().top;
    root.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - top).toFixed(1)}px, 0)`;
    svg.style.transform = `translate(-50%, -100%) rotate(${sway.toFixed(1)}deg) scaleX(${face})`;

    if (sayFor > 0) {
      sayFor -= dt;
      if (sayFor <= 0) say.classList.remove('is-on');
      placeSay();
    }
    if (spam.state !== 'waiting' && spam.el) {
      const r = spam.el.getBoundingClientRect();
      scrap.style.transform = `translate3d(${(r.left + spam.x).toFixed(1)}px, ${(r.top - top + 1).toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
    if (signFor > 0) {
      signFor -= dt;
      if (signFor <= 0) putAway();
    }
  }

  const tick = (_t: number, ms: number) => {
    const dt = Math.min(0.05, ms / 1000);
    clock += dt;
    wave -= dt;
    scared -= dt;
    quiet -= dt;
    if (clock - lastActive > 0.12) pointer.vx = 0;
    if (mode === 'drag') {
      const nx = pointer.x + grab.dx;
      const ny = pointer.y + grab.dy;
      vx += ((nx - x) / dt - vx) * 0.35;
      vy += ((ny - y) / dt - vy) * 0.35;
      x = nx;
      y = ny;
    } else if (mode === 'fall') fall(dt);
    else if ((mode === 'jump' || mode === 'chute') && edge) {
      const e = edgeOf(edge.el);
      edge = e;
      let tx = e.el.getBoundingClientRect().left + u;
      const ty = e.y(tx);
      if (mode === 'jump' && onShelf(e.el)) {
        // The shelf kept moving while he was in the air. Aim for a photo that is still there.
        feelShelf(e.el, tx - u, dt);
        const side = window.innerWidth;
        if (tx < 60 || tx > side - 60) {
          const next = nextPhoto(tx < 60 ? -1 : 1, e.el);
          if (next) {
            const keep = jump.lift * 0.5;
            edge = next.e;
            u = next.at - next.e.el.getBoundingClientRect().left;
            face = next.at >= x ? 1 : -1;
            jump = { t: 0, d: clamp(Math.abs(next.at - x) / 1000, 0.35, 0.75), sx: x, sy: y, lift: keep };
            draw(dt);
            return;
          }
          tx = clamp(tx, 40, side - 40);
        }
      }
      if (mode === 'jump') {
        jump.t = Math.min(1, jump.t + dt / jump.d);
        const k = jump.t;
        x = jump.sx + (tx - jump.sx) * k;
        y = jump.sy + (ty - jump.sy) * k - Math.sin(k * Math.PI) * jump.lift;
        if (k >= 1) landOn(e);
      } else {
        x = tx + Math.sin(clock * 2.6) * 10;
        y += 250 * dt;
        if (y >= ty) {
          x = tx;
          y = ty;
          landOn(e);
        } else if (!usable(e) && !move()) {
          edge = null;
          setMode('fall');
        }
      }
    } else onEdge(dt);
    draw(dt);
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener(verdictEvent, onVerdict);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onUp);
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener(verdictEvent, onVerdict);
    root.removeEventListener('pointerdown', onDown);
    root.removeEventListener('pointerup', onUp);
    root.removeEventListener('pointercancel', onUp);
  };
}
