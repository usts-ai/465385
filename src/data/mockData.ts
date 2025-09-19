// Données mockées pour l'application mobile de paiements échelonnés
export interface User {
  id: string;
  name: string;
  email: string;
  profilePic: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  paymentStatus: 'paid' | 'pending' | 'upcoming';
  category: string;
  paymentPlan: {
    frequency: 'weekly' | 'monthly' | 'biweekly';
    installments: number;
    installmentAmount: number;
    nextPaymentDate: string;
    completedPayments: number;
  };
}

export interface Transaction {
  id: string;
  billId: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface Notification {
  id: string;
  message: string;
  date: string;
  read: boolean;
  type: 'reminder' | 'payment' | 'info';
}

// Données utilisateur mockées
export const currentUser: User = {
  id: '1',
  name: 'Sophie Martin',
  email: 'sophie.martin@exemple.fr',
  profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80'
};

// Factures mockées
export const bills: Bill[] = [
  {
    id: '1',
    title: 'Loyer Appartement',
    amount: 950,
    dueDate: '2025-10-05',
    paymentStatus: 'upcoming',
    category: 'Logement',
    paymentPlan: {
      frequency: 'monthly',
      installments: 4,
      installmentAmount: 237.50,
      nextPaymentDate: '2025-09-25',
      completedPayments: 0
    }
  },
  {
    id: '2',
    title: 'Facture Électricité',
    amount: 230,
    dueDate: '2025-09-28',
    paymentStatus: 'pending',
    category: 'Énergie',
    paymentPlan: {
      frequency: 'biweekly',
      installments: 2,
      installmentAmount: 115,
      nextPaymentDate: '2025-09-22',
      completedPayments: 0
    }
  },
  {
    id: '3',
    title: 'Abonnement Internet',
    amount: 180,
    dueDate: '2025-09-15',
    paymentStatus: 'paid',
    category: 'Services',
    paymentPlan: {
      frequency: 'monthly',
      installments: 3,
      installmentAmount: 60,
      nextPaymentDate: '2025-10-15',
      completedPayments: 1
    }
  },
  {
    id: '4',
    title: 'Assurance Auto',
    amount: 550,
    dueDate: '2025-10-10',
    paymentStatus: 'upcoming',
    category: 'Assurance',
    paymentPlan: {
      frequency: 'monthly',
      installments: 5,
      installmentAmount: 110,
      nextPaymentDate: '2025-09-30',
      completedPayments: 0
    }
  },
  {
    id: '5',
    title: 'Frais Médicaux',
    amount: 320,
    dueDate: '2025-09-20',
    paymentStatus: 'pending',
    category: 'Santé',
    paymentPlan: {
      frequency: 'weekly',
      installments: 4,
      installmentAmount: 80,
      nextPaymentDate: '2025-09-20',
      completedPayments: 2
    }
  }
];

// Transactions mockées
export const transactions: Transaction[] = [
  {
    id: 't1',
    billId: '3',
    amount: 60,
    date: '2025-08-15',
    status: 'completed'
  },
  {
    id: 't2',
    billId: '5',
    amount: 80,
    date: '2025-09-06',
    status: 'completed'
  },
  {
    id: 't3',
    billId: '5',
    amount: 80,
    date: '2025-09-13',
    status: 'completed'
  },
  {
    id: 't4',
    billId: '5',
    amount: 80,
    date: '2025-09-20',
    status: 'pending'
  }
];

// Notifications mockées
export const notifications: Notification[] = [
  {
    id: 'n1',
    message: 'Paiement de 237,50€ pour votre Loyer à effectuer demain',
    date: '2025-09-24',
    read: false,
    type: 'reminder'
  },
  {
    id: 'n2',
    message: 'Votre paiement de 60€ pour l\'Internet a été confirmé',
    date: '2025-08-15',
    read: true,
    type: 'payment'
  },
  {
    id: 'n3',
    message: 'Nouveau plan de paiement disponible pour vos factures',
    date: '2025-09-10',
    read: false,
    type: 'info'
  },
  {
    id: 'n4',
    message: 'Paiement de 115€ pour votre facture d\'électricité prévu pour lundi',
    date: '2025-09-20',
    read: false,
    type: 'reminder'
  }
];

// Données pour les graphiques
export const monthlySpending = [
  { mois: 'Avril', montant: 1580 },
  { mois: 'Mai', montant: 1760 },
  { mois: 'Juin', montant: 1920 },
  { mois: 'Juillet', montant: 1640 },
  { mois: 'Août', montant: 1830 },
  { mois: 'Septembre', montant: 2230 }
];

export const paymentBreakdown = [
  { name: 'Logement', value: 950 },
  { name: 'Énergie', value: 230 },
  { name: 'Services', value: 180 },
  { name: 'Assurance', value: 550 },
  { name: 'Santé', value: 320 }
];

export const upcomingPayments = [
  {
    date: '25 Sept',
    montant: 237.50,
    facture: 'Loyer'
  },
  {
    date: '22 Sept',
    montant: 115,
    facture: 'Électricité'
  },
  {
    date: '20 Sept',
    montant: 80,
    facture: 'Frais Médicaux'
  },
  {
    date: '30 Sept',
    montant: 110,
    facture: 'Assurance Auto'
  }
];
