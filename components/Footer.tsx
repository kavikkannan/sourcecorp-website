import { Briefcase, Linkedin, Twitter, Facebook } from 'lucide-react';

const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueAccent = 'bg-[#1E40AF]';

const FooterLink = ({ 
  href, 
  children 
}: { 
  href: string; 
  children: React.ReactNode; 
}) => (
  <a
    href={href}
    className="text-sm text-gray-400 hover:text-white transition duration-200"
  >
    {children}
  </a>
);

const SocialIcon = ({ 
  Icon, 
  href 
}: { 
  Icon: any; 
  href: string; 
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-orange-500 transition duration-200"
    aria-label={Icon.name}
  >
    <Icon className="w-6 h-6" />
  </a>
);

const Footer = () => (
  <footer className={`${primaryBlueDark} pt-16 pb-8 border-t border-slate-700`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-10 border-b border-slate-700 pb-12">
        {/* 1. Brand/Mission Statement */}
        <div className="col-span-2 md:col-span-2">
          <div className="text-white font-bold text-xl flex items-center mb-4">
            <Briefcase className="w-6 h-6 mr-2 text-orange-500" />
            SOURCECORP
          </div>
          <p className="text-gray-400 text-sm mb-6 max-w-xs">
            Delivering innovative and reliable financial technology solutions with a personal touch to drive your success.
          </p>
          <div className="flex space-x-6">
            <SocialIcon Icon={Linkedin} href="#" />
            <SocialIcon Icon={Twitter} href="#" />
            <SocialIcon Icon={Facebook} href="#" />
          </div>
        </div>

        {/* 2. Company Links */}
        <div>
          <h5 className="text-white font-semibold mb-4">Company</h5>
          <div className="flex flex-col space-y-3">
            <FooterLink href="#about">About Us</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Press & Media</FooterLink>
            <FooterLink href="#contact">Contact</FooterLink>
          </div>
        </div>

        {/* 3. Product & Services */}
        <div>
          <h5 className="text-white font-semibold mb-4">Services</h5>
          <div className="flex flex-col space-y-3">
            <FooterLink href="#services">Our Solutions</FooterLink>
            <FooterLink href="#emi-calculator">EMI Calculator</FooterLink>
            <FooterLink href="#">Loan Management</FooterLink>
            <FooterLink href="#">Consulting</FooterLink>
          </div>
        </div>

        {/* 4. Legal */}
        <div>
          <h5 className="text-white font-semibold mb-4">Legal</h5>
          <div className="flex flex-col space-y-3">
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Terms of Service</FooterLink>
            <FooterLink href="#">Disclaimer</FooterLink>
            <FooterLink href="#">Sitemap</FooterLink>
          </div>
        </div>
      </div>

      {/* Copyright and Regulatory */}
      <div className="mt-8 text-center md:text-left">
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} SOURCECORP Solution Private Limited. All rights reserved. Registered under Indian Companies Act, 2013.
        </p>
        <p className="text-gray-500 text-xs mt-1">
          **Disclaimer:** All financial rates and figures shown are for informational and illustrative purposes only. Actual rates may vary.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
