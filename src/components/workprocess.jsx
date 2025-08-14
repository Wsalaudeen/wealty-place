import {
  FaLightbulb,
  FaClipboardList,
  FaCogs,
  FaChartLine,
} from "react-icons/fa";
import React from "react";

export const WorkProcess = () => {
  const steps = [
    {
      title: "Discover",
      icon: <FaLightbulb />, // Removed old color styling
      description:
        "We start by understanding your brand, audience, and goals to create a tailored strategy.",
      gradient: "from-yellow-500 to-orange-500", // Each step gets unique gradient
    },
    {
      title: "Plan",
      icon: <FaClipboardList />, // Removed old color styling
      description:
        "We develop a clear action plan, detailing timelines, deliverables, and KPIs for success.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Execute",
      icon: <FaCogs />, // Removed old color styling
      description:
        "Our team implements the strategy, coordinating with media and content partners effectively.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Deliver & Optimize",
      icon: <FaChartLine />, // Removed old color styling
      description:
        "We track results, provide insights, and continuously optimize for maximum brand visibility.",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    // UPDATED: Modern gradient background instead of flat #fdfdfd
    <section className="w-full px-6 lg:px-20 py-20 bg-gradient-to-b from-blue-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background pattern for consistency */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />

      {/* Floating background elements */}
      <div className="absolute top-20 right-16 w-40 h-40 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
      <div className="absolute bottom-32 left-20 w-32 h-32 bg-gradient-to-br from-pink-200 to-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />

      <div className="relative z-10">
        {/* Modern header section */}
        <div className="text-center mb-16">
          {/* Section badge */}

          {/* UPDATED: Modern gradient heading instead of text-[#0b1014] */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent font-montserrat mb-6 leading-tight">
            Our Work Process
          </h2>

          {/* Enhanced description */}
          <p className="font-poppins text-xl md:text-2xl text-gray-600 leading-relaxed font-light max-w-3xl mx-auto">
            A clear,
            <span className="font-semibold text-gray-800">
              results-driven approach
            </span>
            to deliver impactful media and brand solutions.
          </p>
        </div>

        <div className=" cursor-pointer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:bg-white/60 hover:border-white/40"
            >
              {/* Step number indicator */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-gray-700 to-gray-900 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-lg">
                {index + 1}
              </div>

              <div
                className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl`}
              >
                <div className="text-white text-3xl">{step.icon}</div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300 mb-4 font-montserrat">
                {step.title}
              </h3>

              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed font-poppins">
                {step.description}
              </p>

              <div className="mt-6 w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${step.gradient} rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 delay-200`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
