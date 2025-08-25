import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { TbHandFingerRight } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io";
import { TbFileTypeCss } from "react-icons/tb";
import { TiHtml5 } from "react-icons/ti";
import { FaBootstrap, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa"; // For Node.js
import { DiMongodb } from "react-icons/di"; // For MongoDB
import { VscVscode } from "react-icons/vsc";
import { IoLogoVercel } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import { SiSlack } from "react-icons/si";
import GitHubCalendar from "react-github-calendar";
const About = () => {
  const icons = {
    JavaScript: <IoLogoJavascript className="text-5xl" />,
    CSS: <TbFileTypeCss className="text-5xl" />,
    HTML: <TiHtml5 className="text-5xl" />,
    Bootstrap: <FaBootstrap className="text-5xl" />,
    React: <FaReact className="text-5xl" />,
    Tailwind: <RiTailwindCssFill className="text-5xl" />,
    Nodejs: <FaNodeJs className="text-5xl" />,
    MongoDb: <DiMongodb className="text-5xl" />,
  };

  const tools = {
    "VS code": <VscVscode className="text-5xl" />,
    Vercel: <IoLogoVercel className="text-5xl" />,
    Github: <FaGithub className="text-5xl" />,
    Slack: <SiSlack className="text-5xl" />,
  };

  const currentYear = new Date().getFullYear();

  const theme = {
    dark: ["#161b22", "#4c1d95", "#7c3aed", "#8b5cf6", "#a78bfa"],
  };

  return (
    <div>
      <section className="  lg:mt-20 md:mt-12 xl:mx-auto xl:w-[1240px] ">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-5">
            <div className="text-white">
              <h1 className="text-3xl  md:text-4xl lg:text-6xl font-bold mb-6">
                Get to <span className="text-purple-500">know</span> me!
              </h1>
              <div className="text-1xl md:text-2xl leading-relaxed space-y-4 lg:text-2xl">
                <p>
                  Hi, my name is{" "}
                  <span className="text-purple-500 font-semibold">
                    Aman Khan
                  </span>{" "}
                  and I am from{" "}
                  <span className="text-purple-500 font-semibold">
                    Delhi, India.
                  </span>{" "}
                  I'm a{" "}
                  <span className="text-purple-500 font-semibold">
                    Front-end Developer{" "}
                  </span>
                  and a final year college student pursuing{" "}
                  <span className="text-purple-500 font-semibold">BCA.</span>
                </p>
                <p>
                  I am{" "}
                  <span className="text-purple-500 font-semibold">
                    open to new collaborations
                  </span>{" "}
                  or work where I can contribute and grow. Feel free to{" "}
                  <span className="text-purple-500 font-semibold">
                    connect with me
                  </span>
                  , links are in the footer.
                </p>
                <div>
                  <p className="font-semibold mb-2">
                    Apart from coding, some other activities that I love to do!
                  </p>
                  <div className="ml-2 space-y-2">
                    <div className="flex items-center">
                      <TbHandFingerRight className="text-purple-500 mr-2" />
                      <span>Playing Games</span>
                    </div>
                    <div className="flex items-center">
                      <TbHandFingerRight className="text-purple-500 mr-2" />
                      <span>Fitness</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="mt-20">
              <DotLottieReact
                src="https://lottie.host/80ec9b4f-7745-42e5-ab9f-08a8580bbd99/Lg8tSVAj6n.json"
                loop
                autoplay
                className="md:h-96"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="  lg:mt-20 md:mt-12 xl:mx-auto xl:w-[1240px] m-5 ">
        <div className="max-w-7xl mx-auto">
          <div className="text-white text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold">
              Professional <span className="text-purple-500">Skillset</span>
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Object.entries(icons).map(([skill, icon]) => (
              <div
                key={skill}
                className="bg-gray-900 rounded-lg p-6 flex flex-col items-center justify-center border border-gray-700 hover:border-purple-500 transition-all duration-300 shadow-md hover:shadow-purple-500/20"
              >
                <div className="text-white hover:text-purple-500 transition-colors duration-500">
                  {icon}
                </div>
                <p className="mt-4 text-white font-mediuam">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="  lg:mt-20 md:mt-12 xl:mx-auto xl:w-[1240px] m-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-white text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-purple-500">Tools</span> I use
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Object.entries(tools).map(([tool, icon]) => (
              <div
                key={tool}
                className="bg-gray-900 rounded-lg p-6 flex flex-col items-center justify-center border border-gray-700 hover:border-purple-500 transition-all duration-300 shadow-md hover:shadow-purple-500/20"
              >
                <div className="text-white hover:text-purple-500 transition-colors duration-500">
                  {icon}
                </div>
                <p className="mt-4 text-white font-medium">{tool}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="lg:mt-20 md:mt-12 xl:mx-auto xl:w-[1240px] m-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-white text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold">
              Days <span className="text-purple-500">I code</span>
            </h1>
          </div>

          <div className="flex justify-center p-4 text-white">
            <GitHubCalendar
              username="aman-khan0"
              year={currentYear}
              colorScheme="dark"
              theme={theme}
              fontSize={16}
              blockSize={15}
              blockMargin={5}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
