import React, { useState } from "react";
import { IoMdHeart } from "react-icons/io";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { TbMenu2 } from "react-icons/tb";

const Navbar = () => {
  // hamburger onclick
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <header className="bg-white fixed top-0 right-0 left-0 shadow-md z-50">
      <nav className="max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[10vh] flex justify-between items-center">
        {/* logo */}
        <a href="#" className="text-3xl font-bold">
          Gr<span className="text-green-500">O</span>cery
        </a>

        {/* Desktop menu */}
        <ul className="md:flex items-center gap-x-15 hidden">
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-green-600 hover:text-zinc-800"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              Contact Us
            </a>
          </li>
        </ul>
        {/* Nav action */}
        <div className="flex items-center gap-x-5">
          {/* Input field */}
          <div className="md:flex p-1 border-2 border-green-500 rounded-full hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              className="flex-1 h=[5vh] px-3 outline-none"
            />
            <button>
              <CiSearch />
            </button>
          </div>
          <a herf="#" className="text-zink-800 hover:text-green-600 text-2xl">
            <IoMdHeart />
          </a>

          <a herf="#" className="text-zink-800 hover:text-green-600 text-2xl">
            <RiShoppingBag4Fill />
          </a>

          {/* Hamburger */}
          <a
            href="#"
            className="text-zink-800 hover:text-green-600 text-2xl md:hidden "
            onClick={toggleMenu}
          >
            <TbMenu2 />
          </a>
        </div>
        {/* mobile menu */}
        <ul
          className={`flex flex-col gap-y-13 bg-green-500/15 backdrop-blur-xl shadow-lg rounded-lg p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? "left-1/2" : ""} `}
        >
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-green-600 hover:text-zinc-800"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              Pr0ducts
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-green-600"
            >
              Contact Us
            </a>
          </li>
          <li className="flex p-1 border-2 border-green-500 rounded-full md:hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Search..."
              className="flex-1 h=[5vh] px-3 outline-none"
            />
            <button>
              <CiSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
