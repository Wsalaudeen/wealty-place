import { IoArrowForward } from "react-icons/io5";

// export const Button = ({ text, href, className }) => {
//   return (
//     <button
//       className={`group bg-[#fdfdfd] cursor-pointer rounded-full p-1.5 ${
//         className || ""
//       }`}
//     >
//       <a
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="group-hover:bg-[#0b1014] font-medium inline-flex items-center gap-2 pr-2.5 rounded-full text-[#0b1014] text-base group-hover:text-[#fdfdfd]"
//       >
//         <span className="rounded-full flex items-center justify-center bg-[#fdfdfd] transition-colors duration-300 group-hover:bg-[#f6f6ff] p-2">
//           <IoArrowForward
//             size={15}
//             className="text-[#0b1014] group-hover:text-[#0b1014]"
//           />
//         </span>

//         <span>{text}</span>
//       </a>
//     </button>
//   );
// };

export const Button = ({ text, href, className }) => {
  return (
    <button
      className={`group bg-white/20 backdrop-blur-sm border border-white/30 cursor-pointer rounded-full p-1.5 transition-all duration-300 hover:bg-white/30 hover:border-white/40 hover:shadow-lg ${
        className || ""
      }`}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium inline-flex items-center gap-2 pr-2.5 rounded-full text-gray-900 text-base group-hover:text-gray-800 transition-colors duration-300"
      >
        <span className="rounded-full flex items-center justify-center bg-white/40 transition-all duration-300 group-hover:bg-white/60 group-hover:scale-110 p-2">
          <IoArrowForward
            size={15}
            className="text-[#0b1014] transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </span>
        <span>{text}</span>
      </a>
    </button>
  );
};
