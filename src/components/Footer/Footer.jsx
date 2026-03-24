import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 mt-10">
      <div className="flex flex-wrap gap-y-10 max-w-[1400px] mx-auto px-10">
        <div className="flex-1 basis-[300px]">
          <a href="#" className="text-3xl  font-bold">
            Gr<span className="text-green-500">O</span>cery
          </a>
          <p className="text-gray-600 mt-4 max-w-[300px]">
            Making grocery shopping simple, fast, and reliable. Enjoy fresh
            products, great deals, and convenient delivery every day.
          </p>
          <p className="text-gray-600 mt-5">
            &copy; {new Date().getFullYear()} Grocery. All rights reserved.
          </p>
        </div>
        <ul className="flex-1 ">
          <li>
            <h5 className="text-gray-800 text-2xl font-bold">Company</h5>
          </li>
          <li className="mt-3">
            <a href="#" className="text-gray-800 hover:text-green-500">
              About
            </a>
          </li>
          <li className="mt-3">
            <a href="#" className="text-gray-800 hover:text-green-500">
              FAQ's
            </a>
          </li>
        </ul>

        <ul className="flex-1 ">
          <li>
            <h5 className="text-gray-800 text-2xl font-bold">Support</h5>
          </li>
          <li className="mt-3">
            <a href="#" className="text-gray-800 hover:text-green-500">
              Support Center
            </a>
          </li>
          <li className="mt-3">
            <a href="#" className="text-gray-800 hover:text-green-500">
              Feedback
            </a>
          </li>
          <li className="mt-3">
            <a href="#" className="text-gray-800 hover:text-green-500">
              Contact Us
            </a>
          </li>
        </ul>

        <div className="flex-1">
          <h5 className="text-gray-800 text-2xl font-bold">Stay Connected</h5>
          <p className="mt-6 text-gray-600">
            question or feedback?
            <br />
            we'd love to here from you.
          </p>
          <div className="flex bg-white p-1 rounded-lg mt-6 ">
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="off"
              placeholder="Email Address"
              className="h-[6vh] pl-4 flex-1 focus:outline-none"
            ></input>
            <button className="bg-green-500  cursor-pointer p-2 rounded-lg text-white text-2xl">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
