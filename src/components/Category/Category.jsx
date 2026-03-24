import React from "react";
import Heading from "../Heading/Heading";
import FruitsCat from "../../assets/fruits-and-veggies.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import { Link } from "react-router-dom";

const Category = () => {
  const renderCards = category.map((card) => {
    return (
      // Card
      <div className="flex-1 basis-[300px]" key={card.id}>
        {/* card image */}
        <div className="w-full min-h-[30vh] relative -mb-10">
          <img
            src={card.image}
            className="absolute bottom-0"
            alt={card.title}
          ></img>
        </div>

        {/* card content */}
        <div className="bg-gray-100 p-5 rounded-lg mt-5 flex flex-col gap-y-3">
          <h3 className="text-zinc-800 text-xl font-bold">{card.title}</h3>
          <p className="text-gray-600 mt-3 mb-4">{card.description}</p>
          {/* <Button content="See All" /> */}
          <a
            href={card.path}
            className="bg-green-500 text-white px-6 py-3 rounded-lg mt-6 hover:scale-105 hover:bg-green-600 transition duration-300 cursor-pointer hover:shadow-lg"
          >
            See All
          </a>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="shop" heading="by Category" />

        {/* category cards */}
        <div className="flex flex-wrap gap-10 md:mt-10 mt-5 ">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "fruits & Veggies",
    description:
      "Discover farm-fresh fruits and vegetables delivered straight to your doorstep.",
    image: FruitsCat,
    path: "/fruits",
  },

  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Discover fresh dairy and egg products delivered straight to your doorstep.",
    image: DairyCat,
    path: "dairy",
  },

  {
    id: 3,
    title: "Meat & Seafood",
    description:
      "Discover the freshest meat and seafood delivered straight to your doorstep.",
    image: SeaFoodCat,
    path: "/seafood",
  },
];
