import React from "react";
import NavTwo from "../components/NavTwo";
import MoviesSection from "../components/MoviesSection";
import TrailersSection from "../components/TrailersSection";
import PopularMovies from "../components/PopularMovies";
import PopularActors from "../components/PopularActors";
import LatestNews from "../components/LatestNews";
import UpcomingMovies from "../components/UpcomingMovies";
import BoxOffice from "../components/BoxOffice";

const Home = () => {
  return (
    <div className="bg-[#1E2538]/90 h-full">
      <NavTwo />

      <MoviesSection />

      <TrailersSection />

      <PopularMovies />

      <PopularActors />

      <LatestNews />

      <UpcomingMovies />

      <BoxOffice />
    </div>
  );
};

export default Home;
