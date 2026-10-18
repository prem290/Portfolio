export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  type: string;
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: "infosys-springboard",
    role: "Artificial Intelligence Intern",
    company: "Infosys Springboard",
    duration: "July 2026 – September 2026",
    type: "Internship",
    description:
      "Worked on an AI-driven financial research system involving Python, FastAPI, LLMs, and multi-agent workflows. Contributed to backend development and the integration of intelligent agents for automated research and analysis.",
    skills: ["Python", "FastAPI", "LLMs", "Multi-Agent Workflows", "Backend Engineering"],
  },
  {
    id: "acetutor-agilix",
    role: "AI/ML Intern",
    company: "Acetutor Agilix",
    duration: "July 2026 – August 2026",
    type: "Internship",
    description:
      "Worked on AI/ML project development and practical implementation, applying machine learning concepts to technical problem-solving.",
    skills: ["Machine Learning", "Model Implementation", "Python", "Technical Problem Solving"],
  },
  {
    id: "pluto-academy-analytics",
    role: "Data Analytics Intern",
    company: "Pluto Academy",
    duration: "June 2026 – July 2026",
    type: "Internship",
    description:
      "Worked with data cleaning, exploratory data analysis, and visualization using Python, Pandas, NumPy, Matplotlib, and Seaborn to interpret datasets and communicate findings.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Visualization"],
  },
  {
    id: "pluto-academy-aiml",
    role: "AI/ML Intern",
    company: "Pluto Academy",
    duration: "June 2026 – July 2026",
    type: "Internship",
    description:
      "Explored practical AI/ML concepts and contributed to project development, strengthening foundational knowledge through hands-on implementation.",
    skills: ["Artificial Intelligence", "Machine Learning", "Applied AI", "Algorithms"],
  },
];
