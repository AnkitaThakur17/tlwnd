import { useState } from "react";
import Select from "react-select";

const productOptions = [
  {
    label: "Grocery",
    options: [
      { value: "rice", label: "Rice (1kg)" },
      { value: "sugar", label: "Sugar (1kg)" },
      { value: "oil", label: "Oil (1L)" },
    ],
  },
  {
    label: "Food",
    options: [
      { value: "pizza", label: "Pizza" },
      { value: "burger", label: "Burger" },
      { value: "pasta", label: "Pasta" },
    ],
  },
  {
    label: "Construction",
    options: [
      { value: "cement", label: "Cement (1 bag)" },
      { value: "bricks", label: "Bricks (100 pcs)" },
      { value: "steel", label: "Steel Rods (10 pcs)" },
    ],
  },
];

const ProductSelect = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">
        Select a Product
      </h2>

      <Select
        options={productOptions}
        value={selectedProduct}
        onChange={setSelectedProduct}
        placeholder="Choose a product..."
        isSearchable={true}
        className="text-gray-800"
      />

      {selectedProduct && (
        <div className="mt-4 p-3 bg-green-100 text-green-800 rounded">
          Selected: <strong>{selectedProduct.label}</strong>
        </div>
      )}
    </div>
  );
};

export default ProductSelect;
