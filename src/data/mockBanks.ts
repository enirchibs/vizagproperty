export interface BankOffer {
  id: string;
  name: string;
  logo: string;
  /** Lender's official website, for checking the current rate. */
  website: string;
  /** The lender's official interest-rate page. We don't copy rates or fees: they change too often. */
  rateUrl: string;
  maxLoanAmount: string;
  maxTenureYears: number;
  rating: number;
  features: string[];
  isRecommended?: boolean;
}

export const MOCK_BANKS: BankOffer[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    logo: '',
    website: 'https://sbi.co.in/',
    rateUrl: 'https://sbi.bank.in/web/interest-rates/interest-rates/loan-schemes-interest-rates/home-loans-interest-rates-current',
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
    rateUrl: 'https://homeloans.hdfc.bank.in/checklist/home-loan-interest-rates',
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
    rateUrl: 'https://www.icici.bank.in/personal-banking/loans/home-loan/interest-rates',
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
    rateUrl: 'https://www.axis.bank.in/loans/home-loan/interest-rates-charges',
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
    rateUrl: 'https://www.canarabank.bank.in/pages/interest-rate-range-on-loans',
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
    rateUrl: 'https://bankofbaroda.bank.in/interest-rate-and-service-charges/retail-loans-interest-rates',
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
    rateUrl: 'https://pnb.bank.in/interst-rate-on-advances-linked-to-mclr.html',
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
    rateUrl: 'https://www.unionbankofindia.bank.in/en/details/home-loan-interest-rate',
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
    rateUrl: 'https://indianbank.bank.in/en/interest-rates-on-personal-segment-loan-products',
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
    rateUrl: 'https://bankofindia.bank.in/home-loan/star-home-loan',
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
    rateUrl: 'https://www.lichousing.com/housing-loan/home-loan',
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
    rateUrl: 'https://www.pnbhousing.com/home-loan/interest-rates',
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
    rateUrl: 'https://www.tatacapital.com/home-loan/rates-and-charges.html',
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
    rateUrl: 'https://www.bajajhousingfinance.in/housing-loan',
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
    rateUrl: 'https://www.aavas.in/home-loan',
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
    rateUrl: 'https://www.shriramhousing.in/apply/home-loan',
    maxLoanAmount: '₹10 Crores',
    maxTenureYears: 25,
    rating: 4.1,
    features: ['No Income Proof Loans', 'Customized solutions', 'Wider geographical reach']
  }
]

