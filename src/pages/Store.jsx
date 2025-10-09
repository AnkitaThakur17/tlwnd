import { useState } from "react";

const Store = () => {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All Products" },
    { id: "new", label: "New Arrivals" },
    { id: "best", label: "Best Sellers" },
    { id: "sale", label: "On Sale" },
  ];

  return (
    <div className="max-w-4xl mx-auto my-8 px-4">
      {/* Tabs */}
      <ul className="flex border-b border-gray-300">
        {tabs.map((tab) => (
          <li key={tab.id} className="mr-2">
            <button
              className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-all duration-200
                ${
                  activeTab === tab.id
                    ? "bg-pink-500 text-white border-b-2 border-pink-500"
                    : "text-gray-600 hover:text-pink-500 hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Content */}
      <div className="mt-6 p-4 rounded-lg bg-gray-50 shadow-sm border border-gray-200">
        {activeTab === "all" && <p className="text-gray-700">All products list...</p>}
        {activeTab === "new" && <p className="text-gray-700">New arrivals list...</p>}
        {activeTab === "best" && <p className="text-gray-700">Best sellers list...</p>}
        {activeTab === "sale" && <p className="text-gray-700">On sale products list...</p>}
      </div>
    </div>
  );
};

export default Store;
