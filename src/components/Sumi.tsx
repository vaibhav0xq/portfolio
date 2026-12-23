import { useEffect, useRef } from 'react';
import { startSumi } from '@/lib/sumi';
import { setSumi, useSumi } from '@/lib/sumi-store';
import { sumi as copy } from '@/content/site';
import { SumiArt } from './SumiArt';

/** A small ronin whose sword is a red pen. Decoration only, so assistive technology never hears about him. */
export function Sumi({ ready }: { ready: boolean }) {
  const on = useSumi();
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const say = useRef<HTMLSpanElement>(null);
  const scrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = root.current?.closest<HTMLElement>('.sheet');
    if (!ready || !on || !layer || !root.current || !svg.current || !say.current || !scrap.current) return;
    return startSumi({ layer, root: root.current, svg: svg.current, say: say.current, scrap: scrap.current });
  }, [ready, on]);

  if (!on) return null;
  return (
    <div aria-hidden className={ready ? '' : 'hidden'}>
      <span ref={scrap} className="sumi-scrap" />
      <div ref={root} className="sumi">
        <SumiArt ref={svg} />
        <span ref={say} className="sumi-say" />
      </div>
    </div>
  );
}

/** Sends him off or calls him back. */
export function SumiToggle({ className = '' }: { className?: string }) {
  const on = useSumi();
  return (
    <button type="button" className={`link ${className}`} onClick={() => setSumi(!on)}>
      {on ? copy.hide : copy.show}
    </button>
  );
}
