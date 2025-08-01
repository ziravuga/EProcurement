import { useState } from 'react';

export type Language = 'fr' | 'en';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>('en');

  const translations = {
    fr: {
      'dashboard': 'Tableau de bord',
      'tenders': 'Appels d\'offres',
      'bids': 'Soumissions',
      'documents': 'Documents',
      'notifications': 'Notifications',
      'profile': 'Profil',
      'logout': 'Déconnexion',
      'login': 'Connexion',
      'email': 'Email',
      'password': 'Mot de passe',
      'role': 'Rôle',
      'administrator': 'Administrateur',
      'supplier': 'Fournisseur',
      'citizen': 'Citoyen',
      'controller': 'Contrôleur',
      'total-tenders': 'Total des appels d\'offres',
      'active-tenders': 'Appels d\'offres actifs',
      'total-bids': 'Total des soumissions',
      'awarded-contracts': 'Contrats attribués',
      'create-tender': 'Créer un appel d\'offres',
      'view-details': 'Voir les détails',
      'submit-bid': 'Soumettre une offre',
      'status': 'Statut',
      'amount': 'Montant',
      'closing-date': 'Date de clôture',
      'published': 'Publié',
      'closed': 'Fermé',
      'awarded': 'Attribué',
      'draft': 'Brouillon'
    },
    en: {
      'dashboard': 'Dashboard',
      'tenders': 'Tenders',
      'bids': 'Bids',
      'documents': 'Documents',
      'notifications': 'Notifications',
      'profile': 'Profile',
      'logout': 'Logout',
      'login': 'Login',
      'email': 'Email',
      'password': 'Password',
      'role': 'Role',
      'administrator': 'Administrator',
      'supplier': 'Supplier',
      'citizen': 'Citizen',
      'controller': 'Controller',
      'total-tenders': 'Total Tenders',
      'active-tenders': 'Active Tenders',
      'total-bids': 'Total Bids',
      'awarded-contracts': 'Awarded Contracts',
      'create-tender': 'Create Tender',
      'view-details': 'View Details',
      'submit-bid': 'Submit Bid',
      'status': 'Status',
      'amount': 'Amount',
      'closing-date': 'Closing Date',
      'published': 'Published',
      'closed': 'Closed',
      'awarded': 'Awarded',
      'draft': 'Draft'
    }
  };

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return { language, setLanguage, t };
};