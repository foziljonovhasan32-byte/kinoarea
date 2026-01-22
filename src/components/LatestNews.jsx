import React from "react";
import { FaArrowRight, FaEye, FaComment } from "react-icons/fa";

const LatestNews = () => {
  const sideNews = [
    {
      id: 1,
      date: "15 Авг 2020",
      title: "Как изменился Бондиана с последнего анонса",
      image: "/Card3.2.png",
    },
    {
      id: 2,
      date: "15 Авг 2020",
      title: "От этой новости вы будете шокированы до завтра",
      image: "/Card3.3.png",
      hasButton: true,
    },
    {
      id: 3,
      date: "15 Авг 2020",
      title: "Вот это, конечно, да!",
      image: "/Card3.4.png",
    },
  ];

  return (
    <div className="px-10 py-12">
      <div className="container mx-auto px-4">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white text-4xl font-bold">Последние новости</h2>

          <a
            href="#"
            className="text-white flex items-center space-x-2
            hover:text-blue-400 transition"
          >
            <span>Все новости</span>
            <FaArrowRight />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2">
            <div className="relative rounded-lg overflow-hidden group cursor-pointer h-full">
              <img
                src="/Card3.1.png"
                alt="Не время умирать"
                className="w-full h-full min-h-125 object-cover transition-transform duration-300 group-hover:scale-105"
              />


              <div className="absolute top-4 left-4 flex items-center space-x-4 text-white text-sm">
                <span>15 Авг 2020</span>
                <div className="flex items-center space-x-1">
                  <FaEye />
                  <span>242</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FaComment />
                  <span>16</span>
                </div>
              </div>


              <div className="absolute bottom-0 left-0 right-0 from-black via-black/90 to-transparent p-8">
                <h3 className="text-white text-3xl font-bold mb-4">
                  Не время умирать. Перенос релиза фильма
                </h3>
                <p className="text-gray-300 text-base leading-relaxed">
                  Но действия предельнейшей оппозиции в равной степени
                  предоставлены сами себе. В рамках спецификации современных
                  стандартов, стремящееся вытеснить традиционное производство,
                  нанотехнологии указаны как претенденты на роль ключевых
                  факторов.
                </p>
              </div>
            </div>
          </div>


          <div className="space-y-6">
            {sideNews.map((news) => (
              <div
                key={news.id}
                className="relative rounded-lg overflow-hidden group cursor-pointer h-50"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

          
                <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">
                  {news.date}
                </div>

          
                <div className="absolute bottom-0 left-0 right-0 from-black via-black/80 to-transparent p-4">
                  <h4 className="text-white text-base font-semibold leading-tight">
                    {news.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestNews;
