import type { LanguageCode } from '../../translations';

export interface PortalTranslations {
  adminSectionEyebrow: string;
  adminFormTitle: string;
  adminFormEditTitle: string;
  adminFormDesc: string;
  fieldCustomer: string;
  btnNewCustomer: string;
  newCustomerTitle: string;
  newCustomerUsername: string;
  newCustomerUsernamePlaceholder: string;
  newCustomerPassword: string;
  newCustomerPasswordPlaceholder: string;
  btnCreateCustomer: string;
  btnCancelNewCustomer: string;
  customerExistsError: string;
  customerMissingError: string;
  customerCreatedBanner: string;
  fieldCompany: string;
  fieldCompanyPlaceholder: string;
  fieldProgram: string;
  fieldSector: string;
  fieldSectorPlaceholder: string;
  fieldRegion: string;
  fieldRegionPlaceholder: string;
  fieldStatus: string;
  fieldMilestone: string;
  fieldMilestonePlaceholder: string;
  fieldNotes: string;
  fieldNotesPlaceholder: string;
  btnAddRecord: string;
  btnSaveChanges: string;
  btnCancelEdit: string;
  validationMissing: string;
  validationSelectCustomer: string;
  noCustomersOption: string;
  savedBanner: string;
  prCreating: string;
  prCreatedPrefix: string;
  prOpenLink: string;
  prFallbackNotice: string;
  listTitle: string;
  filterAll: string;
  emptyAdminList: string;
  btnEdit: string;
  btnDelete: string;
  btnDeleteAll: string;
  btnConfirmDeleteAll: string;
  btnCancelDeleteAll: string;
  customerSectionEyebrow: string;
  customerListTitle: string;
  customerListDesc: string;
  emptyCustomerList: string;
  labelSector: string;
  labelRegion: string;
  labelMilestone: string;
  labelNotes: string;
  labelUpdatedBy: string;
  labelCustomerTag: string;
}

const enPortal: PortalTranslations = {
  adminSectionEyebrow: 'ADMINISTRATION DESK',
  adminFormTitle: 'Add Customer Details',
  adminFormEditTitle: 'Update Customer Record',
  adminFormDesc:
    'Add new customers or update engagement details, then automatically raise a Pull Request into main.',
  fieldCustomer: 'Select Customer',
  btnNewCustomer: '+ New Customer',
  newCustomerTitle: 'Create New Customer Account',
  newCustomerUsername: 'Customer Username',
  newCustomerUsernamePlaceholder: 'e.g. customer3',
  newCustomerPassword: 'Password',
  newCustomerPasswordPlaceholder: 'Assign login password',
  btnCreateCustomer: 'Add Customer',
  btnCancelNewCustomer: 'Cancel',
  customerExistsError: 'That username already exists. Choose a unique customer username.',
  customerMissingError: 'Please enter both a username and password for the new customer.',
  customerCreatedBanner: 'New customer account added and selected below.',
  fieldCompany: 'Client Company Name',
  fieldCompanyPlaceholder: 'e.g. MedTech Diagnostics GmbH',
  fieldProgram: 'Assigned Program',
  fieldSector: 'Target Sector',
  fieldSectorPlaceholder: 'e.g. Healthcare & Medical Devices',
  fieldRegion: 'Target Region',
  fieldRegionPlaceholder: 'e.g. Bengaluru, Mumbai & Delhi NCR',
  fieldStatus: 'Engagement Status',
  fieldMilestone: 'Next Milestone / Action',
  fieldMilestonePlaceholder: 'e.g. Distributor shortlisting call scheduled',
  fieldNotes: 'Commercial Details & Notes',
  fieldNotesPlaceholder: 'Enter distributor progress, regulatory status, or meeting notes...',
  btnAddRecord: 'Publish & Raise PR',
  btnSaveChanges: 'Save & Raise PR',
  btnCancelEdit: 'Cancel Edit',
  validationMissing: 'Please enter the client company name and commercial details.',
  validationSelectCustomer: 'Please add or select a customer first using + New Customer.',
  noCustomersOption: 'No customers added yet',
  savedBanner: 'Customer details saved locally.',
  prCreating: 'Raising GitHub Pull Request...',
  prCreatedPrefix: 'Pull Request ready for review & merge:',
  prOpenLink: 'View & Merge PR on GitHub',
  prFallbackNotice:
    'Record saved locally, but automatic PR creation requires GITHUB_TOKEN in .env.local (local) or Vercel Environment Variables (production).',
  listTitle: 'All Customer Records',
  filterAll: 'All Customers',
  emptyAdminList: 'No customer records match the selected filter.',
  btnEdit: 'Edit',
  btnDelete: 'Delete',
  btnDeleteAll: 'Delete All Data',
  btnConfirmDeleteAll: 'Confirm Delete All',
  btnCancelDeleteAll: 'Cancel',
  customerSectionEyebrow: 'YOUR ASSIGNED ENGAGEMENTS',
  customerListTitle: 'Commercial Updates & Account Details',
  customerListDesc:
    'Confidential milestones, distribution progress, and representation notes published by your BRIDGYX account administrator.',
  emptyCustomerList:
    'No account details have been published for your username yet. Please check back or connect with your BRIDGYX desk.',
  labelSector: 'Sector',
  labelRegion: 'Target Region',
  labelMilestone: 'Next Milestone',
  labelNotes: 'Representation Details',
  labelUpdatedBy: 'Published by',
  labelCustomerTag: 'Account',
};

