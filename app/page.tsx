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
import { Engineering } from './components/Engineering';
import { Skyline } from './components/illustrations/Skyline';

const structuredProfile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description:
    'Software engineer working on enterprise applications, automation and developer tools.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    'Generative AI',
    'Retrieval-Augmented Generation',
    'AI agents',
    'LLM applications',
    'Prompt engineering',
    'LLM evaluation',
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
          <strong className="role">{profile.headline}</strong>
          <div className="employment">{profile.employment}</div>
          <div className="specialties">{profile.specialties}</div>
          <small className="location">
            <MapPin size={15} />
            {profile.location} · <HyderabadTime />
          </small>
          <p>{profile.introduction}</p>
          <div className="social">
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
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Email Sharath in Gmail (opens in a new tab)"
              title="Compose in Gmail"
            >
              <Mail aria-hidden />
              Email
            </a>
          </div>
        </div>
        <div className="art">
          <Skyline />
          {profile.availability && (
            <small className="available">{profile.availability}</small>
          )}
        </div>
      </section>
      <section id="skills">
        <h2>Technical Skills</h2>
        <div className="skill-grid">
          {skillGroups.map((g) => (
            <div key={g.title} className="skill">
              <h3>{g.title}</h3>
              <p>{g.example}</p>
              <div>
                {g.skills.map((skill) => (
                  <span key={skill.name}>
                    <Image src={skill.icon} width={22} height={22} alt="" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="skill learning">
            <h3>Currently learning</h3>
            <p>{learning.description}</p>
            <div className="tags">
              {learning.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="work">
        <div className="line">
          <h2>Featured Projects</h2>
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
      <section id="github">
        <div className="line">
          <h2>GitHub Activity</h2>
          <a className="text" href={profile.github}>
            @{new URL(profile.github).pathname.slice(1)} <ExternalLink />
          </a>
        </div>
        <Contributions />
      </section>
      <section id="certificates">
        <div className="line">
          <h2>Featured Certificates</h2>
          <Link className="text" href="/certificates">
            All certificates ({certificates.length})
          </Link>
        </div>
        <CertificateCards featured />
      </section>
      <Engineering />
      <section id="experience">
        <h2>Professional Experience</h2>
        <div className="entry">
          <span className="icon">
            <BriefcaseBusiness />
          </span>
          <div>
            <div className="line">
              <h3>{experience.company}</h3>
              <small>{experience.period}</small>
            </div>
            <strong>{experience.role}</strong> · {experience.location}
            <p>{experience.summary}</p>
            <ul className="contributions">
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="award">
        <h2>Achievements</h2>
        <div className="entry">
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
        <h2>Research &amp; Publications</h2>
        <div className="entry">
          <span className="icon">
            <BookOpen />
          </span>
          <div>
            <div className="line">
              <h3>{publication.title}</h3>
              <small>{publication.year}</small>
            </div>
            {publication.venue}
          </div>
        </div>
      </section>
      <section id="education">
        <h2>Education</h2>
        <div className="entry">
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
      <section id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <div className="links">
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
