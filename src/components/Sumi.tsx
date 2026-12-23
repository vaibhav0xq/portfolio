import { useEffect, useRef } from 'react';
import { startSumi } from '@/lib/sumi';
import { setSumi, useSumi } from '@/lib/sumi-store';
import { sumi as copy } from '@/content/site';

const INK = 'var(--color-ink)';
const RED = 'var(--color-red)';
const CARD = 'var(--color-card)';
const SKIN = '#dda577';
const ROBE = '#35405a';
const line = { stroke: INK, strokeWidth: 2.8, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Arms and legs: a coloured stroke over a wider ink one, which gives them an outline. */
function Limb({ d, color, w }: { d: string; color: string; w: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 5.4} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
}

function Eye({ x }: { x: number }) {
  return (
    <>
      <ellipse cx={x} cy={57} rx={4.9} ry={6.8} fill={INK} />
      <circle cx={x + 1.6} cy={54.2} r={2.1} fill="#fff" />
    </>
  );
}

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
        <svg ref={svg} viewBox="0 0 120 125" overflow="visible">
          <g data-b="legL">
            <Limb d="M52 102 L49 117" color="#f3e6cf" w={8} />
            <path d="M40 124 C40 118.5 45 116.5 54 118 L54 124 Z" fill="#8a5a34" {...line} />
          </g>
          <g data-b="legR">
            <Limb d="M68 102 L70 117" color="#f3e6cf" w={8} />
            <path d="M66 124 L66 118 C74 116.5 81 118.5 81 124 Z" fill="#8a5a34" {...line} />
          </g>

          <g data-b="body">
            <g data-b="person">
              <g data-b="pen">
                <rect x={54} y={18} width={12} height={104} rx={3} fill={RED} {...line} />
                <rect x={54} y={18} width={12} height={15} rx={3} fill={CARD} {...line} />
                <path d="M66 38 L71 40 L71 58" fill="none" {...line} />
                <path d="M54 122 L66 122 L60 139 Z" fill="#f0d3a0" {...line} />
                <path d="M58 133.4 L62 133.4 L60 139 Z" fill={INK} />
              </g>
              <path data-b="tail" d="M46 77 C31 73 22 81 6 75 C8 85 15 89 21 88 C15 92 9 93 4 92 C13 103 35 98 48 86 Z" fill={RED} {...line} />
              <g data-b="armL">
                <Limb d="M43 86 C38 91 37 96 39 100" color={ROBE} w={10} />
                <circle cx={40} cy={103} r={4.8} fill={SKIN} {...line} />
              </g>
              <path d="M38 109 C36 88 44 74 60 74 C76 74 84 88 82 109 C70 114 50 114 38 109 Z" fill={ROBE} {...line} />
              <path d="M51 76 L60 92 L70 76 Z" fill={CARD} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
              <path d="M39 95 C50 100 70 100 81 95 L82 102 C70 107 50 107 38 102 Z" fill={CARD} stroke={INK} strokeWidth={2.4} />
              <g data-b="armR">
                <Limb d="M77 86 C83 90 86 95 86 99" color={ROBE} w={10} />
                <circle cx={87} cy={103} r={4.8} fill={SKIN} {...line} />
              </g>

              <path d="M33 48 C33 32 87 32 87 48 C87 66 75 75 60 75 C45 75 33 66 33 48 Z" fill={SKIN} {...line} />
              <path d="M32 52 C31 42 34 36 42 34 L78 34 C86 36 89 42 88 52 C84 50 82 46 80 43 C74 47 66 46 62 42 C56 47 47 47 41 43 C39 47 36 50 32 52 Z" fill="#2a2420" {...line} />
              <g data-b="pupils">
                <g data-b="eyes">
                  <Eye x={49} />
                  <Eye x={72} />
                </g>
                <path data-b="smile" d="M55.5 66.4 C58 69.4 63 69.4 65.5 66.4" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
                <ellipse data-b="gasp" cx={60.5} cy={67.6} rx={3} ry={3.6} fill="#7c2a22" stroke={INK} strokeWidth={1.8} style={{ display: 'none' }} />
              </g>
              <g fill="#e0705a" opacity={0.5}>
                <ellipse cx={41} cy={64} rx={4} ry={2.4} />
                <ellipse cx={80} cy={64} rx={4} ry={2.4} />
              </g>
              <path d="M42 72 C50 82 72 82 79 72 C83 76 83 82 78 85 C68 91 52 91 43 85 C38 82 38 76 42 72 Z" fill={RED} {...line} />
            </g>

            <g data-b="hat">
              <path d="M8 43 C26 30 42 8 60 8 C78 8 94 30 112 43 C98 52 22 52 8 43 Z" fill="#e6bd6c" {...line} />
              <path d="M60 9 C52 22 44 34 36 48 M60 9 C68 22 76 34 84 48 M60 9 L60 49 M28 30 C46 36 74 36 92 30 M42 17 C52 21 68 21 78 17" fill="none" stroke="#a9793a" strokeWidth={1.8} strokeLinecap="round" />
              <path d="M8 43 C22 52 98 52 112 43" fill="none" {...line} />
            </g>
          <g data-b="sign" className="sumi-sign" transform="translate(98 88)">
            <path className="s-pole" d="M0 5 L24 -40" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
            <g className="s-allow" transform="translate(23 2)">
              <circle cx={7} cy={-60} r={19} fill={CARD} stroke="#2f6b45" strokeWidth={4} />
              <path d="M-2.5 -60 L4.5 -52 L17 -69" fill="none" stroke="#2f6b45" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="s-caution" transform="translate(23 2)">
              <path d="M7 -83 L29 -45 L-15 -45 Z" fill={CARD} stroke="#96610a" strokeWidth={4} strokeLinejoin="round" />
              <path d="M7 -70 L7 -59 M7 -52.5 L7 -52" stroke="#96610a" strokeWidth={5} strokeLinecap="round" />
            </g>
            <g className="s-block" transform="translate(23 2)">
              <circle cx={7} cy={-60} r={19} fill={RED} stroke={CARD} strokeWidth={3} />
              <path d="M-4 -60 L18 -60" stroke={CARD} strokeWidth={7} strokeLinecap="round" />
            </g>
            <g className="s-mail" strokeLinejoin="round">
              <path d="M-10 -14 L22 -18 L24 5 L-8 9 Z" fill={CARD} stroke={INK} strokeWidth={2.8} />
              <path d="M-10 -14 L8 -2 L22 -18" fill="none" stroke={RED} strokeWidth={2.8} />
            </g>
          </g>
          </g>

          {/* His paper umbrella, for coming down gently. */}
          <g data-b="umbrella" style={{ display: 'none' }}>
            <path d="M90 74 L66 -60" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d="M90 74 L66 -60" stroke="#8a5a34" strokeWidth={2.4} strokeLinecap="round" />
            <path d="M-6 -22 C6 -46 38 -62 64 -64 C92 -66 124 -56 142 -36 C128 -34 118 -32 108 -26 C96 -32 82 -32 70 -24 C56 -32 42 -30 32 -21 C20 -28 8 -26 -6 -22 Z" fill={RED} {...line} />
            <path d="M64 -64 C48 -54 36 -38 32 -21 M64 -64 C66 -50 69 -38 70 -24 M64 -64 C84 -56 100 -42 108 -26" fill="none" stroke={INK} strokeWidth={1.8} />
            <path d="M22 -44 C48 -52 94 -54 118 -46" fill="none" stroke={CARD} strokeWidth={4} strokeLinecap="round" />
          </g>
          <path data-b="arc" d="M58 8 C116 -6 164 40 150 100 C146 58 116 22 58 8 Z" fill={RED} style={{ opacity: 0 }} />
          <g className="sumi-zzz" fill={RED} fontFamily="var(--font-hand)" fontWeight={600}>
            <text x={96} y={24} fontSize={24}>z</text>
            <text x={110} y={6} fontSize={30}>z</text>
            <text x={126} y={-16} fontSize={38}>z</text>
          </g>
        </svg>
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
