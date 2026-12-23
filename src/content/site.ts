// Site prose. Facts come from profile.ts; this file only decides how they are said.

import type { DoodleName } from '@/components/Doodle';

export const sections = [
  { id: 'community', label: 'community' },
  { id: 'builder', label: 'builder' },
  { id: 'creator', label: 'creator' },
  { id: 'about', label: 'about' },
  { id: 'hire', label: 'hire me' },
  { id: 'contact', label: 'contact' },
];

/** The three sides of the work. Everything on the page belongs to one of them. Keys are section ids. */
export const chapters = {
  community: {
    n: 1,
    label: 'community',
    title: 'Community moderator',
    text: 'I moderated Discord at Talus Labs, Inc. for 14 months. Helped members, kept scams out and wrote announcements. Now I contribute to Arc India.',
    pen: 'where it all began',
  },
  builder: {
    n: 2,
    label: 'builder',
    title: 'Web3 builder',
    text: 'Five live products since March 2026. I build them alone, from Solidity contracts to frontend.',
    pen: 'go ahead, try them',
  },
  creator: {
    n: 3,
    label: 'creator',
    title: 'Content creator',
    text: 'Short videos, help guides and session recaps that explain web3 in plain words.',
    pen: 'press play',
  },
};

export const loader = {
  status: 'loading',
  ready: 'ready',
};

export const hero = {
  status: 'remote · open to work',
  titleLines: ['Community', 'moderator,'],
  titleEm: 'web3',
  titleB: 'builder and',
  titleMark: 'content creator.',
  lede: {
    before: 'I moderated Discord at ',
    org: 'Talus Labs, Inc.',
    after:
      ' for 14 months. Since March 2026 I have been building my own web3 products. Kyro, my main one, is live on Arc mainnet. I also make videos, guides and session recaps.',
  },
  // Used on the social card.
  note: '1. community   2. builder   3. creator',
  scroll: 'scroll',
  now: 'currently: building Kyro on Arc',
  // The three taped prints beside the title, one for each side of the work: real code, one of my
  // videos and a member's words.
  prints: [
    {
      key: 'note',
      kind: 'note',
      caption: '1. community',
      date: 'dec 2025, on X',
      quote:
        'these guys are always on the front line taking the heat and answering every single question! you guys are the best',
      who: '@juicybitnina',
      about: 'about Talus mods',
    },
    {
      key: 'code',
      kind: 'code',
      caption: '2. builder',
      date: 'my Solidity, jul 2026',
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
      key: 'still',
      kind: 'still',
      caption: '3. creator',
      date: 'my video, 1:09',
      src: 'content/kyro-intro.webp',
    },
  ] satisfies HeroPrint[],
};

type PrintBase = { key: string; caption: string; date: string };

export type HeroPrint =
  | (PrintBase & { kind: 'code'; lines: string[]; mark: { line: number; start: number; length: number }; note: string })
  | (PrintBase & { kind: 'still'; src: string })
  | (PrintBase & { kind: 'note'; quote: string; who: string; about: string });

type WorkRow = {
  when: string;
  where: string;
  role: string;
  org: string;
  points: string[];
  tools?: string;
  doodle: DoodleName;
  tag: string;
};

