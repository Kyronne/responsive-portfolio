import { motion } from "framer-motion";
import React from "react";
import Skill from "./Skill";
import { Skill as SkillType } from "../typings";

type Props = {
  skills: SkillType[];
};

function Skills({ skills }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-24 px-6 max-w-5xl mx-auto flex flex-col items-center gap-10"
    >
      <div className="text-center space-y-2">
        <h3 className="uppercase tracking-[0.45em] text-slate-500 text-xl sm:text-2xl font-medium">
          Skills
        </h3>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Hover over a skill for proficiency
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8 w-full max-w-3xl justify-items-center">
        {skills.map((skill, index) => (
          <Skill
            key={skill.id}
            skill={skill}
            directionLeft={index >= Math.ceil(skills.length / 2)}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default Skills;
