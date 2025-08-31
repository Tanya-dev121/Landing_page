// export default function Navbar() {
//   return (
//     <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
//       <div className="text-2xl font-bold text-indigo-600">EduConnect</div>
//       <div className="hidden md:flex gap-6">
//         <a
//           href="#features"
//           className="text-gray-600 hover:text-indigo-600 transition"
//         >
//           Features
//         </a>
//         <a
//           href="#pricing"
//           className="text-gray-600 hover:text-indigo-600 transition"
//         >
//           Pricing
//         </a>
//         <a
//           href="#faq"
//           className="text-gray-600 hover:text-indigo-600 transition"
//         >
//           FAQ
//         </a>
//       </div>
//       <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition hidden md:block">
//         Sign Up
//       </button>
//     </nav>
//   );
// }
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:py-5">
        <div className="text-3xl font-extrabold text-indigo-600 select-none cursor-pointer">
          EduConnect
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-10 font-medium text-gray-700">
          <li>
            <a href="#features" className="hover:text-indigo-600 transition">
              Features
            </a>
          </li>
          <li>
            <a href="#gallery" className="hover:text-indigo-600 transition">
              Gallery
            </a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-indigo-600 transition">
              Pricing
            </a>
          </li>
          <li>
            <a href="#faq" className="hover:text-indigo-600 transition">
              FAQ
            </a>
          </li>
        </ul>

        {/* Call to Action Button */}
        <button className="hidden md:inline-block bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 transition">
          Login
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className={`w-8 h-8 text-indigo-600 transition-transform duration-300 ${
              menuOpen ? "rotate-90" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 px-6 py-6 font-medium text-gray-700">
            <li>
              <a href="#features" className="block hover:text-indigo-600">
                Features
              </a>
            </li>
            <li>
              <a href="#gallery" className="block hover:text-indigo-600">
                Gallery
              </a>
            </li>
            <li>
              <a href="#pricing" className="block hover:text-indigo-600">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="block hover:text-indigo-600">
                FAQ
              </a>
            </li>
            <li>
              <button className="w-full bg-indigo-600 text-white py-2 rounded-full font-semibold hover:bg-indigo-700 transition">
                Login
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
