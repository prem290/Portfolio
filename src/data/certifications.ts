export interface Certification {
  title: string;
  issuer: string;
  category: string;
}

export const certificationsData: Certification[] = [
  {
    title: "Deep Learning for Developers",
    issuer: "Infosys Springboard",
    category: "AI & Deep Learning",
  },
  {
    title: "OpenAI GPT-3 for Developers",
    issuer: "Infosys Springboard",
    category: "Generative AI & LLMs",
  },
  {
    title: "Front-End Web Developer",
    issuer: "Infosys Springboard",
    category: "Web Development",
  },
  {
    title: "Database Management & Microsoft Fabric SQL",
    issuer: "Udemy",
    category: "Data & Databases",
  },
  {
    title: "Design Thinking for Innovators",
    issuer: "Coursera",
    category: "Innovation & Design",
  },
  {
    title: "Automata and Computability",
    issuer: "BITS Pilani / Coursera",
    category: "Computer Science Theory",
  },
];
