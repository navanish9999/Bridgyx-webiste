import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useLanguage } from '../../LanguageContext';
import { useAuth } from '../../AuthContext';
import {
  createCustomerRecord,
  loadPortalData,
  savePortalData,
  type CustomerAccount,
  type NewCustomerRecordInput,
  type PortalDataPayload,
} from '../../utils/customerRecords';
import { getLoginTranslations } from '../utils/loginTranslations';
import { getPortalTranslations } from '../utils/portalTranslations';
import AdminCustomerConsole from '../portal/AdminCustomerConsole/AdminCustomerConsole';
import CustomerPortalView from '../portal/CustomerPortalView/CustomerPortalView';
import './LoginPage.css';

interface LoginPageProps {
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function LoginPage({ onNavigate, onContactClick }: LoginPageProps) {
  const { language } = useLanguage();
  const { user, login } = useAuth();
  const copy = getLoginTranslations(language);
  const portalCopy = getPortalTranslations(language);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [portalData, setPortalData] = useState<PortalDataPayload>(() => loadPortalData());

  const updatePortalData = (next: PortalDataPayload) => {
    setPortalData(next);
    savePortalData(next);
  };

  const handleAddCustomerAccount = (
    newUsername: string,
    newPassword: string
  ): PortalDataPayload => {
    const newAccount: CustomerAccount = {
      username: newUsername,
      password: newPassword,
      role: 'customer',
    };
    const next: PortalDataPayload = {
      customers: [...portalData.customers, newAccount],
      records: portalData.records,
    };
    updatePortalData(next);
    return next;
  };

  const handleAddRecord = (input: NewCustomerRecordInput): PortalDataPayload => {
    const newRecord = createCustomerRecord(input);
    const next: PortalDataPayload = {
      customers: portalData.customers,
      records: [newRecord, ...portalData.records],
    };
    updatePortalData(next);
    return next;
  };

  const handleUpdateRecord = (
    id: string,
    input: NewCustomerRecordInput
  ): PortalDataPayload => {
    const next: PortalDataPayload = {
      customers: portalData.customers,
      records: portalData.records.map((rec) =>
        rec.id === id ? { ...rec, ...input, updatedAt: new Date().toISOString() } : rec
      ),
    };
    updatePortalData(next);
    return next;
  };

  const handleDeleteRecord = (id: string): PortalDataPayload => {
    const next: PortalDataPayload = {
      customers: portalData.customers,
      records: portalData.records.filter((rec) => rec.id !== id),
    };
    updatePortalData(next);
    return next;
  };

  const handleDeleteAllRecords = (): PortalDataPayload => {
    const next: PortalDataPayload = {
      customers: [],
      records: [],
    };
    updatePortalData(next);
    return next;
  };

  const handleDeleteCustomerAccount = (targetUsername: string): PortalDataPayload => {
    const next: PortalDataPayload = {
      customers: portalData.customers.filter((c) => c.username !== targetUsername),
      records: portalData.records.filter((r) => r.customerUsername !== targetUsername),
    };
    updatePortalData(next);
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sessionUser = login(username, password);
    if (!sessionUser) {
      setError(copy.invalidError);
      return;
    }
    setError('');
    setPassword('');
    setPortalData(loadPortalData());
  };

  if (user) {
    const isAdmin = user.role === 'admin';
    const customerVisibleRecords = portalData.records.filter(
      (rec) => rec.customerUsername === user.username
    );

    return (
      <div className="login-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="login-container login-container--portal">
          <div className="login-portal-card">
            <div className="login-portal-header">
              <div className="login-portal-glow" />

              <div className="login-portal-meta">
                <span className="login-role-pill">
                  <ShieldCheck className="login-role-icon" />
                  <span>{isAdmin ? copy.adminBadge : copy.customerBadge}</span>
                </span>

                <span className="login-user-pill">
                  <User className="login-user-pill-icon" />
                  <span>{user.username}</span>
                  <span className="login-user-role-tag">
                    {isAdmin ? copy.adminBadge : copy.customerBadge}
                  </span>
                </span>
              </div>

              <h1 className="login-portal-title">
                {isAdmin ? copy.adminTitle : copy.customerTitle}
              </h1>
              <p className="login-portal-desc">
                {isAdmin ? copy.adminDesc : copy.customerDesc}
              </p>
            </div>

            <div className="login-portal-body">
              {isAdmin ? (
                <AdminCustomerConsole
                  copy={portalCopy}
                  adminUsername={user.username}
                  customers={portalData.customers}
                  records={portalData.records}
                  onAddCustomerAccount={handleAddCustomerAccount}
                  onDeleteCustomerAccount={handleDeleteCustomerAccount}
                  onAddRecord={handleAddRecord}
                  onUpdateRecord={handleUpdateRecord}
                  onDeleteRecord={handleDeleteRecord}
                  onDeleteAllRecords={handleDeleteAllRecords}
                />
              ) : (
                <CustomerPortalView copy={portalCopy} records={customerVisibleRecords} />
              )}

              <div className="login-portal-footer">
                <div className="login-portal-actions">
                  <button
                    type="button"
                    onClick={() => onNavigate('overview')}
                    className="login-btn-primary"
                  >
                    <span>{copy.btnGoHome}</span>
                    <ArrowRight className="login-arrow-icon" />
                  </button>

                  {!isAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('programs')}
                        className="login-btn-outline"
                      >
                        {copy.btnPrograms}
                      </button>

                      <button
                        type="button"
                        onClick={onContactClick}
                        className="login-btn-gold"
                      >
                        {copy.btnContactDesk}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="login-container">
        <div className="login-shell-card">
          <div className="login-header-banner">
            <div className="login-banner-glow" />

            <div className="login-eyebrow-row">
              <ShieldCheck className="login-shield-icon" />
              <span className="login-eyebrow">{copy.eyebrow}</span>
            </div>

            <h1 className="login-title">{copy.title}</h1>
            <p className="login-subtitle">{copy.subtitle}</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="login-error-box" role="alert">
                <AlertCircle className="login-error-icon" />
                <span>{error}</span>
              </div>
            )}

            <div className="login-field">
              <label htmlFor="login-username" className="login-label">
                {copy.usernameLabel}
              </label>
              <div className="login-input-wrap">
                <User className="login-input-icon" />
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={copy.usernamePlaceholder}
                  autoComplete="username"
                  required
                  className="login-input"
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="login-password" className="login-label">
                {copy.passwordLabel}
              </label>
              <div className="login-input-wrap">
                <Lock className="login-input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={copy.passwordPlaceholder}
                  autoComplete="current-password"
                  required
                  className="login-input login-input--password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="login-visibility-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="login-visibility-icon" />
                  ) : (
                    <Eye className="login-visibility-icon" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit-btn">
              <LogIn className="login-submit-icon" />
              <span>{copy.submitBtn}</span>
            </button>

            <div className="login-security-footer">
              <ShieldCheck className="login-security-icon" />
              <span>{copy.securityNote}</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
