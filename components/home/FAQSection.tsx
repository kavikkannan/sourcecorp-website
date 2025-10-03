import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    q: 'What services does SOURCECORP offer?',
    a: 'SOURCECORP offers a comprehensive suite of financial technology solutions, including advanced loan management systems, personalized EMI calculators, document verification tools, and strategic financial consulting.',
  },
  {
    q: 'How accurate is the EMI calculator?',
    a: 'Our EMI calculator is designed with industry-standard formulas, providing highly accurate projections for monthly payments, total interest, and total repayment amounts based on the principal, rate, and tenure you input.',
  },
  {
    q: 'What makes SOURCECORP different from other financial service providers?',
    a: 'We combine cutting-edge technology with a high degree of personalized human service. We focus on tailored solutions rather than one-size-fits-all products, ensuring our clients receive truly strategic value.',
  },
  {
    q: 'How can I get started with SOURCECORP services?',
    a: 'You can easily get started by reaching out through our contact form or by exploring our specific services. A dedicated consultant will be assigned to guide you through the initial consultation and setup process.',
  },
  {
    q: 'Do you provide ongoing support after implementation?',
    a: 'Yes, we offer dedicated, 24/7 technical and functional support to ensure seamless operation of our solutions. Our goal is a long-term partnership with continuous optimization.',
  },
  {
    q: 'What industries do you serve?',
    a: 'While we primarily serve the Banking, Financial Services, and Insurance (BFSI) sector, our flexible technology can be adapted to any industry requiring robust financial planning and loan management tools.',
  },
];

const FAQItem = ({ 
  question, 
  answer, 
  index 
}: { 
  question: string; 
  answer: string; 
  index: number; 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (index === 0) {
      setIsOpen(true);
    }
  }, [index]);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="border-b border-gray-200">
      <button
        className={`flex justify-between items-center w-full text-left py-4 px-6 rounded-lg transition duration-300 ${isOpen ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
        onClick={toggleOpen}
      >
        <span className={`font-medium ${isOpen ? 'text-slate-800' : 'text-gray-700'}`}>
          {question}
        </span>
        {isOpen ? (
          <ChevronUp className={`w-5 h-5 text-orange-500 flex-shrink-0`} />
        ) : (
          <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0`} />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-600 text-sm">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => (
  <section className="py-20 bg-white" id="faq">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="inline-block text-sm px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 mb-4">
          Frequently Asked Questions
        </span>
        <h2 className="text-4xl font-extrabold text-slate-800 mb-3">
          Got Questions? We Have Answers
        </h2>
        <p className="text-lg text-gray-600">
          Find answers to common questions about our financial solutions and services
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden">
        {faqData.map((item, index) => (
          <FAQItem key={index} question={item.q} answer={item.a} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
