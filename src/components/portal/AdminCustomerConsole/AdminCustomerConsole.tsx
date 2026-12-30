import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Loader2,
  Pencil,
  PlusCircle,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { ADMIN_USERS } from '../../../utils/authUsers';
import {
  PROGRAM_OPTIONS,
  STATUS_OPTIONS,
  type CustomerAccount,
  type CustomerRecord,
  type EngagementStatus,
  type NewCustomerRecordInput,
  type PortalDataPayload,
} from '../../../utils/customerRecords';
import type { PortalTranslations } from '../../utils/portalTranslations';
import './AdminCustomerConsole.css';

interface AdminCustomerConsoleProps {
  copy: PortalTranslations;
  adminUsername: string;
  customers: CustomerAccount[];
  records: CustomerRecord[];
  onAddCustomerAccount: (username: string, password: string) => PortalDataPayload;
  onDeleteCustomerAccount: (username: string) => PortalDataPayload;
  onAddRecord: (input: NewCustomerRecordInput) => PortalDataPayload;
  onUpdateRecord: (id: string, input: NewCustomerRecordInput) => PortalDataPayload;
  onDeleteRecord: (id: string) => PortalDataPayload;
  onDeleteAllRecords: () => PortalDataPayload;
}

interface PrResult {
  prUrl: string;
  prNumber: number;
}

