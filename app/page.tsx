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

function Circuit() {
  const path = 'M12 0V10L20 18H174L190 34H300L308 42V52';
  return (
    <svg className="join" viewBox="0 0 320 52" aria-hidden="true">
      <path d={path} />
      <path className="pulse" pathLength={100} d={path} />
      <path d="M82 18l10 -10h36M240 34l-10 10h-32" opacity=".7" />
      {[
        [12, 0],
        [308, 52],
        [128, 8],
        [198, 44],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" />
      ))}
    </svg>
  );
}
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
      <div className="story">
        <h2>A little about me</h2>
        <div className="about-stack">
          {' '}
          <section id="experience">
            <h3>Professional Experience</h3>
            <div className="entry">
              <span className="icon">
                <BriefcaseBusiness />
              </span>
              <div>
                <div className="line">
                  <h4>{experience.role}</h4>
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
          <Circuit />
          <section id="skills">
            <h3>Technical Skills</h3>
            <div className="skill-grid">
              {skillGroups.map((g) => (
                <div key={g.title} className="skill">
                  <h4>{g.title}</h4>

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
                <h4>Currently learning</h4>

                <div className="tags">
                  <small className="learning-context">{learning.context}</small>
                  {learning.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <Circuit />
          <section id="certificates">
            <div className="line">
              <h3>Certifications &amp; Achievements</h3>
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
                  <h4>{hackathonWinner.event}</h4>
                  <small>{hackathonWinner.year}</small>
                </div>
                {hackathonWinner.track} winner · {hackathonWinner.project} ·{' '}
                <Link className="text" href="/hackathon">
                  Case study
                </Link>
              </div>
            </div>
          </section>
          <Circuit />
          <section id="research">
            <h3>Research &amp; Education</h3>
            <div className="entry">
              <span className="icon">
                <BookOpen />
              </span>
              <div>
                <div className="line">
                  <h4>{publication.title}</h4>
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
                  <h4>{education.degree}</h4>
                  <small>{education.period}</small>
                </div>
                {education.school}
              </div>
            </div>
          </section>
        </div>
      </div>{' '}
      <section id="github">
        <div className="line">
          <h2>GitHub Activity</h2>
          <a className="text" href={profile.github}>
            @{new URL(profile.github).pathname.slice(1)} <ExternalLink />
          </a>
        </div>
        <Contributions />
      </section>
    </main>
  );
}
