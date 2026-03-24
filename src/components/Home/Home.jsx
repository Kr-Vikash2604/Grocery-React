import React from "react";
// import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";
import Category from "../Category/Category";
import Products from "../Products/Products";
import Discount from "../Discount/Discount";
// import Footer from "../Footer/Footer";

const Home = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <Hero />
      <Category />
      <Products />
      <Discount />
      {/* <Footer /> */}
    </div>
  );
};

export default Home;
