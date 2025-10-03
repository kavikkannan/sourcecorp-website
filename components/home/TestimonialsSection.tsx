import { Star } from 'lucide-react';

const primaryBlueAccent = 'bg-[#1E40AF]';

const testimonialsData = [
  {
    initial: 'R',
    name: 'Rajesh Kumar',
    title: 'CEO, TechVentures',
    quote: "SOURCECORP transformed our financial operations completely. Their EMI calculator and loan management solutions helped us streamline our processes and improve customer satisfaction significantly.",
    active: false,
  },
  {
    initial: 'P',
    name: 'Priya Sharma',
    title: 'CFO, FinanceFirst',
    quote: "The personal touch and innovative solutions from SOURCECORP made all the difference. Their team understood our unique requirements and delivered beyond expectations.",
    active: true,
  },
  {
    initial: 'A',
    name: 'Amit Patel',
    title: 'Director, GrowthCapital',
    quote: "Working with SOURCECORP has been a game-changer for our business. Their strategic insights and reliable technology solutions have driven our success in the marketplace.",
    active: false,
  },
];

const TestimonialCard = ({ 
  initial, 
  name, 
  title, 
  quote, 
  active 
}: { 
  initial: string; 
  name: string; 
  title: string; 
  quote: string; 
  active: boolean; 
}) => {
  const activeStyles = active ? 'border-2 border-orange-500 shadow-2xl' : 'border border-gray-200 hover:shadow-lg';
  const initialBg = active ? 'bg-orange-500' : primaryBlueAccent;

  return (
    <div className={`p-6 bg-white rounded-2xl transition duration-300 ${activeStyles}`}>
      <div className="flex items-center mb-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 ${initialBg}`}>
          {initial}
        </div>
        <div>
          <h4 className="font-semibold text-slate-800">{name}</h4>
          <p className="text-xs text-gray-500">{title}</p>
        </div>
      </div>
      <div className="flex text-yellow-500 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>
      <p className="text-sm text-gray-600 italic">"{quote}"</p>
    </div>
  );
};

const TestimonialsSection = () => (
  <section className="py-20 bg-gray-50" id="testimonials">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <span className="inline-block text-sm px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 mb-4">
        Client Testimonials
      </span>
      <h2 className="text-4xl font-extrabold text-slate-800 mb-3">
        What Our Clients Say
      </h2>
      <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
        Discover how SOURCECORP has transformed businesses with our innovative financial solutions
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonialsData.map((t, index) => (
          <TestimonialCard key={index} {...t} />
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
