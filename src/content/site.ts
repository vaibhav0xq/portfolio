// Site prose. Facts come from profile.ts; this file only decides how they are said.

import type { DoodleName } from '@/components/Doodle';

export const sections = [
  { id: 'projects', label: 'projects' },
  { id: 'try', label: 'try kyro' },
  { id: 'work', label: 'work' },
  { id: 'about', label: 'about' },
  { id: 'hire', label: 'hire me' },
  { id: 'contact', label: 'contact' },
];

export const loader = {
  status: 'loading',
  ready: 'ready',
};

export const hero = {
  status: 'remote · open to work',
  titleLines: ['Community', 'moderator,'],
  titleEm: 'now',
  titleB: 'building',
  titleMark: 'web3 products.',
  lede: {
    before: 'I spent a year as the Discord moderator at ',
    org: 'Talus Labs, Inc.',
    after:
      ' helping members and keeping scams out. Since March 2026 I have been building my own products, from Solidity contracts to the frontend. Kyro, my main one, is live on Arc mainnet and you can try it on this page.',
  },
  primary: 'see the projects',
  secondary: 'say hello',
  note: 'a year of moderation, then five products of my own',
  scroll: 'scroll',
  now: 'currently: building Kyro on Arc',
  // The three taped prints beside the title. Not product screenshots (those are in Projects) but
  // three pages from the notebook: a real code excerpt, a system sketch and a member's words.
  prints: [
    {
      key: 'code',
      kind: 'code',
      caption: 'a guarded send, in Solidity',
      date: 'jul 2026',
      // Verbatim from GuardedSend.sol in vaibhav0xq/suho-on-giwa (sendGuarded), two long lines wrapped.
      lines: [
        'id = _sends.length;',
        'uint64 releaseAt =',
        '    uint64(block.timestamp) + recallWindow;',
        '_sends.push(',
        '    PendingSend({',
        '        sender: msg.sender,',
        '        recipient: recipient,',
        '        amount: msg.value,',
        '        releaseAt: releaseAt,',
        '        claimed: false,',
        '        cancelled: false',
        '    })',
        ');',
        '_pendingBySender[msg.sender].push(id);',
        '',
        'emit Sent(id, msg.sender, recipient,',
        '    msg.value, releaseAt);',
      ],
      mark: { line: 2, start: 30, length: 12 },
      note: '600 s to cancel',
    },
    {
      key: 'sketch',
      kind: 'sketch',
      caption: 'how Kyro fits together',
      date: 'may 2026',
      labels: {
        sources: 'arc + 5 evm chains',
        attest: 'attestations',
        indexer: 'indexer',
        api: 'decision api',
        verdict: ['allow,', 'caution', 'or block'],
        outs: ['check page', 'sdk on npm', 'receipts'],
      },
    },
    {
      key: 'note',
      kind: 'note',
      caption: 'a member, on X',
      date: 'dec 12, 2025',
      quote:
        'these guys are always on the front line taking the heat and answering every single question! you guys are the best',
      who: '@juicybitnina',
      about: 'about the Talus mods',
    },
  ] satisfies HeroPrint[],
};

type PrintBase = { key: string; caption: string; date: string };

export type HeroPrint =
  | (PrintBase & { kind: 'code'; lines: string[]; mark: { line: number; start: number; length: number }; note: string })
  | (PrintBase & {
      kind: 'sketch';
      labels: { sources: string; attest: string; indexer: string; api: string; verdict: string[]; outs: string[] };
    })
  | (PrintBase & { kind: 'note'; quote: string; who: string; about: string });

type WorkRow = {
  when: string;
  where: string;
  role: string;
  org: string;
  points: string[];
  doodle: DoodleName;
  tag: string;
};

