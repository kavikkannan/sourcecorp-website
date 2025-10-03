import React, { useState, useCallback, useMemo } from 'react';
import { Check, Home, User, DollarSign, Briefcase, Car, Minus, TrendingUp, RefreshCcw, MessageSquare } from 'lucide-react';

// --- Custom Colors & Constants ---
const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueAccent = 'bg-[#1E40AF]';
const textOrange = 'text-orange-500';

// Define loan types as const for type safety
const LOAN_TYPES = {
    personal: 'personal',
    home: 'home',
    business: 'business',
    vehicle: 'vehicle',
} as const;

type LoanType = keyof typeof LOAN_TYPES;

interface LoanDetails {
    title: string;
    tag: string;
    icon: React.ComponentType<{ className?: string }>;
    headline: string;
    summary: string;
    maxAmount: string;
    interest: string;
    approvalTime: string;
    defaultInterest: number;
}

const loanDetails: Record<LoanType, LoanDetails> = {
    [LOAN_TYPES.personal]: {
        title: 'Personal Loan',
        tag: 'Personal Loans',
        icon: User,
        headline: 'Quick & Easy Personal Loans',
        summary: 'Get instant approval for personal loans up to ₹50 lakhs with minimal documentation. Rates from 10.99% p.a.',
        maxAmount: '₹50L',
        interest: '10.99%',
        approvalTime: '24 Hrs',
        defaultInterest: 12.0,
    },
    [LOAN_TYPES.home]: {
        title: 'Home Loan',
        tag: 'Home Loans',
        icon: Home,
        headline: 'Secure Your Dream Home',
        summary: 'Long-term financing solutions for buying, constructing, or renovating your home. Enjoy low interest rates and attractive tax benefits.',
        maxAmount: '₹5 Cr',
        interest: '8.50%',
        approvalTime: '7 Days',
        defaultInterest: 9.0,
    },
    [LOAN_TYPES.business]: {
        title: 'Business Loan',
        tag: 'Business Finance',
        icon: Briefcase,
        headline: 'Fuel Your Business Growth',
        summary: 'Tailored financial support to meet operational needs, fund expansion, or manage cash flow gaps with flexible repayment.',
        maxAmount: '₹2 Cr',
        interest: '14.00%',
        approvalTime: '10 Days',
        defaultInterest: 14.0,
    },
    [LOAN_TYPES.vehicle]: {
        title: 'Vehicle Loan',
        tag: 'Auto Loans',
        icon: Car,
        headline: 'Drive Your New Vehicle',
        summary: 'Fast and easy loans for new or used cars and bikes. High loan-to-value ratio (LTV) and comfortable repayment terms.',
        maxAmount: '₹50L',
        interest: '9.50%',
        approvalTime: '48 Hrs',
        defaultInterest: 9.5,
    },
};

// --- Financial Functions ---
const calculateEMI = (principal: number, annualRate: number, tenureMonths: number): number => {
    if (principal <= 0 || annualRate <= 0 || tenureMonths <= 0) return 0;
    const monthlyRate = annualRate / 12 / 100;
    const power = Math.pow(1 + monthlyRate, tenureMonths);
    const emi = principal * monthlyRate * power / (power - 1);
    return Math.round(emi);
};

const formatCurrency = (value: number): string => `₹${value.toLocaleString('en-IN')}`;

// --- Components ---
interface LoanTypeTogglerProps {
    selectedLoan: LoanType;
    setLoan: (loan: LoanType) => void;
}

