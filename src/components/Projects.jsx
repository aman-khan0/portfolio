import React from "react";
import portfoli from "../assets/amanportfolio.png";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "Created a responsive personal portfolio website using React.js and Vite to showcase my projects and skills. The website features a modern UI with responsive design.",
    image: portfoli,
    liveurl: "https://your-live-demo.com",
    githublink: "https://github.com/your-repo",
    technologies: ["React.js", "Vite", "Tailwind CSS", "React Router","etc"],
  },
  {
    id: 2,
    title: "E-Commerce App",
    description:
      "Developed a full-stack e-commerce product management system with React frontend and Node.js/Express backend.",
    image: portfoli,
    liveurl: "https://your-ecommerce-demo.com",
    githublink: "https://github.com/your-repo",
    technologies: ["React", "Node.js", "Express", "PostgreSQL","etc"],
  },
  {
    id: 3,
    title: "E-Commerce App",
    description:
      "Developed a full-stack e-commerce product management system with React frontend and Node.js/Express backend.",
    image: portfoli,
    liveurl: "https://your-ecommerce-demo.com",
    githublink: "https://github.com/your-repo",
    technologies: ["React", "Node.js", "Express", "PostgreSQL","etc"],
  },
];

const Projects = () => {
  return (
    <div className="w-full py-10 bg-[#0f0f1a] text-white">
      <h2 className="text-3xl font-bold text-center mb-10 lg:text-4xl">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12 lg:mb-16 ">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-[#1c1c2b] rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* Project Info */}
            <div className="p-5">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-gray-300 text-sm">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-[#2a2a3d] px-3 py-1 text-xs rounded-lg text-purple-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-4 flex gap-4">
                <a
                  href={project.githublink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                >
                  Code
                </a>
                <a
                  href={project.liveurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
