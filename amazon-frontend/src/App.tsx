// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SingleProduct from './pages/SingleProduct';
import CartPage from './pages/Cart';
import OrderPage from './pages/Order';
import SingleOrder from './pages/SingleOrder';
import AdminOrder from './pages/AdminOrders';
import AddProduct from './pages/AddProduct';
import AdminProducts from './pages/AdminProductPage';
import EditProduct from './pages/EditProduct';
import DeleteProduct from './pages/DeleteProduct';
import ProfilePage from './pages/Profile';
import AdminUserPage from './pages/AdminUsersPage';
import AdminEditUserPage from './pages/AdminEditUser';
import AdminDashboard from './pages/AdminDashboard';
import CategoryPage from './pages/CategoryPage';
import NavBar from './components/NaBar';
import { useState } from 'react';


function App() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  // const [count, setCount] = useState(0);
  return(
    <>
    <NavBar 
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}/>
    <Routes>
      <Route path='/' element={<Home
      search={search}
      category={category}
      sort={sort}
      minPrice={minPrice}
      maxPrice={maxPrice} />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/product/:id' element={<SingleProduct/>} />
      <Route path='/cart' element={<CartPage/>} />
      <Route path='/orders' element={ <OrderPage />} />
      <Route path='/Order/:id' element={ <SingleOrder />} />
      <Route path='/adminorder' element={<AdminOrder />} />
      <Route path='/addproduct' element={<AddProduct />} />
      <Route path='/adminProduct' element={<AdminProducts />} />
      <Route path='/editProduct/:id' element={<EditProduct />} />
      <Route path='/deleteProduct/:id' element={<DeleteProduct />} />
      <Route path='/profile' element={<ProfilePage />} />
      <Route path='/adminuser' element={<AdminUserPage />} />
      <Route path='/adminusers/edit/:id' element={<AdminEditUserPage />} />
      <Route path='/admindashboard' element={<AdminDashboard />} />
      <Route path="/category/:category" element={<CategoryPage />} />
      
    </Routes>
        <div className="bg-white text-center py-8 border-t border-b">
  <h2 className="text-xl font-semibold mb-4">
    See personalized recommendations
  </h2>

  <button
    onClick={() => navigate("/login")}
    className="bg-yellow-400 hover:bg-yellow-500 px-20 py-2 rounded">
    Sign in
  </button>
</div>
  {/* back to top */}
  <div
  onClick={() =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }
  className="bg-[#37475A] text-white text-center py-4 cursor-pointer hover:bg-[#485769]"
>
  Back to top
</div>
<footer className="bg-[#232F3E] text-white">

  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10">

    <div>
      <h3 className="font-bold mb-3">Get to Know Us</h3>
      <p>About Us</p>
      <p>Contact Us</p>
    </div>

    <div>
      <h3 className="font-bold mb-3">Make Money With Us</h3>
      <p>Sell Products</p>
      <p>Become Seller</p>
    </div>

    <div>
      <h3 className="font-bold mb-3">Help</h3>
      <p>Your Orders</p>
      <p>Your Account</p>
    </div>

    <div>
      <h3 className="font-bold mb-3">Follow Us</h3>
      <p>Facebook</p>
      <p>Telegram</p>
      <p>Instagram</p>
    </div>

  </div>

  <div className="border-t border-gray-600 text-center py-4">
    © 2026 Your Store
  </div>

</footer>
    </>
  );
}

export default App
