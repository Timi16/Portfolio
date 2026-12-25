// Everything on the page that is about Timmy lives here.

export const me = {
  name: "Timmy",
  title: "Software engineer",
  city: "Lagos",
  timezone: "Africa/Lagos",
  tz: "WAT",
  email: "olowutimilehin20@gmail.com",
  photo: "/me.jpg",
}

export type Region = "ng" | "ke" | "global"

export type Job = {
  id: string
  company: string
  logo: string
  role: string
  region: Region
  country: string
  url?: string
  blurb?: string
  demo?: "wheelers" | "stellar" | "zcash"
}

export const work: Job[] = [
  {
    id: "wheelers",
    company: "Wheelers",
    logo: "/logos/wheelers.svg",
    role: "CTO",
    region: "ng",
    country: "Nigeria",
    url: "https://wheelersng.com",
    blurb:
      "Ride-hailing for Lagos where drivers settle on-chain. I built it alone, end to end: the rider and driver mobile apps, the backend, matching, pricing and payments. Services never call each other directly; everything flows through Kafka.",
    demo: "wheelers",
  },
  {
    id: "stellar",
    company: "Stellar",
    logo: "/logos/stellar.svg",
    role: "Software Engineer",
    region: "global",
    country: "Global",
    url: "https://stellar.org",
    blurb:
      "Payments on Stellar: Soroban smart contracts in Rust, and the backends that check every payment against the ledger before it counts. Escrow, payroll, smart wallets, merchant checkout.",
    demo: "stellar",
  },
  {
    id: "zcash",
    company: "Zcash",
    logo: "/logos/zcash.svg",
    role: "Software Engineer",
    region: "global",
    country: "Global",
    url: "https://z.cash",
    blurb:
      "Developer tooling for private money. I work on Thus Spoke Zakura, a complete private Zcash network on your own machine: node, faucet, mining, lightwalletd and a browser wallet.",
    demo: "zcash",
  },
  {
    id: "godigital",
    company: "Go Digital Africa",
    logo: "/logos/godigitalafrica.png",
    role: "Software Engineer",
    region: "ke",
    country: "Kenya",
    url: "https://godigitalafrica.com",
  },
  {
    id: "stellar-wa",
    company: "Stellar West Africa",
    logo: "/logos/stellar.svg",
    role: "Software Engineer",
    region: "ng",
    country: "Nigeria",
  },
]

export type Project = {
  name: string
  blurb: string
  tag: string
  url: string
}

export const projects: Project[] = [
  {
    name: "SpendGuard",
    blurb: "A smart wallet that knows when to say no. Spending limits live in a Soroban contract, so even a stolen key cannot break them.",
    tag: "Stellar · Rust",
    url: "https://usespendguard.xyz",
  },
  {
    name: "Thus Spoke Zakura",
    blurb: "A private Zcash network on your laptop. One command, five funded accounts, and it cleans up after itself.",
    tag: "Zcash · Rust",
    url: "https://github.com/zcashlabs/thus-spoke-zakura",
  },
  {
    name: "HodL",
    blurb: "Pay strangers without trusting them. A non-custodial USDC escrow where the contract holds the money, not me.",
    tag: "Soroban",
    url: "https://github.com/Timi16/Hodl",
  },
  {
    name: "Hera",
    blurb: "Compliance for teams moving value on Stellar and EVM chains: wallet screening, KYT and AML risk scores with reasons.",
    tag: "NestJS · Next.js",
    url: "https://github.com/Hera-Protocol/Hera-Frontend",
  },
  {
    name: "Settlr",
    blurb: "Merchant reconciliation that decides from ledger data alone whether an order was paid. Anything off goes to review.",
    tag: "Stellar",
    url: "https://github.com/Timi16/Settlr",
  },
  {
    name: "PesaBridge",
    blurb: "Withdraw USDC from a Stellar wallet and watch it land as an M-Pesa payout in Kenyan shillings.",
    tag: "Stellar · M-Pesa",
    url: "https://github.com/Timi16/pesabridge",
  },
  {
    name: "STOVA Wallet",
    blurb: "A Stellar wallet that runs entirely in your browser. No server, no database, no sign-up. The key never leaves.",
    tag: "TypeScript",
    url: "https://github.com/Timi16/Stova-Wallet",
  },
  {
    name: "MeterNet",
    blurb: "A Raspberry Pi hotspot that sells Wi-Fi by the megabyte over payment channels on Nervos CKB.",
    tag: "Fiber · Linux",
    url: "https://github.com/Timi16/meternet",
  },
]

export const stack: { group: string; items: { name: string; icon: string }[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "TypeScript", icon: "typescript" },
      { name: "Rust", icon: "rust" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "openjdk" },
    ],
  },
  {
    group: "Building",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express", icon: "express" },
      { name: "Django", icon: "django" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Socket.IO", icon: "socketdotio" },
    ],
  },
  {
    group: "Mobile",
    items: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
      { name: "iOS", icon: "apple" },
      { name: "Android", icon: "android" },
      { name: "Swift", icon: "swift" },
      { name: "WebRTC", icon: "webrtc" },
    ],
  },
  {
    group: "Chains",
    items: [
      { name: "Stellar", icon: "stellar" },
      { name: "Soroban", icon: "stellar" },
      { name: "Zcash", icon: "zcash" },
      { name: "Ethereum", icon: "ethereum" },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
      { name: "Kafka", icon: "apachekafka" },
      { name: "Prisma", icon: "prisma" },
      { name: "Drizzle", icon: "drizzle" },
    ],
  },
  {
    group: "Running",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "amazonwebservices" },
      { name: "Caddy", icon: "caddy" },
      { name: "Linux", icon: "linux" },
      { name: "pm2", icon: "pm2" },
      { name: "Vercel", icon: "vercel" },
      { name: "Cloudflare", icon: "cloudflare" },
    ],
  },
]

export const links = [
  { label: "X", href: "https://x.com/Timicoding" },
  { label: "GitHub", href: "https://github.com/Timi16" },
  { label: "Email", href: `mailto:${me.email}` },
]
