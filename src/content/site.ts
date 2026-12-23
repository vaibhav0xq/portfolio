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
    before: 'I moderated Discord at ',
    org: 'Talus Labs, Inc.',
    after:
      ' for 14 months, helping members and keeping scams out. Since March 2026 I have been building my own products, from Solidity contracts to frontend. Kyro, my main one, is live on Arc mainnet and you can try it right here.',
  },
  primary: 'see my projects',
  secondary: 'say hello',
  // Used on the social card.
  note: '14 months of moderation, then five products of my own',
  scroll: 'scroll',
  now: 'currently: building Kyro on Arc',
  // The three taped prints beside the title. Not product screenshots (those are in Projects) but
  // three pages from the notebook: a real code excerpt, a system sketch and a member's words.
  prints: [
    {
      key: 'code',
      kind: 'code',
      caption: 'guarded send, in Solidity',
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
      caption: 'someone on X',
      date: 'dec 12, 2025',
      quote:
        'these guys are always on the front line taking the heat and answering every single question! you guys are the best',
      who: '@juicybitnina',
      about: 'about Talus mods',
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
        'Kyro checks wallets before money moves. I built it alone, from its indexer (Arc and five other EVM chains) to its public check page.',
        'Live on Arc since mainnet launch day, September 16, 2026, with decision API, receipts, batch screening and TypeScript SDK on npm.',
        'In December 2026 I shipped Kyro Console with plans paid in USDC, then paid checks for agents over x402. I also maintain its docs, OpenAPI contract and agent payment gate, first built for ETHOnline 2026.',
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
        'Chapter contributor for Arc India. I help chapter leads coordinate community activations.',
        'After office hours and member hangouts I write recaps for Arc House and X, so people who missed it can still catch up.',
      ],
      doodle: 'bubble',
      tag: 'sessions, recaps and builders',
    },
    {
      when: 'jun 2025 to jul 2026',
      where: '1 yr 2 mos, remote',
      role: 'Discord Moderator',
      org: 'Talus Labs, Inc.',
      points: [
        'Started as volunteer in December 2024, helping members on Discord and Hub. Became paid moderator six months later, in June 2025.',
        'Most of my time went to help channels: wallets that would not connect, missing roles, account problems. I answered in public, so others stuck on it could find my fix.',
        'Flagged impersonators, scam links and spam early and escalated serious cases.',
        'Wrote announcements for workshops and community takeover days, once with five hosts in one day.',
      ],
      doodle: 'megaphone',
      tag: 'support, safety and events',
    },
  ] satisfies WorkRow[],
  // Screenshots from the Talus server and X. Each opens full size. Handles of other members are
  // visible in some, which he approved.
  board: {
    title: 'From Talus Discord',
    pen: 'posts from that time',
    lede: 'Announcements I wrote, one fix that got people connected and some kind words on X. Click any to read it.',
    open: 'open full size',
    close: 'close',
    items: [
      {
        key: 'wallet-fix',
        src: 'community/wallet-fix.png',
        alt: 'Discord post by Vaibhav with numbered steps to connect a Solana wallet on the Talus hub. A member replies: thank you Vaibhav bro, now connected.',
        cap: 'wallet fix that worked',
        date: 'sep 2025',
        w: 717,
        h: 799,
      },
      {
        key: 'shoutout',
        src: 'community/shoutout.png',
        alt: 'Post on X by juicybitnina thanking the Talus moderators Mubbyz042, Yushatotz and vaibhav_0xq for answering every question.',
        cap: 'shout out on X',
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
        cap: 'workshop announcement',
        date: 'oct 2025',
        w: 1347,
        h: 369,
      },
      {
        key: 'lineup',
        src: 'community/lineup.png',
        alt: 'Discord message by Vaibhav listing the day\'s community takeover lineup: five hosts with their sessions and times.',
        cap: 'lineup for takeover day',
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
  pen: 'go ahead, try them',
  hint: 'keep scrolling to see all five',
  open: 'open',
  noImage: 'no screenshot yet',
  watch: 'watch demo',
  onYouTube: 'open on YouTube',
  close: 'close',
  earlierTitle: 'Earlier builds',
  earlierText: 'Two smaller products from before Kyro. Both public on GitHub.',
};

// The live Kyro check. The verdict, the reasons and the limit come from the API as they are; this
// is only the text around them.
export const tryKyro = {
  idx: '02 / try it',
  title: 'Try Kyro here',
  pen: 'this one is real',
  text: 'Paste any wallet and pick what you want to do. This runs on Kyro public API, same one apps and agents call before sending money.',
  label: 'wallet address',
  placeholder: '0x...',
  useCaseLabel: 'use case',
  useCases: ['payment', 'escrow', 'lending', 'marketplace'],
  submit: 'check wallet',
  busy: 'checking',
  sample: 'no wallet at hand? use docs example',
  sampleWallet: '0x1234567890abcdef1234567890abcdef12345678',
  emptyNote: 'your verdict lands here',
  empty: 'You get allow, caution or block, plus reasons. Wallets with little history get caution, because missing evidence is not proof of risk.',
  limit: 'suggested limit',
  score: 'identity score',
  reasons: 'why',
  noReasons: 'No findings against this wallet.',
  advisory: 'Advisory only. Kyro never holds funds and never asks for signatures here.',
  full: 'open full check page',
  fullHref: 'https://www.thekyro.co/check',
  errors: {
    invalid: 'Check that address. It should be 0x plus 40 characters.',
    limited: 'Too many checks in one minute. Wait a little and try again.',
    missing: 'Kyro has no record for this wallet yet.',
    failed: 'That check did not go through. Try again or use full check page.',
  },
};

export const about = {
  idx: '04 / about',
  title: 'About',
  pen: 'short version',
  text: [
    'I am Vaibhav, solo developer from India. I came into web3 through communities, first as volunteer, then as paid Discord moderator.',
    'Then I began building products I kept wishing existed. I also make my own demo videos, write guides and post recaps of Arc India sessions.',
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
    { label: 'frontend', text: '`TypeScript`, `React`, `Next.js`, `Vite` and `Tailwind CSS`. `Three.js` for Turnstile seat picker and hero prints here.' },
    { label: 'community', text: '`Dyno`, `MEE6`, `Carl-bot` and `Ticket Tool`, plus 14 months of helping people who were stuck.' },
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
      title: 'Developer',
      text: 'I build everything from contracts and data to API, frontend and deploy. Five of my products are live, with code on GitHub.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'check any wallet with Kyro', to: 'try' },
        { label: 'watch product demos', to: 'projects' },
        { label: 'read Turnstile code', href: 'https://github.com/vaibhav0xq/turnstile' },
      ],
    },
    {
      title: 'Community moderator',
      text: 'I did this for 14 months at Talus Labs, Inc. When wallets will not connect I can work out why, because I build with those tools too.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'wallet fix that worked', to: 'talus-board' },
        { label: 'announcements I wrote', to: 'talus-board' },
        { label: 'what I did at Talus', to: 'work' },
      ],
    },
  ] satisfies HirePath[] as HirePath[],
  roles: 'Need some of both? Developer relations and community engineering fit me well. I work remotely.',
  resume: 'read my resume (pdf)',
  stamp: 'open to work',
};

