import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
}

interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'loan';
  accountNumber: string;
  balance: number;
  currency: string;
  status: 'active' | 'frozen';
}

interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  status: 'completed' | 'pending' | 'failed' | 'scheduled';
  category: string;
}

interface Beneficiary {
  id: string;
  name: string;
  accountNumber: string;
  bankName: string;
  type: 'domestic' | 'international';
}

interface Card {
  id: string;
  accountId: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  type: 'debit' | 'credit';
  status: 'active' | 'frozen';
  dailyLimit: number;
}

interface ScheduledPayment {
  id: string;
  beneficiaryId: string;
  amount: number;
  scheduledDate: string;
  frequency: 'once' | 'weekly' | 'monthly';
  status: 'active' | 'cancelled';
}

interface BankContextType {
  isAuthenticated: boolean;
  user: User | null;
  accounts: Account[];
  transactions: Transaction[];
  beneficiaries: Beneficiary[];
  cards: Card[];
  scheduledPayments: ScheduledPayment[];
  notifications: Array<{ id: string; message: string; date: string; read: boolean }>;
  loginAttempts: number;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: any) => Promise<boolean>;
  addBeneficiary: (beneficiary: Omit<Beneficiary, 'id'>) => void;
  updateBeneficiary: (id: string, data: Partial<Beneficiary>) => void;
  deleteBeneficiary: (id: string) => void;
  transfer: (data: any) => Promise<boolean>;
  schedulePayment: (data: any) => void;
  cancelScheduledPayment: (id: string) => void;
  updateCardStatus: (cardId: string, status: 'active' | 'frozen') => void;
  updateCardLimit: (cardId: string, limit: number) => void;
  updateProfile: (data: Partial<User>) => void;
  markNotificationRead: (id: string) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

const DEMO_USER = {
  id: '1',
  email: 'john.doe@demobank.test',
  password: 'Password123!',
  firstName: 'John',
  lastName: 'Doe',
  phone: '+1 555-0123',
  address: '123 Main St, New York, NY 10001',
};

const DEMO_ACCOUNTS: Account[] = [
  {
    id: 'acc-1',
    name: 'Checking Account',
    type: 'checking',
    accountNumber: '****1234',
    balance: 15234.56,
    currency: 'USD',
    status: 'active',
  },
  {
    id: 'acc-2',
    name: 'Savings Account',
    type: 'savings',
    accountNumber: '****5678',
    balance: 42890.12,
    currency: 'USD',
    status: 'active',
  },
  {
    id: 'acc-3',
    name: 'Credit Card',
    type: 'credit',
    accountNumber: '****9012',
    balance: -2456.78,
    currency: 'USD',
    status: 'active',
  },
  {
    id: 'acc-4',
    name: 'Personal Loan',
    type: 'loan',
    accountNumber: '****3456',
    balance: -18500.00,
    currency: 'USD',
    status: 'active',
  },
];

const DEMO_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', accountId: 'acc-1', date: '2026-04-21', description: 'Grocery Store', amount: -125.45, type: 'debit', status: 'completed', category: 'Shopping' },
  { id: 'tx-2', accountId: 'acc-1', date: '2026-04-20', description: 'Salary Deposit', amount: 5000.00, type: 'credit', status: 'completed', category: 'Income' },
  { id: 'tx-3', accountId: 'acc-1', date: '2026-04-19', description: 'Electric Bill', amount: -89.99, type: 'debit', status: 'completed', category: 'Utilities' },
  { id: 'tx-4', accountId: 'acc-1', date: '2026-04-18', description: 'Restaurant', amount: -65.50, type: 'debit', status: 'completed', category: 'Dining' },
  { id: 'tx-5', accountId: 'acc-1', date: '2026-04-25', description: 'Rent Payment', amount: -1500.00, type: 'debit', status: 'scheduled', category: 'Housing' },
  { id: 'tx-6', accountId: 'acc-2', date: '2026-04-15', description: 'Interest Credit', amount: 42.15, type: 'credit', status: 'completed', category: 'Interest' },
  { id: 'tx-7', accountId: 'acc-2', date: '2026-04-10', description: 'Transfer to Checking', amount: -500.00, type: 'debit', status: 'completed', category: 'Transfer' },
  { id: 'tx-8', accountId: 'acc-1', date: '2026-04-22', description: 'Online Purchase', amount: -234.99, type: 'debit', status: 'pending', category: 'Shopping' },
  { id: 'tx-9', accountId: 'acc-3', date: '2026-04-17', description: 'Amazon', amount: -156.78, type: 'debit', status: 'completed', category: 'Shopping' },
  { id: 'tx-10', accountId: 'acc-3', date: '2026-04-16', description: 'Gas Station', amount: -45.00, type: 'debit', status: 'failed', category: 'Auto' },
];

