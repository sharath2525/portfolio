import Image from 'next/image';
import Link from 'next/link';
import { Code2, ExternalLink, Trophy } from 'lucide-react';
import { projects, notes } from '../data/projects';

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
