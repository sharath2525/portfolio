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
import {
  education,
  experience,
  hackathonWinner,
  profile,
  projects,
  publication,
  skillGroups,
} from './content';
import { siteUrl } from './site-config';
import { Cards } from './cards';
import { Contributions, HyderabadTime } from './controls';
import { Skyline } from './skyline';

const structuredProfile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description: `${profile.role} building ${profile.targetRole} solutions and pursuing related AI engineering roles.`,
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
          <small className="location">
            <MapPin size={15} />
            {profile.location} · <HyderabadTime />
          </small>
          <h1>
            {profile.shortName}
            <span>.</span>
          </h1>
          <strong className="role">Software Developer</strong>
          <div className="specialties">
            Applied AI · Backend Engineering · Automation
          </div>
          <p>
            I build developer tools, browser extensions and AI agents with
            Python and TypeScript. My projects range from saving local code
            snapshots to carrying context between AI conversations.
          </p>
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
            <a href={'mailto:' + profile.email}>
              <Mail />
              Email
            </a>
          </div>
        </div>
        <div className="art">
          <Skyline />
          <small className="available">Open to AI / GenAI roles</small>
        </div>
      </section>
      <section id="work">
        <div className="line">
          <h2>Featured projects</h2>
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
      <section id="skills">
        <h2>Skills</h2>
        {skillGroups.map((g) => (
          <div key={g.title} className="skill">
            <strong>{g.title}</strong>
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
        <p>
          I use LangGraph, vector search and retrieval-augmented generation
          (RAG) to build LLM applications. I also work on prompt evaluation and
          workflow automation.
        </p>
      </section>
      <section>
        <div className="line">
          <h2>GitHub activity</h2>
          <a className="text" href={profile.github}>
            @sharath2525 <ExternalLink />
          </a>
        </div>
        <Contributions />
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
      <section id="education">
        <h2>Education &amp; research</h2>
        <div className="entry">
          <span className="icon">
            <GraduationCap />
          </span>
          <div>
            <div className="line">
              <h3>{education.degree}</h3>
              <small>{education.period}</small>
            </div>
            {education.school} · {education.score}
          </div>
        </div>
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
      <section id="experience">
        <h2>Work experience</h2>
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
            <details>
              <summary>Responsibilities</summary>
              <ul>
                {experience.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
