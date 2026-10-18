export interface LeadershipRole {
  role: string;
  organization: string;
  description: string;
  icon: string;
  tag: string;
}

export const leadershipRoles: LeadershipRole[] = [
  {
    role: "Research & Innovation Lead",
    organization: "Wiki Tech Club",
    description:
      "Lead research and innovation initiatives, explore emerging technologies, and contribute to technical activities that encourage student participation, collaborative learning, and innovative problem-solving.",
    icon: "Sparkles",
    tag: "Campus Innovation",
  },
  {
    role: "Advisory Associate",
    organization: "The GenZenius",
    description:
      "Contribute in an advisory capacity, supporting collaboration, strategic thinking, and organizational initiatives.",
    icon: "Compass",
    tag: "Advisory & Strategy",
  },
  {
    role: "Technical Team Member",
    organization: "OSCode GCU Chapter",
    description:
      "Contribute to technical events, workshops, open-source initiatives, and student engagement within the campus technology community.",
    icon: "GitBranch",
    tag: "Open Source Community",
  },
];
