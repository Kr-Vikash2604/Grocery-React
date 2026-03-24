import React from "react";
import { FaHeart, FaPlus } from "react-icons/fa";
import Button from "../Button/Button";

const Cards = ({ image, name, price }) => {
  return (
    <div className="bg-gray-100 p-5 rounded-lg shadow-md">
      {/* card icons */}
      <div className="flex justify-between ">
        <span className="text-3xl text-gray-300">
          <FaHeart />
        </span>
        <button className="bg-gradient-to-b from-green-400 to-green-600 text-white text-2xl pd-2 py-2 rounded-lg">
          <FaPlus />
        </button>
      </div>

      {/* card image */}
      <div className="w-full h-50 justify-center flex items-center">
        <img src={image} alt={name} className="w-full h-full object-contain" />
      </div>

      {/* card content */}
      <div className="text-center">
        <h3 className="text-2xl font-semibold mt-1">{name}</h3>
        <p className="text-xl font-bold mt-1 mb-1">${price.toFixed(2)}</p>
        <Button content="Add to Cart" className="mt-1" />
      </div>
    </div>
  );
};

export default Cards;
