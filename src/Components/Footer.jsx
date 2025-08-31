export default function Footer() {
  return (
    <footer className="bg-gray-50 py-6 px-4 text-center">
      <div className="flex justify-center space-x-6 mb-2">
        <a href="#features" className="text-gray-500 hover:text-indigo-600">
          Features
        </a>
        <a href="#pricing" className="text-gray-500 hover:text-indigo-600">
          Pricing
        </a>
        <a href="#faq" className="text-gray-500 hover:text-indigo-600">
          FAQ
        </a>
      </div>
      <div className="text-gray-400 font-semibold">
        &copy; {new Date().getFullYear()} EduConnect. All rights reserved.
      </div>
    </footer>
  );
}
