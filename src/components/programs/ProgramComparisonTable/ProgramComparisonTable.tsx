import React from 'react';
import type { LanguageCode } from '../../../translations';
import { getExtraTranslation } from '../../utils/growthProgramsTranslations';
import './ProgramComparisonTable.css';

interface ProgramComparisonTableProps {
  language: LanguageCode;
}

const COMPARISON_ROWS = [
  { dimKey: 'progCompDimObjective', maKey: 'progCompMADescObjective', gpKey: 'progCompGPDescObjective' },
  { dimKey: 'progCompDimTimeline', maKey: 'progCompMADescTimeline', gpKey: 'progCompGPDescTimeline' },
  { dimKey: 'progCompDimSupport', maKey: 'progCompMADescSupport', gpKey: 'progCompGPDescSupport' },
  { dimKey: 'progCompDimPipeline', maKey: 'progCompMADescPipeline', gpKey: 'progCompGPDescPipeline' },
  { dimKey: 'progCompDimLifecycle', maKey: 'progCompMADescLifecycle', gpKey: 'progCompGPDescLifecycle' },
] as const;

export default function ProgramComparisonTable({ language }: ProgramComparisonTableProps) {
  return (
    <div
      id="program-comparison-grid-container"
      className="program-comparison-box"
    >
      <div className="min-w-[700px]">
        <span
          id="prog-comparison-header"
          className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1"
        >
          {getExtraTranslation(language, 'progCompHeader')}
        </span>
        <h2 id="prog-comparison-title" className="font-serif text-xl text-navy-900 mb-8">
          {getExtraTranslation(language, 'progCompTitle')}
        </h2>

        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-left text-[10px] font-bold text-navy-900 uppercase tracking-wider">
              <th className="pb-4 w-1/4">{getExtraTranslation(language, 'progCompDimension')}</th>
              <th className="pb-4 w-3/8 text-slate-500">
                {getExtraTranslation(language, 'progCompMarketAccess')}
              </th>
              <th className="pb-4 w-3/8 text-gold-600">
                {getExtraTranslation(language, 'progCompGrowthPartner')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 text-slate-600">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.dimKey}>
                <td className="py-4 font-bold text-navy-900">
                  {getExtraTranslation(language, row.dimKey)}
                </td>
                <td className="py-4 font-light">{getExtraTranslation(language, row.maKey)}</td>
                <td className="py-4 font-light text-navy-900 font-medium">
                  {getExtraTranslation(language, row.gpKey)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
