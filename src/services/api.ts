/**
 * HASHNOVA Backend & External Infrastructure Integration Interfaces
 *
 * Prepared for future integration with:
 * - Supabase Authentication
 * - Supabase PostgreSQL Database
 * - Node.js Backend API
 * - USDT TRC20 Payment Verification
 * - External Scrypt Mining Infrastructure APIs
 *
 * No live backend calls, payment processing, or mining telemetry are executed in this phase.
 */

export type IntegrationReadiness = 'ready_ui' | 'pending_integration' | 'disconnected';

export interface AuthServiceContract {
  provider: 'supabase_auth';
  status: IntegrationReadiness;
  signInWithEmail(email: string, password: string): Promise<{ requiresSupabase: boolean }>;
  signUpWithEmail(fullName: string, email: string, password: string): Promise<{ requiresSupabase: boolean }>;
  requestPasswordReset(email: string): Promise<{ requiresSupabase: boolean }>;
  verifyEmailToken(token: string): Promise<{ requiresSupabase: boolean }>;
  updatePassword(newPassword: string): Promise<{ requiresSupabase: boolean }>;
}

export interface Trc20VerificationServiceContract {
  network: 'TRON_TRC20';
  currency: 'USDT';
  status: IntegrationReadiness;
  getAssignedDepositAddress(userId: string): Promise<{ address: string | null; reason: string }>;
  submitTransactionHash(txHash: string, expectedAmountUsdt: number): Promise<{ queuedForBackend: boolean }>;
  requestWithdrawal(destinationAddress: string, amountUsdt: number): Promise<{ requiresBackendAuth: boolean }>;
}

export interface MiningInfrastructureServiceContract {
  algorithm: 'Scrypt';
  status: IntegrationReadiness;
  fetchPoolMetrics(): Promise<{ connected: boolean; totalHashrate: string | null }>;
  fetchWorkerStatus(): Promise<{ connected: boolean; activeWorkers: number | null }>;
}

export function isSupabaseConfigured(): boolean {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return Boolean(env?.VITE_SUPABASE_URL?.trim() && env?.VITE_SUPABASE_ANON_KEY?.trim());
}

export const INTEGRATION_MANIFEST = {
  supabaseAuth: {
    status: 'pending_integration' as IntegrationReadiness,
    endpointHint: 'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY',
  },
  supabaseDatabase: {
    status: 'pending_integration' as IntegrationReadiness,
    tables: ['profiles', 'packages', 'contracts', 'deposits', 'withdrawals', 'ledger_entries', 'audit_logs'],
  },
  nodeBackend: {
    status: 'pending_integration' as IntegrationReadiness,
    basePath: '/api/v1',
  },
  usdtTrc20Verifier: {
    status: 'pending_integration' as IntegrationReadiness,
    network: 'TRC20',
  },
  scryptMiningProvider: {
    status: 'disconnected' as IntegrationReadiness,
    algorithm: 'Scrypt',
  },
};

export const authServiceStub: AuthServiceContract = {
  provider: 'supabase_auth',
  status: 'pending_integration',
  async signInWithEmail() {
    return { requiresSupabase: true };
  },
  async signUpWithEmail() {
    return { requiresSupabase: true };
  },
  async requestPasswordReset() {
    return { requiresSupabase: true };
  },
  async verifyEmailToken() {
    return { requiresSupabase: true };
  },
  async updatePassword() {
    return { requiresSupabase: true };
  },
};

export const trc20ServiceStub: Trc20VerificationServiceContract = {
  network: 'TRON_TRC20',
  currency: 'USDT',
  status: 'pending_integration',
  async getAssignedDepositAddress() {
    return { address: null, reason: 'TRC20 custody & verification backend not connected.' };
  },
  async submitTransactionHash() {
    return { queuedForBackend: false };
  },
  async requestWithdrawal() {
    return { requiresBackendAuth: true };
  },
};

export const miningInfraStub: MiningInfrastructureServiceContract = {
  algorithm: 'Scrypt',
  status: 'disconnected',
  async fetchPoolMetrics() {
    return { connected: false, totalHashrate: null };
  },
  async fetchWorkerStatus() {
    return { connected: false, activeWorkers: null };
  },
};
