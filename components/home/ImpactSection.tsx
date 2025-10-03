import { LayoutDashboard, Zap, Star } from 'lucide-react';

const primaryBlueAccent = 'bg-[#1E40AF]';

const StatCard = ({ 
  count, 
  label, 
  description, 
  icon: Icon 
}: { 
  count: string; 
  label: string; 
  description: string; 
  icon: any; 
}) => (
  <div className="p-6 bg-white rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition duration-300">
    <div className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${primaryBlueAccent} text-white shadow-lg`}>
      <Icon className="w-6 h-6" />
    </div>
    <p className="text-4xl font-extrabold text-slate-800 mb-2">{count}</p>
    <h3 className="text-xl font-semibold text-slate-700 mb-3">{label}</h3>
    <p className="text-sm text-gray-500">{description}</p>
  </div>
);

const ImpactSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="inline-flex items-center px-4 py-2 rounded-xl text-white font-semibold mb-6 shadow-md" style={{ backgroundColor: '#1E40AF' }}>
        <LayoutDashboard className="w-5 h-5 mr-2" />
        Our Impact
      </div>
      <h2 className="text-4xl font-extrabold text-slate-800 mb-3">
        Driving Financial Success
      </h2>
      <p className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
        Trusted by thousands of clients across India, we continue to deliver exceptional financial solutions that make a real difference.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatCard
          count="275+"
          label="Financial Institution Partners"
          description="Extensive network of banks and NBFCs ensuring competitive rates and diverse loan options for our clients."
          icon={Star}
        />
        <StatCard
          count="10,000+"
          label="Loans Processed"
          description="Successfully processed thousands of loan applications with our accurate and seamless documentation."
          icon={Zap}
        />
        <StatCard
          count="5,000+"
          label="Happy Customers"
          description="Satisfied clients who have achieved their financial goals through our personalized consulting services."
          icon={Star}
        />
      </div>
    </div>
  </section>
);

export default ImpactSection;
