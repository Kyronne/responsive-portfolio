import { motion } from "framer-motion";
import React from "react";
import { Project } from "../typings";

type Props = {
  projects: Project[];
};

function Projects({ projects }: Props) {
  return (
    <motion.div
      className="h-fit min-h-screen lg:h-max relative flex flex-col overflow-hidden lg:overflow-auto text-left md:flex-row max-w-full justify-evenly mx-auto items-center z-0"
      initial={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1 }}
    >
      <h3 className="absolute top-0 uppercase tracking-[15px] text-gray-500 text-2xl">
        Projects
      </h3>
      <div className="relative w-full flex overflow-x-scroll overflow-y-hidden snap-x snap-mandatory z-20 pt-24 pb-12 scrollbar scrollbar-thumb-green-500">
        {projects.map((project, i) => (
          <div
            key={project.id}
            className="w-screen flex-shrink-0 snap-center flex flex-col space-y-5 items-center justify-center p-5 md:p-16"
          >
            <motion.img
              className="max-w-xs sm:max-w-md lg:max-w-xl rounded-lg shadow-lg"
              initial={{
                y: -150,
                opacity: 0,
              }}
              transition={{ duration: 1.2 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              src={project.image}
              alt={`${project.title} preview`}
            />

            <div className="space-y-6 px-0 md:px-10 max-w-3xl">
              <h4 className="text-2xl font-semibold text-center">
                Case Study {i + 1} of {projects.length}:{" "}
                <a
                  href={project.linkToBuild}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-blue-600 hover:text-blue-700"
                >
                  {project.title}
                </a>
              </h4>
              <div className="flex items-center space-x-3 justify-center">
                {project.technologies.map((technology) => (
                  <img
                    className="h-8 w-8 object-contain"
                    key={technology.id}
                    src={technology.image}
                    alt={technology.title}
                    title={technology.title}
                  />
                ))}
              </div>
              <p className="text-base md:text-lg text-center md:text-left">
                {project.summary}
              </p>
              {project.repoUrl && project.repoUrl !== project.linkToBuild && (
                <p className="text-sm text-center">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-gray-700 hover:text-black"
                  >
                    View source on GitHub
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="w-full absolute top-[30%] bg-[#D7D1D1] left-0 h-[500px] -skew-y-6 pointer-events-none" />
    </motion.div>
  );
}

export default Projects;
