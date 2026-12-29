import { motion } from "framer-motion";
import React from "react";
import { Experience } from "../typings";

type Props = {
  experience: Experience;
};

function ExperienceCard({ experience }: Props) {
  return (
    <article className="flex flex-col rounded-lg items-center space-y-7 flex-shrink-0 w-[340px] md:w-[500px] xl:w-[650px] snap-center bg-[#D7D1D1] p-8 md:p-10 hover:opacity-100 opacity-85 cursor-pointer transition-opacity duration-200 overflow-hidden">
      <motion.img
        initial={{ y: -100, opacity: 0 }}
        transition={{ duration: 1.2 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-28 h-28 rounded-full xl:w-36 xl:h-36 object-cover"
        src={experience.companyImage}
        alt={`${experience.company} logo`}
      />
      <div className="px-0 md:px-6 w-full">
        <h4 className="text-2xl md:text-3xl font-light">{experience.jobTitle}</h4>
        <p className="font-semibold text-lg mt-1 text-gray-800">{experience.company}</p>
        {experience.technologies && experience.technologies.length > 0 && (
          <div className="flex space-x-2 my-3">
            {experience.technologies.map((technology) => (
              <img
                key={technology.id}
                className="h-9 w-9 rounded-full bg-white p-1 object-contain"
                src={technology.image}
                alt={technology.title}
                title={technology.title}
              />
            ))}
          </div>
        )}
        <p className="uppercase py-3 text-sm tracking-wide text-gray-700">
          {experience.dateStarted} -{" "}
          {experience.isCurrentlyWorkingHere
            ? "Present"
            : experience.dateEnded || ""}
        </p>

        <ul className="list-disc pl-5 space-y-3 text-base h-72 overflow-y-auto scrollbar scrollbar-thumb-green-500 pr-2">
          {experience.points.map((point, index) => (
            <li key={`${experience.id}-point-${index}`}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ExperienceCard;
