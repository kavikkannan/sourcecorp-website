import { ArrowRight } from 'lucide-react';
import EMICalculator from './EMICalculator';

const primaryBlueDark = 'bg-[#0F172A]';
const primaryBlueMedium = 'bg-[#1E293B]';
const primaryBlueAccent = 'bg-[#1E40AF]';

const HeroSection = () => (
  <section className={`py-16 md:py-24 ${primaryBlueDark} relative overflow-hidden`}>
    <div className="absolute inset-0 opacity-20">
      <div className={`w-3/4 h-3/4 rounded-full blur-3xl absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 ${primaryBlueAccent}`}></div>
      <div className={`w-2/4 h-2/4 rounded-full blur-3xl absolute bottom-0 right-0 transform translate-x-1/3 translate-y-1/3 ${primaryBlueMedium}`}></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="text-white pt-10">
          <span className="inline-block text-sm px-4 py-1.5 rounded-full bg-slate-800/70 border border-blue-500/50 text-blue-300 mb-6">
            Innovative Financial Solutions
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            FINANCIAL CONSULTING
            <span className="block mt-2">WITH A PERSONAL TOUCH</span>
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-lg">
            At SOURCECORP Solution Private Limited, we are committed to providing innovative and reliable financial technology solutions that meet the evolving needs of our clients. Our mission is to empower businesses with exceptional service, tailored solutions, and strategic insights that drive success in today's dynamic marketplace.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="/solutions"
              className={`flex items-center justify-center px-8 py-3 font-semibold rounded-xl text-white transition duration-300 shadow-lg ${primaryBlueAccent} hover:bg-blue-600`}
            >
              Let's plan your brighter future! <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <a
              href="/services"
              className="flex items-center justify-center px-8 py-3 font-semibold rounded-xl border border-blue-500 text-blue-400 hover:bg-blue-500/10 transition duration-300"
            >
              Explore Services <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>

        <div className="pt-4">
          <EMICalculator />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
