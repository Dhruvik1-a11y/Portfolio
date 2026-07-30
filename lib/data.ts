// All content below is sourced directly from Dhruvik Joshi's resume.
// Nothing here is invented — copy is only rephrased for a portfolio format.

export const profile = {
  name: "Dhruvik Joshi",
  fullName: "Joshi Dhruvik Dipakkumar",
  role: "Frontend Developer",
  tagline: "Web Technologies Enthusiast",
  location: "Gujarat, India",
  email: "joshidhruvik0@gmail.com",
  phone: "+91 7043768143",
  linkedin: "https://linkedin.com/in/dhruvik-joshi",
  github: "https://github.com/Dhruvik1-a11y",
  cpi: "8.24",
  university: "ITM SLS Baroda University",
  photo: "/images/profile.jpg",
};

export const about = {
  intro:
    "I'm a Computer Science Engineering student with a current CPI of 8.24, building a strong foundation in front-end development and modern web technologies.",
  paragraphs: [
    "My focus is on writing clean, user-focused code — from responsive interfaces built with HTML, CSS, and JavaScript, to full-stack applications wired up with React, Node.js, Express, and MySQL. I like understanding how a product works end to end, not just how it looks.",
    "Outside the editor, I keep a disciplined routine: regular gym training and a rotation of badminton, cricket, and football keep me consistent, and that same consistency carries over into how I approach learning and building.",
  ],
  strengths: [
    "Quick learner with a strong interest in technology",
    "Teamwork and collaboration",
    "Disciplined and consistent — balances academics with an active lifestyle",
  ],
};

export type SkillGroup = {
  key: string;
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    label: "Languages & Web",
    items: ["HTML", "CSS", "JavaScript", "React (Basics)"],
  },
  {
    key: "backend",
    label: "Backend & Database",
    items: ["Node.js", "Express.js", "MySQL", "REST APIs"],
  },
  {
    key: "core",
    label: "Core Competencies",
    items: ["Responsive Web Design", "Basic Programming & Problem Solving"],
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  features: string[];
  stack: string[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "ecommerce",
    title: "Full Stack E-Commerce Website",
    description:
      "A full-stack online store built with React, Node.js, Express.js, and MySQL.",
    features: [
      "User authentication",
      "Product catalog",
      "Cart and checkout flow",
      "Order management",
      "REST APIs connecting the client and server",
    ],
    stack: ["React", "Node.js", "Express.js", "MySQL", "REST APIs"],
    image: "/images/projects/ecommerce.svg",
  },
  {
    slug: "student-portal",
    title: "Student Management Portal",
    description:
      "A full-stack CRUD application for managing student records, with login and an admin dashboard.",
    features: [
      "Login and role-based access",
      "Admin dashboard",
      "Add, update, and track student records in real time",
      "Database-backed persistence",
    ],
    stack: ["React", "Node.js", "MySQL"],
    image: "/images/projects/student.svg",
  },
  {
    slug: "ticket-booking",
    title: "Online Ticket Booking System",
    description: "A web-based system for booking tickets online.",
    features: [
      "Ticket selection and booking flow",
      "User-friendly interface for choosing seats or slots",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/ticket.svg",
  },
  {
    slug: "library-management",
    title: "Library Management System",
    description: "A system to manage library books and records.",
    features: [
      "Book issue and return tracking",
      "Student record tracking",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/library.svg",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    description:
      "A fully responsive personal portfolio built with HTML, CSS, and JavaScript.",
    features: [
      "Clean, mobile-friendly UI across devices",
      "Showcases projects and skills",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/images/projects/portfolio.svg",
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  metricLabel: string;
  metricValue: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science Engineering",
    institution: "ITM SLS Baroda University",
    metricLabel: "CPI",
    metricValue: "8.24",
    period: "Current",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "",
    metricLabel: "Score",
    metricValue: "64.7%",
    period: "",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "",
    metricLabel: "Score",
    metricValue: "76.77%",
    period: "",
  },
];

export type Certification = {
  title: string;
};

export const certifications: Certification[] = [
  { title: "Tata GenAI Powered Data Analytics Job Simulation" },
  { title: "Data Analytics Job Simulation — Deloitte" },
  { title: "Data Science and AI Certificate" },
];

export const navItems = [
  { id: "hero", label: "hero.tsx" },
  { id: "about", label: "about.md" },
  { id: "skills", label: "skills.json" },
  { id: "projects", label: "projects/" },
  { id: "education", label: "education.yaml" },
  { id: "certifications", label: "certifications.log" },
  { id: "contact", label: "contact.sh" },
];
