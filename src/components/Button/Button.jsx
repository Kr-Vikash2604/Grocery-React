import React from "react";

const Button = (props) => {
  return (
    <button className="bg-green-500 text-white px-6 py-3 rounded-lg mt-6 hover:scale-105 hover:bg-green-600 transition duration-300 cursor-pointer hover:shadow-lg">
      {props.content}
    </button>
  );
};

export default Button;
