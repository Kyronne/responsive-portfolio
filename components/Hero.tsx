import React from "react";
import BackgroundCircles from "./BackgroundCircles";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import Link from "next/link";
import { PageInfo } from "../typings";

type Props = {
  pageInfo: PageInfo;
};

function Hero({ pageInfo }: Props) {
  const [text] = useTypewriter({
    words: pageInfo.typewriterWords,
    loop: true,
    delaySpeed: 1600,
  });

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col space-y-6 items-center justify-center text-center overflow-hidden px-6 py-16">
      <BackgroundCircles />
      <img
        className="relative z-10 rounded-full h-36 w-36 mx-auto object-cover ring-4 ring-white shadow-lg"
        src={pageInfo.heroImage}
        alt={`${pageInfo.name} profile picture`}
      />
      <div className="relative z-20 max-w-2xl space-y-4">
        <h2 className="text-xs sm:text-sm font-semibold uppercase text-teal-600 tracking-[0.35em]">
          {pageInfo.role}
        </h2>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 min-h-[3.5rem] sm:min-h-[3rem] px-2">
          <span>{text}</span>
          <Cursor cursorColor="#0d9488" />
        </h1>

        <div className="flex flex-wrap justify-center gap-2.5 pt-4">
          <Link href="#about" className="heroButtons">
            About
          </Link>
          <Link href="#experience" className="heroButtons">
            Experience
          </Link>
          <Link href="#skills" className="heroButtons">
            Skills
          </Link>
          <Link href="#projects" className="heroButtons">
            Projects
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
