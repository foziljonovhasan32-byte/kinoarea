import React from 'react';

const BoxOffice = () => {
  const tabs = [
    { label: 'Россия', active: false },
    { label: 'Весь мир', active: true },
    { label: 'США и Канада', active: false }
  ];

  const movies = [
    {
      id: 1,
      rank: 1,
      title: 'Бладшот',
      revenue: '$13 млн',
      details: '$15.1 млн за 4 недели',
      image: 'Rectangle 13.png'
    },
    {
      id: 2,
      rank: 2,
      title: 'Вперёд',
      revenue: '$9 млн',
      details: '$24.4 млн за 4 недели',
      image: 'Rectangle 13 (2).png'
    },
    {
      id: 3,
      rank: 3,
      title: 'Человек-невидимка',
      revenue: '$5.2 млн',
      details: '$58.3 млн за 3 недели',
      image: 'Rectangle 13 (1).png'
    },
    {
      id: 4,
      rank: 4,
      title: 'Соник в кино',
      revenue: '$12 млн',
      details: '$15.1 млн за 4 недели',
      image: 'Rectangle 13 (3).png'
    },
    {
      id: 5,
      rank: 5,
      title: 'Джентльмены',
      revenue: '$13 млн',
      details: '$78.7 млн за 11 недель',
      image: 'Rectangle 13 (4).png'
    }
  ];

  return (
    <div className="px-10 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-8">
            <h2 className="text-white text-5xl font-bold">Кассовые сборы</h2>
            <span className="text-gray-500 text-base">13 марта — 15 марта</span>
            <div className="w-16 h-px bg-gray-700"></div>
          </div>

          <div className="flex items-center gap-8">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`text-base transition ${
                  tab.active
                    ? 'text-white font-medium'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>


        <div className="grid grid-cols-5 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="group cursor-pointer flex justify-center items-center gap-2"
            >

              <div className="relative overflow-hidden rounded mb-3">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-23.75 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div>
                <h3 className="text-white text-sm font-medium mb-1">
                  {movie.rank}. {movie.title}
                </h3>
                <p className="text-green-500 text-sm font-medium mb-0.5">
                  {movie.revenue}
                </p>
                <p className="text-gray-500 text-xs">{movie.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BoxOffice;