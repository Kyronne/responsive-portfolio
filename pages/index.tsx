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
    <div className="bg-slate-50 text-slate-900 h-screen overflow-y-scroll overflow-x-hidden scroll-smooth z-0 scrollbar-thin scrollbar-thumb-teal-500/70 scrollbar-track-slate-200/50">
      <Head>
        <title>Kyronne&apos;s Portfolio</title>
        <meta
          name="description"
          content="Developer and data analyst portfolio for Kyronne."
        />
      </Head>

      <Header socials={socials} linkedinUrl={pageInfo.linkedin} />

      <main>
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

        <section id="projects">
          <Projects projects={projects} />
        </section>

        <section id="contact">
          <ContactMe pageInfo={pageInfo} />
        </section>
      </main>
    </div>
  );
};

export default Home;
