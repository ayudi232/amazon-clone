import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = ()=>{
    const navigate = useNavigate();
    const { id } = useParams();
    const [name, setName]  = useState('');
    const [price, setPrice]  = useState('');
    const [description, setDescription]  = useState('');
    const [image, setImage]  = useState('');
    const [category, setCategory] = useState('');
 useEffect(() => {
 const getOneProduct = async()=>{
    try {
       const response = await axios.get(
        `http://localhost:5000/api/getOneProduct/${id}`
       );
setName(response.data.name);
setPrice(response.data.price);
setDescription(response.data.description);
setImage(response.data.image);
setCategory(response.data.category)
    } catch (error) {
        console.log(error);
    }
 }
 getOneProduct();
}, []);
    const handleUpdateProduct = async ()=>{
        try {
         const response = await axios.patch(
            `http://localhost:5000/api/updateProduct/${id}`,
        {
            name,price,description,image,category
        },       
        {
            withCredentials:true
        }
         )   
         alert("Product Updated");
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

    {/* Card */}
    <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">

      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Edit Product
      </h1>

      {/* Form */}
     <div className="space-y-6">

  {/* PRODUCT NAME */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Product Name
    </label>
    <input
      type="text"
      placeholder="Enter product name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>

  {/* PRICE + CATEGORY (side by side) */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Price ($)
      </label>
      <input
        type="number"
        placeholder="Enter price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Category
      </label>
      <input
        type="text"
        placeholder="e.g. Electronics, Fashion"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>

  </div>

  {/* DESCRIPTION */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Description
    </label>
    <textarea
      placeholder="Write product description..."
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      rows={4}
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>

  {/* IMAGE URL */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Product Image URL
    </label>
    <input
      type="text"
      placeholder="Paste image URL"
      value={image}
      onChange={(e) => setImage(e.target.value)}
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>

  {/* IMAGE PREVIEW */}
  {image && (
    <div className="border rounded-md p-3 bg-gray-50 flex justify-center">
      <img
        src={image}
        alt="preview"
        className="h-40 object-contain"
      />
    </div>
  )}

</div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">

        <button
          onClick={handleUpdateProduct}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
        >
          Update Product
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
export default EditProduct;