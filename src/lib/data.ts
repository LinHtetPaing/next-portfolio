export const commands = [
  { cmd: "about", desc: "About Lin Htet Paing" },
  { cmd: "experience", desc: "Work Experience" },
  { cmd: "skills", desc: "Technical Skills" },
  { cmd: "projects", desc: "Featured Projects" },
  { cmd: "certs", desc: "Certifications" },
  { cmd: "contact", desc: "Contact Information" },
  { cmd: "clear", desc: "Clear terminal" },
  { cmd: "help", desc: "List all commands" },
];

export const about = {
  name: "Lin Htet Paing",
  role: "Full Stack Web Developer | Software Engineer",
  summary:
    "With 5 years of experience in web development, skilled in Laravel, ReactJs, VueJs, and NestJs. Strong background in AWS EC2, Git workflow, software architecture (MVC, DDD, TDD), object-oriented programming, functional programming, SOLID, DRY, and clean code principles. Enthusiastic follower of Uncle Bob. Highly proactive, strong communication & teamwork skills, experienced in remote collaboration, and motivated to deliver high-quality engineering solutions.",
};

export const skills = {
  frontend: ["JavaScript", "Vue", "React", "Redux", "Zustand", "jQuery", "HTML5", "CSS3", "TailwindCSS"],
  backend: ["PHP", "Laravel", "NestJs", "Strapi", "MySQL", "MongoDB", "Mongoose"],
  tools: ["Git", "GitHub", "GitLab", "Heroku", "Netlify", "TDD", "Chrome Dev Tools", "Docker", "Moodle"],
  professional: ["Remote Pair-Programming", "Teamwork", "Scrum", "Sports"],
  languages: ["English (working proficiency)"],
};

export const experience = [
  {
    company: "Prithibi Consulting and Development Services",
    role: "Full Stack Developer",
    period: "May 2024 – March 2025",
    type: "Remote",
    desc: "Developed and maintained billing & notification systems. Developing a web agent using Microsoft Power Platform.",
    projects: [
      "Notification System — Vue, Vuex, Laravel, MySQL, TailwindCSS",
      "Web Agent — Power Platform, JS, HTML, CSS",
    ],
  },
  {
    company: "Onenex",
    role: "Software Engineer",
    period: "Feb 2024 – Present",
    type: "Remote (Yangon)",
    desc: "Developing CMS, LMS, landing pages, and guiding junior developers. Working on a mobile wallet payment platform as backend developer.",
    projects: [
      "Bank Landing Page — Strapi, REST API, JavaScript, EC2, Meilisearch",
      "E-Learning Page — Moodle, PHP, HTML, CSS",
      "Payment Platform — NestJs, PostgreSQL, Microservices, TDD",
    ],
  },
  {
    company: "Quantech Myanmar",
    role: "Backend Developer",
    period: "Nov 2023 – Jan 2024",
    type: "On-Site",
    desc: "Developed Admin Dashboard with unit tests and E2E tests.",
    projects: ["Admin Dashboard — NestJs, Jest, REST API, MongoDB, Mongoose, TDD"],
  },
  {
    company: "Alpha Sirius",
    role: "Full Stack Developer",
    period: "Jan 2022 – Oct 2023",
    type: "Remote",
    desc: "Maintained and developed digital ordering platform. Built ecommerce platform with international team.",
    projects: [
      "Digital Ordering Platform — Laravel, React, Orchid, MySQL, MongoDB, Stripe",
      "Ecommerce System — Laravel, React, TypeScript, Jotai, Filament, MySQL, Stripe, TailwindCSS",
    ],
  },
  {
    company: "Meta Team Myanmar",
    role: "Junior → Senior Web Developer",
    period: "Oct 2019 – Nov 2022",
    type: "On-Site",
    desc: "Developed internal & external management systems. Promoted to Senior Web Developer (May 2022).",
    projects: [
      "Training Management System (Japan) — Laravel, Vue, PostgreSQL",
      "OxygenMA Employee System (Japan) — Laravel, Blade, JavaScript",
      "Employee Management System — Spring MVC, Hibernate, MySQL",
      "Point of Sale System — Laravel, Blade, Chart.js",
      "Insurance System (Lead Developer) — Laravel, JavaScript, MySQL, AWS S3/EC2",
      "Insurance System Migration — FuelPHP → Laravel",
    ],
  },
];

export const projects = [
  {
    name: "Notification System",
    tech: "Vue, Vuex, Laravel, MySQL, TailwindCSS",
    desc: "Billing & notification system for Prithibi Consulting.",
  },
  {
    name: "Payment Platform",
    tech: "NestJs, PostgreSQL, Microservices, TDD",
    desc: "Mobile wallet payment platform backend.",
  },
  {
    name: "Ecommerce System",
    tech: "Laravel, React, TypeScript, Jotai, Filament, MySQL, Stripe",
    desc: "Full-featured ecommerce platform built with international team.",
  },
  {
    name: "Insurance System",
    tech: "Laravel, JavaScript, MySQL, AWS S3/EC2",
    desc: "Lead developer for insurance management system.",
  },
];

export const certs = [
  "Neural Networks and Deep Learning (Coursera)",
  "Introduction to Front-End Development",
  "Programming with JavaScript",
  "Version Control",
  "Bachelor of Computer Science (B.C.Sc) - University of Computer Studies, Yangon (2014–2019)",
];

export const contact = {
  email: "painglynn181@gmail.com",
  github: "github.com/LinHtetPaing",
  linkedin: "linkedin.com/in/lin-htet-paing-49199214b/",
  portfolio: "linhtetpaing.github.io",
};
