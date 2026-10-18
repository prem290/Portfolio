export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  duration?: string;
  gradeLabel: string;
  gradeValue: string;
  description?: string;
  icon: string;
}

export const educationData: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    field: "Artificial Intelligence & Machine Learning",
    institution: "Garden City University",
    duration: "October 2024 – May 2028",
    gradeLabel: "CGPA",
    gradeValue: "9.33 / 10.0",
    description:
      "Core focus on algorithms, intelligent systems, deep learning architectures, data structures, and production-grade software development.",
    icon: "GraduationCap",
  },
  {
    degree: "Class XII / PUC",
    institution: "SMM Patil PU College",
    gradeLabel: "Percentage",
    gradeValue: "77.5%",
    description: "Pre-University coursework in Science with emphasis on Mathematics and Computing fundamentals.",
    icon: "BookOpen",
  },
  {
    degree: "Class X",
    institution: "Davangere English Medium School",
    gradeLabel: "Percentage",
    gradeValue: "96.8%",
    description: "Secondary education with academic distinction in Science and Mathematics.",
    icon: "Award",
  },
];
