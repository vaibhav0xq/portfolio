import { useEffect, useRef, type ReactNode } from 'react';
import { animateOnScroll } from '@/lib/motion';

type HeadProps = { n: number; title: string; text: string; pen: string };

/** The top of a chapter: a circled number, a big title and one line that says what is in it. */
export function ChapterHead({ n, title, text, pen }: HeadProps) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => (root.current ? animateOnScroll(root.current) : undefined), []);
  return (
    <header ref={root} className="wrap chapter-head">
      <span className="chapter-n" aria-hidden>
        <svg viewBox="0 0 120 120">
          <path className="draw" pathLength={1} d="M34 22 C 62 2, 108 18, 112 58 C 115 96, 76 118, 44 110 C 12 101, 0 64, 18 36 C 28 20, 50 12, 72 14" fill="none" stroke="var(--color-red)" strokeWidth={4} strokeLinecap="round" />
        </svg>
        <span className="reveal">{n}</span>
      </span>
      <div>
        <h2 className="h2 reveal">{title}</h2>
        <p className="prose reveal m-0 mt-4 max-w-[50rem]">{text}</p>
      </div>
      <span className="pen reveal">{pen}</span>
    </header>
  );
}

type Props = HeadProps & { id: string; label: string; children: ReactNode };

/** One side of the work. Children place their own .wrap, because some of them run the full width. */
export function Chapter({ id, label, children, ...head }: Props) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => (body.current ? animateOnScroll(body.current) : undefined), []);
  return (
    <section id={id} className="chapter" aria-label={label}>
      <ChapterHead {...head} />
      <div ref={body}>{children}</div>
    </section>
  );
}
