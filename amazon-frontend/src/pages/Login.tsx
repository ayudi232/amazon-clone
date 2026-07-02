import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const  Login = ()=>{
   const [email,setEmail] = useState("");
   const [password,setpassword] = useState("");
// const [showPassword, setShowPassword] = useState(false);

   const navigate = useNavigate();
   const handleLogin = async (e:any)=>{
      e.preventDefault();
      try {
      const response = await axios.post(   
         'http://localhost:5000/api/auth/login',
         {
      email,
      password
         },
               {
    withCredentials: true
  });
 
  
  localStorage.setItem( "role", response.data.user.role);
  localStorage.setItem("name", response.data.user.name);
//   console.log(response.data);

  
         navigate('/')
      } catch (error:any) {
         alert(error.response.data.message)
      }
   }
return (
  <div className="min-h-screen bg-white flex flex-col items-center">

    {/* Logo */}
    <h1
      onClick={() => navigate("/")}
      className="text-4xl font-bold mt-8 mb-6 cursor-pointer"
    >
      amazon
    </h1>

    {/* Login Card */}
    <div className="w-full max-w-sm border rounded-lg p-6 shadow-sm">

      <h1 className="text-3xl mb-6">
        Sign in
      </h1>

      <form onSubmit={handleLogin} className="space-y-4">

        {/* Email */}
        <div>
          <label className="block text-sm font-bold mb-1">
            Email
          </label>

          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Enter your email"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-bold mb-1">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Enter your password"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded-md font-medium"
        >
          Continue
        </button>

      </form>

      <p className="text-xs text-gray-600 mt-4">
        By continuing, you agree to Amazon's Conditions of Use and Privacy Notice.
      </p>

      <hr className="my-6" />

      <div className="text-center">

        <p className="text-sm text-gray-500 mb-3">
          New to Amazon?
        </p>

        <button
          onClick={() => navigate("/register")}
          className="w-full border py-2 rounded-md hover:bg-gray-100"
        >
          Create your Amazon account
        </button>

      </div>

    </div>

  </div>
);
};
export default Login;