/**
 * Sumi, the ronin who walks around the page. Keys in `places` are section ids.
 * He is a host: every line should welcome, help or play. Nothing about watching, guarding or
 * being annoyed, because visitors take it personally.
 */
export const sumi = {
  intro: 'that is Sumi. say hi or take him for a ride.',
  outro: 'Sumi is taking a break.',
  hide: 'hide Sumi',
  show: 'bring Sumi back',
  places: {
    top: 'hi. glad you came by.',
    projects: 'pick one you like.',
    try: 'curious? try any wallet.',
    work: 'let me tidy up here.',
    about: 'konnichiwa. nice to meet you.',
    hire: 'maybe he can help.',
    contact: 'come say hi.',
  } as Record<string, string>,
  pokes: ['hi!', 'hehe.', 'nice to meet you.', 'you are fun.', 'hide and seek?'],
  hiding: 'guess where I am.',
  back: 'you found me!',
  hit: 'oof. I am fine.',
  scared: 'catch me!',
  lifted: 'whoa, flying!',
  thrown: 'wheeee',
  idle: ['no rush. look around.', 'nice to have you here.', 'good day to build something.'],
  spam: 'spam link',
  cut: 'much better.',
  verdicts: { allow: 'looks good.', caution: 'go slow with this one.', block: 'better not send here.' },
};

/** Shown in place of any image that would not load. */
export const missing = {
  note: 'this print did not load',
  hint: 'reload to try again',
};

export const contact = {
  idx: '06 / contact',
  title: 'Say hello',
  pen: 'always happy to talk',
  text: 'Email is fastest. On Discord and Telegram I am vaibhav_0xq.',
  copy: 'copy email',
  copied: 'copied',
  resume: 'resume (pdf)',
  footer: 'Vaibhav Gangani, 2026. Made with React, Three.js and GSAP.',
  independent: 'Kyro and my other products are independent projects, not affiliated with or endorsed by Circle, Arc or any other network named here.',
};
