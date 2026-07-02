import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminEditUserPage = ()=>{
    const {id } = useParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('')
    const fetchOneUser = async()=>{
        try {
          const response = await axios.get(
             `http://localhost:5000/api/getOneUser/${id}`,
             {
                withCredentials:true
             }
          );
          setEmail(response.data.email);
          setName(response.data.name);
          setRole(response.data.role);
        } catch (error) {
            console.log(error);
        }
    };
  const handleUpdateProfile = async()=>{
      try {
        const response = await axios.patch(
             `http://localhost:5000/api/updateUser/${id}`,
             {
                name,
                email,
                role
             },
             {
                withCredentials:true
             }
        );
     alert('update sucessfuly')
      } catch (error) {
        console.log(error);
      }
        };
const checkRole = localStorage.getItem("role");
if (checkRole !== "admin") {
  return <h1>Access Denied</h1>;
};
    useEffect(()=>{fetchOneUser()},[]);
  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

    <div className="w-full max-w-xl bg-white shadow-lg rounded-lg p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Edit User
      </h1>

      {/* FORM */}
      <div className="space-y-5">

        {/* NAME */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* ROLE (IMPORTANT FIX) */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

      </div>

      {/* BUTTON */}
      <button
        onClick={handleUpdateProfile}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
      >
        Update User
      </button>

    </div>

  </div>
);
};
export default AdminEditUserPage;