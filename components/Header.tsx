import React from "react";
import { motion } from "framer-motion";
import { SocialIcon } from "react-social-icons";
import { Social } from "../typings";

type Props = {
  socials: Social[];
  linkedinUrl: string;
};

function Header({ socials, linkedinUrl }: Props) {
  return (
    <header className="sticky top-0 z-30 bg-slate-50/80 backdrop-blur-md border-b border-slate-200/70">
      <div className="flex items-center justify-between max-w-6xl mx-auto px-4 py-2">
        <motion.div
          initial={{
            x: -80,
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            x: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
          }}
          className="flex flex-row items-center gap-1"
        >
          {socials.map((social) => (
            <SocialIcon
              key={social.id}
              url={social.url}
              fgColor="#475569"
              bgColor="transparent"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-75 transition-opacity"
            />
          ))}
        </motion.div>

        <motion.div
          initial={{
            x: 80,
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            x: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
          }}
          className="flex flex-row items-center"
        >
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white/80 text-slate-700 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50/80 transition-colors shadow-sm"
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="uppercase text-xs font-semibold tracking-widest">
              Get in Touch
            </span>
          </a>
        </motion.div>
      </div>
    </header>
  );
}

export default Header;
