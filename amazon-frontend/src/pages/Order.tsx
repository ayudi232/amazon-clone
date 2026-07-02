import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const OrderPage = ()=>{
    const navigate = useNavigate();

    useEffect(() => {
  const name = localStorage.getItem("name");

  if (!name) {
    navigate("/login");
  }
}, [navigate]);
    const [order, setOrder] = useState<any[]>([])
    const fetchOrder = async ()=>{
        try {
         const response = await  axios.get(
        "http://localhost:5000/api/getUserOrder",
        {
            withCredentials:true
        }
         );
         setOrder(response.data) ;
          
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(()=>{fetchOrder()},[])
  return (
  <div className="bg-gray-100 min-h-screen p-6">

    <div className="max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Your Orders
      </h1>

      {order.length === 0 ? (
        <div className="bg-white p-10 text-center shadow-md rounded">

          <h2 className="text-2xl font-bold mb-4">
            No Orders Yet
          </h2>

          <p className="text-gray-500">
            Start shopping to place your first order.
          </p>

        </div>
      ) : (
        order.map((item:any) => (

          <div
            key={item._id}
            className="bg-white shadow-md rounded mb-6 overflow-hidden"
          >

            {/* Order Header */}
            <div className="bg-gray-100 p-4 flex justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Order ID
                </p>

                <p className="font-semibold">
                  {item._id.slice(-6)}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total
                </p>

                <p className="font-semibold">
                  ${item.totalPrice}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Status
                </p>

                <p className="font-semibold text-green-600">
                  {item.status}
                </p>
              </div>

            </div>

            {/* Products */}
            <div className="p-4">

              {item.products.map((product:any) => (

                <div
                  key={product._id}
                  className="flex justify-between border-b py-4"
                >

                  <div>
                    <h3 className="font-semibold">
                      {product.name}
                    </h3>

                    <p className="text-gray-500">
                      Quantity: {product.quantity}
                    </p>
                  </div>

                  <p className="font-bold">
                    ${product.price}
                  </p>

                </div>

              ))}

              <button
                onClick={() =>
                  navigate(`/order/${item._id}`)
                }
                className="mt-4 bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded"
              >
                View Details
              </button>

            </div>

          </div>

        ))
      )}

    </div>

  </div>
);
};
export default OrderPage;