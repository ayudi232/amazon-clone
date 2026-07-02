import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NavBar from "../components/NaBar";

const CategoryPage = ()=>{
    const navigate = useNavigate();
    const { category } = useParams();
    const [minPrice, setMinPrice] = useState("");
const [maxPrice, setMaxPrice] = useState("");
const [sort, setSort] = useState("default");
const [search, setSearch] = useState('')
const [selectedProduct, setSelectedProduct] = useState("");
    const [products, setProducts] = useState<any[]>([]);
let filteredProducts = [...products];
const productNames = [...new Set(
  products.map((product:any) => product.name)
)];
if (maxPrice) {
  filteredProducts = filteredProducts.filter(
    (product:any) => product.price <= Number(maxPrice)
  );
}

if (sort === "low") {
  filteredProducts.sort((a:any, b:any) => a.price - b.price);
}

if (sort === "high") {
  filteredProducts.sort((a:any, b:any) => b.price - a.price);
};
if (selectedProduct) {
  filteredProducts = filteredProducts.filter(
    (product:any) => product.name === selectedProduct
  );
};
filteredProducts = filteredProducts.filter((product:any) =>
  product.name.toLowerCase().includes(search.toLowerCase())
);

 const fetchProducts = async () => {
  try {
    const response = await axios.get(
      "http://localhost:5000/api/search",
      {
        params: {
          category
        }
      }
    );

    setProducts(response.data);
  } catch (error) {
    console.log(error);
  }
};
useEffect(()=>{fetchProducts()},[category])
    return(
      
        <div>
          <>


  {/* page content */}
</>

 <div className="bg-gray-100 min-h-screen p-6">

  <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">

    {/* Sidebar */}
<div className="col-span-3 bg-white p-5 rounded shadow-md">

  <h2 className="text-xl font-bold mb-6">
    Filters
  </h2>

  {/* Product search */}
  {/* <div className="mb-6">
    <h3 className="font-semibold mb-2">
      Product Name
    </h3>

    <input
      type="text"
      placeholder="Search product..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border p-2 rounded"
    />
  </div> */}
  {/* Product Name */}

  <div className="mb-6">
    <h3 className="font-semibold mb-2">
  Product
</h3>

<select
  value={selectedProduct}
  onChange={(e) => setSelectedProduct(e.target.value)}
  className="border p-2 w-full"
>
  <option value="">All Products</option>

  {productNames.map((name:any) => (
    <option key={name} value={name}>
      {name}
    </option>
  ))}
</select>
  </div>

  {/* Price */}
  <div className="mb-6">
<h3 className="font-bold mb-3">
  Price Range
</h3>

<div className="flex flex-col gap-2 mb-4">

  <button
    className="text-left hover:text-orange-500"
    onClick={() => {
      setMinPrice("");
      setMaxPrice("500");
    }}
  >
    Under $500
  </button>

  <button
    className="text-left hover:text-orange-500"
    onClick={() => {
      setMinPrice("500");
      setMaxPrice("2000");
    }}
  >
    $500 - $2000
  </button>

  <button
    className="text-left hover:text-orange-500"
    onClick={() => {
      setMinPrice("3000");
      setMaxPrice("5500");
    }}
  >
    $3000 - $5500
  </button>

  <button
    className="text-left hover:text-orange-500"
    onClick={() => {
      setMinPrice("1000");
      setMaxPrice("");
    }}
  >
    Over $1000
  </button>

</div>
    <input
      type="number"
      placeholder="Min Price"
      value={minPrice}
      onChange={(e) => setMinPrice(e.target.value)}
      className="w-full border p-2 rounded mb-2"
    />

    <input
      type="number"
      placeholder="Max Price"
      value={maxPrice}
      onChange={(e) => setMaxPrice(e.target.value)}
      className="w-full border p-2 rounded"
    />
  </div>

  {/* Sort */}
  <div>
    <h3 className="font-semibold mb-2">
      Sort By
    </h3>

    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="w-full border p-2 rounded"
    >
      <option value="default">Default</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
    </select>
  </div>

</div>

    {/* Product Grid */}
    <div className="col-span-9">
{filteredProducts.length === 0 ? (
  <div className="bg-white rounded-lg shadow-md p-10 text-center">
    <div className="text-6xl mb-4">
  🔍
</div>
    <h2 className="text-3xl font-bold text-gray-700 mb-4">
      No Products Found
    </h2>
    <p className="text-gray-500 mb-6">
      Try changing your filters or price range.
    </p>

    <button
      onClick={() => {
        setMinPrice("");
        setMaxPrice("");
        setSort("default");
      }}
      className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded-full"
    >
      Clear Filters
    </button>

  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {filteredProducts.map((product:any) => (
      // product card
       <div key={product._id}
     className="bg-white p-4 shadow-md hover:shadow-lg transition cursor-pointer">
 <div className="h-56 flex items-center justify-center">
  <img
    src={product.image}
    alt={product.name}
    className="max-h-full max-w-full object-contain"
  />
</div>
      <h2 onClick={() => navigate(`/product/${product._id}`)} 
        className="font-medium text-lg mb-2">{product.name}</h2>
      <p className="text-red-600 text-xl mb-2">{product.price}</p>
        <button className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-full"
        onClick={() => navigate(`/product/${product._id}`)}>
    View Product
  </button>
    </div>
    ))}
  </div>
)}
     

    </div>

  </div>

</div>
</div>
    )
};
export default CategoryPage;
