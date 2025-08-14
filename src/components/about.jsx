import { useState } from "react";
import { accordionData } from "../data/accordiondata";
import { AccordionItem } from "./accordionitem";

export const About = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full  px-6 lg:px-20 pt-20 pb-20 bg-gradient-to-b from-blue-50 via-slate-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />

      <div className="absolute top-20 right-10 w-20 h-20 bg-blue-100 rounded-full opacity-20 blur-xl" />
      <div className="absolute bottom-40 left-10 w-16 h-16 bg-purple-100 rounded-full opacity-20 blur-lg" />

      <div className="relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent mb-6 font-montserrat leading-tight ">
            About Us
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light max-w-3xl mx-auto font-poppins">
            WealtyPlace is a media brokerage and consultancy firm helping brands
            <span className="font-semibold text-gray-800">
              {" "}
              stand out and stay seen
            </span>
            . Through strategic partnerships with media owners and content
            creators, we connect your message to the right audience driving
            visibility, awareness, and impact.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/40 backdrop-blur-sm font-poppins rounded-3xl p-8 md:p-10 shadow-xl border border-white/20">
            {accordionData.map((item, index) => (
              <AccordionItem
                key={index}
                title={item.title}
                content={item.content}
                isOpen={openIndex === index}
                onClick={() => toggleAccordion(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
