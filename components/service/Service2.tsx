import React, { useState } from 'react';
import { Check, DollarSign, Home, User, FileText, Percent, Clock, Briefcase } from 'lucide-react';

// --- Custom Colors & Constants ---
const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueAccent = 'bg-[#1E40AF]';
const textOrange = 'text-orange-500';
const LOAN_TYPES = {
    personal: 'personal',
    home: 'home',
};

const loanDetails = {
    [LOAN_TYPES.personal]: {
        title: 'Personal Loan',
        icon: User,
        description: 'Get fast approval for unsecured personal loans to meet immediate financial needs, from weddings to medical emergencies.',
        features: [
            'No collateral required (unsecured)',
            'Quick digital application and disbursement',
            'Flexible repayment tenures up to 5 years',
            'Competitive interest rates tailored to your profile',
        ],
        benefits: [
            'Immediate access to funds',
            'No restriction on fund usage',
            'Simplified documentation',
        ],
        requirements: [
            'Minimum monthly income: $20,000',
            'CIBIL score above 700',
            'Age: 21 to 58 years',
        ],
    },
    [LOAN_TYPES.home]: {
        title: 'Home Loan',
        icon: Home,
        description: 'Achieve your dream of homeownership with low interest rates and flexible repayment plans for new purchases or construction.',
        features: [
            'Long repayment tenure up to 30 years',
            'Attractive floating and fixed interest rates',
            'Tax benefits under prevailing income tax laws',
            'Option for balance transfer and top-up loans',
        ],
        benefits: [
            'Lower EMI burdens',
            'Significant tax savings',
            'Transparent processing and quick approval',
        ],
        requirements: [
            'Salaried or Self-employed individuals',
            'Property documentation complete and verified',
            'Age: 21 to 65 years',
        ],
    },
};

// --- Components ---

const ServicesHeader = ({ selectedLoan, setLoan }: { selectedLoan: string, setLoan: (loan: string) => void }) => {
    const isPersonal = selectedLoan === LOAN_TYPES.personal;
    const isHome = selectedLoan === LOAN_TYPES.home;

    return (
        <section className={`pt-16 pb-20 ${primaryBlueDark} relative overflow-hidden text-center`}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
                <div className="inline-flex items-center px-4 py-2 rounded-xl text-white font-semibold mb-6 shadow-md bg-slate-800/70 border border-blue-500/50 text-blue-300">
                    Our Services
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8">
                    Choose Your <span className={textOrange}>Financial Path</span>
                </h1>

                {/* Loan Type Toggler */}
                <div className="flex justify-center mb-6 w-full max-w-md mx-auto">
                    <div className="relative flex p-1 bg-gray-600 rounded-full w-full">
                        <button 
                            onClick={() => setLoan(LOAN_TYPES.personal)} 
                            className={`relative z-10 flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors ${isPersonal ? 'text-gray-900' : 'text-gray-300'}`}
                        >
                            <User className="w-4 h-4 inline mr-2" /> Personal Loan
                        </button>
                        <button 
                            onClick={() => setLoan(LOAN_TYPES.home)} 
                            className={`relative z-10 flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors ${isHome ? 'text-gray-900' : 'text-gray-300'}`}
                        >
                            <Home className="w-4 h-4 inline mr-2" /> Home Loan
                        </button>
                        <span 
                            className={`absolute top-1 bottom-1 w-1/2 bg-white rounded-full transition-transform duration-300 ease-in-out ${isPersonal ? 'translate-x-0 left-1' : 'translate-x-full left-1'}`}
                        ></span>
                    </div>
                </div>
            </div>
        </section>
    );
};

