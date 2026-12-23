import { Info } from 'lucide-react';

/** Shown wherever lender interest rates appear: the figures are indicative, not live. */
export function RatesNotice({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-2 items-start bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl px-4 py-3 ${className}`}>
      <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
      <p>
        We don’t list interest rates or processing fees, because lenders change them often and your rate depends on
        your credit score, income and loan amount. Use “Check current rate” to see each lender’s official rates.
        Tenure, loan limits and features shown are indicative.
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
