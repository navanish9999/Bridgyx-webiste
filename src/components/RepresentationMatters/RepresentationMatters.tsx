import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../../LanguageContext';
import {
  getRepresentationMattersData,
  getRepresentationMattersLabels,
} from '../utils/representationMattersTranslations';
import RepresentationComparisonSection from '../representation/RepresentationComparisonSection/RepresentationComparisonSection';
import RepresentationConduitSection from '../representation/RepresentationConduitSection/RepresentationConduitSection';
import ExecutionMethodologySection from '../representation/ExecutionMethodologySection/ExecutionMethodologySection';
import TwelveMonthJourneySection from '../representation/TwelveMonthJourneySection/TwelveMonthJourneySection';
import RepresentationNextStepsSection from '../representation/RepresentationNextStepsSection/RepresentationNextStepsSection';
import './RepresentationMatters.css';

interface RepresentationMattersProps {
  onContactClick: () => void;
  onNavigate?: (route: string) => void;
}

export default function RepresentationMatters({
  onContactClick,
  onNavigate,
}: RepresentationMattersProps) {
  const { language } = useLanguage();
  const copy = getRepresentationMattersLabels(language);
  const { traditionalProblems, representationPillars, stepsList, journeyDetails } =
    getRepresentationMattersData(language);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="rep-page">
      <div className="rep-container">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-400">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'overview')}
                className="hover:text-gold-600 transition-colors"
              >
                {copy.navHome}
              </a>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-slate-300" />
            </li>
            <li className="text-navy-900 font-semibold" aria-current="page">
              {copy.navRep}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl mb-16">
          <span className="rep-eyebrow">{copy.repLabel}</span>
          <h1 className="rep-title">{copy.repTitle}</h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {copy.repDesc}
          </p>
        </div>

        <RepresentationComparisonSection
          copy={copy}
          traditionalProblems={traditionalProblems}
          representationPillars={representationPillars}
        />

        <RepresentationConduitSection copy={copy} />

        <ExecutionMethodologySection copy={copy} stepsList={stepsList} />

        <TwelveMonthJourneySection copy={copy} journeyDetails={journeyDetails} />

        <RepresentationNextStepsSection
          copy={copy}
          onContactClick={onContactClick}
          onLinkClick={handleLinkClick}
        />
      </div>
    </div>
  );
}
