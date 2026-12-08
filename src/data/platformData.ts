export type PackageTierId = 'starter' | 'pro' | 'advanced' | 'ultimate';

/**
 * Commercial mining package specification.
 *
 * Profit model (transparent fixed-rate contract):
 * - User pays `priceUsdt` once.
 * - Platform allocates `hashrateMh` Scrypt capacity for `durationDays`.
 * - Estimated daily reward = priceUsdt × (dailyRatePercent / 100).
 * - Estimated total rewards = daily reward × durationDays.
 * - At contract end the user is paid: Principal + Total Rewards (Total Payout).
 * - Principal is tracked separately in the ledger during the contract.
 *
 * All reward figures are estimates until live mining infrastructure is connected.
 */
export interface MiningPackageSpec {
  id: PackageTierId;
  tierOrder: number;
  featured?: boolean;
  algorithm: 'Scrypt';
  settlementCurrency: 'USDT (TRC20)';
  /** Contract purchase price in USDT */
  priceUsdt: number;
  /** Allocated Scrypt hashrate in MH/s */
  hashrateMh: number;
  /** Contract length in days */
  durationDays: number;
  /**
   * Daily reward rate as percent of the contract price.
   * Example: 0.85 → 0.85% of priceUsdt is paid as estimated reward each day.
   */
  dailyRatePercent: number;
}

export const MINING_PACKAGES: MiningPackageSpec[] = [
  {
    id: 'starter',
    tierOrder: 1,
    algorithm: 'Scrypt',
    settlementCurrency: 'USDT (TRC20)',
    priceUsdt: 100,
    hashrateMh: 50,
    durationDays: 90,
    dailyRatePercent: 0.7,
  },
  {
    id: 'pro',
    tierOrder: 2,
    featured: true,
    algorithm: 'Scrypt',
    settlementCurrency: 'USDT (TRC20)',
    priceUsdt: 500,
    hashrateMh: 300,
    durationDays: 120,
    dailyRatePercent: 0.85,
  },
  {
    id: 'advanced',
    tierOrder: 3,
    algorithm: 'Scrypt',
    settlementCurrency: 'USDT (TRC20)',
    priceUsdt: 2000,
    hashrateMh: 1500,
    durationDays: 180,
    dailyRatePercent: 1.0,
  },
  {
    id: 'ultimate',
    tierOrder: 4,
    algorithm: 'Scrypt',
    settlementCurrency: 'USDT (TRC20)',
    priceUsdt: 5000,
    hashrateMh: 4500,
    durationDays: 365,
    dailyRatePercent: 1.15,
  },
];

export type ServiceComponentId =
  | 'website'
  | 'auth'
  | 'payment'
  | 'miningProvider'
  | 'miningPool';

export type ComponentHealthState = 'operational' | 'pending' | 'unavailable';

export interface SystemComponentStatus {
  id: ServiceComponentId;
  state: ComponentHealthState;
  integrationTarget: string;
}

export const SYSTEM_COMPONENTS: SystemComponentStatus[] = [
  { id: 'website', state: 'operational', integrationTarget: 'Static Web Frontend' },
  { id: 'auth', state: 'operational', integrationTarget: 'Supabase Authentication' },
  { id: 'payment', state: 'operational', integrationTarget: 'Fixed USDT TRC20 Deposit Address' },
  { id: 'miningProvider', state: 'operational', integrationTarget: 'Internal hash allocation (sold packages)' },
  { id: 'miningPool', state: 'operational', integrationTarget: 'Internal reward ledger (no external pool)' },
];

/**
 * Fixed USDT (TRC20) deposit address shown to all users.
 * Replace with your real TRON wallet address before going live.
 */
export const PLATFORM_USDT_DEPOSIT_ADDRESS =
  (typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_USDT_DEPOSIT_ADDRESS?.trim()) ||
  'TKZnN4u5L11Da5W8svvV1SnVuQRe6bKaqt';

/** Public mining statistics (update when live infrastructure is connected) */
export const PUBLIC_MINING_STATS = {
  totalHashrateGh: 12.4,
  activeWorkers: 186,
  miningDevices: 42,
  poolPerformancePercent: 98.6,
  lastUpdatedLabel: 'Live sample feed',
};

export interface PublicPaymentRecord {
  id: string;
  txHash: string;
  type: 'deposit' | 'withdrawal';
  amountUsdt: number;
  network: string;
  timestamp: string;
  status: 'completed' | 'pending';
}

