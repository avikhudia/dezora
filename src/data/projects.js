// Projects
// --------
// Avi: naya project add karne ke liye neeche list mein ek nayi entry jod do,
// wo /projects page ke grid mein dikhega. Pehli 4 entries homepage par
// hero ke neeche dikhti hain.
// Har entry mein ye fields hain:
//   title       - project ka naam
//   category    - project ki type (jaise "Restaurant Website", "Mobile App")
//   description - ek line mein project ke baare mein
//   image       - project ki image. Nayi image src/assets mein rakho, upar
//                 import karo, phir yahan use karo.
//   link        - client ki website ka URL. Card par click karne se ye
//                 naye tab mein khulega. Demo projects mein example.com
//                 wala placeholder hai, use asli client URL se badal do.
//
// NOTE: Neeche "Demo Project" naam wali entries sirf jagah bharne ke liye
// hain. Inhein apne asli projects ke naam, photo aur link se badal do.
import stemoid from "../assets/stemoid.webp";
import zavora from "../assets/zavora.webp";
import winker from "../assets/smartmove.webp";
import smartMove from "../assets/asess.webp";
import webDesign from "../assets/web design.webp";
import webDesign1 from "../assets/web design1.webp";
import digitalMarketing from "../assets/digital marketing.webp";
import digitalMarketing1 from "../assets/digital marketing1.webp";
import graphicDesign from "../assets/graphic design.webp";
import videoEdit from "../assets/video edit.webp";
import smo from "../assets/smo.webp";
import socialMedia from "../assets/social media management.webp";
import contentCreating from "../assets/content creating.webp";
import afterImg from "../assets/after.webp";
import beforeImg from "../assets/before.webp";
import zavoraAfter from "../assets/zavoragroupafter.webp";
import zavoraBefore from "../assets/zavoragroupbefore.webp";
import basicComputer from "../assets/basic computer.webp";
import typingImg from "../assets/Typeing.webp";
import heroImg from "../assets/hero.png";

export const projects = [
  {
    id: 1,
    image: stemoid,
    category: "Restaurant Website",
    title: "Stemoid",
    description: "Complete UI/UX Design, Branding & Development.",
    link: "/services/web-development",
  },
  {
    id: 2,
    image: zavora,
    category: "Insurance",
    title: "Zavora",
    description: "Enterprise Web Experience.",
    link: "/services/web-development",
  },
  {
    id: 3,
    image: winker,
    category: "Mobile App",
    title: "Winker",
    description: "Modern Product Design.",
    link: "/services/app-development",
  },
  {
    id: 4,
    image: smartMove,
    category: "Travel",
    title: "Smart Move Overseas",
    description: "Travel Community Platform.",
    link: "/services/web-development",
  },
  {
    id: 5,
    image: webDesign,
    category: "Business Website",
    title: "Demo Project 5",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-5",
  },
  {
    id: 6,
    image: webDesign1,
    category: "E-commerce Website",
    title: "Demo Project 6",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-6",
  },
  {
    id: 7,
    image: digitalMarketing,
    category: "Digital Marketing",
    title: "Demo Project 7",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-7",
  },
  {
    id: 8,
    image: digitalMarketing1,
    category: "SEO Campaign",
    title: "Demo Project 8",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-8",
  },
  {
    id: 9,
    image: graphicDesign,
    category: "Branding Design",
    title: "Demo Project 9",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-9",
  },
  {
    id: 10,
    image: videoEdit,
    category: "Video Editing",
    title: "Demo Project 10",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-10",
  },
  {
    id: 11,
    image: smo,
    category: "Social Media",
    title: "Demo Project 11",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-11",
  },
  {
    id: 12,
    image: socialMedia,
    category: "Social Media",
    title: "Demo Project 12",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-12",
  },
  {
    id: 13,
    image: contentCreating,
    category: "Content Creation",
    title: "Demo Project 13",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-13",
  },
  {
    id: 14,
    image: afterImg,
    category: "Website Redesign",
    title: "Demo Project 14",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-14",
  },
  {
    id: 15,
    image: beforeImg,
    category: "Website Redesign",
    title: "Demo Project 15",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-15",
  },
  {
    id: 16,
    image: zavoraAfter,
    category: "Corporate Website",
    title: "Demo Project 16",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-16",
  },
  {
    id: 17,
    image: zavoraBefore,
    category: "Corporate Website",
    title: "Demo Project 17",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-17",
  },
  {
    id: 18,
    image: basicComputer,
    category: "Institute Website",
    title: "Demo Project 18",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-18",
  },
  {
    id: 19,
    image: typingImg,
    category: "Education Website",
    title: "Demo Project 19",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-19",
  },
  {
    id: 20,
    image: heroImg,
    category: "Landing Page",
    title: "Demo Project 20",
    description: "Demo entry — Avi, isse apne asli project se badal do.",
    link: "https://example.com/demo-project-20",
  },
];
