import { Link } from "react-router-dom";

const Supermarket = () => {
  const cards = [
    { img: "water.webp" },
    { img: "chips.webp" },
    { img: "bread.webp" },
    { img: "fish.webp" },
    { img: "bigmeat.webp" },
    { img: "meat.webp" },
    { img: "orange.webp" },
    { img: "cola.webp" },
  ];

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col items-center text-center mb-6 ">
        <h6 className="text-red-600 font-bold mb-1">For you</h6>
        <div className="w-10 h-[3px] bg-pink-600 rounded mb-2"></div>
        <h3 className="font-bold text-xl mb-3">Supermarket</h3>
        <Link to="/select" className="bg-violet-500 px-4 py-2 rounded-xl text-white hover:bg-violet-600 transition">
          View all
        </Link>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center justify-center w-full gap-6 p-5">
        {/* Left Image */}
        <div className="w-full md:w-1/2 p-5">
          <img
            src="fastfood.jpeg"
            alt="Supermarket Banner"
            className="w-full h-[500px] object-cover rounded-xl shadow"
          />
        </div>

        {/* Right Cards Grid */}
        <div className="w-full md:w-1/2 flex items-center justify-center min-h-[500px]">
          <div className="grid grid-cols-4 gap-3 min-h-[400px] w-full">
            {cards.map((item, idx) => (
              <div key={idx} className="flex justify-center items-center">
                <div className="w-full aspect-square rounded-lg overflow-hidden shadow">
                  <img
                    src={item.img}
                    alt={`Card ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Supermarket;
