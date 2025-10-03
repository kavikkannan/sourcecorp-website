'use client';

import { Briefcase, Check, TrendingUp, Handshake } from 'lucide-react';

// --- Custom Colors based on the image gradient ---
const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueAccent = 'bg-[#1E40AF]';
const textOrange = 'text-orange-500';

const SolutionsHeader = () => (
  <section className={`pt-32 pb-16 md:pt-36 md:pb-20 ${primaryBlueDark} relative overflow-hidden text-center`}>
    {/* Background gradient effect */}
    <div className="absolute inset-0 opacity-20">
      <div className={`w-3/4 h-3/4 rounded-full blur-3xl absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 ${primaryBlueAccent}`}></div>
      <div className={`w-2/4 h-2/4 rounded-full blur-3xl absolute bottom-0 right-0 transform translate-x-1/3 translate-y-1/3 bg-[#1E293B]`}></div>
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
      <div className="inline-flex items-center px-4 py-2 rounded-xl font-semibold mb-6 shadow-md bg-slate-800/70 border border-blue-500/50 text-blue-300">
        Our Services
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
        Comprehensive Financial <span className={textOrange}>Solutions for Your Success</span>
      </h1>
      <p className="text-lg text-gray-300 max-w-3xl mx-auto">
        At SOURCECORP Solution Private Limited, we offer a comprehensive suite of financial services designed to empower businesses and individuals to manage, grow, and optimize their financial operations. Our services are built on a foundation of innovation, reliability, and customer-centricity, ensuring that each solution is tailored to meet the unique needs of our clients.
      </p>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, description, features, iconColor, buttonColor }: {
  icon: any;
  title: string;
  description: string;
  features: string[];
  iconColor: string;
  buttonColor: string;
}) => (
  <div className="p-6 md:p-8 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col h-full">
    <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${iconColor} text-white shadow-lg`}>
      <Icon className="w-6 h-6" />
    </div>
    
    <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
    
    <p className="text-sm text-gray-600 mb-6 flex-grow">
      {description}
    </p>
    
    <div className="mb-6 space-y-2">
      {features.map((feature, index) => (
        <div key={index} className="flex items-start text-sm text-gray-700">
          <Check className="w-4 h-4 mr-2 mt-1 text-green-500 flex-shrink-0" />
          <span>{feature}</span>
        </div>
      ))}
    </div>

    <a
      href="/contact"
      className={`py-3 px-6 text-white font-semibold rounded-xl transition duration-300 ${buttonColor} hover:opacity-90 mt-auto text-center`}
    >
      Learn More
    </a>
  </div>
);

const CoreServicesSection = () => {
  const serviceData = [
    {
      icon: Handshake,
      title: 'Financial Consulting',
      description: 'Expert financial advisory services tailored to your business needs. We provide strategic insights and recommendations to optimize your financial performance and drive sustainable growth.',
      features: [
        'Strategic Financial Planning',
        'Risk Assessment & Management',
        'Investment Advisory Services',
        'Financial Performance Analysis',
      ],
      iconColor: primaryBlueAccent,
      buttonColor: primaryBlueAccent,
    },
    {
      icon: Briefcase,
      title: 'Credit Solutions',
      description: 'Comprehensive credit management and financing solutions designed to meet your specific requirements. We help businesses access the capital they need to grow and thrive.',
      features: [
        'Business Loan Facilitation',
        'Credit Assessment & Analysis',
        'Working Capital Solutions',
        'Equipment Financing',
      ],
      iconColor: primaryBlueAccent,
      buttonColor: primaryBlueAccent,
    },
    {
      icon: TrendingUp,
      title: 'Strategic Financial Planning',
      description: 'Long-term financial planning services that align with your business objectives. We develop comprehensive strategies to ensure sustainable growth and financial stability.',
      features: [
        'Cash Flow Management',
        'Budget Planning & Forecasting',
        'Financial Performance Analysis',
        'Growth Strategy Development',
      ],
      iconColor: primaryBlueAccent,
      buttonColor: primaryBlueAccent,
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white flex-grow flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-3">
          Our Core <span className={textOrange}>Services</span>
        </h2>
        <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
          Discover our range of specialized financial services designed to drive your business forward with innovative solutions and expert guidance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full">
          {serviceData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default function SolutionsPage() {
  return (
    <div className="flex flex-col bg-white font-sans">
      <SolutionsHeader />
      <CoreServicesSection />
    </div>
  );
}
