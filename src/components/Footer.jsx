import React, { useState } from "react";
import {
  FaVk,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && agreed) {
      console.log("Email submitted:", email);
    }
  };

  const footerLinks = [
    { label: "Афиша", href: "#" },
    { label: "Новости", href: "#" },
    { label: "Персоны", href: "#" },
    { label: "Рейтинги", href: "#" },
    { label: "Рецензии", href: "#" },
    { label: "Каталог фильмов", href: "#" },
  ];

  const socialLinks = [
    { icon: FaVk, href: "#", label: "VK" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaFacebookF, href: "#", label: "Facebook" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaYoutube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="px-10 pt-16 pb-8">
      <div className="container mx-auto px-4">

        <div className="relative mb-12">

          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{
              backgroundImage: "url(/FooterBg.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >

          </div>


          <div className="relative z-10 py-12 px-8 text-center">

            <div className="flex items-center justify-center space-x-2 mb-6">
              <img className="w-34" src={"Logo.png"} alt="" />
            </div>


            <h2 className="text-white text-4xl font-bold mb-4">
              Подпишитесь на E-mail рассылку
            </h2>


            <p className="text-white text-base mb-8 max-w-2xl mx-auto leading-relaxed">
              Если хотите быть в курсе последних новостей и новинок кино -
              заполните форму ниже и оформите бесплатную E-mail рассылку!
            </p>


            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Введите свой E-mail адрес"
                  className="flex-1 px-6 py-4 bg-white rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg transition duration-300"
                >
                  Подписаться
                </button>
              </div>


              <div className="flex items-center justify-center space-x-2">
                <input
                  type="checkbox"
                  id="privacy"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-4 h-4 accent-yellow-400 cursor-pointer"
                  required
                />
                <label
                  htmlFor="privacy"
                  className="text-white text-sm cursor-pointer"
                >
                  Соглашаюсь на условия{" "}
                  <a
                    href="#"
                    className="text-yellow-400 hover:text-yellow-300 underline"
                  >
                    политики конфиденциальности
                  </a>
                </label>
              </div>
            </form>
          </div>
        </div>


        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition duration-300 group"
            >
              <social.icon className="text-gray-400 group-hover:text-white transition" />
            </a>
          ))}
        </div>

 
        <div className="flex flex-wrap justify-center items-center gap-6 mb-6">
          {footerLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-gray-400 hover:text-white transition duration-300 text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>


        <div className="text-center text-gray-500 text-sm mb-2">
          2020 © Kinoarea. Все права защищены
        </div>


        <div className="text-center">
          <a
            href="#"
            className="text-gray-500 hover:text-gray-400 text-sm underline transition"
          >
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