const DEMO_BENEFICIARIES: Beneficiary[] = [
  { id: 'ben-1', name: 'Jane Smith', accountNumber: '123456789', bankName: 'DemoBank', type: 'domestic' },
  { id: 'ben-2', name: 'Bob Johnson', accountNumber: '987654321', bankName: 'OtherBank', type: 'domestic' },
  { id: 'ben-3', name: 'Alice Brown', accountNumber: 'GB29NWBK60161331926819', bankName: 'International Bank', type: 'international' },
];

const DEMO_CARDS: Card[] = [
  {
    id: 'card-1',
    accountId: 'acc-1',
    cardNumber: '4532 **** **** 1234',
    cardHolder: 'JOHN DOE',
    expiryDate: '12/28',
    cvv: '123',
    type: 'debit',
    status: 'active',
    dailyLimit: 2000,
  },
  {
    id: 'card-2',
    accountId: 'acc-3',
    cardNumber: '5425 **** **** 5678',
    cardHolder: 'JOHN DOE',
    expiryDate: '06/27',
    cvv: '456',
    type: 'credit',
    status: 'active',
    dailyLimit: 5000,
  },
];

const DEMO_SCHEDULED: ScheduledPayment[] = [
  { id: 'sched-1', beneficiaryId: 'ben-1', amount: 500, scheduledDate: '2026-04-25', frequency: 'monthly', status: 'active' },
  { id: 'sched-2', beneficiaryId: 'ben-2', amount: 200, scheduledDate: '2026-04-30', frequency: 'once', status: 'active' },
];

const DEMO_NOTIFICATIONS = [
  { id: 'notif-1', message: 'Your credit card payment is due in 3 days', date: '2026-04-20', read: false },
  { id: 'notif-2', message: 'New login from Chrome on Windows', date: '2026-04-19', read: false },
  { id: 'notif-3', message: 'Your savings account earned $42.15 in interest', date: '2026-04-15', read: true },
];

export function BankProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [accounts, setAccounts] = useState<Account[]>(DEMO_ACCOUNTS);
  const [transactions, setTransactions] = useState<Transaction[]>(DEMO_TRANSACTIONS);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(DEMO_BENEFICIARIES);
  const [cards, setCards] = useState<Card[]>(DEMO_CARDS);
  const [scheduledPayments, setScheduledPayments] = useState<ScheduledPayment[]>(DEMO_SCHEDULED);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [loginAttempts, setLoginAttempts] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('demobank_auth');
    if (stored === 'true') {
      setIsAuthenticated(true);
      setUser({ ...DEMO_USER, password: undefined } as any);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      setIsAuthenticated(true);
      setUser({ ...DEMO_USER, password: undefined } as any);
      setLoginAttempts(0);
      localStorage.setItem('demobank_auth', 'true');
      return true;
    } else {
      setLoginAttempts(prev => prev + 1);
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('demobank_auth');
  };

  const register = async (data: any): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  };

  const addBeneficiary = (beneficiary: Omit<Beneficiary, 'id'>) => {
    const newBeneficiary = { ...beneficiary, id: `ben-${Date.now()}` };
    setBeneficiaries(prev => [...prev, newBeneficiary]);
  };

  const updateBeneficiary = (id: string, data: Partial<Beneficiary>) => {
    setBeneficiaries(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  };

  const deleteBeneficiary = (id: string) => {
    setBeneficiaries(prev => prev.filter(b => b.id !== id));
  };

  const transfer = async (data: any): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    const newTransaction: Transaction = {
      id: `tx-${Date.now()}`,
      accountId: data.fromAccount,
      date: new Date().toISOString().split('T')[0],
      description: data.description || 'Transfer',
      amount: -data.amount,
      type: 'debit',
      status: 'completed',
      category: 'Transfer',
    };
    setTransactions(prev => [newTransaction, ...prev]);
    return true;
  };

  const schedulePayment = (data: any) => {
    const newPayment: ScheduledPayment = {
      id: `sched-${Date.now()}`,
      beneficiaryId: data.beneficiaryId,
      amount: data.amount,
      scheduledDate: data.date,
      frequency: data.frequency,
      status: 'active',
    };
    setScheduledPayments(prev => [...prev, newPayment]);
  };

  const cancelScheduledPayment = (id: string) => {
    setScheduledPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'cancelled' } : p));
  };

  const updateCardStatus = (cardId: string, status: 'active' | 'frozen') => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, status } : c));
  };

  const updateCardLimit = (cardId: string, limit: number) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, dailyLimit: limit } : c));
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <BankContext.Provider
      value={{
        isAuthenticated,
        user,
        accounts,
        transactions,
        beneficiaries,
        cards,
        scheduledPayments,
        notifications,
        loginAttempts,
        login,
        logout,
        register,
        addBeneficiary,
        updateBeneficiary,
        deleteBeneficiary,
        transfer,
        schedulePayment,
        cancelScheduledPayment,
        updateCardStatus,
        updateCardLimit,
        updateProfile,
        markNotificationRead,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBank must be used within BankProvider');
  }
  return context;
}
