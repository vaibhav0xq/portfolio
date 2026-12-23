import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset, identity, resumePath } from '@/content/profile';
import { chapters, short } from '@/content/site';
import { trapTab } from '@/lib/focus';
import { gsap, reducedMotion } from '@/lib/motion';
import { lockScroll } from '@/lib/scroll-store';
import { useSumi } from '@/lib/sumi-store';
import { Img } from './Img';
import { Underline } from './Marks';
import { SumiArt } from './SumiArt';

const SECONDS = 20;

/**
 * The page in one letter: who, three sides of the work, resume and email. Sumi brings it in by umbrella,
 * folded in three. It opens one fold at a time, then a pen line runs for twenty seconds.
 */
export function ShortCard({ onClose }: { onClose: (goTo?: string) => void }) {
  const withSumi = useSumi();
  const box = useRef<HTMLDivElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const [left, setLeft] = useState(SECONDS);
  const [say, setSay] = useState('');

  const leave = useCallback((goTo?: string) => {
    if (closing.current) return;
    closing.current = true;
    if (reducedMotion() || !letter.current) return onClose(goTo);
    box.current?.classList.add('is-closing');
    gsap.killTweensOf(letter.current);
    gsap.to(letter.current, { y: () => -window.innerHeight, rotation: 5, duration: 0.5, ease: 'power2.in', onComplete: () => onClose(goTo) });
  }, [onClose]);

  useLayoutEffect(() => {
    const el = letter.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const part = (name: string) => svg.current?.querySelector(`[data-b="${name}"]`) ?? null;
      const pen = part('pen');
      pen?.setAttribute('transform', 'rotate(57 60 88)');

      const line = { v: 0 };
      const clock = gsap.to(line, {
        v: 1,
        duration: SECONDS,
        ease: 'none',
        paused: true,
        onUpdate: () => setLeft(Math.ceil(SECONDS * (1 - line.v))),
        onComplete: () => setSay(short.sumi.done),
      });
      gsap.set('.timer', { strokeDashoffset: 1 });
      const run = () => {
        clock.play();
        gsap.to('.timer', { strokeDashoffset: 0, autoRound: false, duration: SECONDS, ease: 'none' });
      };

      if (reducedMotion()) {
        gsap.set('.draw', { strokeDashoffset: 0 });
        gsap.set('.cover', { autoAlpha: 0 });
        run();
        return;
      }

      const third = el.offsetHeight / 3;
      const umbrella = part('umbrella');
      const arm = part('armR');
      const legs = [part('legL'), part('legR')];
      const courier = el.querySelector('.courier');
      if (umbrella) gsap.set(umbrella, { display: 'inline' });
      if (arm) gsap.set(arm, { rotation: -112, svgOrigin: '77 86' });

      // Folded in three: the last third lies on the middle one. That pair lies on the first.
      gsap.set('[data-fold="2"], [data-fold="3"]', { rotationX: 179.9 });
      gsap.set('[data-fold="3"]', { transformOrigin: `50% ${-third}px` });
      gsap.set('[data-turn]', { rotationX: -179.8 });
      // A round cap leaves a dot where the line has yet to start.
      gsap.set('.draw', { opacity: 0 });
      gsap.set('.stamp', { autoAlpha: 0, scale: 1.7 });

      const tl = gsap.timeline();
      tl.fromTo(el, { y: -window.innerHeight * 0.9 }, { y: third, duration: 1.25, ease: 'power1.out' }, 0)
        .fromTo(el, { rotation: -7 }, { rotation: 5, duration: 0.55, ease: 'sine.inOut' }, 0)
        .to(el, { rotation: -2.5, duration: 0.4, ease: 'sine.inOut' }, 0.55)
        .to(el, { rotation: 0, duration: 0.3, ease: 'sine.out' }, 0.95);
      if (courier && umbrella && arm) {
        tl.to(legs[0], { rotation: 16, svgOrigin: '52 104', duration: 0.22, repeat: 4, yoyo: true, ease: 'sine.inOut' }, 0)
          .to(legs[1], { rotation: -16, svgOrigin: '68 104', duration: 0.22, repeat: 4, yoyo: true, ease: 'sine.inOut' }, 0)
          .set(umbrella, { display: 'none' }, 1.25)
          .to(legs, { rotation: 0, duration: 0.1 }, 1.25)
          .to(arm, { rotation: 0, svgOrigin: '77 86', duration: 0.15 }, 1.25)
          .to(courier, { scaleY: 0.8, scaleX: 1.12, duration: 0.09, yoyo: true, repeat: 1 }, 1.25)
          .call(() => setSay(short.sumi.land), undefined, 1.35)
          // A little hop for each fold.
          .to(courier, { y: -30, duration: 0.17, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.42)
          .to(courier, { y: -20, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.86)
          .to(arm, { rotation: -130, svgOrigin: '77 86', duration: 0.2 }, 2.3)
          .to(arm, { rotation: -100, svgOrigin: '77 86', duration: 0.16, repeat: 7, yoyo: true, ease: 'sine.inOut' }, 2.5)
          .to(arm, { rotation: 0, svgOrigin: '77 86', duration: 0.25 }, 3.8)
          .call(() => setSay(''), undefined, 3.9);
      }
      tl.to('[data-fold="2"], [data-fold="3"]', { rotationX: 0, duration: 0.5, ease: 'power2.inOut' }, 1.4)
        .to(el, { y: third / 2, duration: 0.5, ease: 'power2.inOut' }, 1.4)
        .set('.cover', { autoAlpha: 0 }, 2.1)
        .to('[data-turn]', { rotationX: 0, duration: 0.5, ease: 'power2.inOut' }, 1.85)
        .to(el, { y: 0, duration: 0.5, ease: 'power2.inOut' }, 1.85)
        .set('.draw', { opacity: 0.85 }, 2)
        .to('.draw', { strokeDashoffset: 0, autoRound: false, duration: 0.5, ease: 'power2.inOut' }, 2)
        .to('.stamp', { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power3.in' }, 2.2)
        .call(run, undefined, 2.3);
    }, box);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const release = lockScroll();
    closeButton.current?.focus({ preventScroll: true });
    // The one on the page steps aside, there is only one Sumi.
    document.documentElement.classList.add('sumi-away');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') leave();
      if (box.current) trapTab(box.current, e);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('sumi-away');
      release();
    };
  }, [leave]);

  return createPortal(
    <div ref={box} className="lightbox short" role="dialog" aria-modal="true" aria-label={short.label} data-lenis-prevent onClick={() => leave()}>
      <div ref={letter} className="letter" onClick={(e) => e.stopPropagation()}>
        <section className="fold" data-fold="1">
          <div className="face">
            <h2 className="h3 m-0 text-[clamp(2rem,7vw,2.7rem)]">
              <span className="relative inline-block whitespace-nowrap">
                {identity.name}
                <Underline className="absolute -bottom-2 left-0 h-3 w-full" />
              </span>
            </h2>
            <p className="m-0 mt-4 text-[1.12rem] leading-snug">{short.role}</p>
            <p className="type m-0 mt-2 flex flex-wrap gap-x-4 text-[0.88rem] text-pencil">
              {short.facts.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </p>
            <span className="stamp absolute bottom-3 right-4 !px-2 !py-1 !text-[0.72rem] sm:bottom-6 sm:right-7 sm:!text-[0.85rem]">{short.stamp}</span>
          </div>
        </section>

        <section className="fold" data-fold="2">
          <div className="back" aria-hidden />
          <div className="face gap-3">
            {short.sides.map((side) => (
              <button key={side.to} type="button" className="short-pick" onClick={() => leave(side.to)}>
                <Img src={asset(side.image)} alt="" fallback={null} />
                <span>
                  <span className="h3 block text-[1.22rem]">
                    <span className="hand mr-1.5 text-[1.5rem] text-red">{chapters[side.to].n}.</span>
                    {chapters[side.to].title}
                  </span>
                  <span className="block text-[0.96rem] leading-snug text-ink-2">{side.text}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="fold" data-fold="3">
          <div className="fold-turn" data-turn>
            <div className="back" aria-hidden />
            <div className="face">
              <div className="cover" aria-hidden>
                <span className="note !text-[2rem]">{short.cover}</span>
              </div>
              <span className="note">{short.next}</span>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={asset(resumePath)} target="_blank" rel="noreferrer" className="box is-small is-red">
                  {short.resume}
                </a>
                <a href={`mailto:${identity.email}`} className="link type text-[0.95rem]">
                  {identity.email}
                </a>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="type whitespace-nowrap text-[0.82rem] tabular-nums text-pencil">{left > 0 ? `${left} ${short.left}` : short.done}</span>
                <svg className="h-3 w-24 flex-1 overflow-visible" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 7 C 50 3, 100 10, 150 6 S 250 4, 298 7" fill="none" stroke="rgba(29,26,22,0.16)" strokeWidth={2} strokeLinecap="round" />
                  <path className="timer" pathLength={1} strokeDasharray={1} d="M2 7 C 50 3, 100 10, 150 6 S 250 4, 298 7" fill="none" stroke="var(--color-red)" strokeWidth={2.6} strokeLinecap="round" />
                </svg>
                <button ref={closeButton} type="button" className="box is-small" onClick={() => leave()}>
                  {short.close}
                </button>
              </div>
            </div>
          </div>
        </section>

        {withSumi && (
          <div className="courier" aria-hidden>
            <SumiArt ref={svg} />
            <span className={`sumi-say ${say ? 'is-on' : ''}`}>{say || '\u00a0'}</span>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
