import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: "url('Bg.png')" }}
        className="bg-cover bg-center "
      >
        <div className="bg-[#1E2538]/90 h-full">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default App;
