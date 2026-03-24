import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from "../ProductList/ProductList";
import Cards from "../Cards/Cards";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActivetab] = useState("All");

  let filtredItems =
    activeTab === "All"
      ? ProductList
      : ProductList.filter((product) => product.category === activeTab);

  const renderCards = filtredItems.slice(0, 8).map((product) => {
    return (
      <Cards image={product.image} name={product.name} price={product.price} />
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-10">
        <Heading highlight="Our" heading="Products" />
        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category) => {
            return (
              <button
                key={category}
                className={` px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === category ? "bg-green-500 text-white" : "bg-gray-100"} `}
                onClick={() => setActivetab(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
        {/* product listing */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 mt-15">
          {renderCards}
        </div>

        <div className="mt-10 mx-auto w-fit">
          <a
            href="/allproducts"
            className="bg-green-500 text-white px-6 py-3 rounded-lg mt-6 hover:scale-105 hover:bg-green-600 transition duration-300 cursor-pointer hover:shadow-lg"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
