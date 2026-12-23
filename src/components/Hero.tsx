import { useEffect, useRef } from 'react';
import { chapters, sumi, hero } from '@/content/site';
import { useSumi } from '@/lib/sumi-store';
import { gsap, reducedMotion } from '@/lib/motion';
import { scrollToId } from '@/lib/scroll-store';
import { SumiToggle } from './Sumi';
import { Doodle } from './Doodle';
import { Underline } from './Marks';
import { PrintFace } from './PrintFace';

export const PRINT_ANCHOR_ID = 'prints-anchor';

const prints = hero.prints;

// Where each print sits: community, builder, creator. Phones stack them, wide screens use the 3D layout.
const spots = [
  'w-[76%] rotate-[-3deg] md:left-[-5%] md:top-0 md:w-[48%]',
  'z-[2] -mt-[4%] ml-auto w-[84%] rotate-[2.5deg] md:right-0 md:top-[10%] md:mt-0 md:w-[54%]',
  'z-[3] -mt-[5%] w-[82%] rotate-[-1.5deg] md:bottom-0 md:left-[-6%] md:mt-0 md:w-[49%]',
];

/**
 * Static prints for phones and for browsers without WebGL. Same pages as the 3D ones. On wide
 * screens they sit over the anchor until the 3D layer has painted, then they step aside.
 */
function PrintsFallback({ hidden }: { hidden: boolean }) {
  return (
    <div
      className={`relative z-[1] mx-auto mt-14 w-full max-w-[520px] md:absolute md:inset-x-0 md:top-1/2 md:mt-0 md:h-[500px] md:-translate-y-1/2 ${hidden ? 'md:hidden' : ''}`}
      aria-hidden
    >
      {prints.map((item, i) => (
        <figure key={item.key} className={`print is-small relative m-0 md:absolute ${spots[i]}`}>
          <span className="tape tc" />
          <PrintFace item={item} />
          <figcaption className="cap">
            {item.caption} <span>{item.date}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Hero({ revealed, printsLive }: { revealed: boolean; printsLive: boolean }) {
  const root = useRef<HTMLElement>(null);
  const on = useSumi();

  useEffect(() => {
    if (!revealed || !root.current) return;
    const nav = document.querySelector('[data-nav]');
    const navDraw = document.querySelectorAll('[data-nav] .draw');
    const ctx = gsap.context(() => {
      const reduced = reducedMotion();
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (reduced) {
        gsap.set([nav, '.reveal', '.line'], { autoAlpha: 1, yPercent: 0, y: 0 });
        gsap.set(['.draw', navDraw], { strokeDashoffset: 0 });
        gsap.set('.pop', { autoAlpha: 1, clipPath: 'none' });
        return;
      }
      tl.to(nav, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
        .fromTo('.status', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.1)
        .fromTo('.line', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.15)
        .fromTo('.h-mark .draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 0.9, ease: 'power2.inOut' }, 0.9)
        .fromTo(navDraw, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 0.7, ease: 'power2.inOut' }, 0.6)
        .fromTo('.lede', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.7)
        .fromTo('.cta > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.9)
        .fromTo('.strip', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.4)
        .fromTo(
          '.pop',
          { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)', rotate: -5 },
          { autoAlpha: 1, clipPath: 'inset(0 0% 0 0)', rotate: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out' },
          1.0,
        );
    }, root);
    return () => ctx.revert();
  }, [revealed]);

  return (
    <section ref={root} id="top" className="wrap relative" aria-label="Intro">
      <div className="grid items-center gap-10 pb-4 pt-4 md:min-h-[calc(100svh-16.5rem)] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:pt-6">
        <div className="relative">
          <p className="status type mb-6 flex items-center gap-2.5 text-ink-2" style={{ opacity: 0 }}>
            <span className="inline-block size-2.5 rounded-full bg-red shadow-[0_0_0_4px_rgba(209,59,44,0.16)]" />
            {hero.status}
          </p>
          <h1 className="display text-[clamp(2.9rem,6.1vw,6.2rem)]">
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="line block">{hero.titleLines[0]}</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="line block">
                {hero.titleLines[1]} <em>{hero.titleEm}</em>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="line block">{hero.titleB}</span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <span className="line block">
                <span className="h-mark relative inline-block whitespace-nowrap">
                  {hero.titleMark}
                  <Underline className="absolute -left-[0.1em] -bottom-[0.14em] h-[0.32em] overflow-visible" style={{ width: 'calc(100% + 0.2em)' }} />
                </span>
              </span>
            </span>
          </h1>
          <p className="lede prose mt-7 max-w-[34rem] text-[1.15rem] md:text-[1.22rem]" style={{ opacity: 0 }}>
            {hero.lede.before}
            <b>{hero.lede.org}</b>
            {hero.lede.after}
          </p>
          <div className="cta mt-8 flex flex-wrap gap-3.5">
            {Object.entries(chapters).map(([id, c]) => (
              <a
                key={id}
                href={`#${id}`}
                data-perch={id === 'creator' ? 'spare' : undefined}
                className="box"
                style={{ opacity: 0 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(id);
                }}
              >
                <span className="hand -my-1 text-[1.6rem] leading-none text-red">{c.n}.</span>
                {c.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative">
          <div id={PRINT_ANCHOR_ID} className="relative hidden h-[540px] w-full md:block" aria-hidden />
          <PrintsFallback hidden={printsLive} />
          <Doodle name="sparkle" width={58} className="pop absolute right-[16%] -top-8 hidden md:block" />
          <Doodle name="bubble" width={56} className="pop absolute right-[4%] bottom-[30px] hidden md:block" />
        </div>
      </div>

      {/* The pen line at the foot of the first screen, where Sumi starts out. */}
      <div className="strip pb-4" style={{ opacity: 0 }}>
        <div className="relative h-[70px]">
          <Doodle name="plant" width={62} className="absolute bottom-0 left-[46%] hidden md:block" />
          <Doodle name="coffee" width={46} className="absolute bottom-0 right-[4%]" />
          <svg data-perch className="absolute inset-x-0 bottom-0 h-[3px] w-full overflow-visible" viewBox="0 0 1200 3" preserveAspectRatio="none" aria-hidden>
            <path d="M0 1.5 C 160 0.4, 330 2.6, 520 1.4 S 900 0.5, 1200 1.8" fill="none" stroke="var(--color-ink)" strokeWidth={1.8} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          </svg>
        </div>
        <div className="type mt-3 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink-2">
          <span className="hand flex items-center gap-2 text-[1.4rem] text-ink">
            {hero.scroll}
            <Doodle name="arrow" width={34} className="rotate-[80deg]" />
          </span>
          <span className="order-last w-full md:order-none md:w-auto">
            <span className="note mr-3 text-[1.3rem]">{on ? sumi.intro : sumi.outro}</span>
            <SumiToggle className="text-[0.85rem]" />
          </span>
          <span className="flex items-center gap-2.5">
            <span className="inline-block size-[7px] rounded-full bg-red" />
            {hero.now}
          </span>
        </div>
      </div>
    </section>
  );
}
