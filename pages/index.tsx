import type { NextPage } from "next";
import Head from "next/head";
import About from "../components/About";
import ContactMe from "../components/ContactMe";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import {
  experiences,
  pageInfo,
  projects,
  skills,
  socials,
} from "../data/portfolioData";

const Home: NextPage = () => {
  return (
    <div className="bg-[#f5F5f5] h-screen snap-y p-2 snap-proximity overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-thumb-green-500">
      <Head>
        <title>Kyronne&apos;s Portfolio</title>
      </Head>

      <Header socials={socials} />

      <section id="hero">
        <Hero pageInfo={pageInfo} />
      </section>

      <section id="about">
        <About pageInfo={pageInfo} />
      </section>

      <section id="experience">
        <WorkExperience experiences={experiences} />
      </section>

      <section id="skills">
        <Skills skills={skills} />
      </section>

      <section id="projects" className="lg:snap-center">
        <Projects projects={projects} />
      </section>

      <section id="contact">
        <ContactMe pageInfo={pageInfo} />
      </section>
    </div>
  );
};

export default Home;