const LoanTypeToggler: React.FC<LoanTypeTogglerProps> = ({ selectedLoan, setLoan }) => {
    const loanKeys = Object.keys(LOAN_TYPES) as LoanType[];
    const selectedIndex = loanKeys.indexOf(selectedLoan);
    
    // Calculate slider width and position for mobile (2 columns) vs desktop (4 columns)
    const mobileWidth = `${100 / 2}%`;
    const mobileHeight = `${100 / 2.2}%`;
    const desktopWidth = `${100 / 4}%`; // 25% width on desktop
    
    // Calculate transform based on the index (0, 1, 2, 3) and the layout (0, 1 on row 1; 2, 3 on row 2)
    const getTransformStyle = (index: number) => {
        let x = 0;
        let y = 0;

        if (index % 2 === 1) { // Right column on mobile (index 1 or 3)
            x = 100;
        }

        if (index >= 2) { // Second row on mobile (index 2 or 3)
            y = 100;
        }

        // Use custom property for desktop translation (4 columns)
        const desktopX = index * 100;

        return `
            @media (max-width: 640px) { /* Tailwind sm: breakpoint */
                transform: translate(${x}%, ${y}%);
                width: ${mobileWidth};
                height: ${mobileHeight};
            }
            @media (min-width: 641px) {
                transform: translate(${desktopX}%, 0);
                width: ${desktopWidth};
            }
        `;
    };
    
    return (
        <div className="flex justify-center mb-12 w-full max-w-4xl mx-auto">
            {/* Added flex-wrap for mobile */}
            <div className="relative flex flex-wrap sm:flex-nowrap p-1 bg-gray-600 rounded-2xl md:rounded-full  w-full">
                {loanKeys.map((key) => {
                    const data = loanDetails[key];
                    const isSelected = selectedLoan === key;
                    const Icon = data.icon;
                    return (
                        <button 
                            key={key}
                            onClick={() => setLoan(key)}
                            className={`relative z-10 w-1/2 sm:w-1/4 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors ${isSelected ? 'text-gray-900' : 'text-gray-300'} whitespace-nowrap flex items-center justify-center`}
                        >
                            <Icon className="w-4 h-4 mr-2 hidden sm:inline" /> {data.title}
                        </button>
                    );
                })}
                {/* Custom Span for Sliding Effect */}
                <style>
                    {`
                    .loan-slider-bg {
                        position: absolute;
                        top: 0.125rem;
                        bottom: 0.125rem;
                        left: 0.125rem;
                        background-color: white;
                        border-radius: 9999px; /* full rounded */
                        transition: transform 300ms ease-in-out, width 300ms ease-in-out;
                        margin: 0.125rem;
                    }
                    .loan-slider-bg[data-index="0"] { ${getTransformStyle(0)} }
                    .loan-slider-bg[data-index="1"] { ${getTransformStyle(1)} }
                    .loan-slider-bg[data-index="2"] { ${getTransformStyle(2)} }
                    .loan-slider-bg[data-index="3"] { ${getTransformStyle(3)} }
                    `}
                </style>
                <span 
                    className="loan-slider-bg"
                    data-index={selectedIndex}
                ></span>
            </div>
        </div>
    );
};

const NeedPersonalizedAdvice = () => (
    <div className={`mt-8 p-5 rounded-xl border-4 border-blue-600 shadow-xl ${primaryBlueAccent} text-white`}>
        <div className="flex items-center justify-between">
            <div>
                <h4 className="text-lg font-semibold mb-1">Need Personalized Advice?</h4>
                <p className="text-sm text-blue-200">
                    Get an expert consultation tailored to your unique financial situation.
                </p>
            </div>
            <a 
                href="/contact" 
                className={`flex-shrink-0 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-white bg-orange-500 hover:opacity-90 transition duration-300 shadow-md`}
            >
                <MessageSquare className="w-4 h-4 mr-1" /> Contact Us
            </a>
        </div>
    </div>
);

interface EligibilityCalculatorProps {
    loanType: LoanType;
    loanData: LoanDetails;
}

