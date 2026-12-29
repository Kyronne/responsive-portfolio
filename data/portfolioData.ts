import { Experience, PageInfo, Project, Skill, Social } from "../typings";

export const pageInfo: PageInfo = {
  name: "Kyronne",
  role: "Programmes Manager & Full Stack Developer",
  heroImage: "/images/hero.png",
  profilePic: "/images/profile.jpg",
  address: "London",
  email: "contact@kyronne.com",
  calendly: "https://calendly.com/kyronne",
  typewriterWords: [
    "Hi, my name is Kyronne, but you can call me Ky 👋",
    "Programmes Manager, Developer & Data Analyst.",
    "Passionate about education, tech & community.",
  ],
  backgroundInformation:
    "Accomplished higher education programmes officer and full stack developer with broad expertise spanning programme administration, data analysis, and software delivery. I have managed strategic projects with leading academic institutions including King's College London, UCL, and LSE, alongside global brands such as ASOS, Amazon, The Savoy, and Engie, as well as public and third-sector organisations including TfL, The Prince's Trust, NCS, and DWP. Skilled in SQL, Power BI, Azure, Snowflake, React, Next.js, and Python, with certifications in Agile Fundamentals, DevOps Fundamentals, I.T. Systems and Principles, and Designing for a Diverse & Inclusive Future. Passionate about building user-centred web applications, fostering cross-team collaboration, and delivering programmes that genuinely serve learners and communities.",
};

export const socials: Social[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://www.github.com/Kyronne",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/kyronne",
  },
  {
    id: "twitter",
    title: "Twitter",
    url: "https://twitter.com/kyronne",
  },
];

const skillMap: Record<string, Skill> = {
  html: {
    id: "html",
    title: "HTML",
    image: "/technology/50-html5-512.webp",
    progress: 90,
  },
  css: {
    id: "css",
    title: "CSS",
    image: "/technology/CSS.png",
    progress: 80,
  },
  javascript: {
    id: "javascript",
    title: "JavaScript",
    image: "/technology/javascript.png",
    progress: 70,
  },
  typescript: {
    id: "typescript",
    title: "TypeScript",
    image: "/technology/typescript.png",
    progress: 55,
  },
  react: {
    id: "react",
    title: "React",
    image: "/technology/react-512.webp",
    progress: 70,
  },
  nextjs: {
    id: "nextjs",
    title: "Next.js",
    image: "/technology/next-js-seeklogo.com.svg",
    progress: 60,
  },
  python: {
    id: "python",
    title: "Python",
    image: "/technology/Python.webp",
    progress: 60,
  },
  sql: {
    id: "sql",
    title: "SQL",
    image: "/technology/sql.png",
    progress: 80,
  },
  java: {
    id: "java",
    title: "Java",
    image: "/technology/java.png",
    progress: 40,
  },
  wordpress: {
    id: "wordpress",
    title: "WordPress",
    image: "/technology/386751_wordpress_word%20press_icon.png",
    progress: 90,
  },
  powerbi: {
    id: "powerbi",
    title: "Power BI",
    image: "/technology/powerbi.svg",
    progress: 75,
  },
  azure: {
    id: "azure",
    title: "Azure",
    image: "/technology/azure.svg",
    progress: 65,
  },
};

export const skills: Skill[] = [
  skillMap.html,
  skillMap.css,
  skillMap.javascript,
  skillMap.typescript,
  skillMap.react,
  skillMap.nextjs,
  skillMap.python,
  skillMap.sql,
  skillMap.powerbi,
  skillMap.azure,
  skillMap.java,
  skillMap.wordpress,
];

