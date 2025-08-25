import React from "react";
import Tilt from "react-parallax-tilt";
import Lottie from "lottie-react";
import { BiCoffeeTogo } from "react-icons/bi";
import Coder from "./lottie/coder.json";
import Type from "./lottie/type.jsx";
import Avatar from "../assets/Avatar.png";

const Home = () => {
  return (
    // Use responsive padding instead of a fixed margin-bottom
    <div className="h-auto pb-24">
      <section className="w-full mt-10 md:mt-20">
        {/* Use a responsive container for consistent spacing */}
        <div className="container mx-auto px-4 md:px-8">
          {/* Main Hero Section: Grid layout for responsiveness */}
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-8">
            {/* Text content, aligned based on screen size */}
            <div className="text-white text-center sm:text-left mt-10 sm:mt-0">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:ml-8">
                Hi There!{" "}
                <span className="animate-wave inline-block origin-bottom-right">
                  👋🏻
                </span>
              </h1>
              <h1 className="text-3xl sm:ml-8 md:text-4xl lg:text-5xl font-bold mb-6">
                I'm <span className="text-purple-500"> AMAN KHAN </span>
              </h1>
              <div className="text-xl md:text-2xl text-gray-200 sm:ml-8">
                {/* Type.jsx component for text animation */}
                <Type />
              </div>
            </div>
            {/* Lottie animation with responsive sizing */}
            <div className="p-4 flex justify-center items-center ">
              <Tilt>
                <Lottie
                  className="illustration w-full max-w-sm md:max-w-md h-auto"
                  animationData={Coder}
                  loop={true}
                />
              </Tilt>
            </div>
          </div>

          {/* About Me Section */}
          <div className="mt-5 md:mt-40">
            {/* Use h2 for a secondary heading for better semantics */}
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">
              LET ME <span className="text-purple-500">INTRODUCE</span> MYSELF
            </h2>
            {/* Flex container with responsive layout (column on mobile, row on desktop) */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Text content, flex-1 allows it to grow */}
              <div className="text-white flex-1 md:order-1 backdrop-blur-sm bg-white/5 rounded-lg p-6 shadow-xl border border-purple-500/20">
                <ul className="text-lg lg:text-3xl sm:text-xl leading-relaxed space-y-4 list-none">
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2 mt-1">•</span>
                    <span>
                      I build interactive web apps that make you fall in love
                      with the experience—not me, lol.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2 mt-1">•</span>
                    <span>
                      I want to do work that challenges me as a developer and
                      work that I can be proud of.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2 mt-1">•</span>
                    <span>
                      Currently learning and building projects on the
                      <span className="text-purple-500 font-semibold"> MERN </span>
                      stack.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2 mt-1">•</span>
                    <span>
                      I plan to learn
                      <span className="text-purple-500 font-semibold"> Next.js, Three.js </span>
                      and
                      <span className="text-purple-500 font-semibold"> Typescript </span>
                      in the near future.
                    </span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-purple-500 mr-2">•</span>
                    <span>
                      Also, I love
                      <span className="text-purple-500 font-semibold mx-2">coffee</span>
                      <BiCoffeeTogo
                        className="text-purple-400 inline-block transform rotate-12"
                        style={{ scale: "1.5" }}
                      />
                    </span>
                  </li>
                </ul>
              </div>
              {/* Avatar image with responsive sizing */}
              <div className="flex-shrink-0 mt-8 md:mt-0 flex flex-col items-center">
                <img
                  className="Avatar w-full max-w-sm rounded-2xl border-4 border-purple-500/30 shadow-lg shadow-purple-500/20"
                  src={Avatar}
                  alt="Avatar"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
