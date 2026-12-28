import Image from 'next/image';
import Link from 'next/link';
import { Code2, ExternalLink, Trophy } from 'lucide-react';
import { projects, notes } from '../data/projects';

import { studies } from '../data/studies';
export function Cards({ featured = false }) {
  return (
    <div className={featured ? 'cards selected' : 'cards'}>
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
            aria-label={
              'Open original screenshot or diagram for ' + project.title
            }
          >
            {project.title === 'AI Context Capsule' ? (
              <span className="workflow-preview">
                <strong>AI Context Capsule</strong>
                <span>ChatGPT ↔ Claude</span>
                <small>Capture · Summarize · Reuse</small>
              </span>
            ) : (
              <Image
                unoptimized
                src={project.image}
                width={1600}
                height={900}
                style={{ objectPosition: project.imagePosition }}
                alt={project.title + ' — open full preview'}
              />
            )}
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
                <summary
                  aria-label={'Engineering details for ' + project.title}
                >
                  {studies[project.title] && !('caseStudy' in project)
                    ? 'Case study'
                    : 'Technical overview'}
                </summary>
                {studies[project.title] && (
                  <>
                    <p className="workflow">{studies[project.title][0]}</p>
                    <p>
                      <strong>Problem</strong> · {studies[project.title][1]}
                    </p>
                    <p>
                      <strong>Implementation</strong> ·{' '}
                      {studies[project.title][2]}
                    </p>
                  </>
                )}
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
