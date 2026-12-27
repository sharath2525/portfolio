import Link from 'next/link';
import { CertificateCards } from '../components/CertificateCards';

export const metadata = {
  title: 'Certificates | Sharath Chandra',
  description:
    'Browse Sharath Chandra’s certificates and skill badges with public Credly verification links.',
  alternates: { canonical: '/certificates' },
  openGraph: { title: 'Certificates | Sharath Chandra', url: '/certificates' },
};

export default function Certificates() {
  return (
    <main id="main-content">
      <section>
        <div className="line">
          <h1>All certificates</h1>
          <Link className="text" href="/#certificates">
            Back to portfolio
          </Link>
        </div>
        <CertificateCards />
      </section>
    </main>
  );
}
