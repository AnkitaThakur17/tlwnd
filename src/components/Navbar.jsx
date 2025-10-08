const Navbar = () => {
  return (
    <div className="w-full bg-purple-700 text-white">
      {/* Top search bar */}
      <div className="flex items-center justify-between px-6 py-3">
        <img src='/logo.webp' className='mb-4'></img>
        {/* Search input */}
        <input
          type="text"
          placeholder="Search for products..."
          className="flex-1 px-4 py-2 bg-white rounded-md text-black focus:outline-none"
        />
        {/* Right menu */}
        <div className="flex items-center gap-6 ml-6">
          <span className="text-sm cursor-pointer hover:underline">
            CyberLunes Hasta 55% OFF
          </span>
          <span className="text-sm cursor-pointer hover:underline">Profile</span>
          <span className="text-sm cursor-pointer hover:underline">English</span>
        </div>
      </div>

      {/* Bottom navbar */}
      <div className="flex items-center justify-start gap-8 px-6 py-2 bg-white text-black">
        <span className="cursor-pointer font-medium border-b-2 border-purple-700 pb-1">
          Home
        </span>
        <span className="cursor-pointer hover:text-purple-700">Supermarket</span>
        <span className="cursor-pointer hover:text-purple-700">Combo</span>
        <span className="cursor-pointer hover:text-purple-700">Shop</span>
        <span className="cursor-pointer hover:text-purple-700">Store</span>
        <span className="cursor-pointer hover:text-purple-700">Sell</span>
      </div>
    </div>
  );
};

export default Navbar;

