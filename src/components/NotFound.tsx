import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';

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
    <div className="bg-white min-h-[70vh] flex items-center justify-center py-20 px-6">
      <div className="max-w-xl text-center">
        <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-200/60 text-gold-600 flex items-center justify-center mx-auto mb-6">
          <Compass className="w-6 h-6" />
        </div>
        <span className="font-mono text-xs font-bold tracking-[3px] text-gold-600 uppercase block mb-2">
          ERROR 404
        </span>
        <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 font-light leading-relaxed mb-8">
          The page you requested does not exist or has moved. Return to our main hub to explore India market entry consulting, industry pathways, and growth programs.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'overview')}
            className="px-7 py-3.5 bg-navy-900 hover:bg-black text-white text-xs font-bold tracking-widest uppercase rounded-xl inline-flex items-center justify-center gap-x-2 transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4 text-gold-500" />
          </a>
          <button
            onClick={onContactClick}
            className="px-7 py-3.5 border border-slate-200 hover:border-navy-900 text-navy-900 text-xs font-bold tracking-widest uppercase rounded-xl cursor-pointer transition-colors"
          >
            Connect With BRIDGYX
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <a href="/programs" onClick={(e) => handleLinkClick(e, 'programs')} className="hover:text-gold-600 transition-colors">
            Growth Programs
          </a>
          <a href="/industries" onClick={(e) => handleLinkClick(e, 'industries')} className="hover:text-gold-600 transition-colors">
            Industries
          </a>
          <a href="/why-representation" onClick={(e) => handleLinkClick(e, 'why-representation')} className="hover:text-gold-600 transition-colors">
            Market Representation
          </a>
          <a href="/faq" onClick={(e) => handleLinkClick(e, 'faq')} className="hover:text-gold-600 transition-colors">
            FAQ
          </a>
        </div>
      </div>
    </div>
  );
}
