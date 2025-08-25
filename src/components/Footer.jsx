import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import amanlogo from "../assets/amanlogo.png";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-6">
          <div className="flex justify-center items-center gap-2">
            <img src={amanlogo} alt="Aman Khan's Logo" className="w-8 h-8 md:w-12 md:h-12" />
            <span className="text-lg md:text-xl font-bold">AMAN KHAN</span>
          </div>
          <div className="flex space-x-4 md:space-x-6 text-2xl md:text-3xl">
            <a
              href="https://www.linkedin.com/in/aman-khan-2467312b0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-purple-500 hover:scale-110 transition-transform duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/aman-khan0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-purple-500 hover:scale-110 transition-transform duration-300"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:amankhan.it2004@gmail.com"
              className="text-white hover:text-purple-500 hover:scale-110 transition-transform duration-300"
            >
              <SiGmail />
            </a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} AMAN KHAN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;