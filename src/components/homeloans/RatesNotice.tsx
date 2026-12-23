import { Info } from 'lucide-react';
import { RATES_CHECKED_ON } from '../../data/mockBanks';

/** Shown wherever lender interest rates appear: the figures are indicative, not live. */
export function RatesNotice({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-2 items-start bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl px-4 py-3 ${className}`}>
      <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
      <p>
        Rates are subject to change. Interest rates are the starting rates shown on each lender’s official website on {RATES_CHECKED_ON};
        fees and features are indicative. Your rate depends on your credit score, income and loan amount.
        Use each lender’s “Official rate page” link to check the current rate before you apply.
      </p>
    </div>
  );
}

/** Plain initials instead of a logo image (we don't have permission to use bank logos). */
export function BankInitials({ name, className = '' }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(w => !['of', 'and', '&'].includes(w.toLowerCase()))
    .map(w => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
  return (
    <div className={`flex items-center justify-center w-full h-full rounded-xl bg-primary-50 text-primary-800 font-black text-sm ${className}`} aria-hidden="true">
      {initials}
    </div>
  );
}
