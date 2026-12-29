import { motion } from "framer-motion";
import React from "react";
import { Project } from "../typings";

type Props = {
  projects: Project[];
};

function Projects({ projects }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative py-24 overflow-hidden flex flex-col items-center gap-8 z-0"
    >
      <div className="text-center space-y-2 px-6 z-10">
        <h3 className="uppercase tracking-[0.45em] text-slate-500 text-xl sm:text-2xl font-medium">
          Projects
        </h3>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Scroll horizontally to explore &rarr;
        </p>
      </div>

      <div className="relative w-full flex overflow-x-auto snap-x snap-mandatory z-20 pb-8 px-4 gap-6 scrollbar-thin scrollbar-thumb-teal-500/70 scrollbar-track-slate-200/50">
        {projects.map((project, i) => {
          const hasSeparateDemo =
            project.repoUrl && project.repoUrl !== project.linkToBuild;

          return (
            <div
              key={project.id}
              className="w-full max-w-[92vw] sm:max-w-xl md:max-w-2xl flex-shrink-0 snap-center mx-auto"
            >
              <article className="bg-white border border-slate-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col items-center space-y-5 h-full">
                <div className="w-full max-w-xl aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    className="w-full h-full object-cover"
                    src={project.image}
                    alt={`${project.title} preview`}
                  />
                </div>

                <div className="space-y-4 w-full text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
                    Case Study {i + 1} of {projects.length}
                  </p>
                  <h4 className="text-2xl font-semibold text-slate-900">
                    {project.title}
                  </h4>

                  <div className="flex items-center gap-2.5 justify-center flex-wrap">
                    {project.technologies.map((technology) => (
                      <img
                        className="h-8 w-8 rounded-full bg-slate-50 border border-slate-200 p-1 object-contain"
                        key={technology.id}
                        src={technology.image}
                        alt={technology.title}
                        title={technology.title}
                      />
                    ))}
                  </div>

                  <p className="text-sm md:text-base leading-relaxed text-slate-600 max-w-lg mx-auto">
                    {project.summary}
                  </p>

                  <div className="flex items-center justify-center gap-3 pt-2 flex-wrap">
                    <a
                      href={project.linkToBuild}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-600 text-white hover:bg-teal-700 transition-colors shadow-sm"
                    >
                      {hasSeparateDemo ? "Live Demo" : "View on GitHub"}
                    </a>
                    {hasSeparateDemo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-700 transition-colors"
                      >
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="w-full absolute top-[35%] bg-teal-500/10 left-0 h-[380px] -skew-y-3 pointer-events-none" />
    </motion.div>
  );
}

export default Projects;
