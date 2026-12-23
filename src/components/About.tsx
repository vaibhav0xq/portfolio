import { about } from '@/content/site';
import { Doodle } from './Doodle';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title={about.title} pen={about.pen} className="pt-28 md:pt-40">
      <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
        <div className="relative">
          {about.text.map((t, i) => (
            <p key={i} className={`prose reveal max-w-[38rem] text-[1.15rem] md:text-[1.25rem] ${i ? 'mt-5' : ''}`}>
              {t}
            </p>
          ))}
          <Doodle name="coffee" width={58} className="pop mt-6 hidden md:block" />
        </div>
        <dl className="card alt reveal m-0 grid content-start gap-4 px-6 py-6 md:px-7 md:py-7">
          {about.facts.map((f) => (
            <div key={f.k} className="grid grid-cols-[120px_1fr] gap-4 border-b border-dashed border-ink/20 pb-3.5 last:border-0 last:pb-0">
              <dt className="type text-pencil">{f.k}</dt>
              <dd className="m-0 text-[1.02rem] leading-snug text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
