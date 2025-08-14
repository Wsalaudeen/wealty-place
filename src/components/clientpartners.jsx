import { partners } from "../data/partnersdata";

// export const ClientPartners = () => {
//   return (
//     <section className="w-full px-6 lg:px-20 py-16 bg-[#fdfdfd]">
//       <div className="text-center mb-12">
//         <h2 className="text-3xl font-bold text-[#202040] font-montserrat">
//           Our Client Partners
//         </h2>
//         <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
//           Trusted by brands, media owners, and organizations to deliver results.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
//         {partners.map((partner, index) => (
//           <div
//             key={index}
//             className="flex flex-col items-center justify-center bg-[#fdfdfd] p-6 rounded-lg shadow-sm hover:shadow-md transition"
//           >
//             <div className="grayscale hover:grayscale-0 transition duration-300">
//               {partner.icon}
//             </div>
//             <span className="mt-3 font-medium text-gray-700">
//               {partner.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

export const ClientPartners = () => {
  return (
    <section className="w-full px-6 lg:px-20 py-20 bg-gradient-to-b from-slate-50 via-white to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />

      <div className="absolute top-16 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-1/3 w-24 h-24 bg-gradient-to-br from-pink-200 to-blue-200 rounded-full mix-blend-multiply filter blur-lg opacity-20 animate-pulse" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent font-montserrat mb-6 leading-tight">
            Our Client Partners
          </h2>

          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light max-w-3xl mx-auto font-poppins">
            Trusted by
            <span className="font-semibold text-gray-800 font-poppins">
              {" "}
              leading brands
            </span>
            , media owners, and organizations to deliver exceptional results.
          </p>
        </div>

        <div className=" cursor-pointer grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center bg-white/40 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/60"
            >
              <div className="relative overflow-hidden rounded-xl p-4">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${partner.originalColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`}
                ></div>

                <div className="relative z-10 text-gray-600 group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                  {partner.icon}
                </div>
              </div>

              <span className="mt-4 font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300 font-poppins">
                {partner.name}
              </span>

              <div className="mt-2 w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="cursor-pointer inline-flex items-center space-x-8 bg-white/60 backdrop-blur-sm border border-gray-200/50 rounded-2xl px-8 py-4 shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800 font-montserrat">
                150+
              </div>
              <div className="text-sm text-gray-600 font-poppins">
                Active Partners
              </div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800 font-montserrat">
                98%
              </div>
              <div className="text-sm text-gray-600 font-poppins">
                Success Rate
              </div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800 font-montserrat">
                24/7
              </div>
              <div className="text-sm text-gray-600 font-poppins">Support</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className=" cursor-pointer font-poppins inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-2xl">
            Become a Partner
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
          </button>
        </div>
      </div>
    </section>
  );
};
