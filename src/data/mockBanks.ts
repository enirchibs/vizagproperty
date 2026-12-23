export interface BankOffer {
  id: string;
  name: string;
  logo: string;
  /** Lender's official website, for checking the current rate. */
  website: string;
  /** Starting (and, where published, highest) rate as shown on the lender's site on RATES_CHECKED_ON; null if not confirmable. */
  interestRate: {
    min: number | null;
    max: number | null;
    type: 'Floating' | 'Fixed' | 'Both';
  };
  /** The lender's official interest-rate page. */
  rateUrl: string;
  rateNote?: string;
  processingFee: string;
  maxLoanAmount: string;
  maxTenureYears: number;
  rating: number;
  features: string[];
  isRecommended?: boolean;
}

/** When the rates below were read from each lender's official page. Rates are subject to change. */
export const RATES_CHECKED_ON = '23 December 2026';

export const MOCK_BANKS: BankOffer[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    logo: '',
    website: 'https://sbi.co.in/',
    interestRate: { min: 7.50, max: null, type: 'Floating' },
    rateUrl: 'https://sbi.bank.in/web/interest-rates/interest-rates/loan-schemes-interest-rates/home-loans-interest-rates-current',
    rateNote: 'SBI raised its lending benchmark (EBLR) on 15 Dec 2026, so new loans may be priced higher than this.',
    processingFee: '0.35% (Max ₹10,000)',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.8,
    features: ['Women Concession', 'No Prepayment Charges', 'Overdraft Facility Available'],
  },
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    logo: '',
    website: 'https://www.hdfcbank.com/',
    interestRate: { min: 8.10, max: null, type: 'Both' },
    rateUrl: 'https://homeloans.hdfc.bank.in/checklist/home-loan-interest-rates',
    processingFee: 'Up to 0.50% (Max ₹3000)',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.7,
    features: ['Fast Digital Sanction', 'Flexible Repayment', 'Balance Transfer Options'],
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    logo: '',
    website: 'https://www.icicibank.com/',
    interestRate: { min: 8.50, max: 10.40, type: 'Floating' },
    rateUrl: 'https://www.icici.bank.in/personal-banking/loans/home-loan/interest-rates',
    rateNote: '8.50% is for pre-approved customers; regular salaried rates were 9.25%–10.40%.',
    processingFee: '0.50% - 2.00%',
    maxLoanAmount: '₹5 Crores',
    maxTenureYears: 30,
    rating: 4.6,
    features: ['Instant Sanction', 'Step-up Repayment Facility', 'Doorstep Service'],
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    logo: '',
    website: 'https://www.axisbank.com/',
    interestRate: { min: 8.40, max: 9.80, type: 'Floating' },
    rateUrl: 'https://www.axis.bank.in/loans/home-loan/interest-rates-charges',
    processingFee: 'Up to 1%',
    maxLoanAmount: '₹5 Crores',
    maxTenureYears: 30,
    rating: 4.5,
    features: ['EMIs waiver scheme', 'Balance Transfer Facility', 'No Hidden Charges']
  },
  {
    id: 'canara',
    name: 'Canara Bank',
    logo: '',
    website: 'https://canarabank.com/',
    interestRate: { min: 7.90, max: 10.75, type: 'Floating' },
    rateUrl: 'https://www.canarabank.bank.in/pages/interest-rate-range-on-loans',
    processingFee: '0.50% (Max ₹10,000)',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.4,
    features: ['Low Processing Fee', 'Special schemes for NRI', 'Women Borrower Concession']
  },
  {
    id: 'bob',
    name: 'Bank of Baroda',
    logo: '',
    website: 'https://www.bankofbaroda.in/',
    interestRate: { min: 7.40, max: 9.15, type: 'Floating' },
    rateUrl: 'https://bankofbaroda.bank.in/interest-rate-and-service-charges/retail-loans-interest-rates',
    processingFee: 'Nil (During Offers)',
    maxLoanAmount: '₹20 Crores',
    maxTenureYears: 30,
    rating: 4.5,
    features: ['Zero Processing Fee Offers', 'High Loan Amount', 'Credit Card Linked Benefits']
  },
  {
    id: 'pnb',
    name: 'Punjab National Bank',
    logo: '',
    website: 'https://www.pnbindia.in/',
    interestRate: { min: null, max: null, type: 'Floating' },
    rateUrl: 'https://pnb.bank.in/interst-rate-on-advances-linked-to-mclr.html',
    rateNote: 'PNB’s published figures are out of date; check the current rate with the bank.',
    processingFee: '0.35%',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.3,
    features: ['Govt Employee Special Rates', 'Minimal Documentation', 'Easy Balance Transfer']
  },
  {
    id: 'union',
    name: 'Union Bank of India',
    logo: '',
    website: 'https://www.unionbankofindia.co.in/',
    interestRate: { min: 8.60, max: null, type: 'Floating' },
    rateUrl: 'https://www.unionbankofindia.bank.in/en/details/home-loan-interest-rate',
    processingFee: '0.50%',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.2,
    features: ['One of the lowest starting rates', 'Fast Processing', 'No Prepayment Penalty']
  },
  {
    id: 'indian-bank',
    name: 'Indian Bank',
    logo: '',
    website: 'https://www.indianbank.in/',
    interestRate: { min: 7.85, max: 9.30, type: 'Floating' },
    rateUrl: 'https://indianbank.bank.in/en/interest-rates-on-personal-segment-loan-products',
    processingFee: '0.23% (Max ₹20,000)',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.1,
    features: ['Affordable Processing Fees', 'Special plot loans', 'High Tenure']
  },
  {
    id: 'boi',
    name: 'Bank of India',
    logo: '',
    website: 'https://bankofindia.co.in/',
    interestRate: { min: 7.35, max: null, type: 'Floating' },
    rateUrl: 'https://bankofindia.bank.in/home-loan/star-home-loan',
    rateNote: 'The lowest rate is for salaried borrowers with a CIBIL score of 840 or above.',
    processingFee: 'Nil (During Offers)',
    maxLoanAmount: '₹5 Crores',
    maxTenureYears: 30,
    rating: 4.2,
    features: ['Star Home Loan schemes', 'Overdraft Facility', 'Furnishing loan included']
  },
  {
    id: 'lichfl',
    name: 'LIC Housing Finance',
    logo: '',
    website: 'https://www.lichousing.com/',
    interestRate: { min: 7.40, max: null, type: 'Floating' },
    rateUrl: 'https://www.lichousing.com/housing-loan/home-loan',
    rateNote: 'The lowest rate is for the highest credit-score band.',
    processingFee: '0.25% - 0.50%',
    maxLoanAmount: '₹15 Crores',
    maxTenureYears: 30,
    rating: 4.5,
    features: ['Low CIBIL Accepted', 'Pensioner friendly', 'High LTV Ratio']
  },
  {
    id: 'pnbhfl',
    name: 'PNB Housing Finance',
    logo: '',
    website: 'https://www.pnbhousing.com/',
    interestRate: { min: null, max: null, type: 'Floating' },
    rateUrl: 'https://www.pnbhousing.com/home-loan/interest-rates',
    rateNote: 'The published figures could not be confirmed as current; check with the lender.',
    processingFee: 'Up to 1%',
    maxLoanAmount: 'No Limit',
    maxTenureYears: 30,
    rating: 4.3,
    features: ['Customized Eligibility', 'Fast approvals', 'Doorstep services']
  },
  {
    id: 'tata',
    name: 'Tata Capital',
    logo: '',
    website: 'https://www.tatacapital.com/',
    interestRate: { min: 8.35, max: 13.00, type: 'Floating' },
    rateUrl: 'https://www.tatacapital.com/home-loan/rates-and-charges.html',
    processingFee: 'Up to 2%',
    maxLoanAmount: '₹5 Crores',
    maxTenureYears: 30,
    rating: 4.4,
    features: ['Digital Journey', 'Quick Sanction', 'Flexible EMIs']
  },
  {
    id: 'bajaj',
    name: 'Bajaj Housing Finance',
    logo: '',
    website: 'https://www.bajajhousingfinance.in/',
    interestRate: { min: 8.20, max: null, type: 'Floating' },
    rateUrl: 'https://www.bajajhousingfinance.in/housing-loan',
    processingFee: 'Up to 2%',
    maxLoanAmount: '₹5 Crores',
    maxTenureYears: 30,
    rating: 4.6,
    features: ['External Benchmark Linked Rates', 'Online Account Management', 'Top-up loans easily available']
  },
  {
    id: 'aavas',
    name: 'Aavas Finance',
    logo: '',
    website: 'https://www.aavas.in/',
    interestRate: { min: null, max: null, type: 'Floating' },
    rateUrl: 'https://www.aavas.in/home-loan',
    rateNote: 'Aavas’s latest published rate is from 2024; check the current rate with the lender.',
    processingFee: 'Up to 2.5%',
    maxLoanAmount: '₹50 Lakhs',
    maxTenureYears: 30,
    rating: 4.0,
    features: ['Focus on low-income groups', 'Minimal documentation', 'Fast processing for self-employed']
  },
  {
    id: 'shriram',
    name: 'Truhome Finance (formerly Shriram Housing Finance)',
    logo: '',
    website: 'https://www.shriramhousing.in/',
    interestRate: { min: 9.50, max: null, type: 'Floating' },
    rateUrl: 'https://www.shriramhousing.in/apply/home-loan',
    rateNote: 'Now trading as Truhome Finance.',
    processingFee: 'Up to 2%',
    maxLoanAmount: '₹10 Crores',
    maxTenureYears: 25,
    rating: 4.1,
    features: ['No Income Proof Loans', 'Customized solutions', 'Wider geographical reach']
  }
]

/** Rate as plain text: "From 8.10%", "7.85% – 9.30%", or "Check current rate". */
export function rateText(bank: BankOffer): string {
  const { min, max } = bank.interestRate;
  if (min == null) return 'Check current rate';
  if (max == null || max === min) return `From ${min.toFixed(2)}%`;
  return `${min.toFixed(2)}% – ${max.toFixed(2)}%`;
}