export const work = {
  idx: '03 / experience',
  title: 'Work',
  pen: 'three roles so far',
  rows: [
    {
      when: 'may 2026 to now',
      where: 'independent, remote',
      role: 'Founder and Developer',
      org: 'Kyro, wallet checks on Arc',
      points: [
        'Kyro checks whether a wallet can be trusted before money moves. I built it alone, from the indexer that reads Arc and five other EVM chains to the public check page.',
        'It went live on Arc on mainnet launch day, September 16, 2026, with a decision API, receipts, batch screening and a TypeScript SDK on npm.',
        'In December 2026 I shipped Kyro Console with plans paid in USDC on Arc, then paid checks for agents over x402. I also maintain the OpenAPI contract, the docs site and the agent payment gate I first built for ETHOnline 2026.',
      ],
      doodle: 'tools',
      tag: 'indexer, API, SDK and frontend',
    },
    {
      when: 'nov 2026 to now',
      where: 'community, remote',
      role: 'Arc India Chapter Contributor',
      org: 'Arc House community',
      points: [
        'Chapter contributor for Arc India. I help coordinate community activations with the chapter leads.',
        'After office hours and member hangouts I write recaps for Arc House and X, so people who missed a session can still follow the updates and the builder demos.',
      ],
      doodle: 'bubble',
      tag: 'sessions, recaps and builders',
    },
    {
      when: 'jul 2025 to jul 2026',
      where: 'one year, remote',
      role: 'Discord Moderator',
      org: 'Talus Labs, Inc.',
      points: [
        'I joined as a volunteer in December 2024, helping members in the server and on the hub. Seven months later that became the paid moderator role.',
        'Most of my time went to the help channels: wallets that would not connect, missing roles and account problems. I answered in public, so the next person with the same issue could find the fix.',
        'I flagged impersonators, scam links and spam early and escalated the serious cases to the team.',
        'I wrote the announcements for workshops and community takeover days, one of them with five hosts in a day.',
      ],
      doodle: 'megaphone',
      tag: 'support, safety and events',
    },
  ] satisfies WorkRow[],
  // Screenshots from the Talus server and X. Each opens full size. Handles of other members are
  // visible in some, which he approved.
  board: {
    title: 'From the Talus server',
    pen: 'a few posts from that year',
    lede: 'Announcements I wrote, a fix that got people connected and a shout out from the community. Open one to read it.',
    open: 'open full size',
    close: 'close',
    items: [
      {
        key: 'wallet-fix',
        src: 'community/wallet-fix.png',
        alt: 'Discord post by Vaibhav with numbered steps to connect a Solana wallet on the Talus hub. A member replies: thank you Vaibhav bro, now connected.',
        cap: 'a wallet fix that worked',
        date: 'sep 2025',
        w: 717,
        h: 799,
      },
      {
        key: 'shoutout',
        src: 'community/shoutout.png',
        alt: 'Post on X by juicybitnina thanking the Talus moderators Mubbyz042, Yushatotz and vaibhav_0xq for answering every question.',
        cap: 'a shout out on X',
        date: 'dec 2025',
        w: 600,
        h: 298,
      },
      {
        key: 'takeover',
        src: 'community/takeover.png',
        alt: 'Discord announcement by Vaibhav: community takeover live again, with four hosts and their workshop times on the Talus stage.',
        cap: 'my takeover announcement',
        date: 'nov 2025',
        w: 734,
        h: 418,
      },
      {
        key: 'workshop',
        src: 'community/workshop.png',
        alt: 'Discord announcement by Vaibhav for a Talus workshop on why an X account is not ranking on Kaito, with date, venue, host and a registration link.',
        cap: 'a workshop announcement',
        date: 'oct 2025',
        w: 1347,
        h: 369,
      },
      {
        key: 'lineup',
        src: 'community/lineup.png',
        alt: 'Discord message by Vaibhav listing the day\'s community takeover lineup: five hosts with their sessions and times.',
        cap: 'the lineup for a takeover day',
        date: 'nov 2025',
        w: 900,
        h: 290,
      },
    ],
  },
};

export const projects = {
  idx: '01 / projects',
  title: 'Projects',
  pen: 'five live, three with a demo video',
  hint: 'scroll to move along the shelf',
  open: 'open',
  noImage: 'no screenshot yet',
  watch: 'watch the demo',
  close: 'close',
  earlierTitle: 'Earlier builds',
  earlierText: 'Two smaller products from before Kyro. Both public on GitHub.',
};

// The live Kyro check. The verdict, the reasons and the limit come from the API as they are; this
// is only the text around them.
export const tryKyro = {
  idx: '02 / try it',
  title: 'Try Kyro here',
  pen: 'a real check, not a mockup',
  text: 'Paste a wallet and pick what you are about to do. This calls the same public API that apps and agents use before they send money.',
  label: 'wallet address',
  placeholder: '0x...',
  useCaseLabel: 'use case',
  useCases: ['payment', 'escrow', 'lending', 'marketplace'],
  submit: 'check wallet',
  busy: 'checking',
  sample: 'no wallet at hand? use the docs example',
  sampleWallet: '0x1234567890abcdef1234567890abcdef12345678',
  emptyNote: 'the verdict lands here',
  empty: 'You get allow, caution or block, with the reasons behind it. A wallet with little history gets caution, because missing evidence is not proof of risk.',
  limit: 'suggested limit',
  score: 'identity score',
  reasons: 'why',
  noReasons: 'No findings against this wallet.',
  advisory: 'Advisory only. Kyro never holds funds and never asks for a signature here.',
  full: 'open the full check page',
  fullHref: 'https://www.thekyro.co/check',
  errors: {
    invalid: 'That does not look like a wallet address. It should be 0x and 40 characters after it.',
    limited: 'Too many checks in the last minute. Wait a little and try again.',
    missing: 'Kyro has no record for this wallet yet.',
    failed: 'The check did not go through. Try again or use the full check page.',
  },
};

