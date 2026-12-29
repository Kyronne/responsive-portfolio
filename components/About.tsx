import React from "react";
import { motion } from "framer-motion";
import { PageInfo } from "../typings";

type Props = {
  pageInfo: PageInfo;
};

function About({ pageInfo }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-24 px-6 max-w-5xl mx-auto flex flex-col items-center gap-12"
    >
      <h3 className="uppercase tracking-[0.45em] text-slate-500 text-xl sm:text-2xl font-medium">
        About
      </h3>

      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-12">
        <motion.img
          initial={{ x: -40, opacity: 0 }}
          transition={{ duration: 0.8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          src={pageInfo.profilePic}
          alt={`${pageInfo.name} portrait`}
          className="flex-shrink-0 w-48 h-48 md:w-60 md:h-60 rounded-2xl object-cover shadow-md ring-1 ring-slate-200"
        />
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Here is a{" "}
            <span className="underline decoration-teal-500 decoration-2 underline-offset-4">
              little
            </span>{" "}
            background
          </h4>
          <p className="text-base md:text-lg leading-relaxed text-slate-600">
            {pageInfo.backgroundInformation}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
