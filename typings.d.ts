export interface PageInfo {
  name: string;
  role: string;
  heroImage: string;
  profilePic: string;
  backgroundInformation: string;
  linkedin: string;
  address: string;
  calendly: string;
  typewriterWords: string[];
}

export interface Skill {
  id: string;
  title: string;
  image: string;
  progress: number;
}

export interface Project {
  id: string;
  title: string;
  image: string;
  linkToBuild: string;
  repoUrl?: string;
  summary: string;
  technologies: Skill[];
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  companyImage: string;
  dateStarted: string;
  dateEnded?: string;
  isCurrentlyWorkingHere: boolean;
  points: string[];
  technologies?: Skill[];
}

export interface Social {
  id: string;
  title: string;
  url: string;
}
