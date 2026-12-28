import Link from 'next/link';
import { profile } from '../data/profile';
import { CopyEmail } from './Actions';

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-columns">
        <div>
          <strong>
            {profile.shortName}
            <span>.</span>
          </strong>
          <span>{profile.role}</span>
          <span>{profile.location}</span>
        </div>
        <div>
          <strong>Portfolio</strong>
          <Link href="/#about">Introduction</Link>
          <Link href="/#work">Selected work</Link>
          <Link href="/projects">All projects</Link>
          <Link href="/#github">GitHub activity</Link>
        </div>
        <div>
          <strong>Background</strong>
          <Link href="/#experience">Experience</Link>
          <Link href="/#skills">Technical skills</Link>
          <Link href="/certificates">Certifications</Link>
          <Link href="/#award">Achievements</Link>
          <Link href="/#research">Research</Link>
          <Link href="/#education">Education</Link>
        </div>
        <div>
          <strong>Contact</strong>
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <CopyEmail email={profile.email} />
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a download href="/sharath-chandra-resume.pdf">
            Resume ↓
          </a>
        </div>
      </div>
      <div className="line">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
