import React from "react";
import { FaSearch, FaFacebookF, FaTwitter } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdInfo } from "react-icons/md";
import { AiFillStar } from "react-icons/ai";

const Navbar = () => {
  return (
    <nav className="text-white px-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center space-x-2">
            <img className="w-40" src={"Logo.png"} alt="" />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-blue-400 transition">
              Афиша
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Медиа
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Фильмы
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Актёры
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Новости
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Подборки
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Категории
            </a>
          </div>


          <div className="flex items-center space-x-4">
            <button className="bg-white p-2 hover:bg-gray-700 rounded-lg transition">
              <FaSearch className="w-5 h-5 text-blue-600" />
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition font-medium">
              Войти
            </button>
          </div>
        </div>


        <div className="flex items-center gap-3 pb-3">
          <button className="text-gray-400 hover:text-white transition">
            <MdInfo className="w-5 h-5 text-sm" />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <IoLogoWhatsapp className="w-5 h-5 text-sm" />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <FaFacebookF className="w-5 h-5 text-sm" />
          </button>
          <button className="text-gray-400 hover:text-white transition">
            <FaTwitter className="w-5 h-5 text-sm" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
