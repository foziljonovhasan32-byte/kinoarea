import React from "react";

const MovieCard = ({ image, rating, title, year, genres, showButton }) => {
  return (
    <div className="relative group cursor-pointer">

      <div className="relative overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-100 object-cover transition-transform duration-300 group-hover:scale-105"
        />


        <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold">
          {rating}
        </div>
      </div>


      <div className="mt-3">
        <h3 className="text-white text-lg font-semibold mb-1">{title}</h3>
        <div className="flex items-center space-x-2 text-gray-400 text-sm">
          {year && <span>{year}</span>}
          {year && genres && <span>•</span>}
          {genres && <span>{genres}</span>}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
