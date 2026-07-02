import axios from "axios";
import { useEffect, useState } from "react";

const CartPage = ()=>{
    const [cart,setCart] = useState<any>(null);
    const fetchData = async()=>{
       try {
        const response = await axios.get(
              "http://localhost:5000/api/getCart",
              {
                withCredentials:true
              }
        );
        setCart(response.data)
       } catch (error) {
        console.log(error);
       }
    };
         useEffect(()=>{
        fetchData()
       }
       ,[]);
       const handleRemoveCart = async(productId:String)=>{
        try {
            const response = await axios.delete(
      `http://localhost:5000/api/removeCartProduct/${productId}`,
      // {
      //   productId: cart._id
      // },
    {
        withCredentials:true
    }
 );
     alert(response.data.message)
     fetchData()
    console.log(response.data);
        } catch (error) {
            console.log(error);  
        }
       };
       
const total = cart?.products?.filter((item:any)=> item.product).reduce(
  (sum:number, item:any)=>
    sum + item.product.price * item.quantity,0
);
const handleIncrease = async (
  productId: string
) => {
  await axios.patch(
    `http://localhost:5000/api/cart/increase/${productId}`,
    {},
    { withCredentials: true }
  );

  fetchData();
};
const handleDecrease = async (
  productId: string
) => {
  await axios.patch(
    `http://localhost:5000/api/cart/decrease/${productId}`,
    {},
    { withCredentials: true }
  );

  fetchData();
};
const handlePlaceOrder = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/order",
      {},
      {
        withCredentials: true,
      }
    );

    alert(response.data.message);

    fetchData(); // refresh cart after it is cleared

  } catch (error) {
    console.log(error);
  }
};
return (
  <div className="bg-gray-100 min-h-screen p-6">

    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">

      {/* LEFT SIDE */}
      <div className="flex-1 bg-white p-6 shadow-md">

        <h1 className="text-3xl font-bold border-b pb-4 mb-6">
          Shopping Cart
        </h1>

        {cart?.products
          ?.filter((item:any) => item.product)
          .map((item:any) => (

            <div
              key={item.product._id}
              className="flex gap-6 border-b py-6"
            >

              {/* Image */}
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-40 h-40 object-contain"
              />

              {/* Product Info */}
              <div className="flex-1">

                <h2 className="text-xl font-semibold">
                  {item.product.name}
                </h2>

                <p className="text-green-600 mt-2">
                  In Stock
                </p>

               <div className="flex items-center gap-3 mt-3">

  <button
    onClick={() =>
      handleDecrease(item.product._id)
    }
    className="border px-3 py-1"
  >
    -
  </button>

  <span>{item.quantity}</span>

  <button
    onClick={() =>
      handleIncrease(item.product._id)
    }
    className="border px-3 py-1"
  >
    +
  </button>

</div>

                <p className="font-bold text-lg mt-2">
                  ${item.product.price}
                </p>

                <button
                  onClick={() =>
                    handleRemoveCart(item.product._id)
                  }
                  className="mt-4 text-red-600 hover:underline"
                >
                  Remove
                </button>

              </div>

            </div>
          ))}
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-80">

        <div className="bg-white p-6 shadow-md">

          <h2 className="text-xl font-bold mb-4">
            Subtotal
          </h2>

          <p className="text-2xl font-bold mb-6">
            ${total}
          </p>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-yellow-400 hover:bg-yellow-500 py-3 rounded-full font-semibold"
          >
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>

  </div>
);
};
export default CartPage;