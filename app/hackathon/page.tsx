import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  Code2,
  ExternalLink,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Trophy,
  WalletCards,
} from 'lucide-react';
import { hackathonWinner } from '../data/projects';
import { profile } from '../data/profile';

export const metadata: Metadata = {
  title: 'Agent Invoice — Binance Agent OS Hackathon Winner | Sharath Chandra',
  description:
    'How Sharath Chandra built Agent Invoice: a Binance Agent OS Track A winning agent with live market intelligence, x402 USDC payments, on-chain verification, and autonomous reinvestment.',
  alternates: { canonical: '/hackathon' },
  openGraph: {
    title: 'Agent Invoice — Binance Agent OS Hackathon Winner',
    description:
      'A working agent-commerce system combining Binance market intelligence, x402 payments, and on-chain settlement verification.',
    url: '/hackathon',
    images: [
      {
        url: hackathonWinner.image,
        width: 1916,
        height: 838,
        alt: 'Agent Invoice market analyzer interface',
      },
    ],
  },
};

const systemFlow = [
  {
    icon: Activity,
    title: 'Observe',
    detail:
      'Pull live Binance market depth, price action, volume, momentum, and volatility signals.',
  },
  {
    icon: ShieldCheck,
    title: 'Analyze',
    detail:
      'Combine five deterministic signals into a clear BUY, HOLD, or EXIT market report.',
  },
  {
    icon: ReceiptText,
    title: 'Invoice',
    detail:
      'Return a machine-readable HTTP 402 invoice for the requested report.',
  },
  {
    icon: WalletCards,
    title: 'Verify',
    detail:
      'Validate the ERC-20 transfer on-chain before unlocking the paid report or live session.',
  },
  {
    icon: RefreshCw,
    title: 'Reinvest',
    detail:
      'Use earned revenue through Binance MCP after the configured funding threshold is reached.',
  },
] as const;

const structuredProject = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: hackathonWinner.project,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description: hackathonWinner.summary,
  url: hackathonWinner.links.live,
  author: {
    '@type': 'Person',
    name: profile.name,
  },
  award: `${hackathonWinner.event} ${hackathonWinner.track} ${hackathonWinner.result}`,
};

export default function HackathonWinnerPage() {
  const item = hackathonWinner;
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredProject) }}
      />
      <section>
        <Link className="text" href="/#award">
          Back to achievements
        </Link>
        <h1>{item.project}</h1>
        <strong className="links">
          <Trophy />
          {item.event} · {item.track} winner · {item.year}
        </strong>
        <p>{item.summary}</p>
        <div className="social">
          <a href={item.links.live} target="_blank" rel="noreferrer">
            <ExternalLink />
            Live demo
          </a>
          <a href={item.links.source} target="_blank" rel="noreferrer">
            <Code2 />
            Source code
          </a>
        </div>
        <Image
          unoptimized
          className="case-image"
          src={item.image}
          alt="Agent Invoice market analyzer and invoice screen"
          width={1916}
          height={838}
          priority
        />
      </section>
      <section>
        <h2>How it works</h2>
        <p>
          I wanted to see whether an agent could pay for its own operation. In
          Agent Invoice, a user requests a market report. The agent keeps the
          report private until it verifies payment, then uses its earnings to
          fund future work.
        </p>
        {systemFlow.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="entry">
            <span className="icon">
              <Icon />
            </span>
            <div>
              <h3>{title}</h3>
              {detail}
            </div>
          </div>
        ))}
      </section>
      <section>
        <h2>Implementation</h2>
        <p>
          To check access control, request a report without a payment and
          confirm the server returns HTTP 402 without the report. Settlement
          depends on network confirmation. Reinvestment is experimental.
        </p>
        <ul>
          {item.capabilities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className="tags">
          {item.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <Link className="text repositories" href="/#work">
          View more projects
        </Link>
      </section>
    </main>
  );
}
