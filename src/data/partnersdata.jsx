// import {
//   FaFacebook,
//   FaTwitter,
//   FaYoutube,
//   FaInstagram,
//   FaLinkedin,
// } from "react-icons/fa";

// export const partners = [
//   {
//     name: "Facebook",
//     icon: <FaFacebook className="text-4xl text-blue-600" />,
//   },
//   { name: "Twitter", icon: <FaTwitter className="text-4xl text-sky-500" /> },
//   { name: "YouTube", icon: <FaYoutube className="text-4xl text-red-600" /> },
//   {
//     name: "Instagram",
//     icon: <FaInstagram className="text-4xl text-pink-500" />,
//   },
//   {
//     name: "LinkedIn",
//     icon: <FaLinkedin className="text-4xl text-blue-700" />,
//   },
// ];

import {
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

// UPDATED PARTNERS DATA - Remove individual colors, let component handle styling
export const partners = [
  {
    name: "Facebook",
    icon: <FaFacebook className="text-4xl" />, // Removed text-blue-600
    originalColor: "from-blue-500 to-blue-700", // Store for gradient use
  },
  {
    name: "Twitter",
    icon: <FaTwitter className="text-4xl" />, // Removed text-sky-500
    originalColor: "from-sky-400 to-sky-600",
  },
  {
    name: "YouTube",
    icon: <FaYoutube className="text-4xl" />, // Removed text-red-600
    originalColor: "from-red-500 to-red-700",
  },
  {
    name: "Instagram",
    icon: <FaInstagram className="text-4xl" />, // Removed text-pink-500
    originalColor: "from-pink-500 to-purple-600",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin className="text-4xl" />, // Removed text-blue-700
    originalColor: "from-blue-600 to-blue-800",
  },
];
