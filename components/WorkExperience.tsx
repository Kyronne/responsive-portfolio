import { motion } from "framer-motion";
import React from "react";
import ExperienceCard from "./ExperienceCard";
import { Experience } from "../typings";

type Props = {
  experiences: Experience[];
};

function WorkExperience({ experiences }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-24 px-6 max-w-6xl mx-auto flex flex-col items-center gap-8"
    >
      <div className="text-center space-y-2">
        <h3 className="uppercase tracking-[0.45em] text-slate-500 text-xl sm:text-2xl font-medium">
          Experience
        </h3>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Scroll horizontally to view roles &rarr;
        </p>
      </div>

      <div className="w-full flex gap-6 overflow-x-auto pb-6 px-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-teal-500/70 scrollbar-track-slate-200/50">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
    </motion.div>
  );
}

export default WorkExperience;
