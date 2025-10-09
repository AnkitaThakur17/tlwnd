import { useState } from "react";

const Products = () => {
    
  //Generate 100 fake products
  const products = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    category: i % 3 === 0 ? "Groceries" : i % 3 === 1 ? "Food" : "Household",
    price: (i + 1) * 10,
    stock: Math.floor(Math.random() * 100),
  }));

  //Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);

  //Calculate current items to display
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="container mx-auto mt-6 px-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Products Inventory
      </h2>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold border-b">
                ID
              </th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold border-b">
                Name
              </th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold border-b">
                Category
              </th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold border-b">
                Price ($)
              </th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold border-b">
                Stock
              </th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2 border-b text-gray-600">{p.id}</td>
                <td className="px-4 py-2 border-b text-gray-600">{p.name}</td>
                <td className="px-4 py-2 border-b text-gray-600">
                  {p.category}
                </td>
                <td className="px-4 py-2 border-b text-gray-600">{p.price}</td>
                <td className="px-4 py-2 border-b text-gray-600">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <nav className="mt-4 flex justify-center">
        <ul className="inline-flex -space-x-px">
          {/* Previous */}
          <li>
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-1 border rounded-l-lg ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Previous
            </button>
          </li>

          {/* Page Numbers */}
          {[...Array(totalPages)].map((_, i) => (
            <li key={i}>
              <button
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border-t border-b text-gray-700 ${
                  currentPage === i + 1
                    ? "bg-violet-500 text-white font-bold"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            </li>
          ))}

          {/* Next */}
          <li>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 border rounded-r-lg ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Products;