export default function AdminCustomerConsole({
  copy,
  adminUsername,
  customers,
  records,
  onAddCustomerAccount,
  onDeleteCustomerAccount,
  onAddRecord,
  onUpdateRecord,
  onDeleteRecord,
  onDeleteAllRecords,
}: AdminCustomerConsoleProps) {
  const defaultCustomer = customers[0]?.username || '';

  const [editingId, setEditingId] = useState<string | null>(null);
  const [customerUsername, setCustomerUsername] = useState<string>(defaultCustomer);
  const [companyName, setCompanyName] = useState<string>('');
  const [program, setProgram] = useState<string>(PROGRAM_OPTIONS[0]);
  const [sector, setSector] = useState<string>('');
  const [targetRegion, setTargetRegion] = useState<string>('');
  const [status, setStatus] = useState<EngagementStatus>('Onboarding');
  const [nextMilestone, setNextMilestone] = useState<string>('');
  const [summaryNotes, setSummaryNotes] = useState<string>('');
  const [filterCustomer, setFilterCustomer] = useState<string>('all');

  const [showNewCustomerForm, setShowNewCustomerForm] = useState<boolean>(false);
  const [newCustUsername, setNewCustUsername] = useState<string>('');
  const [newCustPassword, setNewCustPassword] = useState<string>('');
  const [customerFormError, setCustomerFormError] = useState<string>('');
  const [customerAddedBanner, setCustomerAddedBanner] = useState<boolean>(false);

  const [formError, setFormError] = useState<string>('');
  const [isPublishingPr, setIsPublishingPr] = useState<boolean>(false);
  const [prResult, setPrResult] = useState<PrResult | null>(null);
  const [prNotice, setPrNotice] = useState<string>('');
  const [confirmDeleteAll, setConfirmDeleteAll] = useState<boolean>(false);

  const triggerPublishPr = async (payload: PortalDataPayload, summary: string) => {
    setIsPublishingPr(true);
    setPrResult(null);
    setPrNotice('');

    try {
      const response = await fetch('/api/publish-pr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminUsername,
          summary,
          customers: payload.customers,
          records: payload.records,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        prUrl?: string;
        prNumber?: number;
        error?: string;
      };

      if (!response.ok || !data.prUrl || !data.prNumber) {
        setPrNotice(data.error || copy.prFallbackNotice);
        return;
      }

      setPrResult({ prUrl: data.prUrl, prNumber: data.prNumber });
    } catch {
      setPrNotice(copy.prFallbackNotice);
    } finally {
      setIsPublishingPr(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setCompanyName('');
    setProgram(PROGRAM_OPTIONS[0]);
    setSector('');
    setTargetRegion('');
    setStatus('Onboarding');
    setNextMilestone('');
    setSummaryNotes('');
    setFormError('');
  };

  const handleCreateCustomer = () => {
    const cleanUsername = newCustUsername.trim();
    if (!cleanUsername || !newCustPassword) {
      setCustomerFormError(copy.customerMissingError);
      return;
    }

    const exists =
      ADMIN_USERS.some((u) => u.username === cleanUsername) ||
      customers.some((c) => c.username === cleanUsername);

    if (exists) {
      setCustomerFormError(copy.customerExistsError);
      return;
    }

    onAddCustomerAccount(cleanUsername, newCustPassword);
    setCustomerUsername(cleanUsername);
    setNewCustUsername('');
    setNewCustPassword('');
    setCustomerFormError('');
    setShowNewCustomerForm(false);
    setCustomerAddedBanner(true);
  };

  const handleEditClick = (record: CustomerRecord) => {
    setEditingId(record.id);
    setCustomerUsername(record.customerUsername);
    setCompanyName(record.companyName);
    setProgram(record.program);
    setSector(record.sector);
    setTargetRegion(record.targetRegion);
    setStatus(record.status);
    setNextMilestone(record.nextMilestone);
    setSummaryNotes(record.summaryNotes);
    setFormError('');
    setPrNotice('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customerUsername) {
      setFormError(copy.validationSelectCustomer);
      return;
    }
    if (!companyName.trim() || !summaryNotes.trim()) {
      setFormError(copy.validationMissing);
      return;
    }

    const payload: NewCustomerRecordInput = {
      customerUsername,
      companyName: companyName.trim(),
      program,
      sector: sector.trim() || 'Cross-Sector B2B',
      targetRegion: targetRegion.trim() || 'Pan-India',
      status,
      nextMilestone: nextMilestone.trim() || 'Pending upcoming milestone confirmation',
      summaryNotes: summaryNotes.trim(),
      updatedBy: adminUsername,
    };

    const nextPortalData = editingId
      ? onUpdateRecord(editingId, payload)
      : onAddRecord(payload);

    const summary = editingId
      ? `Update ${payload.companyName} (${customerUsername})`
      : `Add ${payload.companyName} for ${customerUsername}`;

    resetForm();
    setCustomerAddedBanner(false);
    await triggerPublishPr(nextPortalData, summary);
  };

  const visibleRecords =
    filterCustomer === 'all'
      ? records
      : records.filter((rec) => rec.customerUsername === filterCustomer);

  return (
    <div className="admin-console">
      {/* Left column: Admin Form */}
      <div className="admin-form-card">
        <span className="admin-form-eyebrow">{copy.adminSectionEyebrow}</span>
        <h2 className="admin-form-title">
          {editingId ? copy.adminFormEditTitle : copy.adminFormTitle}
        </h2>
        <p className="admin-form-desc">{copy.adminFormDesc}</p>

        <form className="admin-form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="admin-form-alert admin-form-alert--error" role="alert">
              <AlertCircle className="admin-alert-icon" />
              <span>{formError}</span>
            </div>
          )}

          {customerAddedBanner && (
            <div className="admin-form-alert admin-form-alert--success" role="status">
              <CheckCircle2 className="admin-alert-icon" />
              <span>{copy.customerCreatedBanner}</span>
            </div>
          )}

          {prResult && (
            <div className="admin-form-alert admin-form-alert--success" role="status">
              <CheckCircle2 className="admin-alert-icon" />
              <div className="admin-pr-banner">
                <span>
                  {copy.prCreatedPrefix} <strong>#{prResult.prNumber}</strong>
                </span>
                <a
                  href={prResult.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-pr-link"
                >
                  <span>{copy.prOpenLink}</span>
                  <ExternalLink className="admin-btn-svg" />
                </a>
              </div>
            </div>
          )}

          {prNotice && (
            <div className="admin-form-alert admin-form-alert--warning" role="status">
              <AlertCircle className="admin-alert-icon" />
              <span>{prNotice}</span>
            </div>
          )}

          <div className="admin-field">
            <div className="admin-label-row">
              <label htmlFor="admin-customer-select" className="admin-label">
                {copy.fieldCustomer}
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowNewCustomerForm((prev) => !prev);
                  setCustomerFormError('');
                }}
                className="admin-new-customer-toggle"
              >
                {copy.btnNewCustomer}
              </button>
            </div>
            <div className="admin-select-wrap">
              <select
                id="admin-customer-select"
                value={customerUsername}
                onChange={(e) => {
                  setCustomerUsername(e.target.value);
                  if (formError) setFormError('');
                }}
                className="admin-select"
              >
                {customers.length === 0 ? (
                  <option value="">{copy.noCustomersOption}</option>
                ) : (
                  customers.map((acc) => (
                    <option key={acc.username} value={acc.username}>
                      {acc.username}
                    </option>
                  ))
                )}
              </select>
              <ChevronDown className="admin-select-chevron" aria-hidden="true" />
            </div>
          </div>

          {showNewCustomerForm && (
            <div className="admin-new-customer-box">
              <span className="admin-new-customer-title">{copy.newCustomerTitle}</span>

              {customerFormError && (
                <div className="admin-form-alert admin-form-alert--error" role="alert">
                  <AlertCircle className="admin-alert-icon" />
                  <span>{customerFormError}</span>
                </div>
              )}

              <div className="admin-form-row">
                <div className="admin-field">
                  <label htmlFor="new-customer-username" className="admin-label">
                    {copy.newCustomerUsername}
                  </label>
                  <input
                    id="new-customer-username"
                    type="text"
                    value={newCustUsername}
                    onChange={(e) => {
                      setNewCustUsername(e.target.value);
                      if (customerFormError) setCustomerFormError('');
                    }}
                    placeholder={copy.newCustomerUsernamePlaceholder}
                    className="admin-input"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="new-customer-password" className="admin-label">
                    {copy.newCustomerPassword}
                  </label>
                  <input
                    id="new-customer-password"
                    type="text"
                    value={newCustPassword}
                    onChange={(e) => {
                      setNewCustPassword(e.target.value);
                      if (customerFormError) setCustomerFormError('');
                    }}
                    placeholder={copy.newCustomerPasswordPlaceholder}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-new-customer-actions">
                <button
                  type="button"
                  onClick={handleCreateCustomer}
                  className="admin-new-customer-save"
                >
                  <UserPlus className="admin-btn-svg" />
                  <span>{copy.btnCreateCustomer}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewCustomerForm(false);
                    setCustomerFormError('');
                  }}
                  className="admin-new-customer-cancel"
                >
                  {copy.btnCancelNewCustomer}
                </button>
              </div>
            </div>
          )}

          <div className="admin-field">
            <label htmlFor="admin-company-input" className="admin-label">
              {copy.fieldCompany}
            </label>
            <input
              id="admin-company-input"
              type="text"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={copy.fieldCompanyPlaceholder}
              className="admin-input"
              required
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="admin-program-select" className="admin-label">
                {copy.fieldProgram}
              </label>
              <div className="admin-select-wrap">
                <select
                  id="admin-program-select"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="admin-select"
                >
                  {PROGRAM_OPTIONS.map((prog) => (
                    <option key={prog} value={prog}>
                      {prog}
                    </option>
                  ))}
                </select>
                <ChevronDown className="admin-select-chevron" aria-hidden="true" />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="admin-status-select" className="admin-label">
                {copy.fieldStatus}
              </label>
              <div className="admin-select-wrap">
                <select
                  id="admin-status-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as EngagementStatus)}
                  className="admin-select"
                >
                  {STATUS_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="admin-select-chevron" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="admin-sector-input" className="admin-label">
                {copy.fieldSector}
              </label>
              <input
                id="admin-sector-input"
                type="text"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                placeholder={copy.fieldSectorPlaceholder}
                className="admin-input"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="admin-region-input" className="admin-label">
                {copy.fieldRegion}
              </label>
              <input
                id="admin-region-input"
                type="text"
                value={targetRegion}
                onChange={(e) => setTargetRegion(e.target.value)}
                placeholder={copy.fieldRegionPlaceholder}
                className="admin-input"
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="admin-milestone-input" className="admin-label">
              {copy.fieldMilestone}
            </label>
            <input
              id="admin-milestone-input"
              type="text"
              value={nextMilestone}
              onChange={(e) => setNextMilestone(e.target.value)}
              placeholder={copy.fieldMilestonePlaceholder}
              className="admin-input"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-notes-input" className="admin-label">
              {copy.fieldNotes}
            </label>
            <textarea
              id="admin-notes-input"
              value={summaryNotes}
              onChange={(e) => {
                setSummaryNotes(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={copy.fieldNotesPlaceholder}
              className="admin-textarea"
              required
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" disabled={isPublishingPr} className="admin-submit-btn">
              {isPublishingPr ? (
                <Loader2 className="admin-submit-icon admin-spin-icon" />
              ) : (
                <PlusCircle className="admin-submit-icon" />
              )}
              <span>
                {isPublishingPr
                  ? copy.prCreating
                  : editingId
                  ? copy.btnSaveChanges
                  : copy.btnAddRecord}
              </span>
            </button>

            {editingId && (
              <button type="button" onClick={resetForm} className="admin-cancel-btn">
                {copy.btnCancelEdit}
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Right column: All Customers List */}
      <div className="admin-records-panel">
        <div className="admin-records-header">
          <div className="admin-records-header-top">
            <h2 className="admin-records-title">
              {copy.listTitle} ({visibleRecords.length})
            </h2>

            <div className="admin-bulk-actions">
              {confirmDeleteAll ? (
                <div className="admin-confirm-bar">
                  <button
                    type="button"
                    onClick={async () => {
                      resetForm();
                      setCustomerUsername('');
                      setFilterCustomer('all');
                      const nextData = onDeleteAllRecords();
                      setConfirmDeleteAll(false);
                      await triggerPublishPr(
                        nextData,
                        'Clear all customer accounts and records'
                      );
                    }}
                    className="admin-confirm-btn"
                  >
                    {copy.btnConfirmDeleteAll}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAll(false)}
                    className="admin-confirm-cancel"
                  >
                    {copy.btnCancelDeleteAll}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={(records.length === 0 && customers.length === 0) || isPublishingPr}
                  onClick={() => setConfirmDeleteAll(true)}
                  className="admin-delete-all-btn"
                >
                  <Trash2 className="admin-btn-svg" />
                  <span>{copy.btnDeleteAll}</span>
                </button>
              )}
            </div>
          </div>

          <div className="admin-filter-group">
            <button
              type="button"
              onClick={() => setFilterCustomer('all')}
              className={`admin-filter-btn ${
                filterCustomer === 'all' ? 'admin-filter-btn--active' : ''
              }`}
            >
              {copy.filterAll}
            </button>
            {customers.map((acc) => (
              <div
                key={acc.username}
                className={`admin-filter-pill ${
                  filterCustomer === acc.username ? 'admin-filter-pill--active' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setFilterCustomer(acc.username)}
                  className="admin-filter-pill-btn"
                >
                  {acc.username}
                </button>
                <button
                  type="button"
                  disabled={isPublishingPr}
                  aria-label={`Delete customer ${acc.username}`}
                  title={`Delete customer ${acc.username}`}
                  onClick={async () => {
                    const nextData = onDeleteCustomerAccount(acc.username);
                    if (filterCustomer === acc.username) {
                      setFilterCustomer('all');
                    }
                    if (customerUsername === acc.username) {
                      setCustomerUsername(nextData.customers[0]?.username || '');
                    }
                    await triggerPublishPr(
                      nextData,
                      `Remove customer ${acc.username}`
                    );
                  }}
                  className="admin-filter-remove-btn"
                >
                  <X className="admin-btn-svg" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {visibleRecords.length === 0 ? (
          <div className="admin-empty-box">{copy.emptyAdminList}</div>
        ) : (
          <div className="admin-records-list">
            {visibleRecords.map((record) => (
              <article key={record.id} className="admin-record-card">
                <div className="admin-record-top">
                  <div className="admin-record-badges">
                    <span className="admin-customer-pill">
                      {copy.labelCustomerTag}: {record.customerUsername}
                    </span>
                    <span className="admin-status-pill">{record.status}</span>
                  </div>

                  <div className="admin-record-actions">
                    <button
                      type="button"
                      onClick={() => handleEditClick(record)}
                      className="admin-icon-btn"
                    >
                      <Pencil className="admin-btn-svg" />
                      <span>{copy.btnEdit}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isPublishingPr}
                      onClick={async () => {
                        if (editingId === record.id) resetForm();
                        const nextData = onDeleteRecord(record.id);
                        await triggerPublishPr(
                          nextData,
                          `Remove ${record.companyName} (${record.customerUsername})`
                        );
                      }}
                      className="admin-icon-btn admin-icon-btn--danger"
                    >
                      <Trash2 className="admin-btn-svg" />
                      <span>{copy.btnDelete}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="admin-record-company">{record.companyName}</h3>
                  <div className="admin-record-program">{record.program}</div>
                </div>

                <div className="admin-record-meta-grid">
                  <div>
                    <span className="admin-meta-label">{copy.labelSector}</span>
                    <span className="admin-meta-value">{record.sector}</span>
                  </div>
                  <div>
                    <span className="admin-meta-label">{copy.labelRegion}</span>
                    <span className="admin-meta-value">{record.targetRegion}</span>
                  </div>
                </div>

                <p className="admin-record-notes">{record.summaryNotes}</p>

                <div className="admin-record-milestone">
                  <span className="admin-meta-label">{copy.labelMilestone}</span>
                  <span>{record.nextMilestone}</span>
                </div>

                <div className="admin-record-footer">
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
    </div>
  );
}