const DetailSection = ({ title, items, Icon }: { title: string, items: string[], Icon: any }) => (
    <div className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
        <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
            <Icon className={`w-6 h-6 mr-3 ${textOrange}`} /> {title}
        </h3>
        <ul className="space-y-3">
            {items.map((item, index) => (
                <li key={index} className="flex items-start text-base text-gray-700">
                    <Check className="w-4 h-4 mt-1 mr-2 text-blue-600 flex-shrink-0" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const EligibilityCalculator = ({ loanType }: { loanType: string }) => {
    const [income, setIncome] = useState(50000);
    const [cibil, setCibil] = useState(750);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ isEligible: boolean; maxLoan: number } | null>(null);

    const checkEligibility = () => {
        setLoading(true);
        setResult(null);

        setTimeout(() => {
            let isEligible = false;
            let maxLoan = 0;

            if (loanType === LOAN_TYPES.personal) {
                if (income >= 20000 && cibil >= 700) {
                    isEligible = true;
                    maxLoan = Math.round(income * 12 * 0.4); // 40% of annual income
                }
            } else if (loanType === LOAN_TYPES.home) {
                if (cibil >= 700) {
                    isEligible = true;
                    maxLoan = 5000000; // Placeholder Max Home Loan
                }
            }

            setResult({ isEligible, maxLoan });
            setLoading(false);
        }, 1500);
    };
    
    const formatCurrency = (value: number) => `$${value.toLocaleString('en-US')}`;

    return (
        <div className="p-8 bg-gray-50 rounded-xl shadow-xl border border-gray-100 sticky top-4">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Check Eligibility</h3>
            <p className="text-gray-600 mb-6">Enter your details to instantly see your eligibility for the <strong>{loanDetails[loanType as keyof typeof loanDetails]?.title}</strong>.</p>

            <div className="space-y-6">
                {/* Income Input */}
                <div>
                    <label htmlFor="income" className="block text-sm font-medium text-gray-700 mb-2">Monthly Income ({formatCurrency(income)})</label>
                    <input
                        type="range"
                        id="income"
                        min="10000"
                        max="200000"
                        step="1000"
                        value={income}
                        onChange={(e) => setIncome(Number(e.target.value))}
                        className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer range-lg"
                        style={{ background: `linear-gradient(to right, ${primaryBlueAccent.replace('bg-', '#')} 0%, ${primaryBlueAccent.replace('bg-', '#')} ${(income - 10000) / 190000 * 100}%, #d1d5db ${(income - 10000) / 190000 * 100}%, #d1d5db 100%)` }}
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1"><span>$10k</span><span>$200k</span></div>
                </div>

                {/* CIBIL Score Input */}
                <div>
                    <label htmlFor="cibil" className="block text-sm font-medium text-gray-700 mb-2">CIBIL/Credit Score ({cibil})</label>
                    <input
                        type="range"
                        id="cibil"
                        min="500"
                        max="900"
                        step="10"
                        value={cibil}
                        onChange={(e) => setCibil(Number(e.target.value))}
                        className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer range-lg"
                        style={{ background: `linear-gradient(to right, ${primaryBlueAccent.replace('bg-', '#')} 0%, ${primaryBlueAccent.replace('bg-', '#')} ${(cibil - 500) / 400 * 100}%, #d1d5db ${(cibil - 500) / 400 * 100}%, #d1d5db 100%)` }}
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1"><span>500</span><span>900</span></div>
                </div>

                <button
                    onClick={checkEligibility}
                    disabled={loading}
                    className={`w-full py-3 text-white font-semibold rounded-xl transition duration-300 ${primaryBlueAccent} hover:bg-blue-600 disabled:bg-gray-400 flex items-center justify-center`}
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Checking...
                        </>
                    ) : (
                        "Check Eligibility"
                    )}
                </button>
            </div>

            {/* Eligibility Result */}
            {result && (
                <div className={`mt-6 p-4 rounded-xl text-white font-semibold shadow-lg ${result.isEligible ? 'bg-green-500' : 'bg-red-500'}`}>
                    {result.isEligible ? (
                        <>
                            <p className="text-lg">Congratulations! You are eligible.</p>
                            <p className="text-sm">Maximum Loan Amount: <span className="text-orange-300">{formatCurrency(result.maxLoan)}</span></p>
                        </>
                    ) : (
                        <p className="text-lg">Sorry, you are currently not eligible.</p>
                    )}
                </div>
            )}
        </div>
    );
};

const ContactUsCTA = () => (
    <section className="py-16 bg-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white p-10 rounded-xl shadow-2xl border border-gray-200">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-4">
                Need Personalized Advice?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
                If the calculator results are unclear or you prefer to speak directly with an expert, contact our team for a free consultation.
            </p>
            <a 
                href="/contact"
                className={`inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white ${primaryBlueAccent} hover:bg-blue-600 transition duration-300 shadow-lg`}
            >
                <Briefcase className="w-5 h-5 mr-2" /> Speak to a Representative
            </a>
        </div>
    </section>
);

/**
 * Main component for the Services Page.
 */
export default function ServicesPage() {
    const [selectedLoan, setSelectedLoan] = useState(LOAN_TYPES.personal);
    const loanData = loanDetails[selectedLoan as keyof typeof loanDetails];
    const LoanIcon = loanData.icon;

    return (
        <div className="min-h-screen bg-white font-sans">
            <ServicesHeader selectedLoan={selectedLoan} setLoan={setSelectedLoan} />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* 50/50 Split Container */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* LEFT SIDE: Loan Details */}
                    <div className="lg:col-span-1 space-y-12">
                        <h2 className="text-3xl font-extrabold text-slate-800 flex items-center">
                            <LoanIcon className={`w-8 h-8 mr-3 ${textOrange}`} /> {loanData.title} Key Details
                        </h2>
                        
                        <p className="text-lg text-gray-600">{loanData.description}</p>

                        <DetailSection 
                            title="Key Features" 
                            items={loanData.features} 
                            Icon={Percent}
                        />
                        <DetailSection 
                            title="Your Benefits" 
                            items={loanData.benefits} 
                            Icon={DollarSign}
                        />
                        <DetailSection 
                            title="Basic Requirements" 
                            items={loanData.requirements} 
                            Icon={FileText}
                        />
                    </div>

                    {/* RIGHT SIDE: Eligibility Calculator (Sticky on desktop) */}
                    <div className="lg:col-span-1">
                        <EligibilityCalculator loanType={selectedLoan} />
                    </div>
                </div>
            </main>

            {/* Bottom Section: Contact Us CTA */}
            <ContactUsCTA />
        </div>
    );
}