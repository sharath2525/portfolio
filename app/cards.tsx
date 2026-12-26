import Image from 'next/image';
import Link from 'next/link';
import { Code2, ExternalLink, Trophy } from 'lucide-react';
import { projects } from './content';

const notes: Record<string, [string, string]> = {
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
export function Cards({ featured = false }) {
  return (
    <div className="cards">
      {(featured ? projects.slice(0, 4) : projects).map((project) => (
        <article
          key={project.title}
          id={project.title.toLowerCase().replaceAll(' ', '-')}
          className="project"
        >
          <a
            href={project.image}
            target="_blank"
            rel="noreferrer"
            className="preview"
          >
            <Image
              src={project.image}
              width={1600}
              height={900}
              sizes="(max-width: 700px) 100vw, 530px"
              style={{ objectPosition: project.imagePosition }}
              alt={project.title + ' — open full preview'}
            />
            {'recognition' in project && (
              <span className="winner-badge">
                <Trophy size={14} aria-hidden />
                Hackathon winner
              </span>
            )}
          </a>
          <div className="info">
            <div className="line">
              <h3>{project.title}</h3>
              <small className="release">
                {project.status} · {project.year}
              </small>
            </div>
            <p>{project.description}</p>
            <div className="tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {notes[project.title] && (
              <details>
                <summary aria-label={'Technical overview for ' + project.title}>
                  Technical overview
                </summary>
                <p>
                  <strong>Design choice</strong> · {notes[project.title][0]}
                </p>
                <p>
                  <strong>How to test</strong> · {notes[project.title][1]}
                </p>
              </details>
            )}
            <div className="links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.type === 'code' ? <Code2 /> : <ExternalLink />}
                  {link.label}
                </a>
              ))}
              {'caseStudy' in project && (
                <Link href={project.caseStudy} title={project.recognition}>
                  Track A case study
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
