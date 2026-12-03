import type { MiningPackageSpec } from '../data/platformData';

export interface AccountLedgerSnapshot {
  /** Funds deposited and cleared for withdrawal or contract allocation (USDT) */
  availableBalanceUsdt: number;
  /** Principal locked inside active cloud mining contracts (USDT) */
  contractBalanceUsdt: number;
  /** Cumulative mining rewards settled to the user's reward ledger (USDT) */
  realizedMiningRewardsUsdt: number;
}

export interface ContractSummaryItem {
  id: string;
  packageName: string;
  allocatedPrincipalUsdt: number;
  realizedRewardsUsdt: number;
  status: 'active' | 'pending' | 'completed';
}

/**
 * Computes strictly separated ledger totals.
 * Never mixes deposits/available balance, contract principal, and realized mining rewards.
 */
export function computeSeparatedLedgerTotals(
  availableBalanceUsdt: number,
  contracts: ContractSummaryItem[]
): AccountLedgerSnapshot {
  const activeContracts = contracts.filter((c) => c.status === 'active');
  const contractBalanceUsdt = Number(
    activeContracts.reduce((sum, item) => sum + item.allocatedPrincipalUsdt, 0).toFixed(2)
  );
  const realizedMiningRewardsUsdt = Number(
    contracts.reduce((sum, item) => sum + item.realizedRewardsUsdt, 0).toFixed(2)
  );

  return {
    availableBalanceUsdt: Number(availableBalanceUsdt.toFixed(2)),
    contractBalanceUsdt,
    realizedMiningRewardsUsdt,
  };
}

export function formatUsdt(amount: number): string {
  return `${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USDT`;
}

export function formatHashrate(mh: number): string {
  if (mh >= 1000) {
    const gh = mh / 1000;
    return `${gh % 1 === 0 ? gh.toFixed(0) : gh.toFixed(1)} GH/s`;
  }
  return `${mh} MH/s`;
}

export function formatDurationDays(days: number): string {
  if (days >= 365) {
    const years = days / 365;
    return years === 1 ? '365 days (1 year)' : `${days} days (${years.toFixed(1)} years)`;
  }
  if (days >= 30) {
    const months = Math.round(days / 30);
    return `${days} days (~${months} mo)`;
  }
  return `${days} days`;
}

/**
 * Transparent fixed-rate reward calculation for a mining package.
 *
 * Settlement model (end of contract):
 *   User receives: Principal (priceUsdt) + Total Rewards
 *
 * Formula:
 *   dailyReward   = priceUsdt × (dailyRatePercent / 100)
 *   totalRewards  = dailyReward × durationDays
 *   totalPayout   = priceUsdt + totalRewards   ← paid at contract end
 *   netProfit     = totalRewards               ← profit only (principal returned)
 *   roiPercent    = (totalRewards / priceUsdt) × 100
 */
export interface PackageRewardProjection {
  priceUsdt: number;
  hashrateMh: number;
  durationDays: number;
  dailyRatePercent: number;
  /** Estimated USDT paid per day during the contract */
  estimatedDailyRewardUsdt: number;
  /** Estimated total USDT rewards over the full contract (profit) */
  estimatedTotalRewardsUsdt: number;
  /** Total rewards as percent of the contract price */
  roiPercent: number;
  /** Net profit = total rewards (principal is returned separately) */
  estimatedNetProfitUsdt: number;
  /** Amount paid to user at contract end = principal + total rewards */
  estimatedTotalPayoutUsdt: number;
}

export function calculatePackageRewards(pkg: MiningPackageSpec): PackageRewardProjection {
  const estimatedDailyRewardUsdt = Number(
    (pkg.priceUsdt * (pkg.dailyRatePercent / 100)).toFixed(4)
  );
  const estimatedTotalRewardsUsdt = Number(
    (estimatedDailyRewardUsdt * pkg.durationDays).toFixed(2)
  );
  const roiPercent = Number(
    ((estimatedTotalRewardsUsdt / pkg.priceUsdt) * 100).toFixed(1)
  );
  // Principal is returned at the end → net profit equals total rewards
  const estimatedNetProfitUsdt = estimatedTotalRewardsUsdt;
  const estimatedTotalPayoutUsdt = Number(
    (pkg.priceUsdt + estimatedTotalRewardsUsdt).toFixed(2)
  );

  return {
    priceUsdt: pkg.priceUsdt,
    hashrateMh: pkg.hashrateMh,
    durationDays: pkg.durationDays,
    dailyRatePercent: pkg.dailyRatePercent,
    estimatedDailyRewardUsdt,
    estimatedTotalRewardsUsdt,
    roiPercent,
    estimatedNetProfitUsdt,
    estimatedTotalPayoutUsdt,
  };
}
