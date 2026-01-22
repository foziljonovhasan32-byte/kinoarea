import React from "react";
import MovieCard from "./MovieCard";

const MoviesSection = () => {
  return (
    <div className="py-8 px-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <MovieCard
            image="\Card1.png"
            rating="4.70"
            title="Побег из Претории"
            year="2020-2022"
            genres={null}
            showButton={false}
          />

          <MovieCard
            image="/Card8.png"
            rating="8.60"
            title="Джокер"
            year={null}
            genres="Драмы, триллеры"
            showButton={true}
          />

          <MovieCard
            image="/Card2.png"
            rating="4.70"
            title="Звёздные войны: Скайуокер. Восход"
            year={null}
            genres="Фантастика, фэнтези, Боевик, Для всей семьи"
            showButton={false}
          />

          <MovieCard
            image="/Card3.png"
            rating="8.60"
            title="Джентльмены"
            year={null}
            genres="Боевик, комедия, криминал"
            showButton={false}
          />

          <MovieCard
            image="/Card4.png"
            rating="7.90"
            title="Ford против Ferrari"
            year={null}
            genres="Биография, спорт, драма"
            showButton={false}
          />

          <MovieCard
            image="/Card5.png"
            rating="5.20"
            title="3022"
            year={null}
            genres="Фантастика, триллер"
            showButton={false}
          />

          <MovieCard
            image="/Card6.png"
            rating="6.90"
            title="Хищные птицы"
            year={null}
            genres="Боевик, криминал, комедия"
            showButton={false}
          />

          <MovieCard
            image="/Card7.png"
            rating="6.90"
            title="Плохие парни навсегда"
            year={null}
            genres="Боевик, комедия, криминал"
            showButton={false}
          />
        </div>
      </div>
    </div>
  );
};

export default MoviesSection;