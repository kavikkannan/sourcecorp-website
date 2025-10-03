import { useState, useMemo } from 'react';

const primaryBlueMedium = 'bg-[#1E293B]';
const primaryBlueAccent = 'bg-[#1E40AF]';
const accentOrange = 'bg-orange-500';

export const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenureYears, setTenureYears] = useState(5);

  const calculateEMI = (P: number, R: number, N: number) => {
    if (R === 0) return P / N;
    return (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
  };

  const { monthlyEMI, totalInterest, totalPayment } = useMemo(() => {
    const P = loanAmount;
    const annualRate = interestRate / 100;
    const R = annualRate / 12;
    const N = tenureYears * 12;

    if (!P || P < 0 || !tenureYears || tenureYears <= 0 || isNaN(P) || isNaN(R) || isNaN(N)) {
      return { monthlyEMI: 0, totalInterest: 0, totalPayment: 0 };
    }

    const emi = calculateEMI(P, R, N);
    const totalPay = emi * N;
    const totalInt = totalPay - P;

    return {
      monthlyEMI: Math.round(emi),
      totalInterest: Math.round(totalInt),
      totalPayment: Math.round(totalPay),
    };
  }, [loanAmount, interestRate, tenureYears]);

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const InputSlider = ({ 
    label, 
    value, 
    unit, 
    min, 
    max, 
    step, 
    setValue 
  }: {
    label: string;
    value: number;
    unit: string;
    min: number;
    max: number;
    step: number;
    setValue: (value: number) => void;
  }) => (
    <div className="mb-4">
      <label className="text-sm font-medium text-gray-300 mb-1 block">
        {label} ({unit})
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer range-lg"
      />
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{unit === '₹' ? formatCurrency(min) : min}</span>
        <span>{unit === '₹' ? formatCurrency(max) : max}</span>
      </div>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className={`w-full py-1 px-2 mt-2 rounded-lg text-center font-semibold text-lg border bg-slate-800 text-white border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500`}
      />
    </div>
  );

  const ResultCard = ({ 
    title, 
    value, 
    isPrimary = false 
  }: {
    title: string;
    value: number;
    isPrimary?: boolean;
  }) => (
    <div className={`p-3 rounded-xl mb-3 ${primaryBlueMedium} border border-slate-700/50`}>
      <p className="text-xs text-gray-400">{title}</p>
      <p className={`text-xl font-bold ${isPrimary ? 'text-orange-500' : 'text-white'}`}>
        {formatCurrency(value)}
      </p>
    </div>
  );

  return (
    <div className={`p-6 rounded-2xl shadow-2xl relative overflow-hidden ${primaryBlueMedium}`}>
      <div className="absolute top-0 right-0 p-4 flex space-x-1">
        <span className={`w-2 h-2 rounded-full ${accentOrange}`}></span>
        <span className="w-2 h-2 rounded-full bg-red-500"></span>
        <span className="w-2 h-2 rounded-full bg-green-500"></span>
      </div>
      <h3 className="text-xl font-semibold text-white mb-6 pt-2">
        EMI Calculator
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <InputSlider
            label="Loan Amount"
            value={loanAmount}
            unit="₹"
            min={100000}
            max={5000000}
            step={10000}
            setValue={setLoanAmount}
          />
          <InputSlider
            label="Interest Rate"
            value={interestRate}
            unit="%"
            min={1}
            max={20}
            step={0.1}
            setValue={setInterestRate}
          />
          <InputSlider
            label="Tenure"
            value={tenureYears}
            unit="Years"
            min={1}
            max={30}
            step={1}
            setValue={setTenureYears}
          />
          <button
            className={`w-full py-3 mt-4 text-white font-semibold rounded-xl transition duration-300 ${primaryBlueAccent} hover:bg-blue-600`}
            onClick={() => {}}
          >
            Calculate
          </button>
        </div>

        <div className="pt-2">
          <ResultCard title="Monthly EMI" value={monthlyEMI} isPrimary={true} />
          <ResultCard title="Total Interest Payable" value={totalInterest} />
          <ResultCard title="Total Payment (P + I)" value={totalPayment} />
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
