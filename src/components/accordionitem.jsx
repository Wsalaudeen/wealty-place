export const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200/50 last:border-b-0">
      <button
        className="w-full cursor-pointer text-left py-6 px-2 flex justify-between items-center text-gray-800 hover:text-gray-900 transition-colors duration-200 group"
        onClick={onClick}
      >
        <span className="text-lg md:text-xl font-semibold font-montserrat group-hover:text-blue-600 transition-colors">
          {title}
        </span>
        <span
          className={`text-2xl transform transition-transform duration-300 text-gray-600 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-2 text-gray-600 leading-relaxed font-poppins text-base md:text-lg">
          {content}
        </div>
      </div>
    </div>
  );
};
