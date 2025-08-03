import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/gkcs.png";
import rmtdevImg from "@/public/mct.png";
import wordanalyticsImg from "@/public/vivaah_ai.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Front end developer Intern",
    location: "Coimbatore, Tamilnadu, India",
    description:
      "I'm joined while during college studies. worked as a intern for 6 months.",
    icon: React.createElement(LuGraduationCap),
    date: "2023",
  },
  {
    title: "Software Engineer",
    location: "Bengaluru, Karnataka, India",
    description:
      "I'm now a software engineer. My stack includes React, Next.js, TypeScript, Tailwind, Node.js, Expo ReactNative and MongoDB. I'm open to full-time opportunities.",
    icon: React.createElement(FaReact),
    date: "2024 - present",
  },
] as const;

export const projectsData = [
  {
    title: "GKCloud.ai",
    description:
      "I worked as a front end developer on this project for 3 months. Users can learn from course enroll.",
    tags: ["Next.js", "Tailwind", "Typescript"],
    imageUrl: corpcommentImg,
  },
  {
    title: "Meta Cognitive Technologies",
    description:
      "Edtech website. I was the front-end developer. It has features like E-learning path.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "Redux"],
    imageUrl: rmtdevImg,
  },
  {
    title: "VivaahAI",
    description:
      "A public web app for quick findig partner matrimony application. It shows matches with ai and multiple facilities.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: wordanalyticsImg,
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "MongoDB",
  "Redux",
  "Express",
  "Framer Motion",
  "GSAP",
] as const;
