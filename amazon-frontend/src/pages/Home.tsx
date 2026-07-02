import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef } from "react";
import NavBar from "../components/NaBar";
type HomeProps = {
  search: string;
  category: string;
  sort: string;
  minPrice: string;
  maxPrice: string;
};
const  Home = ({search,category,sort, minPrice, maxPrice}  : HomeProps)=>{
  const banners = [
  "/banner1.jpg",
  "/banner2.jpg",
  "/banner3.jpg"
];
const [currentBanner, setCurrentBanner] = useState(0);
const navigate = useNavigate();
const [loading,setLoading] = useState(false)
const [allProducts, setAllProducts] = useState<any[]>([]);
const [searchResults, setSearchResults] = useState<any[]>([]);
const prevBanner = () => {
  setCurrentBanner(
    currentBanner === 0
      ? banners.length - 1
      : currentBanner - 1
  );
};
const nextBanner = () => {
  setCurrentBanner(
    currentBanner === banners.length - 1
      ? 0
      : currentBanner + 1
  );
};
const sliderRef = useRef<HTMLDivElement>(null);

const scrollLeft = () => {
  sliderRef.current?.scrollBy({
    left: -800,
    behavior: "smooth",
  });
};

const scrollRight = () => {
  sliderRef.current?.scrollBy({
    left: 800,
    behavior: "smooth",
  });
};
const isSearching =
  search.trim().length > 0 ||
  category ||
  sort ||
  minPrice ||
  maxPrice;
   const menShoesProducts = allProducts
  .filter((p:any) => p.category === "menshoes")
  .slice(-4);
    const womenShoesProducts = allProducts
  .filter((p:any) => p.category === "womenshoes")
  .slice(-4);
  const dressProducts = allProducts
  .filter((p:any) => p.category === "dresses")
  .slice(-4);
  const menWatchProducts = allProducts
  .filter((p: any) => p.category === "menwatch")
  .slice(0, 4);
    const homeProducts = allProducts
  .filter((p: any) => p.category === "home")
  .slice(0, 4);
   const womenWatchProducts = allProducts
  .filter((p: any) => p.category === "womenwatch")
  .slice(0, 4);
const books= allProducts
  .filter((p: any) => p.category.toLowerCase()  === "book")
const electronicProducts = allProducts
  .filter((p: any) => p.category=== "electronics")
  .slice(0, 4);
  const laptop = allProducts
  .filter((p: any) => p.category === "laptop")
  .slice(0, 4);
   const gameProducts = allProducts
  .filter((p: any) => p.category === "game")
  .slice(0, 4);
useEffect(() => {
  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/getAllProduct");
    setAllProducts(res.data);
  };

  fetchProducts();
}, []);
const searchProducts = async () => {
  try {
    setLoading(true);

    const response = await axios.get("http://localhost:5000/api/search", {
      params: {
        category,
        sort,
        minPrice,
        maxPrice,
        search
      }
    });

    setSearchResults(response.data);
  } catch (error:any) {
    console.log(error);
     setSearchResults([]);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  const timeout = setTimeout(() => {
    searchProducts();
  }, 400);

  return () => clearTimeout(timeout);
}, [search, category, sort, minPrice, maxPrice]);

