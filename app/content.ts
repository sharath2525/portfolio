export const profile = {
  name: 'Donthula Sharath Chandra',
  shortName: 'Sharath Chandra',
  role: 'Jr. Software Engineer',
  availability: 'Open to AI engineering, ML, GenAI and cloud roles', // Use an empty string to hide this.
  targetRole: 'Applied GenAI, LLM Applications & AI Automation',
  location: 'Hyderabad, India',
  email: 'donthulasharath25@gmail.com',
  github: 'https://github.com/sharath2525',
  linkedin: 'https://www.linkedin.com/in/sharath-chandra-d/',
};

// ADDING A PROJECT
// 1. Copy one complete object inside this array.
// 2. Change its title, text, image, stack, highlights, status, and links.
// 3. Save the project screenshot inside public/projects and use its path below.
// 4. Move complete objects up or down to change the display order.
// 5. Adjust imagePosition when the important part of a screenshot is not centered.
// The homepage features the first four entries in this order.
export const projects = [
  {
    title: 'Agent Invoice',
    label: 'Self-Funding AI Agent',
    recognition: 'Binance Agent OS Hackathon Winner · Track A',
    caseStudy: '/hackathon',
    tagline: 'Market intelligence that earns and reinvests.',
    description:
      'I built a service for buying individual market reports. It analyzes Binance data and verifies USDC payments before unlocking each report.',
    stack: ['Node.js', 'Express', 'Binance MCP', 'x402', 'Ethers.js'],
    highlights: [
      'Five-signal market analysis',
      'On-chain USDC verification',
      'Autonomous reinvestment loop',
    ],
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
    title: 'Hyperliquid AI Trading Agent',
    label: 'Trading experiment',
    tagline: 'Code-first signals with an AI analysis gate.',
    description:
      'An experimental Python trading agent combines technical signals across time frames with a Claude review step and risk checks before order execution.',
    stack: [
      'Python',
      'Claude',
      'Hyperliquid',
      'Technical Analysis',
      'Risk Controls',
    ],
    highlights: [
      'Multi-timeframe signals',
      'Fail-closed AI gate',
      'Eight risk guards',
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
    title: 'AI Context Capsule',
    label: 'AI Productivity Extension',
    tagline: 'Carry useful context between AI conversations.',
    description:
      'This Chrome extension carries context between ChatGPT and Claude chats. It saves selected conversations locally and can use an LLM to summarize them for reuse.',
    stack: [
      'JavaScript',
      'Manifest V3',
      'LLM APIs',
      'Chrome Storage',
      'PDF Export',
    ],
    highlights: [
      'Raw + smart capsules',
      'Multi-provider APIs',
      'Context injection',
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
    label: 'Windows Desktop Utility',
    tagline: 'Checkpoint your project before AI changes it.',
    description:
      'This Windows utility saves a project before a refactor or AI edit. It creates a local ZIP archive and verifies its integrity without uploading files.',
    stack: ['Python', 'PySide6', 'PyInstaller', 'Windows', 'GitHub Actions'],
    highlights: [
      'Integrity-verified ZIPs',
      'Private and offline',
      'Microsoft Store release',
    ],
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
    title: 'IPO Fast Check',
    label: 'Fintech Utility',
    tagline: 'One IPO. One PAN. Quick allotment result.',
    description:
      'I built a Next.js app that checks Indian IPO allotments through registrar services and uses Cheerio to collect pricing and listing data.',
    stack: ['Next.js', 'TypeScript', 'Cheerio', 'Server APIs', 'Vercel'],
    highlights: [
      'Live IPO data',
      'Privacy-first PAN flow',
      'Registrar fallbacks',
    ],
    image: '/projects/ipoinfo.png',
    imagePosition: 'center 28%',
    year: '2026',
    status: 'Demo unavailable',
    links: [
      // Restore the live link once https://ipoinfo.online is reachable again.
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/Ipoinfo',
        type: 'code',
      },
    ],
  },
  {
    title: 'Claude Limit Guard',
    label: 'Browser Extension',
    tagline: 'Usage limits, exactly where they matter.',
    description:
      'I added session and weekly usage bars to Claude so users can see when limits reset without leaving a chat. The extension runs in Chrome and Edge.',
    stack: ['JavaScript', 'Manifest V3', 'Claude API', 'Chrome', 'Edge'],
    highlights: ['Zero permissions', 'No tracking', 'Live reset countdown'],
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
    title: 'IQ Quiz Contest',
    label: 'Base Mini App',
    tagline: 'Timed logic challenges with on-chain access.',
    description:
      'I built a timed quiz app with Next.js and Wagmi. Players connect a wallet, use Base for entry payments and review answers after each round.',
    stack: ['Next.js', 'TypeScript', 'Base', 'Farcaster', 'Wagmi'],
    highlights: [
      'Wallet integration',
      'On-chain payments',
      'Mobile-first quiz flow',
    ],
    image: '/projects/iq-quiz.png',
    imagePosition: 'center 22%',
    year: '2026',
    status: 'Open source',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/v0-iq-quiz-base-app',
        type: 'code',
      },
    ],
  },
  {
    title: 'Sharath Chandra Portfolio',
    label: 'Portfolio Platform',
    tagline: 'A focused home for my engineering work.',
    description:
      'I built this site with TypeScript and Vinext. A shared project list keeps the homepage, gallery and case study links in sync.',
    stack: ['Next.js', 'TypeScript', 'Vinext', 'Vercel', 'Responsive UI'],
    highlights: [
      'Data-driven content',
      'Responsive project grid',
      'SEO-ready metadata',
    ],
    image: '/og.png',
    imagePosition: 'center center',
    year: '2026',
    status: 'Live website',
    links: [
      {
        label: 'Live website',
        href: 'https://sharathchandra.co.in',
        type: 'live',
      },
      {
        label: 'Source code',
        href: 'https://github.com/sharath2525/portfolio',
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

export const skillGroups = [
  {
    title: 'LLM applications',
    example:
      'In AI Context Capsule I use LLM APIs to carry context between chats.',
    skills: [
      { name: 'Anthropic Claude', icon: '/skills/anthropic.svg' },
      { name: 'Google Gemini', icon: '/skills/googlegemini.svg' },
      { name: 'LangChain', icon: '/skills/langchain.svg' },
      { name: 'Hugging Face', icon: '/skills/huggingface.svg' },
    ],
  },
  {
    title: 'Programming & backend',
    example: 'I use Python for DevSnapshot and TypeScript for web apps.',
    skills: [
      { name: 'Python', icon: '/skills/python.svg' },
      { name: 'JavaScript', icon: '/skills/javascript.svg' },
      { name: 'Flask', icon: '/skills/flask.svg' },
      { name: '.NET', icon: '/skills/dotnet.svg' },
    ],
  },
  {
    title: 'Automation & integration',
    example: 'I use n8n in personal workflows and Power Automate at work.',
    skills: [
      { name: 'n8n', icon: '/skills/n8n.svg' },
      { name: 'Streamlit', icon: '/skills/streamlit.svg' },
    ],
  },
  {
    title: 'Data & development',
    example:
      'I validate production data with Oracle SQL and manage project code with Git.',
    skills: [
      { name: 'Oracle', icon: '/skills/oracle.svg' },
      { name: 'Git', icon: '/skills/git.svg' },
      { name: 'Docker', icon: '/skills/docker.svg' },
    ],
  },
  {
    title: 'Production reliability',
    example:
      'I use Dynatrace and Jira at Cognizant to investigate and track incidents.',
    skills: [
      { name: 'Linux', icon: '/skills/linux.svg' },
      { name: 'AWS', icon: '/skills/amazonwebservices.svg' },
      { name: 'Jira', icon: '/skills/jira.svg' },
      { name: 'Dynatrace', icon: '/skills/dynatrace.svg' },
    ],
  },
] as const;

export const experience = {
  company: 'Cognizant Technology Solutions',
  role: 'Jr. Software Engineer',
  location: 'Hyderabad, India',
  period: 'October 2024 — Present',
  summary: 'I support healthcare applications in a GxP-regulated environment.',
  highlights: [
    'Investigate production incidents using Dynatrace traces, logs and Oracle SQL. Track fixes and service requests in ServiceNow and Jira.',
    'Automate recurring support tasks and application upgrades with PowerShell and Power Automate.',
    'Run unit and integration tests, coordinate releases and monitor applications after deployment.',
    'Explore how AI summaries can help with initial incident triage and drafting root cause notes.',
  ],
};

export const education = {
  degree: 'Bachelor of Technology, Information Technology',
  school: 'Vardhaman College of Engineering, Hyderabad',
  period: '2020 — 2024',
};

export const publication = {
  title: 'Personalized Mental Health Analysis Using AI',
  venue: 'IEEE ADICS International Conference',
  year: '2024',
};
