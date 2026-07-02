import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminProducts = ()=>{
    const navigate = useNavigate()
    const [products,setProducts] = useState<any[]>([]);
    const fetchProducts = async ()=>{
      try {
          const response = await axios.get(
         'http://localhost:5000/api/getAllProduct',
        );
        setProducts(response.data)
      } catch (error) {
        console.log(error);
      }
    };
    useEffect(()=>{fetchProducts()},[]);
const role = localStorage.getItem("role");
if (role !== "admin") {
  return <h1>Access Denied</h1>;
}
   return (
  <div className="min-h-screen bg-gray-100 p-6">

    {/* Header */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Admin Products
      </h1>

      <button
        onClick={() => navigate("/addProduct")}
        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
      >
        + Add Product
      </button>
    </div>

    {/* Products Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product: any) => (
        <div
          key={product._id}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-4 flex flex-col"
        >
          {/* Image (if exists) */}
          <div className="w-full h-40 bg-gray-100 rounded-md mb-3 flex items-center justify-center">
            {product.image ? (
              <img
                src={product.image}
                className="h-full object-cover rounded-md"
              />
            ) : (
              <span className="text-gray-400 text-sm">No Image</span>
            )}
          </div>

          {/* Product Info */}
          <h2 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h2>

          <p className="text-gray-600 text-sm line-clamp-2 mt-1">
            {product.description}
          </p>

          <p className="text-green-600 font-bold mt-2">
            ${product.price}
          </p>

          {/* Buttons */}
          <div className="flex gap-2 mt-4">

            <button
              onClick={() => navigate(`/editProduct/${product._id}`)}
              className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-md text-sm font-semibold"
            >
              Edit
            </button>

            <button
              onClick={() => navigate(`/deleteProduct/${product._id}`)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-md text-sm font-semibold"
            >
              Delete
            </button>

          </div>

        </div>
      ))}

    </div>

  </div>
);
};
export default AdminProducts;