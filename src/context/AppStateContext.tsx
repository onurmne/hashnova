import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_ADMIN_AUDIT_LOGS,
  INITIAL_ADMIN_SAMPLE_TICKETS,
  INITIAL_ADMIN_SAMPLE_USERS,
  INITIAL_SAMPLE_CONTRACTS,
  INITIAL_SAMPLE_TRANSACTIONS,
  type AdminSampleAuditLog,
  type AdminSampleTicket,
  type AdminSampleUser,
  type SampleContractRecord,
  type SampleTransactionRecord,
} from '../data/platformData';
import { computeSeparatedLedgerTotals, type AccountLedgerSnapshot } from '../utils/mining';

export interface PreviewUserProfile {
  fullName: string;
  email: string;
  twoFactorEnabled: boolean;
}

interface AppStateContextValue {
  previewSignedIn: boolean;
  setPreviewSignedIn: (signedIn: boolean) => void;
  profile: PreviewUserProfile;
  updateProfile: (partial: Partial<PreviewUserProfile>) => void;
  contracts: SampleContractRecord[];
  transactions: SampleTransactionRecord[];
  ledger: AccountLedgerSnapshot;
  submitPrototypeDeposit: (txHash: string, amountUsdt: number) => void;
  submitPrototypeWithdrawal: (walletAddress: string, amountUsdt: number) => void;
  // Admin prototype state
  emergencyPause: boolean;
  toggleEmergencyPause: () => void;
  adminUsers: AdminSampleUser[];
  updateAdminUserStatus: (userId: string, status: AdminSampleUser['status']) => void;
  adminTickets: AdminSampleTicket[];
  updateTicketStatus: (ticketId: string, status: AdminSampleTicket['status']) => void;
  auditLogs: AdminSampleAuditLog[];
  appendAuditLog: (action: string, target: string, severity?: 'info' | 'warning') => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const SESSION_KEY = 'hashnova_prototype_state_v1';

interface PersistedPrototypeState {
  availableBalanceUsdt: number;
  transactions: SampleTransactionRecord[];
  emergencyPause: boolean;
}

function loadPersistedState(): PersistedPrototypeState | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedPrototypeState;
  } catch {
    return null;
  }
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const initialPersisted = useMemo(() => loadPersistedState(), []);

  const [previewSignedIn, setPreviewSignedIn] = useState<boolean>(false);
  const [profile, setProfile] = useState<PreviewUserProfile>({
    fullName: 'Deniz Kaya (Sample)',
    email: 'deniz.kaya@sample.invalid',
    twoFactorEnabled: true,
  });

  const [availableBalanceUsdt, setAvailableBalanceUsdt] = useState<number>(
    initialPersisted?.availableBalanceUsdt ?? 150.0
  );
  const [contracts] = useState<SampleContractRecord[]>(INITIAL_SAMPLE_CONTRACTS);
  const [transactions, setTransactions] = useState<SampleTransactionRecord[]>(
    initialPersisted?.transactions ?? INITIAL_SAMPLE_TRANSACTIONS
  );

  // Admin prototype state
  const [emergencyPause, setEmergencyPause] = useState<boolean>(
    initialPersisted?.emergencyPause ?? false
  );
  const [adminUsers, setAdminUsers] = useState<AdminSampleUser[]>(INITIAL_ADMIN_SAMPLE_USERS);
  const [adminTickets, setAdminTickets] = useState<AdminSampleTicket[]>(INITIAL_ADMIN_SAMPLE_TICKETS);
  const [auditLogs, setAuditLogs] = useState<AdminSampleAuditLog[]>(INITIAL_ADMIN_AUDIT_LOGS);

  React.useEffect(() => {
    try {
      const payload: PersistedPrototypeState = {
        availableBalanceUsdt,
        transactions,
        emergencyPause,
      };
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [availableBalanceUsdt, transactions, emergencyPause]);

  const ledger = useMemo(
    () => computeSeparatedLedgerTotals(availableBalanceUsdt, contracts),
    [availableBalanceUsdt, contracts]
  );

  const updateProfile = (partial: Partial<PreviewUserProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const appendAuditLog = (action: string, target: string, severity: 'info' | 'warning' = 'info') => {
    const newEntry: AdminSampleAuditLog = {
      id: `AUD-${Math.floor(810 + Math.random() * 180)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      actor: 'Admin Prototype',
      action,
      target,
      severity,
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  const submitPrototypeDeposit = (txHash: string, amountUsdt: number) => {
    const record: SampleTransactionRecord = {
      id: `TX-P-${Math.floor(100 + Math.random() * 899)}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      type: 'deposit',
      amountUsdt,
      network: 'USDT (TRC20)',
      reference: `${txHash.slice(0, 10)}...${txHash.slice(-6)}`,
      status: 'pending',
    };
    setTransactions((prev) => [record, ...prev]);
  };

  const submitPrototypeWithdrawal = (walletAddress: string, amountUsdt: number) => {
    setAvailableBalanceUsdt((prev) => Math.max(0, Number((prev - amountUsdt).toFixed(2))));
    const record: SampleTransactionRecord = {
      id: `TX-W-${Math.floor(100 + Math.random() * 899)}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      type: 'withdrawal',
      amountUsdt,
      network: 'USDT (TRC20)',
      reference: `${walletAddress.slice(0, 6)}...${walletAddress.slice(-5)}`,
      status: 'pending',
    };
    setTransactions((prev) => [record, ...prev]);
  };

  const toggleEmergencyPause = () => {
    setEmergencyPause((prev) => {
      const next = !prev;
      appendAuditLog(
        next ? 'Activated prototype Emergency Pause flag' : 'Cleared prototype Emergency Pause flag',
        'Platform Operations',
        next ? 'warning' : 'info'
      );
      return next;
    });
  };

  const updateAdminUserStatus = (userId: string, status: AdminSampleUser['status']) => {
    setAdminUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status } : u)));
    appendAuditLog(`Updated sample user status to ${status}`, userId, 'info');
  };

  const updateTicketStatus = (ticketId: string, status: AdminSampleTicket['status']) => {
    setAdminTickets((prev) => prev.map((t) => (t.id === ticketId ? { ...t, status } : t)));
    appendAuditLog(`Updated support ticket status to ${status}`, ticketId, 'info');
  };

  return (
    <AppStateContext.Provider
      value={{
        previewSignedIn,
        setPreviewSignedIn,
        profile,
        updateProfile,
        contracts,
        transactions,
        ledger,
        submitPrototypeDeposit,
        submitPrototypeWithdrawal,
        emergencyPause,
        toggleEmergencyPause,
        adminUsers,
        updateAdminUserStatus,
        adminTickets,
        updateTicketStatus,
        auditLogs,
        appendAuditLog,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
