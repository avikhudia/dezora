<<<<<<< HEAD
const shot = (url) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1122`;
=======
// Projects
// --------
// Avi: to add a new project, add a new entry to the list below.
// It will show in the /projects page grid. The first 4 entries show
// on the homepage below the hero.
// Each entry has these fields:
//   title       - project name
//   category    - project type (for example "Restaurant Website", "Mobile App")
//   description - one line about the project
//   image       - project image. Put a new image in src/assets, import
//                 it above, then use it here.
//   link        - client website URL. Clicking the card opens it in a
//                 new tab. Demo projects use an example.com placeholder;
//                 replace it with the real client URL.
//
// NOTE: The "Demo Project" entries below are only placeholders.
// Replace them with your real project names, photos and links.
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
>>>>>>> cd079f4d3f8dcf527eb9821edf619708702a6870

const rawProjects = [
   { id: 1, category: "E-commerce Website", title: "Narbada Ayurveda", description: "Ayurvedic Wellness Store", link: "https://narbadaayurveda.com/" },
{ id: 2, category: "Business Website", title: "Zavora Group", description: "Property Investment Platform", link: "https://zavoragroup.com/" },
{ id: 3, category: "Business Website", title: "Smart Move Overseas", description: "Visa Consultancy Website", link: "https://smartmoveoverseasllp.com/" },
{ id: 4, category: "Business Website", title: "Asees Furnishers", description: "Furniture Showroom Website", link: "https://www.aseesfurnishers.com/" },
{ id: 5, category: "Business Website", title: "MeltGrid Canada", description: "Snow Melting Systems", link: "https://meltgridcanada.ca/" },
{ id: 6, category: "Business Website", title: "TreeCraft Ontario", description: "Tree Care Services", link: "http://treecraftontario.ca/" },
{ id: 7, category: "Business Website", title: "CareNest Community Care", description: "Community Care Services", link: "https://carenestcommunitycare.ca/" },
{ id: 8, category: "Business Website", title: "Mount Baker Contracting", description: "Contracting Services Canada", link: "https://www.mountbakercontracting.com/" },
{ id: 9, category: "Business Website", title: "Van Shakti", description: "Social Welfare Initiative", link: "https://vannshakti.com/" },
{ id: 10, category: "Business Website", title: "Divya Jyoti Astro", description: "Astrology Services Website", link: "https://divyajyotiastro.in/" },
{ id: 11, category: "Restaurant Website", title: "Stemoid", description: "Restaurant Website Design", link: "https://stemoid.com" },
 { id: 12, category: "Business Website", title: "Singhatiya", description: "Business Website Design", link: "https://singhatiya.netlify.app/" },
  // { id: 14, category: "Website Redesign", title: "Demo Project 14", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-14" },
  // { id: 15, category: "Website Redesign", title: "Demo Project 15", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-15" },
  // { id: 16, category: "Corporate Website", title: "Demo Project 16", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-16" },
  // { id: 17, category: "Corporate Website", title: "Demo Project 17", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-17" },
  // { id: 18, category: "Institute Website", title: "Demo Project 18", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-18" },
  // { id: 19, category: "Education Website", title: "Demo Project 19", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-19" },
  // { id: 20, category: "Landing Page", title: "Demo Project 20", description: "Demo entry — replace with a real project.", link: "https://example.com/demo-project-20" },
];

export const projects = rawProjects.map((project) => ({
  ...project,
  image: shot(project.link),
}));
