import { useCallback, useEffect, useRef, useState } from 'react';
import { asset, resumePath } from '@/content/profile';
import { hire, short } from '@/content/site';
import { gsap, reducedMotion, ScrollTrigger } from '@/lib/motion';
import { scrollToId } from '@/lib/scroll-store';
import { Doodle } from './Doodle';
import { Section } from './Section';
import { ShortCard } from './ShortCard';

export function Hire() {
  const stamp = useRef<HTMLSpanElement>(null);
  const [brief, setBrief] = useState(false);
  const briefButton = useRef<HTMLButtonElement>(null);
  const closeBrief = useCallback((goTo?: string) => {
    setBrief(false);
    briefButton.current?.focus({ preventScroll: true });
    // The card lets go of the page first, then the page can move.
    if (goTo) requestAnimationFrame(() => scrollToId(goTo));
  }, []);

  // The stamp comes down onto the page once the roles line is in view.
  useEffect(() => {
    const el = stamp.current;
    if (!el) return;
    if (reducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    gsap.set(el, { autoAlpha: 0, scale: 1.9, rotate: -14 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(el, { autoAlpha: 1, scale: 1, rotate: -6, duration: 0.45, ease: 'power4.in' });
        gsap.to(el, { scale: 1.04, duration: 0.12, delay: 0.45, yoyo: true, repeat: 1, ease: 'power1.out' });
      },
    });
    return () => st.kill();
  }, []);

  return (
    <Section id="hire" title={hire.title} pen={hire.pen} className="pt-28 md:pt-40">
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
        {hire.paths.map((p, i) => (
          <article key={p.title} className={`card reveal flex flex-col px-6 py-7 md:px-8 md:py-8 ${i % 2 ? 'alt' : ''}`}>
            <h3 className="h3 text-[1.6rem]">
              <span className="hand mr-2 text-[1.9rem] text-red">{i + 1}.</span>
              {p.title}
            </h3>
            <p className="prose mt-3 text-[1.06rem]">{p.text}</p>
            <p className="hand mb-1.5 mt-5 text-[1.35rem] text-red">{p.proofLabel}</p>
            <ul className="checks">
              {p.proofs.map((l) => (
                <li key={l.label}>
                  {'to' in l ? (
                    <a
                      className="link"
                      href={`#${l.to}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(l.to);
                      }}
                    >
                      {l.label}
                    </a>
                  ) : (
                    <a className="link" href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="relative mt-12 flex flex-col items-start gap-6 md:mt-16 md:flex-row md:items-center md:gap-10">
        <div className="reveal">
          <p className="prose m-0 max-w-[44rem] text-[1.12rem] md:text-[1.2rem]">{hire.roles}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a className="box is-red" href={asset(resumePath)} target="_blank" rel="noreferrer">
              {hire.resume}
            </a>
            <span className="note ml-2 text-[1.35rem]">{short.before}</span>
            <button ref={briefButton} type="button" className="box" onClick={() => setBrief(true)}>
              {short.open}
            </button>
          </div>
        </div>
        <span ref={stamp} className="stamp shrink-0 md:ml-auto" style={{ opacity: 0 }}>
          {hire.stamp}
        </span>
      </div>
      <Doodle name="chain" width={80} className="pop absolute bottom-[-30px] left-[45%] hidden lg:block" />
      {brief && <ShortCard onClose={closeBrief} />}
    </Section>
  );
}
