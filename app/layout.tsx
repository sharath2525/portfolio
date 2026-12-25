import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { Circuits } from './circuits';
import { ThemeSwitch } from './controls';
import { profile } from './content';
import { siteUrl } from './site-config';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Sharath Chandra | Software Developer',
  description:
    'Portfolio of Sharath Chandra, a software developer building backend systems, developer tools and AI applications.',
  keywords: [
    'software engineer',
    'GenAI engineer',
    'applied AI engineer',
    'AI automation engineer',
    'LLM application engineer',
    'LLM evaluation',
    'prompt engineering',
    'generative AI',
    'RAG',
    'AI agents',
    'LangChain',
    'LangGraph',
    'n8n',
    'Python automation',
  ],
  authors: [{ name: 'Donthula Sharath Chandra', url: siteUrl }],
  creator: 'Donthula Sharath Chandra',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Sharath Chandra | Software Developer',
    description:
      'Applied GenAI products, AI agents, workflow automation, and production engineering.',
    type: 'website',
    url: siteUrl,
    siteName: 'Sharath Chandra — Applied GenAI Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1672,
        height: 941,
        alt: 'Sharath Chandra — Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sharath Chandra | Software Developer',
    description:
      'Applied GenAI products, AI agents, workflow automation, and production engineering.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem('portfolio-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}`,
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Circuits />
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <header id="top">
          <Link className="mark" href="/" aria-label="Sharath Chandra home">
            DSC<span>.</span>
          </Link>
          <nav>
            <Link href="/#about">About</Link>
            <Link href="/#work">Projects</Link>
            <Link href="/#skills">Skills</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <ThemeSwitch />
        </header>
        {children}
        <footer id="contact">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
