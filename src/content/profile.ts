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
      'Check a wallet before you pay it. Kyro reads its history on Arc and five other EVM chains, then answers allow, caution or block with the reasons and a suggested USDC limit.',
      'It has a public API, a TypeScript SDK on npm, docs and a console with plans paid in USDC. Agents can pay per check over x402.',
    ],
    hard: { label: 'the hard part', text: 'A wallet with no history is not a bad wallet. Missing or old data gives caution and only real risk signals can block.' },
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
    status: 'Live on Monad testnet',
    chain: 'Monad',
    period: 'Sep 2026 to Present',
    image: 'projects/turnstile.webp',
    imageAlt: 'Turnstile city entrance with the Neon Night at Metropolis venue',
    imageSize: [1920, 1080],
    what: [
      'Buy a ticket with a passkey, then use the same passkey at the door. No seed phrase and no wallet app.',
      'Behind it are Solidity contracts on Monad testnet with 62 tests, a relayer that pays the gas, an Envio indexer and a 3D venue where you pick your seat. Built for Monad Metropolis.',
    ],
    hard: { label: 'the hard part', text: 'One passkey does three jobs: it owns the account, signs the rotating door code and encrypts a private passport. Each job got its own key so they never mix.' },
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
      'Paste a Solana wallet and get a brokerage statement for its tokenized stocks, with positions, tax lots and profit or loss. It exports to CSV and PDF.',
      'A wallet can sign the statement on Solana and a separate Rust program verifies it. Built for the Stocklana hackathon.',
    ],
    hard: { label: 'the hard part', text: 'Some tokens arrive with no known cost. Clearbook labels them and keeps them out of the totals instead of guessing a number.' },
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
      'Is this token the real Coinbase stock and is the price fair? LumenMarc checks the token against the list Coinbase publishes, then compares live pool prices on Base with the Chainlink reference.',
      'There is a public JSON API with 24 hours of history. Built for the Base Build Builder Quest.',
    ],
    hard: { label: 'the hard part', text: 'These tokens trade all day but the US stock market closes. So every reading shows how old the reference price is and if the market is open.' },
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
      'Check the recipient, send, then change your mind for 600 seconds. Three Solidity contracts on GIWA Sepolia hold the transfer until that window ends.',
      'The console shows the recipient verdict, your guarded sends and an activity ledger read from chain events.',
    ],
    hard: { label: 'why I built it', text: 'Most wallets treat the address as the last thing you type. Suho checks it before you sign.' },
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
