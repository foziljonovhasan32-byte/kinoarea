import React from "react";

const PopularActors = () => {
  const tabs = [
    { label: "За год", active: false },
    { label: "За месяц", active: false },
    { label: "За неделю", active: true },
  ];

  const mainActors = [
    {
      id: 1,
      name: "Квентин Тарантино",
      nameEn: "Quentin Tarantino",
      age: "57 лет",
      rank: "1-е место",
      image: "/Card2.1.png",
    },
    {
      id: 2,
      name: "Джейсон Стэйтем",
      nameEn: "Jason Statham",
      age: "52 года",
      rank: "2-е место",
      image: "/Card2.2.png",
    },
  ];

  const sideActors = [
    {
      id: 3,
      name: "Тинто Брасс",
      age: "87 лет",
      rank: "3-е место",
    },
    {
      id: 4,
      name: "Джеки Чан",
      age: "66 лет",
      rank: "4-е место",
    },
    {
      id: 5,
      name: "Том Харди",
      age: "42 года",
      rank: "5-е место",
    },
    {
      id: 6,
      name: "Акшай Кумар",
      age: "53 года",
      rank: "6-е место",
    },
  ];

  return (
    <div className="px-10 py-12">
      <div className="container mx-auto px-4">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white text-4xl font-bold">Популярные персоны</h2>


          <div className="flex items-center space-x-6">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`text-sm transition ${
                  tab.active
                    ? "text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {mainActors.map((actor) => (
              <div
                key={actor.id}
                className="relative rounded-lg overflow-hidden group cursor-pointer"
              >
                <img
                  src={actor.image}
                  alt={actor.name}
                  className="w-full h-100 object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm font-bold">
                  {actor.rank}
                </div>

                <div className="absolute bottom-0 left-0 right-0 from-black via-black to-transparent p-6">
                  <h3 className="text-white text-2xl font-bold mb-1">
                    {actor.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{actor.nameEn}</p>
                  <p className="text-gray-300 text-sm">{actor.age}</p>
                </div>
              </div>
            ))}
          </div>


          <div>
            {sideActors.map((actor) => (
              <div
                key={actor.id}
                className="bg-[#1B2133] p-4 hover:bg-[#3d5268] transition cursor-pointer"
              >
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-white text-lg font-semibold">
                    {actor.name}
                  </h4>
                  <span className="text-yellow-500 text-sm font-bold">
                    {actor.rank}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{actor.age}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularActors;
