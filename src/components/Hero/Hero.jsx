import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section>
      <div className=" min-h-screen max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col items-center gap-x-20 h-[86vh] md:pt-30 pt-35 ">
        {/* Hero content */}
        <div className="flex-1">
          <span className="bg-green-100  text-green-500  text-sm tracking-wider px-3 py-1 rounded-full">
            Export Best Quality...
          </span>
          <h1 className="md:text-6xl text-4xl font-bold mt-4">
            Fresh <span className="text-green-500">Groceries</span> Delivered to
            Your Doorstep
          </h1>
          <p className="text-gray-600 mt-4">
            Experience the convenience of online grocery shopping with us. We
            offer a wide selection of fresh produce like fruits, vegetables,
            meat, seafood and dairy products. all delivered right to your
            doorstep.
          </p>
          <Button content="Shop Now" />
        </div>

        <div className="flex-1">
          <img src={Grocery} alt="grocery" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
