import {
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-blue-50 to-slate-100 text-gray-800 py-16 px-6 lg:px-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      <div className="absolute top-10 right-20 w-40 h-40 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30" />
      <div className="absolute bottom-20 left-16 w-32 h-32 bg-gradient-to-br from-pink-200 to-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30" />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent font-montserrat">
                WealtyPlace
              </h2>
            </div>

            <p className="text-lg font-poppins text-gray-600 leading-relaxed font-light max-w-md">
              Empowering brands through
              <span className="font-semibold text-gray-800">
                {" "}
                strategic media partnerships
              </span>
              , creating awareness, and driving visibility.
            </p>

            <div className="space-y-2 text-sm text-gray-600 font-poppins">
              <div className="flex items-center space-x-2">
                <span>Ready to collaborate</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Global partnerships</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 font-montserrat">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {[
                { name: "Home", href: "#" },
                { name: "About", href: "#" },
                { name: "Services", href: "#" },
                { name: "Work Process", href: "#" },
                { name: "Partners", href: "#" },
                { name: "Contact", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium font-poppins hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 font-montserrat">
              Stay Connected
            </h3>

            <div className="flex space-x-4">
              {[
                {
                  icon: <FaFacebook size={20} />,
                  color: "from-blue-500 to-blue-700",
                  href: "#",
                },
                {
                  icon: <FaTwitter size={20} />,
                  color: "from-sky-400 to-sky-600",
                  href: "#",
                },
                {
                  icon: <FaYoutube size={20} />,
                  color: "from-red-500 to-red-700",
                  href: "#",
                },
                {
                  icon: <FaInstagram size={20} />,
                  color: "from-pink-500 to-purple-600",
                  href: "#",
                },
                {
                  icon: <FaLinkedin size={20} />,
                  color: "from-blue-600 to-blue-800",
                  href: "#",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`group w-12 h-12 bg-gradient-to-br ${social.color} rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300`}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="bg-white/60 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold font-poppins text-gray-800 mb-3">
                Get Updates
              </h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-white/80 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 font-poppins bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-600 font-poppins">
              © {new Date().getFullYear()} WealtyPlace. All rights reserved.
            </div>

            <div className="flex space-x-6 text-sm text-gray-600 font-poppins">
              <a href="#" className="hover:text-gray-900 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-gray-900 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
