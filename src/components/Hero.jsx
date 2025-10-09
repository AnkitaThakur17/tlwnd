import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const Carousel = () => {
  const categories = [
    { name: "Perfumes Aseo", img: "perfume.jpeg" },
    { name: "Materiales Construir", img: "cement.jpeg" },
    { name: "Farmacia", img: "pharma.jpeg" },
    { name: "EnvíoPlus", img: "grocery.jpeg" },
    { name: "Cristal y Aluminio", img: "door.jpeg" },
    { name: "Clima y Energía", img: "light.jpeg" },
    { name: "Tecnologias", img: "phone.jpeg" },
  ];

  return (
    <>
      <div className="w-full max-w-full px-10 mx-auto mt-10 rounded-lg bg-white shadow-md">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          <SwiperSlide>
            <div className="h-64 flex items-center justify-center text-white text-2xl rounded-lg" style={{ objectFit: "cover", height: "300px", filter: "blur(2px) brightness(0.4)"}}>
              <img src="flash.jpeg" className="w-full" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-64 flex items-center justify-center text-white text-2xl rounded-lg" style={{ objectFit: "cover", height: "300px", filter: "blur(2px) brightness(0.4)"}}>
              <img src="offer.jpeg" className="w-full"/>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* below Section */}
      <div className="container mx-auto my-4 p-4 border border-gray-300 rounded-lg">
        <div className="flex flex-wrap justify-between">
          {categories.map((cat, index) => (
            <div key={index} className="text-center mb-4">
              <img
                src={cat.img}
                alt={cat.name}
                className="rounded-full w-20 h-20 object-cover mx-auto"
              />
              <p className="text-sm font-bold mt-2">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Carousel;