export const work = {
  rows: [
    {
      when: 'jun 2025 to jul 2026',
      where: '1 yr 2 mos, remote',
      role: 'Discord Moderator',
      org: 'Talus Labs, Inc.',
      points: [
        'Started as volunteer in December 2024, helping members on Discord and Hub. Became moderator six months later, in June 2025.',
        'Most of my time went to help channels: wallets that would not connect, missing roles, account problems. I answered in public, so others stuck on it could find my fix.',
        'Flagged impersonators, scam links and spam early and escalated serious cases.',
        'Wrote announcements for workshops and community takeover days, once with five hosts in one day.',
      ],
      tools: 'Dyno, MEE6, Carl-bot and Ticket Tool',
      doodle: 'megaphone',
      tag: 'support, safety and events',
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
  ] satisfies WorkRow[],
  // Screenshots from the Talus server and X. Each opens full size. Handles of other members are
  // visible in some, which he approved.
  board: {
    title: 'From Talus Discord',
    pen: 'posts from that time',
    lede: 'Help I gave, announcements I wrote and some kind words on X. Click any to read it.',
    open: 'open full size',
    close: 'close',
    items: [
      {
        key: 'wallet-fix',
        src: 'community/wallet-fix.png',
        alt: 'Discord post by Vaibhav with numbered steps to connect a Solana wallet on the Talus hub. A member replies: thank you Vaibhav bro, now connected.',
        cap: 'wallet help guide',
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
  idx: 'live now',
  title: 'Projects',
  pen: 'five of them',
  hint: 'keep scrolling to see all five',
  open: 'open',
  noImage: 'no screenshot yet',
  watch: 'watch demo',
  onYouTube: 'open on YouTube',
  close: 'close',
  earlierTitle: 'Earlier builds',
  earlierText: 'Two smaller products from before Kyro. Both public on GitHub.',
};

/** One paper card with all three sides, opened from the hire section. */
export const short = {
  before: 'scrolled too fast?',
  open: 'I have 20 seconds',
  label: 'Short version',
  /** On the outside of the folded letter. */
  cover: 'me in 20 seconds',
  role: 'Three sides, one person.',
  facts: ['India, UTC+5:30', 'remote'],
  stamp: 'open to work',
  sides: [
    { to: 'community', image: 'community/shoutout.png', text: '14 months moderating Discord at Talus Labs, Inc.' },
    { to: 'builder', image: 'projects/kyro.webp', text: 'Five live products. Kyro is on Arc mainnet.' },
    { to: 'creator', image: 'content/midnight.webp', text: 'Videos, help guides and session recaps.' },
  ] satisfies { to: keyof typeof chapters; image: string; text: string }[],
  next: 'like it? take one with you.',
  resume: 'resume (pdf)',
  left: 'seconds left',
  done: 'done. that was me.',
  close: 'close',
  sumi: { land: 'delivery!', done: 'right on time.' },
};

/** Clearbook's rebuild, drawn while the page scrolls. One step per stage of the drawing. */
export const rebuild = {
  idx: 'clearbook / dec 2026',
  title: 'What broke and how I fixed it',
  pen: 'true story',
  alt: 'Drawing of Clearbook before and after. Before: browser asks server, server reads Solana and saves to database. After: browser reads Solana through one small function and keeps its own ledger.',
  labels: {
    browser: 'your browser',
    server: 'server',
    database: 'database',
    chain: 'Solana',
    relay: ['one small', 'function'],
    asleep: 'asleep',
    ledger: 'ledger',
  },
  steps: [
    { title: 'old setup', text: 'Your browser asked my server. My server read Solana and saved every ledger in Postgres.' },
    { title: 'what broke', text: 'Free databases go to sleep when it gets quiet. Mine did, so Clearbook stopped loading live data.' },
    { title: 'what I did', text: 'Crossed out database. Then moved my server work into your browser and crossed out server too.' },
    { title: 'how it works now', text: 'Your browser builds whole ledger and keeps it. One small function passes Solana data and prices through.' },
  ],
  open: 'open Clearbook',
  code: 'read code',
};

/** What the products are built with. Names between backticks are set in the typewriter face. */
export const tools = {
  title: 'What I build with',
  rows: [
    { label: 'contracts', text: '`Solidity` with `Foundry` and `Hardhat`, `ERC-2771` relays so users pay no gas, `EIP-712` signatures and some `Sui Move`.' },
    { label: 'chain data', text: '`viem`, `Envio HyperIndex`, `Chainlink feeds` and my own indexers: one for Kyro across six chains, one in `Rust` for Clearbook.' },
    { label: 'backend', text: '`Node.js`, `Hono`, `Express`, `Postgres` through `Supabase` or `Drizzle`, `OpenAPI` and `x402` payments.' },
    { label: 'frontend', text: '`TypeScript`, `React`, `Next.js`, `Vite` and `Tailwind CSS`. `Three.js` for Turnstile seat picker and hero prints here.' },
    { label: 'day to day', text: '`Git`, `GitHub Actions`, `Biome`, `Notion` and `VS Code`.' },
  ],
};

export const creator = {
  videosTitle: 'Videos',
  videosPen: 'recent ones',
  watch: 'watch',
  onYouTube: 'open on YouTube',
  close: 'close',
  videos: [
    {
      id: 'c__GMAmBOtQ',
      image: 'content/midnight.webp',
      title: 'How Midnight lets banks use public chain without leaking customer data',
      cap: 'Midnight explainer',
      length: '2:00',
    },
    {
      id: 'QS5MyGbrI1Q',
      image: 'content/alphax.webp',
      title: 'Short promo for AlphaX, made as their affiliate',
      cap: 'AlphaX promo',
      length: '0:40',
    },
    {
      id: 'vvtBida7fus',
      image: 'content/kyro-intro.webp',
      title: 'Kyro intro: check before your agent pays',
      cap: 'Kyro intro',
      length: '1:09',
    },
  ],
  writing: [
    {
      title: 'Help guides',
      text: 'Step by step guide with video for connecting Solana wallets to Talus Hub. Members replied that it worked.',
      doodle: 'bubble',
      link: { label: 'see that post', to: 'talus-board' },
    },
    {
      title: 'Session recaps',
      text: 'What happened in community calls and office hours, for everyone who missed them.',
      doodle: 'megaphone',
      link: { label: 'find me on X', href: 'https://x.com/vaibhav_0xq' },
    },
    {
      title: 'Build logs',
      text: '37 posts from August to December 2026, each explaining one change in Kyro to other builders.',
      doodle: 'tools',
    },
  ] satisfies Writing[] as Writing[],
};

type Writing = { title: string; text: string; doodle: DoodleName; link?: { label: string; to: string } | { label: string; href: string } };

export const about = {
  title: 'About',
  pen: 'short version',
  text: [
    'I am Vaibhav from India. I came into web3 through communities, helping people on Discord.',
    'Then I began building products I kept wishing existed and joined hackathons across different chains. I also make videos, guides and posts that explain web3 to people anywhere.',
  ],
  facts: [
    { k: 'based in', v: 'India, UTC+5:30, remote' },
    { k: 'language', v: 'English' },
    { k: 'education', v: 'Computer Engineering, 2021 to 2024' },
    { k: 'chains so far', v: 'Arc, Base, GIWA, Monad, Sui, Solana' },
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
  title: 'Who are you looking for?',
  pen: 'pick one or take all three',
  paths: [
    {
      title: 'Community moderator',
      text: 'When wallets will not connect I can work out why, because I build with those tools too.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'my Discord work', to: 'talus-board' },
        { label: 'what I did at Talus', to: 'community' },
      ],
    },
    {
      title: 'Web3 builder',
      text: 'Contracts, data, API, frontend and deploy. Code is on GitHub.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'check any wallet with Kyro', href: 'https://www.thekyro.co/check' },
        { label: 'read Turnstile code', href: 'https://github.com/vaibhav0xq/turnstile' },
      ],
    },
    {
      title: 'Content creator',
      text: 'Demo videos, explainers, help guides and session recaps. Short and in plain words.',
      proofLabel: 'see for yourself',
      proofs: [
        { label: 'watch my videos', to: 'creator' },
        { label: 'find me on X', href: 'https://x.com/vaibhav_0xq' },
      ],
    },
  ] satisfies HirePath[] as HirePath[],
  roles: 'Need some of each? Developer relations and community engineering fit me well. I work remotely.',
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
    community: 'let me tidy up here.',
    projects: 'pick one you like.',
    rebuild: 'hey, that is my pen.',
    creator: 'popcorn?',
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
};

/** Shown in place of any image that would not load. */
export const missing = {
  note: 'this print did not load',
  hint: 'reload to try again',
};

export const contact = {
  title: 'Say hello',
  pen: 'always happy to talk',
  text: 'Email is fastest. On Discord and Telegram I am vaibhav_0xq.',
  copy: 'copy email',
  copied: 'copied',
  resume: 'resume (pdf)',
  footer: 'Vaibhav Gangani, 2026. Made with React, Three.js and GSAP.',
};
