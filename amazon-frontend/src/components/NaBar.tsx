import axios from "axios";
import type React from "react";
import { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import {  useNavigate } from "react-router-dom";
 type NavbarProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  category:string;
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  sort:string;
  setSort:React.Dispatch<React.SetStateAction<string>>;
  minPrice:string;
  setMinPrice:React.Dispatch<React.SetStateAction<string>>;
  maxPrice:string;
  setMaxPrice:React.Dispatch<React.SetStateAction<string>>;
};
 
 
 const NavBar = ({ search, setSearch, category, setCategory }: NavbarProps)=>{
    const navigate = useNavigate();
    const name = localStorage.getItem("name")
    const role = localStorage.getItem("role");
;
  const handleOrders = () => {
  if (name) {
    navigate("/orders");
  } else {
    navigate("/login");
  }
};
const handleCategoryChange = (e: any) => {
  const value = e.target.value;

  setCategory(value);

  if (value) {
    navigate(`/category/${value}`);
  }
};
const [cartCount, setCartCount] = useState(0);
const fetchCart = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/getCart",
      {
        withCredentials: true,
      }
    );
const totalItems = response.data.products.reduce(
  (sum: number, item: any) => sum + item.quantity,
  0
);
setCartCount(totalItems);
  } catch (error) {
    console.log(error);
  }
};
useEffect(()=>{fetchCart()},[]);
const [showMenu, setShowMenu] = useState(false);

    return(
<div>
  
          <nav className="bg-[#131921] p-2">
            <div className="flex items-center gap-4">
     <h1 className="text-white text-3xl font-bold" onClick={()=> navigate('/')}>
          amazon
        </h1>
        <div  className="flex flex-1 ">
 <select value={category}
  onChange={handleCategoryChange}
            className="w-26 bg-gray-200 text-black  rounded-l-md">
   <option value="">All</option>
   <option value="phone" >Phones</option>
   <option value="menshoes">men's shoes</option>
   <option value="womenshoes">women shoes</option>
   <option value="laptop" >Laptop</option>
   <option value="electronics" >Electronics</option>
   <option value="furniture" >Furniture</option>
  <option value="dresses" >Dresses</option>
   <option value="womenwatche">women's watch</option>
   <option value="menwatche">men's Watch</option>
 </select>
         <input
   type="text"
   value={search}
  onChange={(e) => setSearch(e.target.value)}
   placeholder="Search products..."
    className="flex-1 px-4 py-2 text-black bg-white"
 />
 <button className="bg-orange-400 px-4 rounded-r-md"> 🔍</button>
        </div>
{
  name ? (
    <div onClick={() => navigate("/profile")} className="cursor-pointer text-white">
      <p className="text-xs">Hello, {name}</p>
      <p className="font-bold">Account & Lists</p>
    </div>
  ) : (
    <div onClick={() => navigate("/login")} className="cursor-pointer text-white">
      <p className="text-xs">Hello, Sign in</p>
      <p className="font-bold">Account & Lists</p>
    </div>
  )
}
{role === "admin" && (
  <div
    onClick={() => navigate("/admindashboard")}
    className="cursor-pointer text-white"
  >
    <p className="text-xs">Admin</p>
    <p className="font-bold">Dashboard</p>
  </div>
)}
<div
  onClick={handleOrders}
  className="cursor-pointer text-white"
>
  <p className="text-xs">Returns</p>
  <p className="font-bold">& Orders</p>
</div>
{
    name ? (
 <div
  onClick={() => navigate("/cart")}
  className="relative cursor-pointer text-white"
>
  <span
    className="absolute -top-4 left-4 text-orange-400 font-bold"
  >
    {cartCount}
  </span>

  <FaShoppingCart size={30} />

  <p className="font-bold">Cart</p>
</div>
    ):        <div
  onClick={() => navigate("/login")}
  className="flex items-end gap-1 cursor-pointer text-white"
>
  <FaShoppingCart size={28} />
  <span className="font-bold">Cart</span>
</div>
}

            </div>

        </nav>
        <div className="bg-[#232f3e] text-white flex items-center gap-6 px-4 py-2">

  <div className="cursor-pointer"
   onClick={() => setShowMenu(!showMenu)}>
    ☰ All
  </div>

  <p onClick={() => navigate("/category/menshoes")}
     className="cursor-pointer">
     Men's Shoes
  </p>
 
  <p onClick={() => navigate("/category/dresses")}
     className="cursor-pointer">
    Dresses
  </p>

  <p onClick={() => navigate("/category/electronics")}
     className="cursor-pointer">
    Electronics
  </p>
   <p onClick={() => navigate("/category/womenshoes")}
     className="cursor-pointer">
     Women's Shoes
  </p>
{showMenu && (
  <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 ">

    <div className="bg-[#232f3e] text-white p-4 flex justify-between items-center">

   {
    name ? (
      <h2 onClick={() => navigate("/profile")} className="font-bold cursor-pointer" >Hello, {name}</h2>
      
    ):(
      <h2 onClick={() => navigate("/login")} className="font-bold cursor-pointer">Hello, Sign In</h2>
    )
   }

      <button
        onClick={() => setShowMenu(false)}
        className="text-xl cursor-pointer"
      >
        ✕
      </button>

    </div>

    <div className="p-4 text-black">

      <p
        className="cursor-pointer py-2"
        onClick={() => navigate("/")}
      >
        Home
      </p>
       <p
        className="cursor-pointer py-2"
        onClick={() => navigate("/register")}
      >
        Create Account
      </p>

      <p
        className="cursor-pointer py-2"
        onClick={() => navigate("/cart")}
      >
        Cart
      </p>

      <p
        className="cursor-pointer py-2"
        onClick={() => navigate("/myOrders")}
      >
        Orders
      </p>

    </div>

  </div>
)}
</div>
</div>
        
//    <div>
        





// <select value={sort} onChange={(e)=> setSort(e.target.value)}>
//   <option value="default">Default</option>
//   <option value="low">Low to High</option>
//   <option value="high">High to Low</option>
// </select>
// <input type="text" value={minPrice} 
// placeholder="Minimum Price"
// onChange={(e)=> setMinPrice(e.target.value)}/>
// <input type="text" value={maxPrice} 
// placeholder="Maximum price"
// onChange={(e)=> setMaxPrice(e.target.value)}/>
//    </div>
    )
 };
 export default NavBar;  
    
    
