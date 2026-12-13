export const skillGroups = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Go", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Micro-frontends",
      "Tailwind CSS",
      "Framer",
      "GSAP",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Nest.js",
      "Express.js",
      "Fastify",
      "REST APIs",
      "API Gateway",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS (S3, RDS)",
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      "System Design",
      "Code Reviews",
      "Performance Optimization",
      "Zod Validation",
    ],
  },
  {
    title: "AI Tools",
    skills: ["GitHub Copilot", "Cursor", "ChatGPT", "Gemini", "Claude"],
  },
];

export const allSkills = skillGroups.flatMap(({ skills }) => skills);
