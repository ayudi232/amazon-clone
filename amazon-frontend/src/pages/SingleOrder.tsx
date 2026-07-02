import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SingleOrder = ()=>{
    const { id } = useParams();
    const [order, setOrder] = useState<any>(null);
    useEffect(()=>{
  const getOneOrder = async()=>{
    try {
       const response = await axios.get(
        `http://localhost:5000/api/getOneOrder/${id}`,
        {
            withCredentials:true
        }
       )
       setOrder(response.data);
       console.log(response.data);
       
    } catch (error) {
       console.log(error);
        
    }
  };
  getOneOrder()
    },[id])
 return (
  <div className="bg-gray-100 min-h-screen p-6">

    <div className="max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Order Details
      </h1>

      <div className="bg-white shadow-md rounded overflow-hidden">

        {/* Header */}
        <div className="bg-gray-100 p-6 border-b">

          <p className="text-sm text-gray-500">
            Order ID
          </p>

          <p className="font-bold mb-4">
            {order?._id}
          </p>

          <div className="flex gap-10">

            <div>
              <p className="text-sm text-gray-500">
                Total Price
              </p>

              <p className="font-bold text-lg">
                ${order?.totalPrice}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Status
              </p>

              <p className="font-bold text-green-600">
                {order?.status}
              </p>
            </div>

          </div>

        </div>

        {/* Products */}
        <div className="p-6">

          <h2 className="text-xl font-bold mb-4">
            Products
          </h2>

        {order?.products?.map((item:any) => (

  <div
    key={item._id}
    className="flex gap-6 border-b py-4"
  >

    {/* Product Image */}
    <div className="w-32 h-32 flex items-center justify-center">

      <img
        src={item.image}
        alt={item.name}
        className="max-h-full max-w-full object-contain"
      />

    </div>

    {/* Product Info */}
    <div className="flex-1">

      <h3 className="font-semibold text-lg">
        {item.name}
      </h3>

      <p className="text-gray-500 mt-2">
        Quantity: {item.quantity}
      </p>

      <p className="font-bold mt-2">
        ${item.price}
      </p>

    </div>

  </div>

))}

        </div>

      </div>

    </div>

  </div>
);
};
export default SingleOrder;