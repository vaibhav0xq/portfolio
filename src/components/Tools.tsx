import { useEffect, useRef } from 'react';
import { tools } from '@/content/site';
import { animateOnScroll } from '@/lib/motion';

/** Splits a line on backticks so tool names can be set in the typewriter face. */
function Line({ text }: { text: string }) {
  const parts = text.split('`');
  // An unpaired backtick means a typo in the content; show the line as written rather than restyle half of it.
  if (parts.length % 2 === 0) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="type whitespace-nowrap text-[0.9em] text-ink">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** What the products are built with, at the end of the builder chapter. */
export function Tools() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? animateOnScroll(root.current) : undefined), []);
  return (
    <div ref={root} className="wrap mt-16 md:mt-20">
      <h3 className="h3 reveal text-[1.55rem] md:text-[1.7rem]">{tools.title}</h3>
      <div className="mt-6 grid gap-x-14 gap-y-5 lg:grid-cols-2">
        {tools.rows.map((row) => (
          <div key={row.label} className="reveal grid gap-1 md:grid-cols-[120px_1fr] md:gap-5">
            <span className="hand text-[1.35rem] text-red">{row.label}</span>
            <p className="m-0 max-w-[36rem] text-[1.02rem] leading-relaxed text-ink-2">
              <Line text={row.text} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
