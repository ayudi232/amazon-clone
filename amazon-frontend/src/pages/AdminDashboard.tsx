import axios from "axios";
import { useEffect, useState } from "react";
import AdminProducts from "./AdminProductPage";
import AdminOrder from "./AdminOrders";
import AdminUserPage from "./AdminUsersPage";
import AddProduct from "./AddProduct";

const AdminDashboard = () => {
  const [user, setuser] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [order, setOrder] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("dashboard");

  // FETCH USERS
  const fetchAllUser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/getAllUser",
        { withCredentials: true }
      );
      setuser(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH PRODUCTS
  const fetchAllProduct = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/getAllProduct"
      );
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH ORDERS
  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/allOrders",
        { withCredentials: true }
      );
      setOrder(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllUser();
    fetchAllProduct();
    fetchAllOrders();
  }, []);

  const pendingOrders = order.filter((o: any) => o.status === "pending").length;
  const shippedOrders = order.filter((o: any) => o.status === "shipped").length;
  const deliveredOrders = order.filter((o: any) => o.status === "delivered").length;

  const totalRevenue = order.reduce(
    (sum: number, o: any) => sum + o.totalPrice,
    0
  );

  const recentOrders = order.slice(-3);

  const role = localStorage.getItem("role");
  if (role !== "admin") {
    return <h1 className="text-center mt-10 text-red-600">Access Denied</h1>;
  }

return (
  <div className="min-h-screen flex bg-gray-100">

    {/* SIDEBAR */}
    <div className="w-64 bg-[#232f3e] text-white shadow-lg p-5">

      <h1 className="text-2xl font-bold mb-8 border-b border-gray-500 pb-4">
        Admin Panel
      </h1>

      <div className="space-y-2">

        <button
          onClick={() => setActiveTab("dashboard")}
          className={`w-full text-left px-4 py-3 rounded-md ${
            activeTab === "dashboard"
              ? "bg-orange-500"
              : "hover:bg-[#37475a]"
          }`}
        >
          📊 Dashboard
        </button>

        <button
          onClick={() => setActiveTab("products")}
          className={`w-full text-left px-4 py-3 rounded-md ${
            activeTab === "products"
              ? "bg-orange-500"
              : "hover:bg-[#37475a]"
          }`}
        >
          📦 Products
        </button>

        <button
          onClick={() => setActiveTab("addProduct")}
          className={`w-full text-left px-4 py-3 rounded-md ${
            activeTab === "addProduct"
              ? "bg-orange-500"
              : "hover:bg-[#37475a]"
          }`}
        >
          ➕ Add Product
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`w-full text-left px-4 py-3 rounded-md ${
            activeTab === "orders"
              ? "bg-orange-500"
              : "hover:bg-[#37475a]"
          }`}
        >
          🚚 Orders
        </button>

        <button
          onClick={() => setActiveTab("users")}
          className={`w-full text-left px-4 py-3 rounded-md ${
            activeTab === "users"
              ? "bg-orange-500"
              : "hover:bg-[#37475a]"
          }`}
        >
          👥 Users
        </button>

      </div>

    </div>

    {/* MAIN CONTENT */}
    <div className="flex-1 p-6">

      {/* DASHBOARD */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">

          <h1 className="text-3xl font-bold text-gray-800">
            Admin Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Total Users</h2>
              <p className="text-3xl font-bold">{user.length}</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Total Products</h2>
              <p className="text-3xl font-bold">{products.length}</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Total Orders</h2>
              <p className="text-3xl font-bold">{order.length}</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Pending Orders</h2>
              <p className="text-2xl font-bold text-yellow-500">
                {pendingOrders}
              </p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Shipped Orders</h2>
              <p className="text-2xl font-bold text-blue-500">
                {shippedOrders}
              </p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-gray-500">Delivered Orders</h2>
              <p className="text-2xl font-bold text-green-500">
                {deliveredOrders}
              </p>
            </div>

          </div>

          <div className="bg-white p-5 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-gray-700">
              Total Revenue
            </h2>

            <p className="text-4xl font-bold text-green-600 mt-2">
              ${totalRevenue}
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow">

            <h2 className="text-xl font-semibold mb-4">
              Recent Orders
            </h2>

            <div className="space-y-3">

              {recentOrders.map((o: any) => (
                <div
                  key={o._id}
                  className="border rounded-lg p-3 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">
                      {o.user?.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {o.status}
                    </p>
                  </div>

                  <p className="font-bold text-green-600">
                    ${o.totalPrice}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>
      )}

      {/* PRODUCTS */}
      {activeTab === "products" && <AdminProducts />}

      {/* ADD PRODUCT */}
      {activeTab === "addProduct" && <AddProduct />}

      {/* ORDERS */}
      {activeTab === "orders" && <AdminOrder />}

      {/* USERS */}
      {activeTab === "users" && <AdminUserPage />}

    </div>

  </div>
);
};

export default AdminDashboard;