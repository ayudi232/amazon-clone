import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
 const  Register = ()=>{
    const [name,setName ] = useState("");
    const [email,setEmail ] = useState("");
    const [ phone , setPhone ]  = useState('')
    const [password,setpassword ] = useState("");
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    
    const handleSubmit = async (e:any)=>{
        e.preventDefault();
    try {
     const response = await axios.post(
         'http://localhost:5000/api/register',
       {
        name,
        email,
        phone,
        password
       });
       if(response.data){
        alert('Register successfull')
       }
       console.log(response.data);
    setMessage("User registered successfully");
    } catch (error:any) {
       alert(error.response.data.message)
    }
    };
return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center">

    {/* Logo */}
    <h1 className="text-4xl font-bold mt-8 mb-6 cursor-pointer">
      amazon
    </h1>

    {/* Register Card */}
    <div className="bg-white border rounded-lg w-full max-w-md p-6 shadow-sm">

      <h2 className="text-3xl mb-6">Create Account</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <div>
          <label className="block font-semibold mb-1">
            Your Name
          </label>

          <input
            type="text"
            placeholder="First and last name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-1">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block font-semibold mb-1">
            Phone Number
          </label>

          <input
            type="text"
            placeholder="09xxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block font-semibold mb-1">
            Password
          </label>

          <input
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <p className="text-sm text-gray-500 mt-1">
            Password should contain at least 6 characters.
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="bg-green-100 text-green-700 px-3 py-2 rounded-md text-sm">
            {message}
          </div>
        )}

        {/* Register Button */}
        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded-md font-semibold"
        >
          Create your Amazon account
        </button>

      </form>

      <hr className="my-6" />

      <div className="text-sm">
        <span>Already have an account? </span>

        <button
          type="button"
          className="text-blue-600 hover:underline"
          onClick={() => navigate("/login")}
        >
          Sign in
        </button>
      </div>

    </div>

  </div>
);
};
export default Register;