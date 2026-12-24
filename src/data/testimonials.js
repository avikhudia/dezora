// Testimonials / client reviews
// ------------------------------
// Avi: to add a new review, add a new entry to the list below.
// Each entry has these fields:
//   name     - client name
//   role     - client role / company (for example "Business Owner, ABC Traders")
//   rating   - rating string such as "5.0"
//   quote    - review text
//   category - service name in capital letters (for example "WEB DEVELOPMENT")
//   link     - link to that service page
//   photo    - OPTIONAL: path to the client photo (for example "/images/client.webp").
//              Without a photo, leave this field out; name initials will show.
//   featured - true highlights the card (keep only one at a time)
// Increase id and code to the next number (for example id: 5, code: "05").
// Add only real client reviews here.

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
