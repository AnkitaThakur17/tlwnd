const Footer = () => {
  return (
    <footer className="w-full py-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 text-center md:text-left">
        
        {/* Left text */}
        <p className="text-gray-500 text-sm font-medium mb-3 md:mb-0">
          All copyrights reserved{" "}
          <em className="not-italic text-pink-600 font-semibold">©2025 mercadoba</em>
        </p>

        {/* Footer Links */}
        <div className="flex gap-4">
          <a
            href="#"
            className="text-gray-500 text-sm font-semibold hover:text-pink-600 transition"
          >
            Return Policy
          </a>
          <a
            href="#"
            className="text-gray-500 text-sm font-semibold hover:text-pink-600 transition"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-500 text-sm font-semibold hover:text-pink-600 transition"
          >
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
