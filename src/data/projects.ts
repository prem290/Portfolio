export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  isFeatured?: boolean;
  isHighPriority?: boolean;
  icon: string;
}

export const projectsData: Project[] = [
  {
    id: "multi-agent-financial-research",
    title: "Multi-Agent Financial Research System",
    category: "Agentic AI / Backend Engineering",
    description:
      "An AI-powered financial research system designed to coordinate multiple intelligent agents for financial research and analysis. It integrates LLM-powered workflows with a Python backend and REST APIs to organize research tasks, process information, and support automated analysis.",
    technologies: ["Python", "FastAPI", "Agentic AI", "LLMs", "REST APIs"],
    githubUrl: "https://github.com/prem290/multi-agent-financial-research-system",
    isFeatured: true,
    isHighPriority: true,
    icon: "Network",
  },
  {
    id: "rankmind-ai-seo-agent",
    title: "RankMind-AI-SEO-Agent",
    category: "AI Agents / SEO Intelligence",
    description:
      "An AI-powered SEO and citation intelligence agent that delivers personalized, evidence-driven SEO recommendations. It features persistent Hindsight memory to support context-aware insights and personalized recommendations.",
    technologies: [
      "AI Agents",
      "LLMs",
      "SEO Intelligence",
      "Persistent Memory",
      "Frontend Development",
      "Backend Development",
    ],
    githubUrl: "https://github.com/prem290/RankMind-AI-SEO-Agent",
    isFeatured: true,
    isHighPriority: true,
    icon: "SearchCode",
  },
  {
    id: "ecommerce-sales-analysis",
    title: "E-Commerce Sales Analysis",
    category: "Data Analytics",
    description:
      "A data analytics project using the Brazilian Olist e-commerce dataset to explore sales performance, product categories, revenue trends, customer reviews, and regional patterns. It includes data cleaning, feature engineering, business KPI analysis, and visualizations that communicate actionable insights.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Data Analysis",
    ],
    githubUrl: "https://github.com/prem290/ECommerce-Sales-Analysis",
    isFeatured: false,
    icon: "BarChart3",
  },
  {
    id: "smart-parking-system",
    title: "Smart Parking System",
    category: "Smart Applications / Web Development",
    description:
      "A smart parking application prototype focused on simplifying parking-related interactions and helping users explore parking availability through a web-based interface.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Python",
      "Web Development",
    ],
    githubUrl: "https://github.com/prem290/smart-Praking-System",
    isFeatured: false,
    icon: "Car",
  },
];
