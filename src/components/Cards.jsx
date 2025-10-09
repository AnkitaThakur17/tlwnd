import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Cards = () => {
  // Temporary toast function
  const handleAddToCart = () => {
    toast.error("Login first to add items to cart!", {
      position: "top-right",
      autoClose: 2000, // disappears in 2 seconds
      theme: "colored",
    });
  };

  const products = [
    {
      img: "cement.jpeg",
      title: "Cemento Perlagris Especial Eco – 40kg",
      price: "₹199",
    },
    {
      img: "water.webp",
      title: "Ciego Montero Agua Natural (12×500ml)",
      price: "₹299",
    },
    {
      img: "chips.webp",
      title: "Zafari Animal Crackers – 12 Paquetes (25 G C/u)",
      price: "₹149",
    },
    {
      img: "bread.webp",
      title: "Paquete De Pan Fresco (60 Panes)",
      price: "₹179",
    },
  ];

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col items-center text-center mb-6">
        <h6 className="text-red-600 font-bold mb-1">For you</h6>
        <div className="w-10 h-[3px] bg-pink-600 rounded mb-2"></div>
        <h3 className="font-bold text-xl mb-3">Top featured products</h3>
        <button className="bg-violet-500 px-4 py-2 rounded-xl text-white hover:bg-violet-600 transition">
          View all
        </button>
      </div>

      <div className="w-full py-10 flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-11/12 p-5">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-5 overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-700 mb-4">
                  Tasty and freshly made food item.
                </p>
                <div className="mt-auto">
                  <p className="text-violet-600 font-bold mb-3">{item.price}</p>
                  <button
                    onClick={handleAddToCart}
                    className="bg-violet-500 hover:bg-violet-600 text-white py-2 px-4 rounded-md w-full transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ToastContainer />
    </>
  );
};

export default Cards;
