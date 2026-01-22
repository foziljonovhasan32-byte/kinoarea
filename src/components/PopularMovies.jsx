import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import MovieCard from "./MovieCard";

const PopularMovies = () => {
  const years = [
    { label: "Все время", active: false },
    { label: "2020", active: false },
    { label: "2019", active: true },
    { label: "2018", active: false },
    { label: "2017", active: false },
    { label: "2016", active: false },
    { label: "2015", active: false },
  ];

  const movies = [
    {
      id: 1,
      image: "/Card1.1.png",
      rating: "8.60",
      title: "Джокер",
      genres: "Триллер, драма, криминал",
    },
    {
      id: 2,
      image: "/Card1.2.png",
      rating: "7.80",
      title: "История игрушек 4",
      genres: "Мультфильм, фэнтези, комедия, приключения",
    },
    {
      id: 3,
      image: "/Card1.3.png",
      rating: "7.70",
      title: "Однажды в... Голливуде",
      genres: "Драма, комедия",
    },
    {
      id: 4,
      image: "/Card1.4.png",
      rating: "7.30",
      title: "Солнцестояние",
      genres: "Ужасы, триллер, драма",
    },
  ];

  return (
    <div className="px-10 py-12">
      <div className="container mx-auto px-4">

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-6">
            <h2 className="text-white text-3xl font-bold">Популярные фильмы</h2>
            <div className="w-12 h-0.5 bg-gray-500"></div>
          </div>


          <div className="flex items-center space-x-4">
            {years.map((year, index) => (
              <button
                key={index}
                className={`text-sm transition ${
                  year.active
                    ? "text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {year.label}
              </button>
            ))}
          </div>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              image={movie.image}
              rating={movie.rating}
              title={movie.title}
              genres={movie.genres}
              year={null}
              showButton={false}
            />
          ))}
        </div>

        <div className="flex items-center justify-center space-x-4">
          <button className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
            <FaArrowLeft className="text-white" />
          </button>

          <span className="text-white text-sm">4 / 15</span>

          <button className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
            <FaArrowRight className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularMovies;
