export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: ["Python", "JavaScript", "C++", "Java", "C", "SQL"],
  },
  {
    title: "AI, Machine Learning & Data",
    icon: "Brain",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Hugging Face",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Agentic AI",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    skills: ["HTML5", "CSS3", "React", "Responsive Web Design"],
  },
  {
    title: "Backend Development",
    icon: "Server",
    skills: ["FastAPI", "Flask", "Node.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      "Git",
      "GitHub",
      "Google Cloud",
      "CI/CD",
      "Kubernetes",
      "Anaconda",
      "MATLAB",
      "Cursor",
      "Antigravity",
    ],
  },
];
