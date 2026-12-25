import Image from 'next/image';
import Link from 'next/link';
import { Code2, ExternalLink, Trophy } from 'lucide-react';
import { projects } from './content';

export function Cards({ featured = false }) {
  return (
    <div className="cards">
      {(featured ? projects.slice(0, 2) : projects).map((project) => (
        <article key={project.title} className="project">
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
              alt={project.title + ' full preview'}
            />
          </a>
          <div className="info">
            <div className="line">
              <h3>{project.title}</h3>
              <small>{project.year}</small>
            </div>
            <p>{project.description}</p>
            <div className="tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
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
                  <Trophy />
                  Track A winner
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
