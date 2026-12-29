import { motion } from "framer-motion";
import React from "react";
import { Experience } from "../typings";

type Props = {
  experience: Experience;
};

function ExperienceCard({ experience }: Props) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-200 flex-shrink-0 w-[320px] sm:w-[420px] md:w-[500px] snap-center p-7 md:p-8">
      <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
        <motion.img
          initial={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0 ring-1 ring-slate-200"
          src={experience.companyImage}
          alt={`${experience.company} logo`}
        />
        <div className="min-w-0">
          <h4 className="text-xl font-semibold text-slate-900 leading-snug">
            {experience.jobTitle}
          </h4>
          <p className="text-sm font-medium text-teal-700 mt-0.5">
            {experience.company}
          </p>
          <p className="inline-block mt-2 text-xs font-medium uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
            {experience.dateStarted} &ndash;{" "}
            {experience.isCurrentlyWorkingHere
              ? "Present"
              : experience.dateEnded || ""}
          </p>
        </div>
      </div>

      {experience.technologies && experience.technologies.length > 0 && (
        <div className="flex items-center gap-2 pt-4">
          {experience.technologies.map((technology) => (
            <img
              key={technology.id}
              className="h-8 w-8 rounded-full bg-slate-50 border border-slate-200 p-1 object-contain"
              src={technology.image}
              alt={technology.title}
              title={technology.title}
            />
          ))}
        </div>
      )}

      <ul className="list-disc pl-5 mt-5 space-y-2.5 text-sm md:text-base leading-relaxed text-slate-600 flex-1 overflow-y-auto max-h-64 pr-1 scrollbar-thin scrollbar-thumb-slate-300">
        {experience.points.map((point, index) => (
          <li key={`${experience.id}-point-${index}`}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceCard;
