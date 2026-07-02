import axios from "axios";
import { useState } from "react";
// import { useEffect } from "react";

const AddProduct = ()=>{
const [name, setName] = useState("");
const [price, setPrice] = useState("");
const [description, setDescription] = useState("");
const [image, setImage] = useState("");
const [category,setCategory] = useState('');
    const handleAddProduct = async()=>{
        try {
            const response = await axios.post(
                "http://localhost:5000/api/addProduct",
                {
                    name,
                    price,
                    description,
                    image,
                    category
                },
                {
        withCredentials: true,
                }
            );
            alert("Product Added");
    setName("");
    setPrice("");
    setDescription("");
    setCategory('')
    setImage("");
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

    <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Add New Product
      </h1>

      {/* FORM */}
      <div className="space-y-5">

        {/* NAME */}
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

        {/* PRICE + IMAGE URL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Price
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
              category
            </label>
            <input
              type="text"
              placeholder="eg: electronics, phone"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              placeholder="Paste image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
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
            rows={4}
            placeholder="Write product description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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

      {/* BUTTON */}
      <button
        onClick={handleAddProduct}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
      >
        Add Product
      </button>

    </div>

  </div>
);
};
export default AddProduct;