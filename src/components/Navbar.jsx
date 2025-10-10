import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full bg-purple-700 text-white">
      {/* Top search bar */}
      <div className="flex items-center justify-between px-6 py-3">
        <Link to="/" >
        <img src='/logo.webp' className='mb-4'></img>
        </Link>
        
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
          <Link to="/login" className="text-sm cursor-pointer hover:underline">Login</Link>
        </div>
      </div>

      {/* Bottom navbar */}
      <div className="flex items-center justify-start gap-8 px-6 py-2 bg-white text-black">
        <span className="cursor-pointer font-medium border-b-2 border-purple-700 pb-1">
          Home
        </span>

        <Link to="/review">
         <span className="cursor-pointer hover:text-purple-700">Supermarket</span>
        </Link>
       
       <Link to="/accordion">
       <span className="cursor-pointer hover:text-purple-700">Combo</span>
       </Link>

        <Link to= "/products">
        <span className="cursor-pointer hover:text-purple-700">Shop</span>
        </Link>

        <Link to ="/about">
        <span className="cursor-pointer hover:text-purple-700">Store</span>
        </Link>

        <Link to = "/store">
        <span className="cursor-pointer hover:text-purple-700">Sell</span>
        </Link>
        
      </div>
    </div>
  );
};

export default Navbar;

