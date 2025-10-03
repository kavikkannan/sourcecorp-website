const PartnerLogo = ({ name, color }: { name: string; color: string }) => (
  <div className="flex items-center justify-center p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105 cursor-pointer border border-gray-100/50 w-full">
    <div className={`w-8 h-8 rounded-lg ${color} mr-3 flex items-center justify-center text-white font-bold text-lg`}>
      {name.charAt(0)}
    </div>
    <span className="text-slate-800 font-semibold text-lg hidden sm:block">{name}</span>
  </div>
);

const PartnersSection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-lg font-semibold text-gray-600 mb-2">Trusted by Leading Financial Institutions</h2>
      <p className="text-sm text-gray-500 mb-10">Our partnerships ensure you get the best financial solutions</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        <PartnerLogo name="SBI" color="bg-red-700" />
        <PartnerLogo name="HDFC" color="bg-gray-800" />
        <PartnerLogo name="ICICI" color="bg-purple-600" />
        <PartnerLogo name="AXIS" color="bg-green-600" />
        <PartnerLogo name="KOTAK" color="bg-orange-600" />
        <PartnerLogo name="BOB" color="bg-teal-500" />
        <PartnerLogo name="PNB" color="bg-red-500" />
      </div>
    </div>
  </section>
);

export default PartnersSection;
