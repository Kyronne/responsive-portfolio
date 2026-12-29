import { motion } from "framer-motion";
import React from "react";
import { Skill as SkillType } from "../typings";

type Props = {
  skill: SkillType;
  directionLeft?: boolean;
};

function Skill({ skill, directionLeft }: Props) {
  return (
    <div className="group relative flex cursor-pointer" title={skill.title}>
      <motion.img
        initial={{
          x: directionLeft ? -100 : 100,
          opacity: 0,
        }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        src={skill.image}
        alt={skill.title}
        className="rounded-full overflow-hidden border object-scale-down border-gray-500 bg-white p-2 w-20 h-20 md:h-28 md:w-28 xl:w-32 xl:h-32 filter group-hover:grayscale transition duration-300 ease-in-out"
      />
      <div className="absolute opacity-0 group-hover:opacity-100 transition duration-300 ease-in-out group-hover:bg-white/85 h-20 w-20 md:h-28 md:w-28 xl:w-32 xl:h-32 rounded-full z-10">
        <div className="flex flex-col items-center justify-center h-full px-1 text-center">
          <p className="text-xl md:text-2xl font-bold text-orange-500">
            {skill.progress}%
          </p>
          <p className="text-[10px] md:text-xs font-semibold text-gray-800">
            {skill.title}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Skill;
