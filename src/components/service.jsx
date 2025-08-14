import { services } from "../data/servicesdata";

export const Service = () => {
  return (
    <section className="w-full px-6 lg:px-20 py-20 bg-gradient-to-b from-white via-slate-50 to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

      <div className="absolute top-32 left-20 w-32 h-32 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
      <div className="absolute bottom-20 right-32 w-24 h-24 bg-gradient-to-br from-pink-200 to-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent font-montserrat mb-6 leading-tight">
            Our Services
          </h2>

          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light max-w-3xl mx-auto font-poppins">
            Empowering your brand with
            <span className="font-semibold text-gray-800">
              {" "}
              tailored strategies
            </span>
            , digital solutions, and impactful marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/40 backdrop-blur-sm border border-white/20 cursor-pointer shadow-xl rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 hover:bg-white/60 hover:border-white/40"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <div className="text-white text-2xl">{service.icon}</div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300 mb-4 font-montserrat">
                {service.title}
              </h3>

              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed font-poppins">
                {service.description}
              </p>

              <div className="mt-4 w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-2xl cursor-pointer font-poppins">
            Explore All Services
            <svg
              className="ml-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
