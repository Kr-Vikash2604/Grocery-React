import React from "react";

const Heading = (props) => {
  return (
    <div className="w-fit mx-auto">
      <h2 className="md:text-4xl text-2xl font-bold">
        <span className="text-green-500">{props.highlight}</span>{" "}
        {props.heading}
      </h2>
      <div className="w-33 h-1 bg-green-500 md:mt-3 mt-2 ml-auto"></div>
    </div>
  );
};

export default Heading;
