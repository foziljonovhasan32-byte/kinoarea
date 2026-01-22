import React from 'react';
import { FaPlay, FaThumbsUp, FaThumbsDown, FaArrowRight } from 'react-icons/fa';
import { BsFillShareFill } from 'react-icons/bs';

const TrailersSection = () => {
  const trailers = [
    { id: 1, title: 'Мулан', image: '/Card9.png' },
    { id: 2, title: 'Форсаж 9', image: '/image 3.png' },
    { id: 3, title: 'Чёрная Вдова', image: '/Card11.png' },
    { id: 4, title: 'Тихое место 2', image: '/Card12.png' }
  ];

  return (
    <div className="px-10 py-12">
      <div className="container mx-auto px-4">

        <div className="flex justify-center mb-8">
          <button className="border border-white text-white px-6 py-2 rounded hover:bg-white hover:text-[#2C3E50] transition">
            Все новинки
          </button>
        </div>


        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-3xl font-bold">Новые трейлеры</h2>
          <a href="#" className="text-white flex items-center space-x-2 hover:text-blue-400 transition">
            <span>Все трейлеры</span>
            <FaArrowRight />
          </a>
        </div>


        <div className="mb-6">
          <div className="relative rounded-lg overflow-hidden group cursor-pointer">
            <img 
              src="/image 3.png" 
              alt="Форсаж 9"
              className="w-full h-125 object-cover"
            />
            

            <div className="absolute inset-0 flex items-center justify-center bg-opacity-30 group-hover:bg-opacity-40 transition">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 transition">
                <FaPlay className="text-[#2C3E50] text-2xl ml-1" />
              </div>
            </div>


            <div className="absolute bottom-0 left-0 right-0 from-black to-transparent p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h3 className="text-white text-2xl font-bold">Форсаж 9</h3>
                  
  
                  <div className="flex items-center space-x-3">
                    <button className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition">
                      <BsFillShareFill className="text-white text-sm" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition">
                      <span className="text-white text-xs">📧</span>
                    </button>
                    <button className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition">
                      <span className="text-white text-xs">🔗</span>
                    </button>
                    <button className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition">
                      <span className="text-white text-xs">⋯</span>
                    </button>
                  </div>
                </div>


                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button className="hover:text-blue-400 transition">
                      <FaThumbsUp className="text-white" />
                    </button>
                    <span className="text-white text-sm">1 740</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="hover:text-red-400 transition">
                      <FaThumbsDown className="text-white" />
                    </button>
                    <span className="text-white text-sm">420</span>
                  </div>
                </div>
              </div>


              <div className="mt-4 w-full bg-gray-600 h-1 rounded-full overflow-hidden">
                <div className="bg-red-600 h-full w-1/2"></div>
              </div>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trailers.map((trailer) => (
            <div key={trailer.id} className="relative rounded-lg overflow-hidden group cursor-pointer">
              <img 
                src={trailer.image} 
                alt={trailer.title}
                className="w-full h-50 object-cover"
              />
              

              <div className="absolute inset-0 flex items-center justify-center  bg-opacity-30 group-hover:bg-opacity-40 transition">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition">
                  <FaPlay className="text-[#2C3E50] ml-1" />
                </div>
              </div>


              <div className="absolute bottom-0 left-0 right-0 from-black to-transparent p-3">
                <h4 className="text-white font-semibold">{trailer.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrailersSection;