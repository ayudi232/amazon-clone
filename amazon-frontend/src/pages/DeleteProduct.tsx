import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
const DeleteProduct = ()=>{
   const { id } = useParams();
   const navigate = useNavigate()
const [product, setProducts] = useState<any>(null)
 useEffect(() => {
 const getOneProduct = async()=>{
    try {
       const response = await axios.get(
        `http://localhost:5000/api/getOneProduct/${id}`
       );
   setProducts(response.data)
    } catch (error) {
        console.log(error);
    }
 }
 getOneProduct();
}, []);
const handleDeleteProduct = async()=>{
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/deleteProduct/${id}`,
        {
            withCredentials:true
        }
      )  
      alert("Product deleted");
      navigate("/adminProduct");
    } catch (error) {
        console.log(error);
    }
};
const role = localStorage.getItem("role");
if (role !== "admin") {
  return <h1>Access Denied</h1>;
};
  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

    <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-6 border border-red-200">

      {/* Header */}
      <h1 className="text-2xl font-bold text-red-600 mb-2">
        Delete Product
      </h1>

      <p className="text-gray-600 mb-6">
        This action cannot be undone. The product will be permanently removed.
      </p>

      {/* Product Card */}
      {product && (
        <div className="border rounded-md p-4 bg-gray-50 mb-6">

          <div className="flex items-center gap-4">

            {/* Image */}
            <img
              src={product.image || "https://via.placeholder.com/100"}
              className="w-20 h-20 object-contain bg-white border rounded-md"
            />

            {/* Info */}
            <div>
              <h2 className="font-semibold text-gray-800">
                {product.name}
              </h2>

              <p className="text-sm text-gray-500">
                {product.category}
              </p>

              <p className="text-green-600 font-bold">
                ${product.price}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* Warning Box */}
      <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-md mb-6 text-sm">
        ⚠️ Warning: Deleting this product will remove it from all listings immediately.
      </div>

      {/* Buttons */}
      <div className="flex gap-3">

        <button
          onClick={handleDeleteProduct}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-semibold"
        >
          Yes, Delete
        </button>

        <button
          onClick={() => navigate("/adminProduct")}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-md font-semibold"
        >
          Cancel
        </button>

      </div>

    </div>

  </div>
);
};

       
    

export default DeleteProduct;