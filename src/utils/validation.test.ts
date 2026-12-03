import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  isValidTrc20Address,
  isValidTxHash,
  validateLoginForm,
  validateRegisterForm,
  validateWithdrawalForm,
  validateDepositSubmission,
} from './validation';
import { computeSeparatedLedgerTotals, formatUsdt } from './mining';

test('email validation accepts valid emails and rejects malformed ones', () => {
  assert.equal(isValidEmail('alice@hashnova.io'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidEmail('user@domain'), false);
});

test('TRC20 address validation enforces T-prefix and 34-char base58 format', () => {
  assert.equal(isValidTrc20Address('TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t'), true);
  assert.equal(isValidTrc20Address('0x742d35Cc6634C0532925a3b844Bc454e4438f44e'), false);
  assert.equal(isValidTrc20Address('T123'), false);
});

test('TX hash validation requires 64 hex characters', () => {
  assert.equal(isValidTxHash('a'.repeat(64)), true);
  assert.equal(isValidTxHash('z'.repeat(64)), false);
  assert.equal(isValidTxHash('abc123'), false);
});

test('withdrawal validation enforces 25 USDT minimum and available balance ceiling', () => {
  const validAddr = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
  const low = validateWithdrawalForm({ walletAddress: validAddr, amount: '24.99', availableBalance: 500 });
  assert.equal(low.amount, 'belowMinimumWithdrawal');

  const high = validateWithdrawalForm({ walletAddress: validAddr, amount: '600', availableBalance: 500 });
  assert.equal(high.amount, 'exceedsAvailableBalance');

  const ok = validateWithdrawalForm({ walletAddress: validAddr, amount: '25', availableBalance: 500 });
  assert.deepEqual(ok, {});
});

test('login and register validation catches mismatched passwords and missing terms', () => {
  const loginErr = validateLoginForm({ email: 'bad', password: '123' });
  assert.equal(loginErr.email, 'invalidEmail');
  assert.equal(loginErr.password, 'passwordTooShort');

  const regErr = validateRegisterForm({
    fullName: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'Password123',
    confirmPassword: 'Password456',
    acceptTerms: false,
  });
  assert.equal(regErr.confirmPassword, 'passwordMismatch');
  assert.equal(regErr.acceptTerms, 'termsRequired');
});

test('deposit submission requires valid 64-hex hash and positive amount', () => {
  const errs = validateDepositSubmission({ txHash: 'short', amount: '0' });
  assert.equal(errs.txHash, 'invalidTxHash');
  assert.equal(errs.amount, 'invalidAmount');
});

test('computeSeparatedLedgerTotals strictly isolates available, contract, and realized balances', () => {
  const totals = computeSeparatedLedgerTotals(150.5, [
    { id: 'c1', packageName: 'Starter', allocatedPrincipalUsdt: 250, realizedRewardsUsdt: 18.4, status: 'active' },
    { id: 'c2', packageName: 'Pro', allocatedPrincipalUsdt: 500, realizedRewardsUsdt: 42.1, status: 'completed' },
  ]);
  assert.equal(totals.availableBalanceUsdt, 150.5);
  assert.equal(totals.contractBalanceUsdt, 250);
  assert.equal(totals.realizedMiningRewardsUsdt, 60.5);
  assert.equal(formatUsdt(totals.availableBalanceUsdt), '150.50 USDT');
});