interface InputFieldProps {
    label: string;
    name: string;
    type?: string;
    min?: number;
    max?: number;
    step?: number;
    value: string | number;
    unit?: string;
    placeholder?: string;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface Report {
    isEligible: boolean;
    proposedEMI: number;
    FOIR: number;
    LTV: number | null;
    reasons: string[];
}

const EligibilityCalculator: React.FC<EligibilityCalculatorProps> = ({ loanType, loanData }) => {
    const defaultData = useMemo(() => ({
        fullName: '',
        age: 30,
        gender: 'Male',
        employmentType: 'Salaried',
        monthlyIncome: 60000,
        existingEMIs: 10000,
        creditScore: 750,
        loanAmount: 500000,
        tenureYears: 5,
        annualRate: loanData.defaultInterest,
        propertyValue: 5000000,
        vehicleCost: 1000000,
        businessTurnover: 4000000,
    }), [loanData.defaultInterest]);

    const [inputs, setInputs] = useState<typeof defaultData>(defaultData);
    const [report, setReport] = useState<Report | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setInputs(prev => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value,
            annualRate: name === 'loanAmount' ? loanData.defaultInterest : prev.annualRate
        }));
    };

    const handleFillSample = useCallback(() => {
        setInputs({
            ...defaultData,
            age: 35,
            monthlyIncome: loanType === LOAN_TYPES.home ? 120000 : 60000,
            loanAmount: loanType === LOAN_TYPES.home ? 4000000 : 500000,
            tenureYears: loanType === LOAN_TYPES.home ? 20 : 5,
            propertyValue: 5000000,
            vehicleCost: 1000000,
            businessTurnover: 4000000,
            annualRate: loanData.defaultInterest,
        });
        setReport(null);
    }, [defaultData, loanType, loanData.defaultInterest]);

    const calculateEligibility = (e: React.FormEvent) => {
        e.preventDefault();
        setReport(null);

        const P = inputs.loanAmount;
        const R_annual = inputs.annualRate;
        const N_years = inputs.tenureYears;
        const N_months = N_years * 12;

        if (P <= 0 || R_annual <= 0 || N_months <= 0) {
            setReport({ 
                isEligible: false, 
                proposedEMI: 0, 
                FOIR: 0, 
                LTV: null, 
                reasons: ["Please fill in valid Loan Amount, Rate, and Tenure."] 
            });
            return;
        }

        const proposedEMI = calculateEMI(P, R_annual, N_months);
        const FOIR = (inputs.existingEMIs + proposedEMI) / inputs.monthlyIncome;
        
        let isEligible = true;
        let reasons: string[] = [];
        let LTV: number | null = null;

        // Credit Score Check
        if (inputs.creditScore < 700) {
            isEligible = false;
            reasons.push("Credit Score below minimum requirement (700).");
        }

        // FOIR Check
        const maxFOIR = inputs.monthlyIncome > 100000 ? 0.55 : 0.45;
        if (FOIR > maxFOIR) {
            isEligible = false;
            reasons.push(`Debt Burden (FOIR) is too high (${(FOIR * 100).toFixed(1)}%). Max limit is ${Math.round(maxFOIR * 100)}%.`);
        }

        // Loan-Specific Checks
        if (loanType === LOAN_TYPES.home) {
            LTV = P / inputs.propertyValue;
            if (LTV > 0.9) {
                isEligible = false;
                reasons.push(`Loan-to-Value (LTV) ratio is too high (${(LTV * 100).toFixed(0)}%). Max allowed is 90%.`);
            }
        } else if (loanType === LOAN_TYPES.vehicle) {
            LTV = P / inputs.vehicleCost;
            if (LTV > 0.9) {
                isEligible = false;
                reasons.push(`Loan-to-Value (LTV) ratio is too high (${(LTV * 100).toFixed(0)}%). Max allowed is 90%.`);
            }
        } else if (loanType === LOAN_TYPES.business) {
            if (P > inputs.businessTurnover * 2.5) {
                isEligible = false;
                reasons.push("Loan amount exceeds acceptable business turnover multiple (Max 2.5x turnover).");
            }
        }

        setReport({ 
            isEligible, 
            proposedEMI, 
            FOIR, 
            LTV,
            reasons: reasons.length > 0 ? reasons : ["All primary checks passed."],
        });
    };

    const InputField: React.FC<InputFieldProps> = ({ 
        label, 
        name, 
        type = 'number', 
        min, 
        max, 
        step, 
        value, 
        unit, 
        placeholder, 
        className = '' 
    }) => (
        <div className={`mb-4 ${className}`}>
            <label htmlFor={name} className="block text-sm font-light text-blue-200 mb-1">
                {label} {unit && <span className="text-xs text-blue-400">({unit})</span>}
            </label>
            <input
                type={type}
                id={name}
                name={name}
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={handleInputChange}
                placeholder={placeholder}
                className="w-full px-3 py-2 border border-blue-600 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-200 text-white bg-blue-900/50 text-sm"
            />
        </div>
    );

    const getLoanSpecificFields = () => {
        switch (loanType) {
            case LOAN_TYPES.home:
                return (
                    <InputField 
                        label="Property Value" 
                        name="propertyValue" 
                        min={1000000} 
                        max={100000000} 
                        step={500000} 
                        value={inputs.propertyValue} 
                        unit="₹"
                    />
                );
            case LOAN_TYPES.vehicle:
                return (
                    <InputField 
                        label="Vehicle Cost" 
                        name="vehicleCost" 
                        min={100000} 
                        max={5000000} 
                        step={50000} 
                        value={inputs.vehicleCost} 
                        unit="₹"
                    />
                );
            case LOAN_TYPES.business:
                return (
                    <InputField 
                        label="Annual Business Turnover" 
                        name="businessTurnover" 
                        min={1000000} 
                        max={500000000} 
                        step={1000000} 
                        value={inputs.businessTurnover} 
                        unit="₹"
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className={`p-6 rounded-xl shadow-2xl relative overflow-hidden ${primaryBlueAccent} h-full`}>
            <form onSubmit={calculateEligibility}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-white">Check Eligibility</h3>
                    <button 
                        type="button" 
                        onClick={handleFillSample} 
                        className={`p-2 rounded-full text-xs font-medium text-white bg-orange-500 hover:opacity-90 transition`}
                        title="Fill with Sample Data"
                    >
                        <h1>Fill with Sample Data</h1>
                    </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <InputField 
                        label="Full Name" 
                        name="fullName" 
                        type="text" 
                        placeholder="Enter Name" 
                        value={inputs.fullName} 
                        className="col-span-2 sm:col-span-1" 
                    />
                    <InputField 
                        label="Age" 
                        name="age" 
                        min={18} 
                        max={70} 
                        value={inputs.age} 
                        className="col-span-2 sm:col-span-1" 
                    />
                    
                    <div className="col-span-2">
                        <InputField 
                            label="Monthly Income" 
                            name="monthlyIncome" 
                            min={10000} 
                            max={500000} 
                            step={1000} 
                            value={inputs.monthlyIncome} 
                            unit="₹" 
                        />
                    </div>
                    
                    <InputField 
                        label="Existing EMIs/Debt" 
                        name="existingEMIs" 
                        min={0} 
                        max={200000} 
                        step={500} 
                        value={inputs.existingEMIs} 
                        unit="₹" 
                        className="col-span-2 sm:col-span-1" 
                    />
                    <InputField 
                        label="Credit Score (CIBIL)" 
                        name="creditScore" 
                        min={500} 
                        max={900} 
                        value={inputs.creditScore} 
                        className="col-span-2 sm:col-span-1" 
                    />
                    
                    {getLoanSpecificFields()}

                    <InputField 
                        label="Loan Amount Required" 
                        name="loanAmount" 
                        min={100000} 
                        max={50000000} 
                        step={50000} 
                        value={inputs.loanAmount} 
                        unit="₹" 
                        className="col-span-2 sm:col-span-1" 
                    />
                    <InputField 
                        label="Tenure (Years)" 
                        name="tenureYears" 
                        min={1} 
                        max={30} 
                        value={inputs.tenureYears} 
                        className="col-span-2 sm:col-span-1" 
                    />
                    <InputField 
                        label="Est. Annual Interest Rate" 
                        name="annualRate" 
                        min={5} 
                        max={25} 
                        step={0.1} 
                        value={inputs.annualRate} 
                        unit="%" 
                        className="col-span-2"
                    />
                </div>

                <button
                    type="submit"
                    className={`w-full py-3 text-white font-semibold rounded-xl transition duration-300 bg-orange-500 hover:opacity-90 mt-4`}
                >
                    Calculate Eligibility & EMI
                </button>
            </form>

            {report && (
                <div className={`mt-6 p-4 rounded-xl shadow-lg ${report.isEligible ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                    <h4 className="text-xl font-bold mb-2 flex items-center">
                        <Check className="w-5 h-5 mr-2" /> Eligibility Status: {report.isEligible ? 'Eligible' : 'Not Eligible'}
                    </h4>
                    {report.proposedEMI > 0 && (
                        <p className="text-lg font-semibold mb-3">
                            Proposed EMI: {formatCurrency(report.proposedEMI)}
                        </p>
                    )}
                    
                    <ul className="text-sm space-y-1">
                        <li>**FOIR (Debt Ratio):** {(report.FOIR * 100).toFixed(1)}%</li>
                        {(report.LTV !== null) && <li>**LTV (Loan-to-Value):** {(report.LTV * 100).toFixed(0)}%</li>}
                        
                        <li className="pt-2 font-medium">Reasons/Feedback:</li>
                        {report.reasons.map((r, i) => (
                            <li key={i} className={`flex items-start ${report.isEligible ? 'text-green-100' : 'text-red-100'}`}>
                                <Minus className="w-4 h-4 mr-2 mt-1" /> {r}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

const FeatureStat = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-start mr-8">
        <p className="text-2xl font-extrabold text-white">{value}</p>
        <p className="text-sm text-gray-400">{label}</p>
    </div>
);

const ServicesPage: React.FC = () => {
    const [selectedLoan, setSelectedLoan] = useState<LoanType>(LOAN_TYPES.personal);
    const loanData = loanDetails[selectedLoan];
    const LoanIcon = loanData.icon;

    return (
        <div className={`min-h-screen ${primaryBlueDark} font-sans`}>
            <section className={`pt-16 pb-24 ${primaryBlueDark} relative overflow-hidden text-white`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <LoanTypeToggler selectedLoan={selectedLoan} setLoan={setSelectedLoan} />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 bg-slate-800 border border-blue-500/50 text-blue-300">
                                <LoanIcon className="w-4 h-4 mr-2" /> {loanData.tag}
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
                                {loanData.headline.split(' ').slice(0, 2).join(' ')} <br />
                                <span className={textOrange}>{loanData.headline.split(' ').slice(2).join(' ')}</span>
                            </h1>

                            <p className="text-lg text-gray-300 max-w-lg mb-10">
                                {loanData.summary}
                            </p>

                            <div className="flex space-x-10 mb-12">
                                <FeatureStat value={loanData.maxAmount} label="Maximum Amount" />
                                <FeatureStat value={loanData.interest} label="Starting Interest" />
                                <FeatureStat value={loanData.approvalTime} label="Quick Approval" />
                            </div>

                            <NeedPersonalizedAdvice />

                            <div className="flex space-x-4 mt-8">
                                <button
                                    className={`px-8 py-3 font-semibold rounded-xl text-white ${primaryBlueAccent} hover:bg-blue-600 transition duration-300 shadow-lg`}
                                    onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    Check Eligibility Calculator &rarr;
                                </button>
                            </div>
                        </div>

                        <div className="lg:mt-0 mt-8">
                            <EligibilityCalculator loanType={selectedLoan} loanData={loanData} />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;