export interface ProfileData {
  name: string;
  headline: string;
  summary: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  cgpa: string;
  university: string;
  degree: string;
  period: string;
  profileImage: string;
  resumeUrl: string;
  aboutText: {
    p1: string;
    p2: string;
    p3: string;
  };
  highlightCards: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
}

export const profileData: ProfileData = {
  name: "Mahendrakar Premkumar",
  headline: "Engineering Intelligent Systems. Building What's Next.",
  summary:
    "Computer Science and AI/ML student passionate about building intelligent applications, agentic AI systems, RAG solutions, and full-stack products that solve real-world problems.",
  email: "premkumar08012005@gmail.com",
  github: "https://github.com/prem290",
  linkedin: "https://linkedin.com/in/mahendrakar-premkumar-69a33b3a7",
  location: "Bangalore, India",
  cgpa: "9.33/10.0",
  university: "Garden City University",
  degree: "B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
  period: "October 2024 – May 2028",
  profileImage: "/images/profile.jpg",
  resumeUrl: "/resume.pdf",
  aboutText: {
    p1: "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Garden City University. I enjoy transforming ideas into practical software through AI-powered applications, agentic workflows, data-driven solutions, and full-stack development.",
    p2: "My interests include large language models, Retrieval-Augmented Generation (RAG), intelligent agents, machine learning, backend engineering, and open-source innovation. I am also actively involved in student technology communities, research, and innovation initiatives.",
    p3: "I aim to build reliable, useful, and scalable technology while continuously learning, experimenting, and collaborating with others.",
  },
  highlightCards: [
    {
      title: "AI & Agentic Systems",
      description: "Building AI-powered applications, LLM workflows, and intelligent agents.",
      icon: "Bot",
    },
    {
      title: "Full-Stack Engineering",
      description: "Developing web applications, REST APIs, and backend services.",
      icon: "Layers",
    },
    {
      title: "Research & Innovation",
      description: "Exploring emerging technologies, technical research, and open-source collaboration.",
      icon: "Lightbulb",
    },
  ],
};