const localizedOverrides: Partial<Record<LanguageCode, Partial<PortalTranslations>>> = {
  es: {
    adminSectionEyebrow: 'MESA DE ADMINISTRACIÓN',
    adminFormTitle: 'Agregar Detalles del Cliente',
    adminFormEditTitle: 'Actualizar Registro del Cliente',
    fieldCustomer: 'Seleccionar Cliente',
    btnNewCustomer: '+ Nuevo Cliente',
    fieldCompany: 'Empresa Cliente',
    fieldProgram: 'Programa Asignado',
    fieldSector: 'Sector Objetivo',
    fieldRegion: 'Región Objetivo',
    fieldStatus: 'Estado',
    fieldMilestone: 'Próximo Hito',
    fieldNotes: 'Detalles Comerciales',
    btnAddRecord: 'Publicar y Crear PR',
    btnSaveChanges: 'Guardar y Crear PR',
    btnCancelEdit: 'Cancelar',
    listTitle: 'Todos los Registros de Clientes',
    filterAll: 'Todos los Clientes',
    customerListTitle: 'Actualizaciones Comerciales de su Cuenta',
  },
  fr: {
    adminSectionEyebrow: "BUREAU D'ADMINISTRATION",
    adminFormTitle: 'Ajouter des Détails Client',
    adminFormEditTitle: 'Mettre à Jour le Dossier Client',
    fieldCustomer: 'Sélectionner un Client',
    btnNewCustomer: '+ Nouveau Client',
    fieldCompany: 'Nom de la Société',
    fieldProgram: 'Programme Attribué',
    fieldSector: 'Secteur Cible',
    fieldRegion: 'Région Cible',
    fieldStatus: 'Statut',
    fieldMilestone: 'Prochaine Étape',
    fieldNotes: 'Détails Commerciaux',
    btnAddRecord: 'Publier et Créer PR',
    btnSaveChanges: 'Enregistrer et Créer PR',
    btnCancelEdit: 'Annuler',
    listTitle: 'Tous les Dossiers Clients',
    filterAll: 'Tous les Clients',
    customerListTitle: 'Mises à Jour Commerciales de Votre Compte',
  },
  de: {
    adminSectionEyebrow: 'ADMINISTRATIONS-DESK',
    adminFormTitle: 'Kundendetails Hinzufügen',
    adminFormEditTitle: 'Kundeneintrag Aktualisieren',
    fieldCustomer: 'Kunde Auswählen',
    btnNewCustomer: '+ Neuer Kunde',
    fieldCompany: 'Unternehmensname',
    fieldProgram: 'Zugewiesenes Programm',
    fieldSector: 'Zielsektor',
    fieldRegion: 'Zielregion',
    fieldStatus: 'Status',
    fieldMilestone: 'Nächster Meilenstein',
    fieldNotes: 'Kommerzielle Details',
    btnAddRecord: 'Veröffentlichen & PR Erstellen',
    btnSaveChanges: 'Speichern & PR Erstellen',
    btnCancelEdit: 'Abbrechen',
    listTitle: 'Alle Kundeneinträge',
    filterAll: 'Alle Kunden',
    customerListTitle: 'Kommerzielle Updates & Kontodetails',
  },
};

export function getPortalTranslations(language: LanguageCode): PortalTranslations {
  const override = localizedOverrides[language];
  return override ? { ...enPortal, ...override } : enPortal;
}
