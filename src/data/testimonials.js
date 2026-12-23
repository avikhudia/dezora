// Testimonials / client reviews
// ------------------------------
// Avi: naya review add karne ke liye neeche list mein ek nayi entry jod do.
// Har entry mein ye fields hain:
//   name     - client ka naam
//   role     - client ka role / company (jaise "Business Owner, ABC Traders")
//   rating   - "5.0" jaisi rating string
//   quote    - review ka text
//   category - service ka naam bade aksharon mein (jaise "WEB DEVELOPMENT")
//   link     - us service page ka link
//   photo    - OPTIONAL: client ki photo ka path (jaise "/images/client.webp").
//              Photo na ho to ye field chhod do, naam ke initials dikhenge.
//   featured - true karne par card highlight hoga (ek samay par ek hi rakho)
// id aur code agle number se badha do (jaise id: 5, code: "05").
// Sirf asli client reviews hi yahan daalo.

export const testimonialsData = [
  {
    id: 1,
    code: "01",
    avatar: "RK",
    name: "Rahul Kumar",
    role: "Business Owner",
    rating: "5.0",
    quote:
      "Dezora Technologies helped us turn a basic digital presence into something professional, structured and genuinely useful for our business.",
    category: "DIGITAL MARKETING",
    link: "/services/digital-marketing",
    featured: false,
  },
  {
    id: 2,
    code: "02",
    avatar: "AS",
    name: "Aman Sharma",
    role: "Startup Founder",
    rating: "5.0",
    quote:
      "The team understood our idea quickly and delivered a modern website that feels premium, performs smoothly and represents our brand well.",
    category: "WEB DEVELOPMENT",
    link: "/services/web-development",
    featured: true,
  },
  {
    id: 3,
    code: "03",
    avatar: "NP",
    name: "Neha Patel",
    role: "Marketing Professional",
    rating: "4.9",
    quote:
      "What stood out was the clarity. Every step was explained properly, communication stayed smooth and the final execution felt thoughtfully done.",
    category: "IT SERVICES",
    link: "/services/software",
    featured: false,
  },
  {
    id: 4,
    code: "04",
    avatar: "VS",
    name: "Vishal Singh",
    role: "Dezora Technologies Learner",
    rating: "5.0",
    quote:
      "The training is practical and easy to follow. I worked with real tools and projects instead of only learning theory from slides.",
    category: "TECH EDUCATION",
    link: "/courses",
    featured: false,
  },
];