/** Sample recent payments shown on the public payments page */
export const SAMPLE_PUBLIC_PAYMENTS: PublicPaymentRecord[] = [
  {
    id: 'pay-001',
    txHash: 'a1b2c3d4e5f6789012345678abcdef9012345678abcdef9012345678abcdef12',
    type: 'deposit',
    amountUsdt: 500,
    network: 'TRC20',
    timestamp: '2026-12-02 18:42',
    status: 'completed',
  },
  {
    id: 'pay-002',
    txHash: 'b2c3d4e5f6789012345678abcdef9012345678abcdef9012345678abcdef1234',
    type: 'deposit',
    amountUsdt: 100,
    network: 'TRC20',
    timestamp: '2026-12-02 14:15',
    status: 'completed',
  },
  {
    id: 'pay-003',
    txHash: 'c3d4e5f6789012345678abcdef9012345678abcdef9012345678abcdef123456',
    type: 'withdrawal',
    amountUsdt: 75.5,
    network: 'TRC20',
    timestamp: '2026-12-01 21:08',
    status: 'completed',
  },
  {
    id: 'pay-004',
    txHash: 'd4e5f6789012345678abcdef9012345678abcdef9012345678abcdef12345678',
    type: 'deposit',
    amountUsdt: 2000,
    network: 'TRC20',
    timestamp: '2026-12-01 11:30',
    status: 'completed',
  },
  {
    id: 'pay-005',
    txHash: 'e5f6789012345678abcdef9012345678abcdef9012345678abcdef1234567890',
    type: 'withdrawal',
    amountUsdt: 120,
    network: 'TRC20',
    timestamp: '2026-11-30 16:55',
    status: 'completed',
  },
];


// ============================================================================
// SAMPLE DATA FOR USER & ADMIN DASHBOARD PROTOTYPES ONLY
// Clearly marked in UI as sample data. Never displayed as live public metrics.
// ============================================================================

export interface SampleContractRecord {
  id: string;
  packageName: 'Starter' | 'Pro' | 'Advanced' | 'Ultimate';
  allocatedPrincipalUsdt: number;
  realizedRewardsUsdt: number;
  hashrateLabel: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'pending' | 'completed';
}

export const INITIAL_SAMPLE_CONTRACTS: SampleContractRecord[] = [
  {
    id: 'HN-SAMPLE-001',
    packageName: 'Pro',
    allocatedPrincipalUsdt: 500,
    realizedRewardsUsdt: 34.85,
    hashrateLabel: '300 MH/s',
    startDate: '2026-10-12',
    endDate: '2027-02-09',
    status: 'active',
  },
  {
    id: 'HN-SAMPLE-002',
    packageName: 'Starter',
    allocatedPrincipalUsdt: 100,
    realizedRewardsUsdt: 9.4,
    hashrateLabel: '50 MH/s',
    startDate: '2026-11-01',
    endDate: '2027-01-30',
    status: 'active',
  },
];