export const experiences: Experience[] = [
  {
    id: "kcl",
    jobTitle: "Programmes Manager",
    company: "King's College London",
    companyImage: "/companies/kcl.svg",
    dateStarted: "Aug 2023",
    dateEnded: "Jun 2024",
    isCurrentlyWorkingHere: false,
    points: [
      "Provided administrative support for educational programmes and curriculum materials preparation.",
      "Supported Undergraduate and Postgraduate students with module allocation, working to tight deadlines alongside university stakeholders.",
      "Maintained organised records and databases tracking student module allocations, degrees, support needs, and more.",
      "Supported the student experience by responding to enquiries and connecting students to key university resources.",
    ],
    technologies: [skillMap.sql, skillMap.powerbi],
  },
  {
    id: "lse",
    jobTitle: "Senior Exams Officer",
    company: "London School of Economics (LSE)",
    companyImage: "/companies/lse.svg",
    dateStarted: "Jul 2023",
    dateEnded: "Aug 2023",
    isCurrentlyWorkingHere: false,
    points: [
      "Organised and sorted exam paperwork, including student support needs, additional time allowances, and candidate details.",
      "Utilised E-Vision and DigiExam to set up, administrate, and unlock digital examinations for students.",
      "Collaborated with the team to ensure a calm and welcoming exam environment, supporting students during scheduled breaks.",
      "Distributed exam materials and data in a timely, organised manner so invigilators and admin teams had everything required.",
    ],
    technologies: [],
  },
  {
    id: "data-analyst-self-employed",
    jobTitle: "Data Analyst",
    company: "Self Employed",
    companyImage: "/companies/self-employed.svg",
    dateStarted: "Dec 2020",
    dateEnded: "Jul 2023",
    isCurrentlyWorkingHere: false,
    points: [
      "Created data reports for high-value tech startups, visualising user growth, engagement, investment, and retention.",
      "Delivered featured content in the weekly newsletter and provided feedback to team members on report quality.",
      "Utilised Azure cloud software with Snowflake to manage data pipelines, cleaning and formatting datasets for fellow analysts.",
      "Reviewed other analysts' work and provided constructive feedback on visualisations and codebase quality.",
      "Contributed to a coding bootcamp for new data visualisation members, supplying learning resources and storytelling guidance.",
    ],
    technologies: [skillMap.sql, skillMap.python, skillMap.azure, skillMap.powerbi],
  },
  {
    id: "dwp",
    jobTitle: "Community Development Manager",
    company: "Department for Work and Pensions (DWP)",
    companyImage: "/companies/dwp.svg",
    dateStarted: "Jan 2020",
    dateEnded: "Nov 2020",
    isCurrentlyWorkingHere: false,
    points: [
      "Carried out community outreach aligned with senior representatives' goals to grow engagement and participation.",
      "Developed relationships with senior business stakeholders across public and private sectors, sourcing placement opportunities for learners and apprentices.",
      "Planned and delivered assessment centres for prospective apprentices and students.",
    ],
    technologies: [],
  },
  {
    id: "ncs",
    jobTitle: "Programme Leader",
    company: "National Citizen Service (NCS)",
    companyImage: "/companies/ncs.svg",
    dateStarted: "Jul 2017",
    dateEnded: "Apr 2020",
    isCurrentlyWorkingHere: false,
    points: [
      "Oversaw an intensive residential university programme helping young people from London build soft skills, social engagement, and professional readiness.",
      "Managed a team of 10 staff members, ensuring high-quality facilitation and pastoral care for all participants.",
      "Managed programme budgets and acted as lead for health, safety, and safeguarding.",
    ],
    technologies: [],
  },
  {
    id: "tfl",
    jobTitle: "Development Advisor (Contract)",
    company: "Transport for London (TfL)",
    companyImage: "/companies/tfl.svg",
    dateStarted: "Jul 2019",
    dateEnded: "Nov 2019",
    isCurrentlyWorkingHere: false,
    points: [
      "Designed, delivered, and supported educational programmes in partnership with internal departments and external stakeholders.",
      "Coordinated an inclusive continuous professional development culture supporting accreditation with chartered professional institutes.",
      "Worked across the business to place graduating apprentices into permanent roles upon programme completion.",
    ],
    technologies: [],
  },
  {
    id: "princes-trust",
    jobTitle: "Prince's Trust Executive",
    company: "The Prince's Trust",
    companyImage: "/companies/princes-trust.svg",
    dateStarted: "Sep 2017",
    dateEnded: "Nov 2018",
    isCurrentlyWorkingHere: false,
    points: [
      "Worked in partnership with major brands including Amazon, ASOS, M&S, Co-op, Engie, The Savoy, and Universal Studios.",
      "Delivered presentations to London councils and key corporate stakeholders.",
      "Produced programme recruitment reports evaluating performance across staff and delivery partners.",
      "Managed London social media channels across Twitter, Facebook, and Instagram.",
    ],
    technologies: [],
  },
];

export const projects: Project[] = [
  {
    id: "openai-wellbeing-assistant",
    title: "OpenAI Wellbeing Assistant",
    image: "/AI Wellbeing Assistant Preview.png",
    linkToBuild: "https://open-ai-assistant.vercel.app/",
    repoUrl: "https://github.com/Kyronne/OpenAI-Assistant",
    summary:
      "A responsive web app powered by the OpenAI GPT-3 API that responds to user questions with practical, actionable wellbeing advice.",
    technologies: [
      skillMap.nextjs,
      skillMap.react,
      skillMap.javascript,
      skillMap.html,
      skillMap.css,
    ],
  },
  {
    id: "textmate-ai",
    title: "TextMateAI",
    image: "/projects/textmate-ai.svg",
    linkToBuild: "https://text-mate-ai.vercel.app",
    repoUrl: "https://github.com/Kyronne/TextMateAI",
    summary:
      "An interactive AI web application built with Next.js, React, and the OpenAI GPT-3 API that responds to questions in the persona of a celebrity or public figure of your choice.",
    technologies: [
      skillMap.nextjs,
      skillMap.react,
      skillMap.javascript,
      skillMap.html,
      skillMap.css,
    ],
  },
  {
    id: "react-three-fiber-meteor",
    title: "React Three Fiber Meteor Scene",
    image: "/projects/meteor-3d.svg",
    linkToBuild: "https://react-three-fibre-meteor.vercel.app",
    repoUrl: "https://github.com/Kyronne/React-three-fibre-meteor",
    summary:
      "An interactive 3D web scene of a meteor strike built with Three.js and React Three Fiber, showcasing custom lighting, environment cube maps, and smooth camera controls.",
    technologies: [
      skillMap.react,
      skillMap.javascript,
      skillMap.html,
      skillMap.css,
    ],
  },
  {
    id: "openai-wellbeing-extension",
    title: "OpenAI Wellbeing Browser Extension",
    image: "/projects/wellbeing-extension.svg",
    linkToBuild: "https://github.com/Kyronne/openAi-wellbeing-extension",
    repoUrl: "https://github.com/Kyronne/openAi-wellbeing-extension",
    summary:
      "A Chromium browser extension (supporting Chrome, Edge, Brave, and Opera) powered by the OpenAI API to deliver quick, actionable wellbeing guidance directly in the browser.",
    technologies: [skillMap.javascript, skillMap.html, skillMap.css],
  },
];
