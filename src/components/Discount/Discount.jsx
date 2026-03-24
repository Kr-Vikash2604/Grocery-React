import React from "react";
import Button from "../Button/Button";
import FreshFruits from "../../assets/fresh-fruits.png";

const Discount = () => {
  return (
    <section
      className="bg-gray-100"
      style={{
        backgroundImage: `url(${FreshFruits})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className=" flex md:flex-row flex-col  max-w-[1400px] mx-auto px-10 py-10">
        <span className="md:text-9xl text-5xl font-bold text-green-500 transform md:-rotate-90 md:self-center">
          20%
        </span>
        <div className="max-w-[600px]">
          <h3 className="md:text-7xl text-4xl text-gray-800 font-bold">
            First order discount
          </h3>
          <p className="text-gray-600 my-6">
            Enjoy an exclusive first order discount on our grocery website!
          </p>
          <Button content="Get A Discount" />
        </div>
      </div>
    </section>
  );
};

export default Discount;
