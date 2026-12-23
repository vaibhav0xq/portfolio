import { useEffect, useRef, useState, type FormEvent } from 'react';
import { tryKyro as copy } from '@/content/site';
import { tellSumi } from '@/lib/sumi-store';
import { scrollIntoReach } from '@/lib/scroll-store';
import { Section } from './Section';

type Finding = { code: string; message: string };
type Decision = {
  wallet: string;
  useCase: string;
  decision: 'allow' | 'caution' | 'block';
  score: number | null;
  recommendedLimit: { amountUsdc: number | null } | null;
  reasons: Finding[];
};
type Problem = keyof typeof copy.errors;
type State = { kind: 'idle' } | { kind: 'busy' } | { kind: 'done'; data: Decision } | { kind: 'error'; problem: Problem };

const WALLET = /^0x[0-9a-fA-F]{40}$/;
const TIMEOUT = 15_000;

async function check(wallet: string, useCase: string, signal: AbortSignal): Promise<State> {
  const res = await fetch(`/kyro/decision/${wallet}?useCase=${useCase}`, { signal });
  if (res.status === 429) return { kind: 'error', problem: 'limited' };
  if (res.status === 404 && res.headers.get('content-type')?.includes('json')) return { kind: 'error', problem: 'missing' };
  if (!res.ok) return { kind: 'error', problem: 'failed' };
  const body = await res.json();
  if (!body?.ok || !['allow', 'caution', 'block'].includes(body.data?.decision)) return { kind: 'error', problem: 'failed' };
  return { kind: 'done', data: body.data };
}

/** A real Kyro check. Nothing is requested until the visitor asks for a verdict. */
export function TryKyro() {
  const [wallet, setWallet] = useState('');
  const [useCase, setUseCase] = useState(copy.useCases[0]);
  const [state, setState] = useState<State>({ kind: 'idle' });
  const running = useRef<AbortController | null>(null);

  const slip = useRef<HTMLDivElement>(null);

  useEffect(() => () => running.current?.abort(), []);

  // On a phone the slip sits below the form, so bring it up when there is something to read.
  useEffect(() => {
    if (state.kind !== 'idle' && slip.current) scrollIntoReach(slip.current);
  }, [state.kind]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    tellSumi(null);
    const address = wallet.trim();
    if (!WALLET.test(address)) {
      setState({ kind: 'error', problem: 'invalid' });
      return;
    }
    running.current?.abort();
    const ctrl = new AbortController();
    running.current = ctrl;
    const timer = window.setTimeout(() => ctrl.abort(), TIMEOUT);
    setState({ kind: 'busy' });
    const next = await check(address, useCase, ctrl.signal).catch((): State => ({ kind: 'error', problem: 'failed' }));
    window.clearTimeout(timer);
    // A newer check has taken over, so this answer is no longer wanted.
    if (running.current !== ctrl) return;
    setState(next);
    if (next.kind === 'done') tellSumi(next.data.decision);
  };

  const busy = state.kind === 'busy';

  return (
    <Section id="try" idx={copy.idx} title={copy.title} pen={copy.pen} className="pt-24 md:pt-32">
      <div className="grid gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
        <form className="reveal" onSubmit={submit} noValidate>
          <p className="prose m-0 max-w-[36rem]">{copy.text}</p>
          <label htmlFor="kyro-wallet" className="type mb-2 mt-8 block text-ink-2">
            {copy.label}
          </label>
          <input
            id="kyro-wallet"
            className="field"
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
            placeholder={copy.placeholder}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-invalid={state.kind === 'error' && state.problem === 'invalid'}
          />
          <button type="button" className="link type mt-2.5 text-left text-[0.88rem] text-ink-2" onClick={() => setWallet(copy.sampleWallet)}>
            {copy.sample}
          </button>
          <div className="mt-6" role="group" aria-label={copy.useCaseLabel}>
            <span className="type mb-2 block text-ink-2">{copy.useCaseLabel}</span>
            <div className="flex flex-wrap gap-2">
              {copy.useCases.map((u) => (
                <button key={u} type="button" className="pick" aria-pressed={u === useCase} onClick={() => setUseCase(u)}>
                  {u}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="box is-red mt-8" disabled={busy}>
            {busy ? copy.busy : copy.submit}
          </button>
        </form>

        <div className="reveal">
          <div ref={slip} className="slip" aria-live="polite" aria-busy={busy}>
            <span className="tape tc" />
            <Slip state={state} />
          </div>
          <p className="type mt-6 text-[0.85rem] text-ink-2">
            {copy.advisory}{' '}
            <a className="link" href={copy.fullHref} target="_blank" rel="noreferrer">
              {copy.full}
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}

function Slip({ state }: { state: State }) {
  if (state.kind === 'busy') return <p className="note m-0">{copy.busy}...</p>;
  if (state.kind === 'error') return <p className="note m-0 max-w-[22rem]">{copy.errors[state.problem]}</p>;
  if (state.kind === 'idle') {
    return (
      <>
        <p className="note m-0">{copy.emptyNote}</p>
        <p className="prose mt-4 text-[1.02rem]">{copy.empty}</p>
      </>
    );
  }
  const d = state.data;
  const limit = d.recommendedLimit?.amountUsdc;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className={`stamp is-${d.decision}`}>{d.decision}</span>
        <span className="type text-[0.85rem] text-ink-2">
          {d.wallet.slice(0, 6)}...{d.wallet.slice(-4)}, {d.useCase}
        </span>
      </div>
      <dl className="type m-0 mt-6 grid grid-cols-2 gap-4 border-y border-dashed border-ink/20 py-3.5">
        <div>
          <dt className="text-[0.82rem] text-ink-2">{copy.limit}</dt>
          <dd className="m-0">{limit == null ? 'none' : `${limit.toLocaleString('en-US')} USDC`}</dd>
        </div>
        <div>
          <dt className="text-[0.82rem] text-ink-2">{copy.score}</dt>
          <dd className="m-0">{d.score == null ? 'not scored' : `${d.score} / 100`}</dd>
        </div>
      </dl>
      <p className="hand mb-2 mt-5 text-[1.35rem] text-red">{copy.reasons}</p>
      {d.reasons.length ? (
        <ul className="m-0 grid list-none gap-3 p-0">
          {d.reasons.map((r) => (
            <li key={r.code}>
              <span className="type block break-words text-[0.8rem] text-ink">{r.code}</span>
              <span className="text-[0.95rem] leading-snug text-ink-2">{r.message}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 text-ink-2">{copy.noReasons}</p>
      )}
    </>
  );
}
