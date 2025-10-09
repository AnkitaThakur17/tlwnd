const EndSection = () => {
  return (
    <div className="w-full my-8 bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3 text-center px-4">
        
        {/* Shipment */}
        <div className="flex flex-col items-center p-6">
          <i className="bi bi-truck text-4xl text-indigo-400"></i>
          <h5 className="font-semibold mt-3 text-gray-800">
            Shipments With The Best Prices To All Provinces
          </h5>
        </div>

        {/* Customer Service */}
        <div className="flex flex-col items-center p-6">
          <i className="bi bi-headset text-4xl text-indigo-400"></i>
          <h5 className="font-semibold mt-3 text-gray-800">24/7 Customer Service</h5>
          <p className="text-gray-500 text-sm mt-1">
            Online top support <br />
            +1 561 9875465 <br />
            abc@gmail.com
          </p>
        </div>

        {/* Secure Payment */}
        <div className="flex flex-col items-center p-6">
          <i className="bi bi-credit-card text-4xl text-indigo-400"></i>
          <h5 className="font-semibold mt-3 text-gray-800">Secure Payment</h5>
          <p className="text-gray-500 text-sm mt-1">100% secure payment</p>
        </div>
      </div>
    </div>
  );
};

export default EndSection;
