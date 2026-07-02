import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminUserPage = ()=>{
    const navigate = useNavigate();
    const [user, setuser] = useState<any[]>([]);
    const [search,setSearch] = useState('');
    const fetchUsers = async()=>{
        try {
          const response = await axios.get(
            'http://localhost:5000/api/getAllUser',
          {
            withCredentials:true,
            params:{
              search
            }
          }
          ) 
          setuser(response.data) 
        } catch (error) {
           console.log(error);   
        }
    };
const handleDeleteAccount = async(id:string)=>{
    try {
const confirmed = window.confirm( "Are you sure you want to delete this user account?");

  if (!confirmed) return;
       const response = await axios.delete(
        `http://localhost:5000/api/deleteUser/${id}`,
        {
            withCredentials:true
        }
       );
       await fetchUsers();
    } catch (error) {
        console.log(error);   
    }
};
const role = localStorage.getItem("role");
if (role !== "admin") {
  return <h1>Access Denied</h1>;
};
    useEffect(()=>{fetchUsers()},[search]);
  return (
  <div className="min-h-screen bg-gray-100 p-6 space-y-6">

    {/* HEADER */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

      <h1 className="text-2xl font-bold text-gray-800">
        Users Management
      </h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-80 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
      />

    </div>

    {/* USERS GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

      {user.length === 0 ? (
        <p className="text-gray-500">No users found</p>
      ) : (
        user.map((u: any) => (

          <div
            key={u._id}
            className="bg-white shadow-md rounded-lg p-5 hover:shadow-lg transition"
          >

            {/* USER INFO */}
            <h2 className="text-lg font-semibold text-gray-800">
              {u.name}
            </h2>

            <p className="text-sm text-gray-500">{u.email}</p>

            {/* ROLE BADGE */}
            <span
              className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-semibold ${
                u.role === "admin"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {u.role}
            </span>

            {/* ACTIONS */}
            <div className="flex gap-2 mt-4">

              <button
                onClick={() =>
                  navigate(`/adminusers/edit/${u._id}`)
                }
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-semibold"
              >
                Edit
              </button>

              <button
                onClick={() => handleDeleteAccount(u._id)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md text-sm font-semibold"
              >
                Delete
              </button>

            </div>

          </div>

        ))
      )}

    </div>

  </div>
);
};
export default AdminUserPage;