export const about = {
  idx: '04 / about',
  title: 'About',
  pen: 'the short version',
  text: [
    'I am Vaibhav, a solo developer from India. I came into web3 through communities, first as a volunteer and then as a paid Discord moderator.',
    'Then I began building the products I kept wishing existed. I also make the demo videos for them, write guides and post recaps of Arc India sessions.',
  ],
  facts: [
    { k: 'based in', v: 'India, UTC+5:30, remote' },
    { k: 'languages', v: 'English, Hindi, Gujarati and basic Japanese' },
    { k: 'education', v: 'Diploma, Computer Engineering, 2021 to 2024' },
    { k: 'building since', v: 'March 2026' },
    { k: 'chains so far', v: 'Arc, Base, GIWA, Monad, Sui, Solana' },
  ],
  useTitle: 'what I work with',
  // Tool names sit between backticks and are set in the typewriter face. The products are
  // the proof of where each one was used.
  use: [
    { label: 'contracts', text: '`Solidity` with `Foundry` and `Hardhat`, `ERC-2771` relays so users pay no gas, `EIP-712` signatures and some `Sui Move`.' },
    { label: 'chain data', text: '`viem`, `Envio HyperIndex`, `Chainlink feeds` and my own indexers: one for Kyro across six chains, one in `Rust` for Clearbook.' },
    { label: 'backend', text: '`Node.js`, `Hono`, `Express`, `Postgres` through `Supabase` or `Drizzle`, `OpenAPI` and `x402` payments.' },
    { label: 'frontend', text: '`TypeScript`, `React`, `Next.js`, `Vite` and `Tailwind CSS`. `Three.js` for the seat picker in Turnstile and the prints on this page.' },
    { label: 'community', text: '`Dyno`, `MEE6`, `Carl-bot` and `Ticket Tool`, plus a year of helping people who were stuck.' },
    { label: 'day to day', text: '`Git`, `GitHub Actions`, `Biome`, `Notion` and `VS Code`.' },
  ],
};

type HirePath = {
  title: string;
  text: string;
  proofLabel: string;
  /** `to` scrolls to a part of this page, `href` opens a new tab. */
  proofs: ({ label: string; to: string } | { label: string; href: string })[];
};

export const hire = {
  idx: '05 / hire me',
  title: 'Who are you looking for?',
  pen: 'I have done both jobs',
  paths: [
    {
      title: 'A developer',
      text: 'I take a product from the contracts and the data to the API, the frontend and the deploy. Five of mine are live and the code is on GitHub.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'run a real Kyro check', to: 'try' },
        { label: 'watch the product demos', to: 'projects' },
        { label: 'read the Turnstile code', href: 'https://github.com/vaibhav0xq/turnstile' },
      ],
    },
    {
      title: 'A community moderator',
      text: 'I did this for a year at Talus Labs, Inc. When a wallet will not connect I can work out why, because I build with the same tools.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'a wallet fix that worked', to: 'talus-board' },
        { label: 'announcements I wrote', to: 'talus-board' },
        { label: 'what I did at Talus', to: 'work' },
      ],
    },
  ] satisfies HirePath[] as HirePath[],
  roles: 'Need some of both? Developer relations and community engineering sit right in the middle. I work remotely.',
  resume: 'read my resume (pdf)',
  stamp: 'open to work',
};

/** Shown in place of any image that would not load. */
export const missing = {
  note: 'this print did not load',
  hint: 'reload the page to try again',
};

export const contact = {
  idx: '06 / contact',
  title: 'Say hello',
  pen: 'I read every message',
  text: 'Email is the fastest way to reach me. On Discord and Telegram I am vaibhav_0xq.',
  copy: 'copy email',
  copied: 'copied',
  resume: 'resume (pdf)',
  footer: 'Vaibhav Gangani, 2026. Made with React, Three.js and GSAP.',
  independent: 'Kyro and the other products here are independent projects, not affiliated with or endorsed by Circle, Arc or any other network named.',
};
