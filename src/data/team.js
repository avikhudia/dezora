// DEMO TEAM DATA
// Avi: ye demo naam aur repo ki existing demo images hain. Baad mein har
// member ka asli naam, profession/role aur photo yahin se badal sakte ho.
import img1 from "../assets/web design.webp";
import img2 from "../assets/digital marketing.webp";
import img3 from "../assets/team/Ashish Khudia.webp";
import img4 from "../assets/team/Urvashi.webp";
import img5 from "../assets/team/Rohit.webp";
import img6 from "../assets/team/Urvashi.webp";
import img7 from "../assets/content creating.webp";
import img8 from "../assets/team/Urvashi.webp";
import img9 from "../assets/team/Ruder Partap.webp";
import img10 from "../assets/team/Bunty Charan.webp";
import img11 from "../assets/team/deepika.webp";
import img12 from "../assets/team/Lovepreet.webp";
import img13 from "../assets/team/Anil Verma.webp";

const demoMembers = [
  ["Narinder Yadav", "Co-Founder & Design Head", img2],
  ["Avinash Khudia", "Founder & Lead Developer", img7],
  ["Member Three", "Coding Department", img1],
  ["Ashish Khudia", "International Marketing Manager", img3],
  ["Urvashi", "Senior Graphic Designer", img4],
  ["Ruder Partap ", "Video Editor", img9],
  ["Lovepreet", " Social Media Marketing Manager", img12],
  ["Urvashi", "graphic designer", img6],
  ["Member Nine", "SEO Executive", img8],
  ["Bunty Charan", "UI/UX Designer", img10],
  [" Deepika", "Content Writer", img11],
  ["Rohit", "Senior Video Editor", img5],
  ["Anil Verma", "Digital Marketing Executive", img13],
];

export const teamMembers = demoMembers.map(([name, role, photo]) => ({
  name,
  role,
  
  photo,
}));
