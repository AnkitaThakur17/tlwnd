import React, { useState } from "react";

const Accordion = () => {
  const [open, setOpen] = useState("Grocery"); // track which section is open

  const toggle = (section) => {
    setOpen(open === section ? "" : section); // collapse if same clicked
  };

  return (
    <div className="container mx-auto my-8 px-4">
      <h3 className="text-2xl font-bold text-center mb-6">Shop by Category</h3>

      {/* Accordion */}
      <div className="space-y-4">
        {/* Grocery */}
        <div className="border rounded-lg shadow">
          <button
            onClick={() => toggle("Grocery")}
            className="w-full text-left px-4 py-3 bg-gray-100 font-semibold flex justify-between items-center hover:bg-gray-200"
          >
            Grocery
            <span>{open === "Grocery" ? "-" : "+"}</span>
          </button>
          {open === "Grocery" && (
            <div className="px-4 py-3 bg-white">
              <ul className="space-y-2">
                <li className="border p-2 rounded">Rice (1kg)</li>
                <li className="border p-2 rounded">Sugar (1kg)</li>
                <li className="border p-2 rounded">Oil (1L)</li>
              </ul>
            </div>
          )}
        </div>

        {/* Food */}
        <div className="border rounded-lg shadow">
          <button
            onClick={() => toggle("Food")}
            className="w-full text-left px-4 py-3 bg-gray-100 font-semibold flex justify-between items-center hover:bg-gray-200"
          >
            Food
            <span>{open === "Food" ? "-" : "+"}</span>
          </button>
          {open === "Food" && (
            <div className="px-4 py-3 bg-white">
              <ul className="space-y-2">
                <li className="border p-2 rounded">Pizza</li>
                <li className="border p-2 rounded">Burger</li>
                <li className="border p-2 rounded">Pasta</li>
              </ul>
            </div>
          )}
        </div>

        {/* Construction */}
        <div className="border rounded-lg shadow">
          <button
            onClick={() => toggle("Construction")}
            className="w-full text-left px-4 py-3 bg-gray-100 font-semibold flex justify-between items-center hover:bg-gray-200"
          >
            Construction
            <span>{open === "Construction" ? "-" : "+"}</span>
          </button>
          {open === "Construction" && (
            <div className="px-4 py-3 bg-white">
              <ul className="space-y-2">
                <li className="border p-2 rounded">Cement (1 bag)</li>
                <li className="border p-2 rounded">Bricks (100 pcs)</li>
                <li className="border p-2 rounded">Steel Rods (10 pcs)</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
