import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const UpcomingMovies = () => {
  const movies = [
    {
      id: 1,
      image: "/Card1.png",
      title: "Побег из Претории",
      releaseDate: "16 апр 2020 в России",
    },
    {
      id: 2,
      image: "/Card4.2.png",
      title: "Прощай",
      releaseDate: "16 мар 2020 в России",
    },
    {
      id: 3,
      image: "/Card4.3.png",
      title: "Дружить по-русски!",
      releaseDate: "21 мар 2020 в России",
    },
    {
      id: 4,
      image: "/Card4.4.png",
      title: "Приди ко мне",
      releaseDate: "21 мар 2020 в России",
    },
  ];

  return (
    <div className="px-10 py-12">
      <div className="container mx-auto px-4">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white text-4xl font-bold">Ожидаемые новинки</h2>


          <div className="flex items-center space-x-4">
            <button className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
              <FaArrowLeft className="text-white" />
            </button>

            <span className="text-white text-sm">2/5</span>

            <button className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
              <FaArrowRight className="text-white" />
            </button>
          </div>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="relative group cursor-pointer">

              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-118 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>


              <div className="mt-3">
                <h3 className="text-white text-lg font-semibold mb-1">
                  {movie.title}
                </h3>
                <p className="text-gray-400 text-sm">{movie.releaseDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingMovies;
