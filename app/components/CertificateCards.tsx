import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { certificates } from '../data/certificates';

export function CertificateCards({ featured = false }) {
  const items = featured ? certificates.slice(0, 2) : certificates;
  const Heading = featured ? 'h4' : 'h2';
  return (
    <div className="cards">
      {items.map(({ issuer, title, image, badgeId }) => (
        <a
          className="credential"
          key={badgeId}
          href={`https://www.credly.com/badges/${badgeId}/public_url`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src={image} alt="" width={110} height={110} unoptimized />
          <div>
            <strong>{issuer}</strong>
            <Heading>{title}</Heading>
            <span className="text">
              Verify on Credly <ExternalLink aria-hidden />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
