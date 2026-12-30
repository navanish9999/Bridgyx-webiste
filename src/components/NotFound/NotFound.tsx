import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import './NotFound.css';

interface NotFoundProps {
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function NotFound({ onNavigate, onContactClick }: NotFoundProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon-badge">
          <Compass className="not-found-icon" />
        </div>
        <span className="not-found-code">ERROR 404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-desc">
          The page you requested does not exist or has moved. Return to our main hub to explore
          India market entry consulting, industry pathways, and growth programs.
        </p>

        <div className="not-found-actions">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'overview')}
            className="not-found-home-btn"
          >
            <span>Return Home</span>
            <ArrowRight className="not-found-home-arrow" />
          </a>
          <button onClick={onContactClick} className="not-found-contact-btn">
            Connect With BRIDGYX
          </button>
        </div>

        <div className="not-found-links">
          <a
            href="/programs"
            onClick={(e) => handleLinkClick(e, 'programs')}
            className="not-found-link"
          >
            Growth Programs
          </a>
          <a
            href="/industries"
            onClick={(e) => handleLinkClick(e, 'industries')}
            className="not-found-link"
          >
            Industries
          </a>
          <a
            href="/why-representation"
            onClick={(e) => handleLinkClick(e, 'why-representation')}
            className="not-found-link"
          >
            Market Representation
          </a>
          <a href="/faq" onClick={(e) => handleLinkClick(e, 'faq')} className="not-found-link">
            FAQ
          </a>
        </div>
      </div>
    </div>
  );
}
