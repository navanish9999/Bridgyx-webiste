import React from 'react';
import { Briefcase, CalendarCheck2, MapPin } from 'lucide-react';
import type { CustomerRecord } from '../../../utils/customerRecords';
import type { PortalTranslations } from '../../utils/portalTranslations';
import './CustomerPortalView.css';

interface CustomerPortalViewProps {
  copy: PortalTranslations;
  records: CustomerRecord[];
}

export default function CustomerPortalView({
  copy,
  records,
}: CustomerPortalViewProps) {
  return (
    <div className="customer-portal">
      <div className="customer-portal-header">
        <span className="customer-portal-eyebrow">{copy.customerSectionEyebrow}</span>
        <h2 className="customer-portal-title">{copy.customerListTitle}</h2>
        <p className="customer-portal-desc">{copy.customerListDesc}</p>
      </div>

      {records.length === 0 ? (
        <div className="customer-portal-empty">{copy.emptyCustomerList}</div>
      ) : (
        <div className="customer-records-grid">
          {records.map((record) => (
            <article key={record.id} className="customer-record-card">
              <div>
                <div className="customer-record-top">
                  <span className="customer-record-program">{record.program}</span>
                  <span className="customer-record-status">{record.status}</span>
                </div>

                <h3 className="customer-record-company">{record.companyName}</h3>
              </div>

              <div className="customer-record-meta">
                <div className="customer-meta-item">
                  <Briefcase className="customer-meta-icon" />
                  <div>
                    <span className="customer-meta-label">{copy.labelSector}</span>
                    <span className="customer-meta-value">{record.sector}</span>
                  </div>
                </div>

                <div className="customer-meta-item">
                  <MapPin className="customer-meta-icon" />
                  <div>
                    <span className="customer-meta-label">{copy.labelRegion}</span>
                    <span className="customer-meta-value">{record.targetRegion}</span>
                  </div>
                </div>
              </div>

              <div className="customer-record-section">
                <span className="customer-meta-label">{copy.labelNotes}</span>
                <p className="customer-record-notes">{record.summaryNotes}</p>
              </div>

              <div className="customer-record-milestone">
                <CalendarCheck2 className="customer-milestone-icon" />
                <div>
                  <span className="customer-meta-label">{copy.labelMilestone}</span>
                  <div className="customer-milestone-text">{record.nextMilestone}</div>
                </div>
              </div>

              <div className="customer-record-footer">
                <span>
                  {copy.labelUpdatedBy}: {record.updatedBy}
                </span>
                <span>{new Date(record.updatedAt).toLocaleDateString()}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
