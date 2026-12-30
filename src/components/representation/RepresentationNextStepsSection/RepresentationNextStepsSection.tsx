import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RepresentationMattersLabels } from '../../utils/representationMattersTranslations';
import './RepresentationNextStepsSection.css';

interface RepresentationNextStepsSectionProps {
  copy: RepresentationMattersLabels;
  onContactClick: () => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function RepresentationNextStepsSection({
  copy,
  onContactClick,
  onLinkClick,
}: RepresentationNextStepsSectionProps) {
  const internalLinks = [
    { route: 'programs', href: '/programs', label: copy.navProg },
    { route: 'industries', href: '/industries', label: copy.navIndustries },
    { route: 'mice', href: '/mice', label: copy.navMice },
    { route: 'faq', href: '/faq', label: copy.navFaq },
  ];

  return (
    <div className="rep-next-steps">
      <div className="rep-next-steps-body">
        <span className="rep-next-steps-eyebrow">{copy.footDesk}</span>
        <h2 className="rep-next-steps-title">{copy.ctaTitle}</h2>
        <p className="rep-next-steps-desc">{copy.ctaDesc}</p>
        <div className="rep-next-steps-links">
          {internalLinks.map((link) => (
            <a
              key={link.route}
              href={link.href}
              onClick={(e) => onLinkClick(e, link.route)}
              className="rep-next-steps-link"
            >
              <span>{link.label}</span>
              <ArrowRight className="rep-next-steps-link-icon" />
            </a>
          ))}
        </div>
      </div>

      <button onClick={onContactClick} className="rep-next-steps-cta-btn">
        <span>{copy.btnContactOurDesk}</span>
        <ArrowRight className="rep-next-steps-cta-icon" />
      </button>
    </div>
  );
}
