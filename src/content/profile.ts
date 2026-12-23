// The facts behind the site. They mirror career/resume/Vaibhav_Gangani_Resume.html; the wording
// on the site is its own (see site.ts) but the facts must stay equal.

export const identity = {
  name: 'Vaibhav Gangani',
  education: 'Diploma in Computer Engineering',
  educationPeriod: '2021 to 2024',
  company: 'Talus Labs, Inc.',
  email: 'hello@vaibhav0xq.com',
  github: 'https://github.com/vaibhav0xq',
  linkedin: 'https://www.linkedin.com/in/vaibhav0xq',
  x: 'https://x.com/vaibhav_0xq',
  handle: 'vaibhav_0xq',
};

export type Product = {
  index: string;
  name: string;
  tagline: string;
  status: string;
  chain: string;
  period: string;
  image?: string;
  imageAlt?: string;
  /** Pixel size of the screenshot, so the print keeps its shape before the file arrives. */
  imageSize?: [number, number];
  /** What it is and what it runs on, in plain words. */
  what: string[];
  /** The one decision worth talking about. */
  hard: { label: string; text: string };
  stack: string;
  /** A demo on YouTube. The player loads only after a click. */
  video?: { id: string; title: string; length: string };
  links: { label: string; href: string }[];
};

export const products: Product[] = [
  {
    index: '01',
    name: 'Kyro',
    tagline: 'Wallet intelligence layer for pre-transaction checks on Arc',
    status: 'Live on Arc mainnet',
    chain: 'Arc',
    period: 'May 2026 to Present',
    image: 'projects/kyro.webp',
    imageAlt: 'Kyro counterparty check page',
    imageSize: [1920, 1080],
    what: [
      'Check any wallet before you pay it. Kyro reads its history on Arc and five other EVM chains, then answers allow, caution or block, with reasons and suggested USDC limit.',
      'Comes with public API, TypeScript SDK on npm, docs and console with plans paid in USDC. Agents can pay per check over x402.',
    ],
    hard: { label: 'hard part', text: 'No history does not make wallets bad. Missing or old data gives caution. Only real risk signals can block.' },
    stack: 'Next.js, TypeScript, Supabase Postgres, viem, OpenAPI',
    video: { id: 'Sz9Zop2ooPs', title: 'Kyro product demo', length: '4:00' },
    links: [
      { label: 'thekyro.co', href: 'https://www.thekyro.co' },
      { label: 'Check page', href: 'https://www.thekyro.co/check' },
      { label: 'GitHub', href: 'https://github.com/vaibhav0xq/kyro-public' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@kyrodev/sdk' },
    ],
  },
  {
    index: '02',
    name: 'Turnstile',
    tagline: 'Identity bound tickets and access on Monad',
    status: 'Live demo',
    chain: 'Monad',
    period: 'Sep 2026 to Present',
    image: 'projects/turnstile.webp',
    imageAlt: 'Turnstile city entrance with the Neon Night at Metropolis venue',
    imageSize: [1920, 1080],
    what: [
      'Buy tickets with your passkey, then get in with it too. No seed phrase, no wallet app.',
      'Built on Monad testnet for Monad Metropolis: Solidity contracts with 62 tests, relayer that paid gas for users, Envio indexer and 3D venue where you pick your seat. Live demo now runs in your browser.',
    ],
    hard: { label: 'hard part', text: 'One passkey does three jobs: owns your account, signs rotating door codes and encrypts your private passport. Each job got its own key so they never mix.' },
    stack: 'Solidity, Foundry, TypeScript, Hono, Envio, React Three Fiber',
    video: { id: '-3w3MaVMfJI', title: 'Turnstile demo', length: '1:44' },
    links: [
      { label: 'turnstile.work', href: 'https://turnstile.work' },
      { label: 'GitHub', href: 'https://github.com/vaibhav0xq/turnstile' },
    ],
  },
  {
    index: '03',
    name: 'Clearbook',
    tagline: 'Brokerage statements for tokenized stocks on Solana',
    status: 'Live on Solana',
    chain: 'Solana',
    period: 'Sep 2026',
    image: 'projects/clearbook.webp',
    imageAlt: 'Clearbook ledger of a public Solana wallet with positions and tax lots',
    imageSize: [1600, 900],
    what: [
      'Paste any Solana wallet and get brokerage statements for its tokenized stocks, with positions, tax lots and profit or loss. Exports to CSV and PDF.',
      'Wallets can sign statements on Solana and my Rust verifier checks them. Built for Stocklana hackathon.',
      'First version ran on Express and Postgres. Now whole ledger runs in your browser.',
    ],
    hard: { label: 'hard part', text: 'Some tokens arrive with no known cost. Clearbook labels them and keeps them out of totals instead of guessing.' },
    stack: 'React, Vite, Express, Postgres, Drizzle, Rust',
    video: { id: 'ifhFq605rsQ', title: 'Clearbook product demo', length: '2:53' },
    links: [
      { label: 'clearbook.bond', href: 'https://clearbook.bond' },
      { label: 'GitHub', href: 'https://github.com/vaibhav0xq/clearbook' },
    ],
  },
  {
    index: '04',
    name: 'LumenMarc',
    tagline: 'Fair value and integrity checks for Coinbase Tokenized Stocks on Base',
    status: 'Live on Base',
    chain: 'Base',
    period: 'Sep 2026',
    image: 'projects/lumenmarc.webp',
    imageAlt: 'LumenMarc live reading gauge',
    imageSize: [1920, 1080],
    what: [
      'Is this token really from Coinbase? Is its price fair? LumenMarc checks tokens against Coinbase published list, then compares live pool prices on Base with Chainlink.',
      'Public JSON API with 24 hours of history. Built for Base Build Builder Quest.',
    ],
    hard: { label: 'hard part', text: 'Tokens trade all day but US stock markets close. So every reading shows how old its reference price is and if markets are open.' },
    stack: 'React 19, Vite, Express, viem, Drizzle, Postgres',
    links: [
      { label: 'lumenmarc.netlify.app', href: 'https://lumenmarc.netlify.app' },
      { label: 'GitHub', href: 'https://github.com/vaibhav0xq/lumenmarc' },
    ],
  },
  {
    index: '05',
    name: 'Suho',
    tagline: 'Recipient checks and guarded sends on GIWA Sepolia',
    status: 'Live on GIWA Sepolia',
    chain: 'GIWA',
    period: 'Jul 2026',
    image: 'projects/suho.webp',
    imageAlt: 'Suho recipient assay page',
    imageSize: [1920, 1080],
    what: [
      'Check who you are paying, send, then change your mind for 600 seconds. Three Solidity contracts on GIWA Sepolia hold funds until that window ends.',
      'Its console shows recipient verdicts, your guarded sends and activity read from chain events.',
    ],
    hard: { label: 'why I built it', text: 'Most wallets let you paste any address and send. Suho checks it before you sign.' },
    stack: 'Solidity, Hardhat, Next.js, viem, Tailwind CSS',
    links: [
      { label: 'thesuho.xyz', href: 'https://www.thesuho.xyz' },
      { label: 'GitHub', href: 'https://github.com/vaibhav0xq/suho-on-giwa' },
    ],
  },
];

export const earlierBuilds = [
  { name: 'Receipts Network', what: 'proof pages on Shelby' },
  { name: 'Vyom', what: 'time locked capsules on Sui' },
];

export const resumePath = 'Vaibhav_Gangani_Resume.pdf';

export function asset(path: string) {
  return import.meta.env.BASE_URL + path;
}
