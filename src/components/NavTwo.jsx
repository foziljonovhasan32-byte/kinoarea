import React from "react";

const NavTwo = () => {
  return (
    <div className="text-white py-4 px-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">

          <h2 className="text-6xl font-bold whitespace-nowrap">
            Сейчас в кино
          </h2>

  
          <div className="w-12 h-0.5 bg-gray-500"></div>

          <div className="flex items-center space-x-6 overflow-x-auto">
            <a
              href="#"
              className="text-white hover:text-blue-400 transition whitespace-nowrap font-medium"
            >
              Все
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Боевики
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Приключения
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Комедии
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Фантастика
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Триллеры
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition whitespace-nowrap"
            >
              Драмы
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavTwo;
