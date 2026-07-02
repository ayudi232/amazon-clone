import { useParams } from "react-router-dom";
import { useState , useEffect} from "react";
import axios from "axios";

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
 useEffect(() => {
 const getOneProduct = async()=>{
    try {
       const response = await axios.get(
        `http://localhost:5000/api/getOneProduct/${id}`
       );
       setProduct(response.data);
    } catch (error) {
        console.log(error);
    }
 }
 getOneProduct();
}, []);
const handleAddToCart = async()=>{
  try { 
    const response = await axios.post(
      "http://localhost:5000/api/cart/add",
      {
        productId: product._id
      },
      {
    withCredentials: true
  }
    );
  alert(response.data.message)
    console.log(response.data);
  } catch (error) {
    console.log(error);
    
  }
};
if (!product) {
  return <p>Loading...</p>;
}
 return (
  <div className="bg-gray-100 min-h-screen py-8">

    <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8">

      {/* Left Side Image */}
      <div className="md:col-span-5">
        <img
          src={product?.image}
          alt={product?.name}
          className="w-full h-[500px] object-contain"
        />
      </div>
<div className="md:col-span-4">

<div>

  <h1 className="text-4xl font-medium mb-4">
    {product?.name}
  </h1>

  <div className="flex items-center gap-2 mb-4">
    <span className="text-yellow-500">⭐⭐⭐⭐☆</span>
    <span className="text-blue-600 cursor-pointer">
      124 ratings
    </span>
  </div>

  <hr className="mb-4" />

  <p className="text-4xl text-red-600 mb-4">
    ${product?.price}
  </p>

  <p className="text-green-700 font-medium mb-6">
    In Stock
  </p>

  <h3 className="font-bold mb-2">
    About this item
  </h3>

  <p className="text-gray-700 leading-7">
    {product?.description}
  </p>

</div>

</div>
      {/* Right Side Details */}
      <div className="md:col-span-3">

 <div className="border rounded-lg p-6 shadow-md bg-white sticky top-6">

  <p className="text-3xl mb-3">
    ${product?.price}
  </p>

  <p className="text-green-700 mb-6">
    In Stock
  </p>

  <button
    onClick={handleAddToCart}
    className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-full py-3 mb-3 font-medium"
  >
    Add to Cart
  </button>

  <button
    className="w-full bg-orange-400 hover:bg-orange-500 rounded-full py-3 font-medium"
  >
    Buy Now
  </button>

</div>

</div>

    </div>

  </div>
);
};

export default SingleProduct;
