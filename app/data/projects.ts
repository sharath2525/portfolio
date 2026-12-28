// ADDING A PROJECT
// 1. Copy one complete object inside this array.
// 2. Change its title, text, image, stack, status, and links.
// 3. Save the project screenshot inside public/projects and use its path below.
// 4. Move complete objects up or down to change the display order.
// 5. Adjust imagePosition when the important part of a screenshot is not centered.
// The homepage features the first four entries in this order.
export const projects = [
  {
    title: 'Agent Invoice',
    recognition: 'Binance Agent OS Hackathon Winner · Track A',
    caseStudy: '/hackathon',
    description:
      'I built a pay-per-report service with Binance MCP. The server checks each USDC transfer on-chain before releasing the market analysis.',
    stack: ['Node.js', 'Express', 'Binance MCP', 'x402', 'Ethers.js'],
    image: '/projects/agent-invoice.png',
    imagePosition: 'center 48%',
    year: '2026',
    status: 'Hackathon prototype',
    links: [
      {
        label: 'Live website',
        href: 'https://self-funding-ai-agent.vercel.app/',
        type: 'live',
      },
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/BinanceAiAgent',
        type: 'code',
      },
    ],
  },
  {
    title: 'AI Context Capsule',
    description:
      'Move selected messages between ChatGPT and Claude as raw text or an LLM summary.',
    stack: [
      'JavaScript',
      'Manifest V3',
      'LLM APIs',
      'Chrome Storage',
      'PDF Export',
    ],
    image: '/projects/ai-context-capsule.png',
    imagePosition: 'center center',
    year: '2026',
    status: 'Open source',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/AIContextCapsule',
        type: 'code',
      },
    ],
  },
  {
    title: 'DevSnapshot',
    description:
      'Create a verified local ZIP before a refactor or AI edit, without uploading project files.',
    stack: ['Python', 'PySide6', 'PyInstaller', 'Windows', 'GitHub Actions'],
    image: '/projects/devsnapshot.png',
    imagePosition: 'center top',
    year: '2026',
    status: 'Microsoft Store',
    links: [
      {
        label: 'Microsoft Store',
        href: 'https://apps.microsoft.com/detail/9PJC014G01TN?hl=en-us&gl=IE&ocid=pdpshare',
        type: 'live',
      },
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/DevSnapshot',
        type: 'code',
      },
    ],
  },
  {
    title: 'Hyperliquid AI Trading Agent',
    description:
      'An experimental Python trading agent combines technical signals across time frames with a Claude review step and risk checks before order execution.',
    stack: [
      'Python',
      'Claude',
      'Hyperliquid',
      'Technical Analysis',
      'Risk Controls',
    ],
    image: '/projects/trading-bot-architecture.png',
    imagePosition: 'center center',
    year: '2026',
    status: 'Open source',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/Trading-bot',
        type: 'code',
      },
    ],
  },
  {
    title: 'Claude Limit Guard',
    description:
      'See session and weekly reset times inside Claude chats in Chrome and Edge.',
    stack: ['JavaScript', 'Manifest V3', 'Claude API', 'Chrome', 'Edge'],
    image: '/projects/claude-limit-guard.png',
    imagePosition: 'center 52%',
    year: '2026',
    status: 'Chrome Web Store',
    links: [
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/claude-limit-guard/njmlhjabppkblfpcepmikdnejoehdgki',
        type: 'live',
      },
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/Claude-Limit-Guard',
        type: 'code',
      },
    ],
  },
  {
    title: 'IPO Fast Check',
    description:
      'I built a Next.js app that checks Indian IPO allotments through registrar services and uses Cheerio to collect pricing and listing data.',
    stack: ['Next.js', 'TypeScript', 'Cheerio', 'Server APIs', 'Vercel'],
    image: '/projects/ipoinfo.png',
    imagePosition: 'center 28%',
    year: '2026',
    status: 'Source only',
    links: [
      // Restore the live link once https://ipoinfo.online is reachable again.
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/Ipoinfo',
        type: 'code',
      },
    ],
  },
] as const;

export const hackathonWinner = {
  project: 'Agent Invoice',
  event: 'Binance Agent OS Mini Hackathon',
  track: 'Track A',
  result: 'Winner',
  year: '2026',
  summary:
    'I built Agent Invoice for the Binance Agent OS Mini Hackathon to test whether a service could charge for individual reports and reinvest its earnings.',
  image: '/projects/agent-invoice.png',
  stack: [
    'Node.js',
    'Express',
    'Binance MCP',
    'x402 / B402',
    'Ethers.js',
    'WebSockets',
  ],
  capabilities: [
    'Five-signal deterministic market analysis using live Binance data',
    'HTTP 402 payment gating with machine-readable USDC invoices',
    'ERC-20 transfer verification across supported EVM networks',
    'Fifteen-minute live market sessions over WebSockets',
    'Autonomous reinvestment after reaching a configured earnings threshold',
  ],
  links: {
    live: 'https://self-funding-ai-agent.vercel.app/',
    source: 'https://github.com/sharath2525/BinanceAiAgent',
  },
} as const;

export const notes: Record<string, [string, string]> = {
  'Agent Invoice': [
    'I separated report generation from access control. The server checks the on-chain transfer before releasing the report. The prototype depends on market data availability and network confirmation.',
    'Request a report without paying and check that the response contains an invoice, with no report data.',
  ],
  'Hyperliquid AI Trading Agent': [
    'The Python strategy sets direction and risk limits. Claude reviews the signals before execution, and the agent skips the trade if that review fails.',
    'Use sample market data with execution disabled. Check that a failed review blocks the order.',
  ],
  DevSnapshot: [
    'I used PySide6 for the Windows interface and kept file copying off the UI thread. Local archives keep code on the device but need enough free disk space.',
    'Run the repository’s Python unit tests, then restore a sample ZIP into a separate folder and compare the files.',
  ],
  'AI Context Capsule': [
    'I separated conversation capture from summarization. Raw text can be reused without a model request. Summaries send selected content to the configured provider and can omit details.',
    'Use a sample chat to compare raw and summarized context. Check the connection error with an invalid test key.',
  ],
  'Claude Limit Guard': [
    'I built a Manifest V3 extension that displays usage alongside the chat. It relies on Claude’s usage response and interface, which can change.',
    'Refresh the usage bars and compare both reset times with Claude’s usage page.',
  ],
};
