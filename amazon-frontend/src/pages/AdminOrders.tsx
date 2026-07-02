import axios from "axios";
import { useEffect, useState } from "react";

const AdminOrder = ()=>{
    const [order,setOrder] = useState<any[]>([]);
    const [filterStatus, setFilterStatus] = useState('');
    const fetchOrder = async()=>{
      try{  const response = await axios.get(
            "http://localhost:5000/api/allOrders",
            {
              withCredentials:true
            }
        );
        setOrder(response.data);
    }catch(error){
        console.log(error);
        }};

    useEffect(()=>{fetchOrder()},[]);
const handleUpdateStatus = async ( id: string,status: string) => {
  try {
    await axios.patch(
      `http://localhost:5000/api/updateStatus/${id}`,
      { status },
      {
        withCredentials: true,
      }
    );
    fetchOrder();
  } catch (error) {
    console.log(error);
  }
};
useEffect(()=>{
  const fetchFilteredOrder = async()=>{
    try {
      const response = await axios.get(
        "http://localhost:5000/api/allOrders",
        {
          params:{status: filterStatus},
          withCredentials:true
        }
      );
      setOrder(response.data)
    } catch (error) {
      console.log(error);
      
    }
  };
  fetchFilteredOrder()
},[filterStatus])
const role = localStorage.getItem("role");
if (role !== "admin") {
  return <h1>Access Denied</h1>;
};
   return (
  <div className="min-h-screen bg-gray-100 p-6 space-y-6">

    {/* HEADER */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

      <h1 className="text-2xl font-bold text-gray-800">
        Admin Orders
      </h1>

      {/* FILTER */}
      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
        className="px-4 py-2 border rounded-md bg-white focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option value="">All Orders</option>
        <option value="pending">Pending</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>

    </div>

    {/* ORDERS GRID */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

      {order.map((item: any) => (

        <div
          key={item._id}
          className="bg-white shadow-md rounded-lg p-5 hover:shadow-lg transition"
        >

          {/* ORDER HEADER */}
          <div className="flex items-center justify-between mb-3">

            <h2 className="text-sm font-semibold text-gray-700">
              Order ID: <span className="text-gray-500">{item._id}</span>
            </h2>

            {/* STATUS BADGE */}
            <span
              className={`px-3 py-1 text-xs rounded-full font-semibold ${
                item.status === "pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : item.status === "shipped"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {item.status}
            </span>

          </div>

          {/* ORDER INFO */}
          <div className="space-y-1 text-sm text-gray-600">

            <p>
              <span className="font-medium">Total:</span> ${item.totalPrice}
            </p>

          </div>

          {/* ACTIONS */}
          <div className="mt-4">

            <label className="text-xs text-gray-500">Update Status</label>

            <select
              value={item.status}
              onChange={(e) =>
                handleUpdateStatus(item._id, e.target.value)
              }
              className="w-full mt-1 px-3 py-2 border rounded-md bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="pending">Pending</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>

          </div>

        </div>

      ))}

    </div>
  </div>
);
};
export default AdminOrder;