return(
   <div>
{/* <NavBar    search={search}
  setSearch={setSearch}
  category={category}
  setCategory={setCategory}
  sort={sort}
  setSort={setSort}
  minPrice ={minPrice}
  setMinPrice={setMinPrice}
  maxPrice={maxPrice}
  setMaxPrice={setMaxPrice} /> */}

{(search.trim()  || category || sort || minPrice || maxPrice) ? (
  <div>
    <h2>Search Results</h2>
{loading ? (
  <p>Loading...</p>
) : (
  (search.trim() || category || sort || minPrice || maxPrice) &&
  searchResults.length === 0 ? (
    <p>No products found</p>
  ) : (
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">

  {searchResults.map((product) => (
    <div
      key={product._id}
      className="bg-white p-4 shadow-md rounded hover:shadow-lg cursor-pointer"
    >
     <div className="h-56 flex items-center justify-center">
  <img
    src={product.image}
    alt={product.name}
    onClick={() => navigate(`/product/${product._id}`)}
    className="max-h-full max-w-full object-contain"
  />
</div>

      <h3 className="font-semibold mt-3">
        {product.name}
      </h3>

      <p className="text-gray-500 text-sm">
        {product.category}
      </p>

      <p className="font-bold text-lg mt-2">
        ${product.price}
      </p>
    </div>
  ))}

</div>
  )
)}
      </div>
    ) :(
      <>
      <div  className="bg-gray-100 min-h-screen">
        
  {/* Slider */}
        <div className="relative">
  <img src={banners[currentBanner]} className="w-full h-[650px] object-cover"/>
<button onClick={prevBanner}  className="absolute left-4 top-1/5 -translate-y-1/2 text-6xl text-white">❮</button>
<button onClick={nextBanner} className="absolute right-4 top-1/5 -translate-y-1/2 text-6xl text-white">❯</button>
<div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-transparent to-gray-100"></div>
</div>
{/* ALL your category sections here */}
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 -mt-96 relative z-40">
{/*men shoes category */}
  <div  className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4"> Men's Shoes</h2>

  <div  className="grid grid-cols-2 gap-4">
      {menShoesProducts.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/menshoes")}
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
  </div>
   <button onClick={() => navigate("/category/shoes")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
  {/* women shoes category  */}
   <div  className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Women's Shoes</h2>

  <div  className="grid grid-cols-2 gap-4">
      {womenShoesProducts.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/womenshoes")}
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
  </div>
   <button onClick={() => navigate("/category/shoes")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
{/* dresess category */}
  <div className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Dresses</h2>
   <div className="grid grid-cols-2 gap-4">
     {dressProducts.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/dresses")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
   </div>
   <button onClick={() => navigate("/category/dresses")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
{/*men's watches category */}
  <div className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Men's Watches</h2>
  <div  className="grid grid-cols-2 gap-4">
      {menWatchProducts.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/menwatch")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
  </div>
  <button onClick={() => navigate("/category/menwatch")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
{/*women's watches category */}

    <div className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Women's Watches</h2>
  <div  className="grid grid-cols-2 gap-4">
      {womenWatchProducts.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/womenwatch")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
  </div>
  <button onClick={() => navigate("/category/womenwatch")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
{/* laptop category  */}
   <div className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Laptops</h2>
  <div  className="grid grid-cols-2 gap-4">
      {laptop.map((product: any) => (
      <div key={product._id} >
        <img
         onClick={() => navigate("/category/laptop")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
  </div>
  <button onClick={() => navigate("/category/laptop")}  className="text-blue-600 mt-4 cursor-pointer">
    See More
  </button>
  </div>
{/* game category  */}
  <div  className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">Get your game on</h2>
 <div  className="grid grid-cols-2 gap-4">
     {gameProducts.map((product: any) => (
      <div key={product._id}>
        <img
         onClick={() => navigate("/category/game")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
 </div>
  <button onClick={() => navigate("/category/game")}  className="text-blue-600 mt-4 cursor-pointer">
    Shop gaming
  </button>
  </div>

 {/* home arrivals */}
 <div  className="bg-white p-4 shadow-md flex flex-col justify-between h-[500px]">
  <h2 className="font-bold text-xl mb-4">New home arrivals</h2>
 <div  className="grid grid-cols-2 gap-4">
     {homeProducts.map((product: any) => (
      <div key={product._id}>
        <img
         onClick={() => navigate("/category/home")}
          src={product.image}
          alt={product.name}
         className="w-full h-32 object-contain cursor-pointer"
        />
        <p>{product.name}</p>
      </div>
    ))}
 </div>
  <button onClick={() => navigate("/category/home")}  className="text-blue-600 mt-4 cursor-pointer">
  Shop home products
  </button>
  </div>
</div>
</div>
  <div className="bg-white p-5 mt-6 relative group">
  <div className="flex items-center gap-4 mb-4">
    <h2 className="text-3xl font-bold">
      Best Sellers in Books
    </h2>

    <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => navigate("/category/book")}>
      See more
    </span>
  </div>

<button
  onClick={scrollLeft}
  className="absolute left-0 top-0 h-full w-14
             flex items-center justify-center
             opacity-0 group-hover:opacity-100
             transition-all duration-200
             bg-gradient-to-r from-white/60 to-transparent
             z-10"
>
  <FaChevronLeft size={28} />
</button>

<div
  ref={sliderRef}
  className="flex overflow-x-auto gap-4 scrollbar-hide scroll-smooth"
>
  {books.map((book: any) => (
    <div
      key={book._id}
      className="min-w-[180px] flex-shrink-0"
    >
      <img
      onClick={() => navigate("/category/book")}
        src={book.image}
        alt={book.name}
        className="h-60 w-full object-contain cursor-pointer"
      />
    </div>
  ))}
</div>

<button
  onClick={scrollRight}
  className="absolute right-0 top-0 h-full w-14
             flex items-center justify-center
             opacity-0 group-hover:opacity-100
             transition-all duration-200
             bg-gradient-to-l from-white/60 to-transparent
             z-10"
>
  <FaChevronRight size={28} />
</button>

</div>
      </>
     
      
    )}

 </div>
)
};
export default Home;