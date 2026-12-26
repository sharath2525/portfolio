import Link from 'next/link';
import { Cards } from '../components/ProjectCards';
import { profile } from '../data/profile';

export const metadata = {
  title: 'Projects | Sharath Chandra',
  description:
    'Browse Sharath Chandra’s software projects, technical notes, store releases and source code.',
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects | Sharath Chandra', url: '/projects' },
};

export default function Projects() {
  return (
    <main id="main-content">
      <section>
        <div className="line">
          <h1>All projects</h1>
          <Link className="text" href="/#work">
            Back to portfolio
          </Link>
        </div>
        <Cards />
        <a
          className="text repositories"
          href={profile.github + '?tab=repositories'}
        >
          View all repositories on GitHub
        </a>
      </section>
    </main>
  );
}
