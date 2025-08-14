import axios from "axios";
import React, { useEffect, useState } from "react";

export default function ProductApi() {
  let [product, setProduct] = useState([]);
  let [categories, setCategories] = useState([]);

  // Get all products
  let getProduct = () => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => res.data)
      .then((finalRes) => {
        setProduct(finalRes.products);
      });
  };

  // Get all categories
  let getCategory = async () => {
    let apiData = await axios.get(
      `https://wscubetech.co/ecommerce-api/categories.php`
    );
    let finalRes = await apiData.data;
    setCategories(finalRes.data);
  };

  // Fetch products by category
  let getProductsByCategory = (categoryName) => {
    axios
      .get(`https://dummyjson.com/products/category/${categoryName}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setProduct(finalRes.products);
      });
  };

  useEffect(() => {
    getProduct();
    getCategory();
  }, []);

  return (
    <div className="grid grid-cols-[20%_auto] gap-5">
      {/* Categories */}
      <div>
        {categories.map((items, index) => {
          return (
            <div
              className="shadow-lg m-3 border-1 rounded-1 cursor-pointer hover:bg-gray-100"
              key={index}
              onClick={() => getProductsByCategory(items.name)} // Click handler added
            >
              <h1 className="font-bold p-3">{items.name}</h1>
            </div>
          );
        })}
      </div>

      {/* Products */}
      <div className="max-w-[1320px] mx-auto grid grid-cols-4">
        {product.map((items, index) => {
          return (
            <div className="shadow-lg m-3 border-1 rounded-1" key={index}>
              <img src={items.thumbnail} alt={items.title} />
              <h1 className="font-bold p-3">{items.title}</h1>
              <h3 className="p-3">{items.description}</h3>
              <div className="flex justify-between p-3">
                <h3>Rating: {items.rating}</h3>
                <button className="py-2 px-5 border-1 bg-green-800 rounded-lg ms-3 text-white">
                  Add
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
