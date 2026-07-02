import axios from "axios";
import { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";


const ProfilePage = ()=>{
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [name, setName] = useState('');
    const [email , setEmali] = useState('');
const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [showCurrentPassword, setShowCurrentPassword] = useState(false);
const [showNewPassword, setShowNewPassword] = useState(false);
const [showConfirmPassword,setShowConfirmPassword] = useState(false);
const [confirmPassword, setConfirmPassword] = useState("");
const [activeTab, setActiveTab] = useState("profile");
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
    const fetchProfile = async()=>{
    try {
        const response = await axios.get(
        'http://localhost:5000/api/profile',
        {
            withCredentials:true
        }
     );
     setName(response.data.name)
     setEmali(response.data.email)
     setUser(response.data)
    } catch (error) {
       console.log(error);
    }
        };
 const handleUpdateProfile = async()=>{
      try {
        const response = await axios.patch(
             `http://localhost:5000/api/updateUser/${user._id}`,
             {
                name,
                email,
             },
             {
                withCredentials:true
             }
        );
     alert('update sucessfuly')
      } catch (error) {
        
      }
        };
const handleChangePassword = async () => {
  try {
    setError("");
    setSuccess("");

    // 1. frontend validation
    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    const res = await axios.patch(
      "http://localhost:5000/api/changePassword",
      {
        currentPassword,
        newPassword,
      },
      { withCredentials: true }
    );

    setSuccess(res.data.message);

    // clear fields
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

  } catch (error: any) {
    // 🔥 backend error (wrong current password etc.)
    setError(error.response?.data?.message || "Something went wrong");
  }
};
 const handleLogout = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/logOut",
      {},
      {
        withCredentials: true
      }
    );
   localStorage.removeItem("role");
    localStorage.removeItem("name");
    alert(response.data.message);
    navigate("/login");

  } catch (error) {
    console.log(error);
  }
};
const handleDeleteAccount = async()=>{
    try {
const confirmed = window.confirm( "Are you sure you want to delete your account?");

  if (!confirmed) return;
       const response = await axios.delete(
        `http://localhost:5000/api/deleteUser/${user._id}`,
        {
            withCredentials:true
        }
       );
        navigate("/login");
    } catch (error) {
        
    }
}
    useEffect(()=>{fetchProfile()},[]);
return (
  <div className="min-h-screen bg-gray-100 flex">

   {/* Sidebar */}
<div className="w-64 bg-white shadow-md p-5 hidden md:block">
  <h2 className="text-lg font-bold text-gray-800 mb-6">
    Your Account
  </h2>

  <div className="space-y-2 text-sm">

    <button
      onClick={() => setActiveTab("profile")}
      className={`w-full text-left p-2 rounded ${
        activeTab === "profile" ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"
      }`}
    >
      Profile
    </button>

    <button
      onClick={() => setActiveTab("security")}
      className={`w-full text-left p-2 rounded ${
        activeTab === "security" ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"
      }`}
    >
      Change Password
    </button>

    <button
      onClick={() => navigate("/orders")}
      className="w-full text-left p-2 rounded hover:bg-gray-100"
    >
      Your Orders
    </button>

  </div>
</div>

    {/* Main Content */}
   <div className="flex-1 p-6 space-y-6">

  {/* PROFILE TAB */}
  {activeTab === "profile" && (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Profile Information</h2>

      <div className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border rounded-md"
          placeholder="Name"
        />

        <input
          value={email}
          onChange={(e) => setEmali(e.target.value)}
          className="w-full px-4 py-2 border rounded-md"
          placeholder="Email"
        />
      </div>

      <button
        onClick={handleUpdateProfile}
        className="mt-4 bg-yellow-400 px-4 py-2 rounded-md font-semibold"
      >
        Save Changes
      </button>
    </div>
  )}

  {/* SECURITY TAB */}
  {activeTab === "security" && (
    <div className="bg-white shadow-md rounded-lg p-6">

      <h2 className="text-lg font-semibold mb-4">Change Password</h2>

      {/* ERROR / SUCCESS ONLY HERE */}
      {error && (
        <div className="bg-red-100 text-red-700 px-3 py-2 rounded-md text-sm mb-3">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 text-green-700 px-3 py-2 rounded-md text-sm mb-3">
          {success}
        </div>
      )}

      <div className="space-y-4">

        {/* Current Password */}
        <div className="relative">
          <input
            type={showCurrentPassword ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md pr-10"
            placeholder="Current Password"
          />

          <div
            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
            className="absolute right-3 top-2.5 cursor-pointer"
          >
            {showCurrentPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </div>
        </div>

        {/* New Password */}
        <div className="relative">
          <input
            type={showNewPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md pr-10"
            placeholder="New Password"
          />

          <div
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="absolute right-3 top-2.5 cursor-pointer"
          >
            {showNewPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </div>
        </div>

        {/* Confirm Password */}
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-4 py-2 border rounded-md"
          placeholder="Confirm Password"
        />

      </div>

      <button
        onClick={handleChangePassword}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Update Password
      </button>

    </div>
  )}

  {/* ACCOUNT ACTIONS (always visible) */}
  <div className="bg-white shadow-md rounded-lg p-6 flex flex-col sm:flex-row gap-3">

    <button
      onClick={handleLogout}
      className="bg-gray-800 hover:bg-black text-white font-semibold py-2 px-4 rounded-md"
    >
      Sign Out
    </button>

    <button
      onClick={handleDeleteAccount}
      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md"
    >
      Delete Account
    </button>

  </div>

</div>
  </div>
);
};
export default ProfilePage;