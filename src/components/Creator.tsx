import { useCallback, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { asset } from '@/content/profile';
import { chapters, creator } from '@/content/site';
import { scrollToId } from '@/lib/scroll-store';
import { Chapter } from './Chapter';
import { Doodle } from './Doodle';
import { Img } from './Img';
import { Lightbox } from './Lightbox';

const tilts = [-1.3, 1.1, -0.9];

type Video = (typeof creator.videos)[number];

/** Videos that play in place, then the three kinds of writing. */
export function Creator() {
  const [playing, setPlaying] = useState<Video | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const play = (v: Video) => (e: MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    setPlaying(v);
  };
  const stop = useCallback(() => {
    setPlaying(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  return (
    <Chapter id="creator" {...chapters.creator}>
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <h3 className="h3 reveal text-[1.55rem] md:text-[1.7rem]">{creator.videosTitle}</h3>
          <span className="note reveal text-[1.35rem]">{creator.videosPen}</span>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-7 lg:gap-10">
          {creator.videos.map((v, i) => (
            <div key={v.id} className="reveal">
              <button type="button" className="print tilt video-print" style={{ '--tilt': `${tilts[i]}deg` } as CSSProperties} onClick={play(v)} aria-label={`${creator.watch}: ${v.title}, ${v.length}`}>
                <span className="tape tl" />
                <span className="tape tr" />
                <Img src={asset(v.image)} alt="" width={1200} height={675} loading="lazy" decoding="async" />
                <span className="play" aria-hidden>
                  <svg viewBox="0 0 10 12">
                    <path d="M1 1 L9 6 L1 11 Z" fill="currentColor" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cap">
                  {v.cap} <span>{v.length}</span>
                </span>
              </button>
              <p className="m-0 mt-5 max-w-[34rem] text-[1.05rem] leading-snug text-ink-2">{v.title}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
          {creator.writing.map((w, i) => (
            <article key={w.title} className={`card reveal flex flex-col items-start px-6 py-6 md:px-7 ${i % 2 ? 'alt' : ''}`}>
              <Doodle name={w.doodle} width={54} />
              <h3 className="h3 m-0 mt-3 text-[1.45rem]">{w.title}</h3>
              <p className="m-0 mt-2 text-[1.02rem] leading-relaxed text-ink-2">{w.text}</p>
              {w.link &&
                ('to' in w.link ? (
                  <a
                    className="link type mt-4"
                    href={`#${w.link.to}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (w.link && 'to' in w.link) scrollToId(w.link.to);
                    }}
                  >
                    {w.link.label}
                  </a>
                ) : (
                  <a className="link type mt-4" href={w.link.href} target="_blank" rel="noreferrer">
                    {w.link.label}
                  </a>
                ))}
            </article>
          ))}
        </div>
      </div>

      {playing && (
        <Lightbox video={playing.id} caption={playing.title} date={playing.length} videoLabel={creator.onYouTube} closeLabel={creator.close} onClose={stop} />
      )}
    </Chapter>
  );
}