export interface SampleTransactionRecord {
  id: string;
  date: string;
  type: 'deposit' | 'withdrawal' | 'contract_allocation' | 'mining_reward';
  amountUsdt: number;
  network: string;
  reference: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export const INITIAL_SAMPLE_TRANSACTIONS: SampleTransactionRecord[] = [
  {
    id: 'TX-S-904',
    date: '2026-11-24 14:20',
    type: 'mining_reward',
    amountUsdt: 3.42,
    network: 'Internal Ledger',
    reference: 'HN-SAMPLE-001',
    status: 'completed',
  },
  {
    id: 'TX-S-903',
    date: '2026-11-23 14:20',
    type: 'mining_reward',
    amountUsdt: 3.38,
    network: 'Internal Ledger',
    reference: 'HN-SAMPLE-001',
    status: 'completed',
  },
  {
    id: 'TX-S-902',
    date: '2026-11-22 09:15',
    type: 'deposit',
    amountUsdt: 500,
    network: 'TRC20',
    reference: 'sample-tx-hash-deposit-001',
    status: 'completed',
  },
  {
    id: 'TX-S-901',
    date: '2026-11-20 16:40',
    type: 'contract_allocation',
    amountUsdt: 500,
    network: 'Internal Ledger',
    reference: 'HN-SAMPLE-001',
    status: 'completed',
  },
  {
    id: 'TX-S-900',
    date: '2026-11-18 11:05',
    type: 'mining_reward',
    amountUsdt: 0.68,
    network: 'Internal Ledger',
    reference: 'HN-SAMPLE-002',
    status: 'completed',
  },
];

export interface AdminSampleUser {
  id: string;
  fullName: string;
  email: string;
  status: 'active' | 'suspended' | 'pending';
  registeredAt: string;
  totalDepositedUsdt: number;
  activeContracts: number;
}

export const INITIAL_ADMIN_SAMPLE_USERS: AdminSampleUser[] = [
  {
    id: 'USR-1001',
    fullName: 'Deniz Kaya',
    email: 'deniz.kaya@sample.invalid',
    status: 'active',
    registeredAt: '2026-10-05',
    totalDepositedUsdt: 650,
    activeContracts: 2,
  },
  {
    id: 'USR-1002',
    fullName: 'Ayşe Demir',
    email: 'ayse.demir@sample.invalid',
    status: 'active',
    registeredAt: '2026-10-12',
    totalDepositedUsdt: 2000,
    activeContracts: 1,
  },
  {
    id: 'USR-1003',
    fullName: 'Can Öztürk',
    email: 'can.ozturk@sample.invalid',
    status: 'pending',
    registeredAt: '2026-11-20',
    totalDepositedUsdt: 0,
    activeContracts: 0,
  },
  {
    id: 'USR-1004',
    fullName: 'Elif Yılmaz',
    email: 'elif.yilmaz@sample.invalid',
    status: 'suspended',
    registeredAt: '2026-09-28',
    totalDepositedUsdt: 150,
    activeContracts: 0,
  },
];

export interface AdminSampleTicket {
  id: string;
  subject: string;
  userEmail: string;
  status: 'open' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export const INITIAL_ADMIN_SAMPLE_TICKETS: AdminSampleTicket[] = [
  {
    id: 'TKT-401',
    subject: 'Deposit not reflected after 2 hours',
    userEmail: 'deniz.kaya@sample.invalid',
    status: 'open',
    priority: 'high',
    createdAt: '2026-11-24 10:12',
  },
  {
    id: 'TKT-402',
    subject: 'How to enable 2FA',
    userEmail: 'ayse.demir@sample.invalid',
    status: 'closed',
    priority: 'low',
    createdAt: '2026-11-22 15:40',
  },
  {
    id: 'TKT-403',
    subject: 'Withdrawal address change request',
    userEmail: 'elif.yilmaz@sample.invalid',
    status: 'open',
    priority: 'medium',
    createdAt: '2026-11-23 09:05',
  },
];

export interface AdminSampleAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  severity: 'info' | 'warning';
}

export const INITIAL_ADMIN_AUDIT_LOGS: AdminSampleAuditLog[] = [
  {
    id: 'AUD-801',
    timestamp: '2026-11-24 14:01',
    actor: 'system',
    action: 'Sample reward settlement',
    target: 'HN-SAMPLE-001',
    severity: 'info',
  },
  {
    id: 'AUD-802',
    timestamp: '2026-11-23 18:22',
    actor: 'admin',
    action: 'User status review',
    target: 'USR-1004',
    severity: 'warning',
  },
];

// ============================================================================
// Sample chart series for dashboard prototypes only
// ============================================================================

export interface SampleChartPoint {
  label: string;
  value: number;
}

/** Sample daily earnings (USDT) for charts — labeled Sample Data in UI */
export const SAMPLE_EARNINGS_SERIES: SampleChartPoint[] = [
  { label: 'Mon', value: 3.12 },
  { label: 'Tue', value: 3.45 },
  { label: 'Wed', value: 2.98 },
  { label: 'Thu', value: 3.61 },
  { label: 'Fri', value: 3.28 },
  { label: 'Sat', value: 3.52 },
  { label: 'Sun', value: 3.40 },
];

/** Sample performance index for mining charts — labeled Sample Data in UI */
export const SAMPLE_PERFORMANCE_SERIES: SampleChartPoint[] = [
  { label: 'Mon', value: 92 },
  { label: 'Tue', value: 95 },
  { label: 'Wed', value: 88 },
  { label: 'Thu', value: 97 },
  { label: 'Fri', value: 94 },
  { label: 'Sat', value: 96 },
  { label: 'Sun', value: 93 },
];
