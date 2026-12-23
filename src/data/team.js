// DEMO TEAM DATA
// Avi: ye demo naam aur repo ki existing demo images hain. Baad mein har
// member ka asli naam, profession/role aur photo yahin se badal sakte ho.
import img1 from "../assets/web design.webp";
import img2 from "../assets/digital marketing.webp";
import img3 from "../assets/video edit.webp";
import img4 from "../assets/graphic design.webp";
import img5 from "../assets/basic computer.webp";
import img6 from "../assets/Typeing.webp";
import img7 from "../assets/content creating.webp";
import img8 from "../assets/social media management.webp";
import img9 from "../assets/stemoid.webp";
import img10 from "../assets/zavora.webp";
import img11 from "../assets/smartmove.webp";
import img12 from "../assets/asess.webp";
import img13 from "../assets/hero.png";

const demoMembers = [
  ["Member One", "Marketing Manager", img2],
  ["Member Two", "SEO Department", img7],
  ["Member Three", "Coding Department", img1],
  ["Member Four", "Video Editor", img3],
  ["Member Five", "Graphic Designer", img4],
  ["Member Six", "UI/UX Designer", img9],
  ["Member Seven", "App Developer", img12],
  ["Member Eight", "Content Writer", img6],
  ["Member Nine", "Social Media Manager", img8],
  ["Member Ten", "Web Developer", img10],
  ["Member Eleven", "Project Manager", img11],
  ["Member Twelve", "HR Manager", img5],
  ["Member Thirteen", "Digital Marketing Executive", img13],
];

export const teamMembers = demoMembers.map(([name, role, photo]) => ({
  name,
  role,
  focus: role,
  photo,
}));
