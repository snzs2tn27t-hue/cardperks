// Static banking tier data

export const bankingTiers = [
    {
        id: 'hdfc-imperia',
        bank: 'HDFC',
        bankColor: '#004c8f',
        tierType: 'Private Wealth',
        tierName: 'Imperia Banking',
        tagline: 'Top-tier wealth management for HNWIs.',
        tier: 'wealth',
        eligibility: [
            { label: 'Monthly Avg Balance', value: '₹ 10 Lakhs' },
            { label: 'Total Relationship Value', value: '₹ 30 Lakhs' },
            { label: 'Net Salary Credit', value: '₹ 3 Lakhs/mo' },
        ],
        benefits: [
            { title: 'Infinia Eligibility', desc: 'Fast-track access.' },
            { title: 'Locker', desc: 'Flat 50% waiver on rentals.' },
        ],
        cta: 'Check Eligibility',
    },
    {
        id: 'icici-wealth',
        bank: 'ICICI',
        bankColor: '#f37e20',
        tierType: 'Wealth Mgmt',
        tierName: 'Wealth Management',
        tagline: 'Holistic family banking solutions.',
        tier: 'wealth',
        eligibility: [
            { label: 'Monthly Avg Balance', value: '₹ 10 Lakhs' },
            { label: 'Total Relationship Value', value: '₹ 50 Lakhs' },
            { label: 'Home Loan Value', value: '> ₹ 2 Crores' },
        ],
        benefits: [
            { title: 'Family Banking', desc: 'Benefits for 4 members.' },
            { title: 'Golf Access', desc: 'Complimentary lessons.' },
        ],
        cta: 'View Details',
    },
    {
        id: 'axis-burgundy',
        bank: 'AXIS',
        bankColor: '#97144d',
        tierType: 'Burgundy',
        tierName: 'Burgundy',
        tagline: 'Curated banking for the affluent.',
        tier: 'wealth',
        eligibility: [
            { label: 'Monthly Avg Balance', value: '₹ 10 Lakhs' },
            { label: 'Total Relationship Value', value: '₹ 30 Lakhs' },
            { label: 'Net Salary Credit', value: '₹ 3 Lakhs/mo' },
        ],
        benefits: [
            { title: 'Debit Card', desc: 'Zero convenience fees.' },
            { title: 'Dining', desc: 'BookMyShow tickets.' },
        ],
        cta: 'View Details',
    },
];

export const banks = [
    { id: 'all', name: 'All Banks', count: 24 },
    { id: 'hdfc', name: 'HDFC Bank', count: 8 },
    { id: 'icici', name: 'ICICI Bank', count: 6 },
    { id: 'axis', name: 'Axis Bank', count: 5 },
];

export const tiers = [
    { id: 'wealth', name: 'Wealth / Private', count: 4 },
    { id: 'premium', name: 'Premium', count: 12 },
    { id: 'salary', name: 'Salary', count: 8 },
];
