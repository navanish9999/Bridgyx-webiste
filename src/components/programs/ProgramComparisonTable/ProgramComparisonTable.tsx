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
    <div id="program-comparison-grid-container" className="program-comparison-box">
      <div className="program-comparison-inner">
        <span id="prog-comparison-header" className="program-comparison-eyebrow">
          {getExtraTranslation(language, 'progCompHeader')}
        </span>
        <h2 id="prog-comparison-title" className="program-comparison-title">
          {getExtraTranslation(language, 'progCompTitle')}
        </h2>

        <table className="program-comparison-table">
          <thead>
            <tr className="program-comparison-thead-row">
              <th className="program-comparison-th program-comparison-th--dim">
                {getExtraTranslation(language, 'progCompDimension')}
              </th>
              <th className="program-comparison-th program-comparison-th--ma">
                {getExtraTranslation(language, 'progCompMarketAccess')}
              </th>
              <th className="program-comparison-th program-comparison-th--gp">
                {getExtraTranslation(language, 'progCompGrowthPartner')}
              </th>
            </tr>
          </thead>
          <tbody className="program-comparison-tbody">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.dimKey} className="program-comparison-row">
                <td className="program-comparison-cell program-comparison-cell--dim">
                  {getExtraTranslation(language, row.dimKey)}
                </td>
                <td className="program-comparison-cell program-comparison-cell--ma">
                  {getExtraTranslation(language, row.maKey)}
                </td>
                <td className="program-comparison-cell program-comparison-cell--gp">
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
