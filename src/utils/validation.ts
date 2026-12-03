export const MIN_WITHDRAWAL_USDT = 25;
export const ESTIMATED_TRC20_FEE_PLACEHOLDER = 1; // Placeholder network fee indicator (USDT)

export type ValidationErrorKey =
  | 'required'
  | 'invalidEmail'
  | 'passwordTooShort'
  | 'passwordMismatch'
  | 'termsRequired'
  | 'invalidTrc20Address'
  | 'invalidAmount'
  | 'belowMinimumWithdrawal'
  | 'exceedsAvailableBalance'
  | 'invalidTxHash'
  | 'messageTooShort';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidTrc20Address(address: string): boolean {
  // TRON base58 addresses start with 'T' and are 34 alphanumeric characters (no 0, O, I, l)
  return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address.trim());
}

export function isValidTxHash(hash: string): boolean {
  // TRON transaction hashes are 64-character hex strings
  return /^[a-fA-F0-9]{64}$/.test(hash.trim());
}

export interface LoginInput {
  email: string;
  password: string;
}

export function validateLoginForm(input: LoginInput): Partial<Record<keyof LoginInput, ValidationErrorKey>> {
  const errors: Partial<Record<keyof LoginInput, ValidationErrorKey>> = {};
  if (!input.email.trim()) {
    errors.email = 'required';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'invalidEmail';
  }
  if (!input.password) {
    errors.password = 'required';
  } else if (input.password.length < 8) {
    errors.password = 'passwordTooShort';
  }
  return errors;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export function validateRegisterForm(input: RegisterInput): Partial<Record<keyof RegisterInput, ValidationErrorKey>> {
  const errors: Partial<Record<keyof RegisterInput, ValidationErrorKey>> = {};
  if (!input.fullName.trim()) {
    errors.fullName = 'required';
  }
  if (!input.email.trim()) {
    errors.email = 'required';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'invalidEmail';
  }
  if (!input.password) {
    errors.password = 'required';
  } else if (input.password.length < 8) {
    errors.password = 'passwordTooShort';
  }
  if (!input.confirmPassword) {
    errors.confirmPassword = 'required';
  } else if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'passwordMismatch';
  }
  if (!input.acceptTerms) {
    errors.acceptTerms = 'termsRequired';
  }
  return errors;
}

export interface WithdrawalInput {
  walletAddress: string;
  amount: string;
  availableBalance: number;
}

export function validateWithdrawalForm(
  input: WithdrawalInput
): Partial<Record<'walletAddress' | 'amount', ValidationErrorKey>> {
  const errors: Partial<Record<'walletAddress' | 'amount', ValidationErrorKey>> = {};
  if (!input.walletAddress.trim()) {
    errors.walletAddress = 'required';
  } else if (!isValidTrc20Address(input.walletAddress)) {
    errors.walletAddress = 'invalidTrc20Address';
  }

  const parsedAmount = Number(input.amount);
  if (!input.amount.trim()) {
    errors.amount = 'required';
  } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    errors.amount = 'invalidAmount';
  } else if (parsedAmount < MIN_WITHDRAWAL_USDT) {
    errors.amount = 'belowMinimumWithdrawal';
  } else if (parsedAmount > input.availableBalance) {
    errors.amount = 'exceedsAvailableBalance';
  }

  return errors;
}

export interface DepositSubmissionInput {
  txHash: string;
  amount: string;
}

export function validateDepositSubmission(
  input: DepositSubmissionInput
): Partial<Record<keyof DepositSubmissionInput, ValidationErrorKey>> {
  const errors: Partial<Record<keyof DepositSubmissionInput, ValidationErrorKey>> = {};
  if (!input.txHash.trim()) {
    errors.txHash = 'required';
  } else if (!isValidTxHash(input.txHash)) {
    errors.txHash = 'invalidTxHash';
  }
  const parsed = Number(input.amount);
  if (!input.amount.trim()) {
    errors.amount = 'required';
  } else if (!Number.isFinite(parsed) || parsed <= 0) {
    errors.amount = 'invalidAmount';
  }
  return errors;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateContactForm(
  input: ContactFormInput
): Partial<Record<keyof ContactFormInput, ValidationErrorKey>> {
  const errors: Partial<Record<keyof ContactFormInput, ValidationErrorKey>> = {};
  if (!input.name.trim()) errors.name = 'required';
  if (!input.email.trim()) {
    errors.email = 'required';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'invalidEmail';
  }
  if (!input.subject.trim()) errors.subject = 'required';
  if (!input.message.trim()) {
    errors.message = 'required';
  } else if (input.message.trim().length < 12) {
    errors.message = 'messageTooShort';
  }
  return errors;
}
