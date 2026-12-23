// Projects
// --------
// Avi: naya project add karne ke liye neeche list mein ek nayi entry jod do,
// wo homepage ke hero slider aur "Our Projects" grid dono mein dikhega.
// Har entry mein ye fields hain:
//   title       - project ka naam
//   category    - project ki type (jaise "Restaurant Website", "Mobile App")
//   description - ek line mein project ke baare mein
//   image       - project ki image. Nayi image src/assets mein rakho, upar
//                 import karo, phir yahan use karo. Ya public folder ki
//                 image ka path string mein do (jaise "/images/project.webp").
//   link        - project khulne par kahan jaye (service page ya live website)
import stemoid from "../assets/stemoid.webp";
import zavora from "../assets/zavora.webp";
import winker from "../assets/smartmove.webp";
import smartMove from "../assets/asess.webp";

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
];
