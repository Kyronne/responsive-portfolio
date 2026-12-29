import { motion } from "framer-motion";
import React from "react";
import { Skill as SkillType } from "../typings";

type Props = {
  skill: SkillType;
  directionLeft?: boolean;
};

function Skill({ skill, directionLeft }: Props) {
  return (
    <div
      className="group flex flex-col items-center gap-2 cursor-pointer"
      title={`${skill.title} (${skill.progress}%)`}
    >
      <div className="relative flex items-center justify-center">
        <motion.img
          initial={{
            x: directionLeft ? -24 : 24,
            opacity: 0,
          }}
          transition={{ duration: 0.5 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          src={skill.image}
          alt={skill.title}
          className="rounded-full border border-slate-200 bg-white shadow-sm object-contain p-3.5 w-20 h-20 md:h-24 md:w-24 group-hover:grayscale group-hover:opacity-30 transition duration-200 ease-in-out"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-200 ease-in-out bg-teal-600/90 rounded-full flex items-center justify-center shadow-inner">
          <p className="text-lg md:text-xl font-bold text-white">
            {skill.progress}%
          </p>
        </div>
      </div>
      <span className="text-xs font-medium text-slate-600 group-hover:text-teal-700 transition-colors">
        {skill.title}
      </span>
    </div>
  );
}

export default Skill;
