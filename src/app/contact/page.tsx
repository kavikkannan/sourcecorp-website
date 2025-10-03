'use client';

import { useState } from 'react';
import { Mail, Clock, Lock, Check, Shield, Briefcase, Zap } from 'lucide-react';

// --- Custom Colors ---
const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueAccent = 'bg-[#1E40AF]';
const textOrange = 'text-orange-500';

// --- Branch Data ---
const branchLocations = {
  chennai: {
    name: 'Chennai',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5651.474541097737!2d80.21689267640666!3d13.117867511651934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265717ea4c18d%3A0x397b5567e7220e38!2sSourcecorp%20Solution%20Private%20Limited!5e1!3m2!1sen!2sin!4v1759514769323!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
    address: '123, Anna Salai, Guindy, Chennai - 600032'
  },
  vellore: {
    name: 'Vellore',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d468.3404621058382!2d79.13745578461416!3d12.96046010319958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad4721e461c61f%3A0xc484a988d6e70eea!2sGorgeous%20Family%20Spa%20%26%20Salon%20Katpadi!5e1!3m2!1sen!2sin!4v1759514855830!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
    address: '456, Gandhi Nagar, Katpadi, Vellore - 632007'
  }
};

// --- Components ---
const ContactHeader = () => (
  <section className={`pt-32 pb-20 ${primaryBlueDark} relative overflow-hidden text-center`}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
      <div className="inline-flex items-center px-4 py-2 rounded-xl font-semibold mb-6 shadow-md bg-slate-800/70 border border-blue-500/50 text-blue-300">
        Get in Touch
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
        Get in Touch for Your <span className={textOrange}>Financial Needs</span>
      </h1>
      <p className="text-lg text-gray-300 max-w-3xl mx-auto">
        Send us a message, and tell us more about your Credit needs. We will get back to you soon to schedule a consultation.
      </p>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <div className="mt-8 pt-6 border-t border-gray-100">
    <h3 className="text-xl font-bold text-slate-800 mb-4">Why Choose SOURCECORP?</h3>
    <ul className="space-y-3">
      {[
        'Expert financial advisory with personalized solutions',
        'Quick approval process with minimal documentation',
        'Competitive interest rates and flexible terms',
        'Transparent process with no hidden charges',
        'Dedicated support throughout the loan process',
      ].map((item, index) => (
        <li key={index} className="flex items-start text-sm text-gray-700">
          <Check className="w-4 h-4 mr-2 mt-1 text-green-500 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ContactDetail = ({ Icon, title, value }: { Icon: any, title: string, value: string }) => (
  <div className="flex items-start mb-6">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${primaryBlueAccent} text-white shadow-md flex-shrink-0 mr-4`}>
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <h4 className="font-semibold text-sm text-slate-700">{title}</h4>
      <p className="text-sm text-gray-600">{value}</p>
    </div>
  </div>
);

const ContactInfoCard = () => (
  <div className="p-8 bg-white rounded-xl shadow-xl border border-gray-100 h-full">
    <h3 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h3>
    <ContactDetail Icon={Mail} title="Email Address" value="sourcecorporation24@gmail.com" />
    <ContactDetail Icon={Clock} title="Response Time" value="We typically respond within 24 hours during business days" />
    <ContactDetail Icon={Briefcase} title="Consultation" value="Book an initial consultation to understand your financial needs" />
    <ContactDetail Icon={Lock} title="Secure & Confidential" value="All your information is kept strictly confidential and secure" />
    <WhyChooseUs />
  </div>
);

const BusinessCardPlaceholder = () => (
  <div className="mt-8 rounded-2xl shadow-xl border border-gray-100 overflow-hidden transform hover:scale-[1.02] transition duration-300">
    <img 
      src="/images/bCard.jpg" 
      alt="SourceCorp Business Card" 
      className="w-full h-auto object-cover"
    />
  </div>
);

const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formMessage = document.getElementById('form-message');
    if (formMessage) {
      formMessage.textContent = "Thank you for your message! We will get back to you within 24 hours.";
    }
    (e.target as HTMLFormElement).reset();
  };

  const InputField = ({ 
    label, 
    type = 'text', 
    name, 
    placeholder, 
    isRequired = true 
  }: { 
    label: string, 
    type?: string, 
    name: string, 
    placeholder: string, 
    isRequired?: boolean 
  }) => (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label} {isRequired && <span className={textOrange}>*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        required={isRequired}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200 text-sm"
      />
    </div>
  );

  return (
    <div className="p-8 bg-white rounded-xl shadow-xl border border-gray-100 h-full">
      <h3 className="text-2xl font-bold text-slate-800 mb-6">Send Us a Message</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-blue-500">
          <InputField label="Full Name" name="fullName" placeholder="Enter your full name" />
          <InputField label="Email Address" name="email" type="email" placeholder="Enter your email address" />
          <InputField label="Phone Number" name="phone" placeholder="Enter your phone number" isRequired={false} />
          <InputField label="Company Name" name="company" placeholder="Enter your company name" isRequired={false} />
          
          <div className="sm:col-span-2 mb-4">
            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
              Service Interest <span className={textOrange}>*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200 text-sm bg-white"
            >
              <option value="">Select an option</option>
              <option value="personal_loan">Personal Loan</option>
              <option value="business_loan">Business Loan</option>
              <option value="financial_consulting">Financial Consulting</option>
              <option value="credit_solutions">Credit Solutions</option>
            </select>
          </div>

          <div className="sm:col-span-2 mb-6">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message <span className={textOrange}>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Enter your message"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-200 text-sm"
            ></textarea>
          </div>
        </div>

        <button
          type="submit"
          className={`w-full py-3 text-white font-semibold rounded-xl transition duration-300 ${primaryBlueAccent} hover:bg-blue-600`}
        >
          Send Message
        </button>
      </form>
      <p id="form-message" className="mt-4 text-sm text-center text-green-600 font-medium"></p>
      <BusinessCardPlaceholder />
    </div>
  );
};

const MapViewer = ({ branch }: { branch: keyof typeof branchLocations }) => {
  const location = branchLocations[branch];

  if (!location) return null;

  return (
    <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8 mt-6">
      <h3 className="text-xl font-bold text-slate-800 mb-3">{location.name} Office</h3>
      <p className="text-sm text-gray-600 mb-4">{location.address}</p>
      
      <div className="relative pt-[56.25%] rounded-xl overflow-hidden shadow-2xl">
        <iframe
          src={location.mapUrl}
          title={`${location.name} Office Location`}
          loading="lazy"
          className="absolute top-0 left-0 w-full h-full border-0"
          allowFullScreen
          aria-hidden="false"
          tabIndex={0}
        ></iframe>
      </div>
    </div>
  );
};

const BranchSelector = ({ 
  branch, 
  setBranch 
}: { 
  branch: keyof typeof branchLocations, 
  setBranch: (branch: keyof typeof branchLocations) => void 
}) => {
  const isChennai = branch === 'chennai';
  const isVellore = branch === 'vellore';

  return (
    <div className="flex flex-col items-center py-12 bg-gray-50 rounded-xl shadow-lg border border-gray-100 mt-16 mb-16">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Find Our Office</h2>
      <div className="flex justify-center mb-6 w-full max-w-md px-4 sm:px-0">
        <div className="relative flex p-1 bg-gray-200 rounded-full w-full">
          <button 
            onClick={() => setBranch('chennai')} 
            className={`relative z-10 flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors ${isChennai ? 'text-white' : 'text-gray-600'}`}
          >
            Chennai Branch
          </button>
          <button 
            onClick={() => setBranch('vellore')} 
            className={`relative z-10 flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors ${isVellore ? 'text-white' : 'text-gray-600'}`}
          >
            Vellore Branch
          </button>
          <span 
            className={`absolute top-1 bottom-1 w-1/2 bg-orange-500 rounded-full transition-transform duration-300 ease-in-out ${isChennai ? 'translate-x-0 left-1' : 'translate-x-full left-1'}`}
          ></span>
        </div>
      </div>
      <MapViewer branch={branch} />
    </div>
  );
};

const ProtectionCard = ({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: any, 
  title: string, 
  description: string 
}) => (
  <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-lg transition duration-300 text-center flex flex-col items-center">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 bg-white border border-blue-500/50 text-blue-600`}>
      <Icon className="w-5 h-5" />
    </div>
    <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
    <p className="text-xs text-gray-500">{description}</p>
  </div>
);

const DataProtectionSection = () => (
  <section className="py-16 bg-white border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-slate-800 mb-8">
        Privacy & Data Protection
      </h2>
      <p className="text-lg text-gray-600 mb-10 max-w-4xl mx-auto">
        SOURCECORP Solution collects and uses your data to provide services and improve your experience. Your information is encrypted and stored securely. We provide full control over your data and its deletion anytime. For queries, contact us at <span className="font-semibold text-slate-800">sourcecorporation24@gmail.com</span>.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <ProtectionCard 
          icon={Shield} 
          title="Secure Data" 
          description="Your information is encrypted and stored securely." 
        />
        <ProtectionCard 
          icon={Lock} 
          title="Privacy First" 
          description="We never sell your data and follow strict data policies." 
        />
        <ProtectionCard 
          icon={Zap} 
          title="Full Control" 
          description="Access, modify, or delete your data anytime." 
        />
      </div>
    </div>
  </section>
);

export default function ContactUsPage() {
  const [selectedBranch, setSelectedBranch] = useState<keyof typeof branchLocations>('chennai');

  return (
    <div className="min-h-screen bg-white font-sans">
      <ContactHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <ContactInfoCard />
          </div>
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </main>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BranchSelector branch={selectedBranch} setBranch={setSelectedBranch} />
      </div>

      <DataProtectionSection />
    </div>
  );
}
