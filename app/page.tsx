import { CertificateCards } from './components/CertificateCards';
import { certificates } from './data/certificates';
import {
  FileText,
  Mail,
  MapPin,
  Trophy,
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { education, experience, publication } from './data/experience';
import { projects, hackathonWinner } from './data/projects';
import { profile } from './data/profile';
import { skillGroups, learning } from './data/skills';
import { siteUrl } from './site-config';
import { Cards } from './components/ProjectCards';
import { Contributions, HyderabadTime } from './components/Controls';
import { Skyline } from './components/illustrations/Skyline';

const structuredProfile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description:
    'Software developer working on enterprise applications, automation and developer tools.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    'Generative AI',
    'AI agents',
    'LLM applications',
    'Python',
    'n8n',
    'Production reliability',
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredProfile) }}
      />
      <section id="about" className="intro">
        <div>
          <h1>
            {profile.shortName}
            <span>.</span>
          </h1>
          <strong className="role">{profile.role}</strong>
          <div className="specialties">{profile.specialties}</div>
          <small className="location">
            <MapPin size={15} />
            {profile.location} · <HyderabadTime /> · {profile.employment}
          </small>
          <p>{profile.introduction}</p>
          <div className="social">
            <a href="#work">View my work ↓</a>
            <a download href="/sharath-chandra-resume.pdf">
              <FileText />
              Resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .6a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.5 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.2c-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.2c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.2.8 2.3v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .6Z" />
              </svg>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <b aria-hidden="true">in</b>LinkedIn
            </a>
            <a href={'mailto:' + profile.email}>
              <Mail aria-hidden />
              Email
            </a>
          </div>
        </div>
        <div className="art">
          <Skyline />
        </div>
      </section>
      <section id="work">
        <div className="line">
          <h2>Selected Work</h2>
          <Link className="text" href="/projects">
            All projects ({projects.length})
          </Link>
        </div>
        <Cards featured />
        <a
          className="text repositories"
          href={profile.github + '?tab=repositories'}
        >
          View all repositories on GitHub
        </a>
      </section>
      <section id="experience">
        <h2>Professional Experience</h2>
        <div className="entry">
          <span className="icon">
            <BriefcaseBusiness />
          </span>
          <div>
            <div className="line">
              <h3>{experience.role}</h3>
              <small>{experience.period}</small>
            </div>
            {experience.location}
            <p>{experience.summary}</p>
            <ul className="contributions">
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="skills">
        <h2>Technical Skills</h2>
        <div className="skill-grid">
          {skillGroups.map((g) => (
            <div key={g.title} className="skill">
              <h3>{g.title}</h3>

              <div>
                {g.skills.map((skill) => (
                  <span key={skill.name}>
                    {'icon' in skill ? (
                      <Image
                        unoptimized
                        src={skill.icon}
                        width={20}
                        height={20}
                        alt=""
                      />
                    ) : (
                      <skill.symbol className="skill-symbol" aria-hidden />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="skill learning">
            <h3>Currently learning</h3>

            <div className="tags">
              <small className="learning-context">{learning.context}</small>
              {learning.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="certificates">
        <div className="line">
          <h2>Certifications &amp; Achievements</h2>
          <Link className="text" href="/certificates">
            All certificates ({certificates.length})
          </Link>
        </div>
        <CertificateCards featured />
        <div id="award" className="entry">
          <span className="icon">
            <Trophy />
          </span>
          <div>
            <div className="line">
              <h3>{hackathonWinner.event}</h3>
              <small>{hackathonWinner.year}</small>
            </div>
            {hackathonWinner.track} winner · {hackathonWinner.project} ·{' '}
            <Link className="text" href="/hackathon">
              Case study
            </Link>
          </div>
        </div>
      </section>
      <section id="research">
        <h2>Research &amp; Education</h2>
        <div className="entry">
          <span className="icon">
            <BookOpen />
          </span>
          <div>
            <div className="line">
              <h3>{publication.title}</h3>
              <small>{publication.year}</small>
            </div>
            {publication.venue} ·{' '}
            <a className="text" href={publication.url}>
              View paper <ExternalLink aria-hidden />
            </a>
          </div>
        </div>
        <div id="education" className="entry">
          <span className="icon">
            <GraduationCap />
          </span>
          <div>
            <div className="line">
              <h3>{education.degree}</h3>
              <small>{education.period}</small>
            </div>
            {education.school}
          </div>
        </div>
      </section>
      <section id="github">
        <div className="line">
          <h2>GitHub Activity</h2>
          <a className="text" href={profile.github}>
            @{new URL(profile.github).pathname.slice(1)} <ExternalLink />
          </a>
        </div>
        <Contributions />
      </section>
      <section id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <div className="links">
          <a download href="/sharath-chandra-resume.pdf">
            <FileText />
            Resume
          </a>
          <a href={'mailto:' + profile.email}>
            <Mail aria-hidden />
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ExternalLink aria-hidden />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ExternalLink aria-hidden />
          </a>
        </div>
      </section>
    </main>
  );
}
