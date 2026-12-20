export const homeFaqs = [
  {
    id: "dzFaqOne",
    number: "01",
    question: "Which services does Dezora Technologies offer in Abohar?",
    answer:
      "We offer website development, web design, SEO, digital marketing, UI/UX design, app development, graphic design, video editing and custom software.",
  },
  {
    id: "dzFaqTwo",
    number: "02",
    question: "Do you offer computer and digital marketing courses in Abohar?",
    answer:
      "Yes. We run courses in web development, digital marketing, graphic design, video editing, UI/UX, app development, basic computer and typing. Contact us for batch timings and fees.",
  },
  {
    id: "dzFaqThree",
    number: "03",
    question: "How long does SEO take to show results?",
    answer:
      "Most websites start to see movement in 3 to 6 months, depending on competition and how much the site needs fixing first.",
  },
  {
    id: "dzFaqFour",
    number: "04",
    question: "How much does a website cost?",
    answer:
      "Cost depends on pages, features and design. Share your requirements and we will send a clear quote.",
  },
];

export const coursesHubFaqs = [
  {
    question: "How much do the courses cost?",
    answer: "Contact us for current batch timings and fees. We will share the latest details for the course you want to join.",
  },
  {
    question: "When do batches run?",
    answer: "Batch timings vary by course. Call or message us and we will confirm the next available batch.",
  },
  {
    question: "Do students receive a certificate?",
    answer: "Yes. Students who complete the course receive a Dezora Technologies certificate that can be verified on this website.",
  },
  {
    question: "Who can join?",
    answer: "Students, job seekers, freelancers and working professionals can join. Basic Computer and Typing are also suitable for beginners.",
  },
];

export const aboutFaqs = [
  {
    title: "What does Dezora Technologies do?",
    content:
      "We build websites and apps, run SEO and Google Ads campaigns, design brands and create videos for businesses. Our institute also trains students in practical tech skills.",
  },
  {
    title: "Where is Dezora Technologies located?",
    content:
      "We are based at South Avenue, Street No. 5, Abohar, Punjab 152116. You can visit, call or message us for a website, marketing or course enquiry.",
  },
  {
    title: "Who leads the company?",
    content:
      "Dezora Technologies was founded by Avinash Khudia and Narinder Yadav, who lead client work and practical training.",
  },
];

const serviceFaqs = {
  "/services/web-development": [
    { question: "How much does a website cost?", answer: "Website cost depends on page count, design complexity, functionality, integrations and content requirements. Share your requirements and we will send a clear quote." },
    { question: "How long does development take?", answer: "A smaller business website may take around 1–3 weeks, while larger or custom projects can take longer depending on scope, revisions and content readiness." },
    { question: "Will my website work on mobile?", answer: "Yes. Responsive behaviour is a core part of our website development approach, with layouts adapted for major screen sizes." },
  ],
  "/services/web-design": [
    { question: "Do you use copy-paste templates?", answer: "No. We design custom layouts that match your brand, with clear menus, strong headlines and visible buttons." },
    { question: "Will the design work on phones?", answer: "Yes. Every layout is planned mobile-first so visitors can call, message or buy from any device." },
    { question: "Can you redesign an old website?", answer: "Yes. We can review an existing site and redesign the layout, structure and calls to action." },
  ],
  "/services/ui-ux": [
    { question: "What is the difference between UI and UX design?", answer: "UX is how a person moves through a website or app. UI is the visual interface they see and tap. We design both so the product is easy to use." },
    { question: "Do you provide wireframes and prototypes?", answer: "Yes. We map user flows, create wireframes and build clickable prototypes before visual design is finalised." },
    { question: "Can you design both websites and apps?", answer: "Yes. We design website and mobile app interfaces, plus design systems that keep branding consistent." },
  ],
  "/services/digital-marketing": [
    { question: "Which channels do you manage?", answer: "We plan Google Ads, Meta ads, social media, content marketing, and email or WhatsApp campaigns around your goal." },
    { question: "Will I get reports?", answer: "Yes. We share a monthly report with leads and cost per lead so you can see what the campaign is doing." },
    { question: "Do you also offer SEO?", answer: "Yes. SEO and digital marketing work together. See our SEO Services page if you want organic search support as well as ads." },
  ],
  "/services/graphic-design": [
    { question: "What can you design?", answer: "Logos, brand identity, social media posts, brochures, flyers, visiting cards, packaging and ad creatives for Google and Meta." },
    { question: "Will I own the final files?", answer: "Yes. After the project is complete, you receive the agreed design files for your business use." },
    { question: "Do you design for print and social media?", answer: "Yes. We design visuals that work online and in print so your business looks consistent." },
  ],
  "/services/video-editing": [
    { question: "What videos do you edit?", answer: "Reels, shorts, YouTube videos, promo videos and product videos, with captions, colour correction and sound clean-up." },
    { question: "How do I send footage?", answer: "Share your footage and a short brief. We will review it and send a quote before editing starts." },
    { question: "Do you add motion graphics?", answer: "Yes. We can add intros, captions and simple motion graphics where they help the video." },
  ],
  "/services/app-development": [
    { question: "Do you build Android and iOS apps?", answer: "Yes. We plan, design and build Android and iOS apps, including business, booking, delivery and learning apps." },
    { question: "Do you publish the app on the stores?", answer: "Yes. We help with app store publishing, then updates and support after launch." },
    { question: "Will the app have an admin panel?", answer: "If your project needs one, we can build an admin panel and backend so your team can manage content, bookings or orders." },
  ],
  "/services/seo-services": [
    { question: "How long does SEO take?", answer: "Most websites start to see movement in 3 to 6 months, depending on competition and how much the site needs fixing first." },
    { question: "Do you guarantee rank 1?", answer: "No honest agency can guarantee a first-place ranking. We guarantee the work and the reporting." },
    { question: "Do you offer a free SEO audit?", answer: "Yes. We can review your website and share the issues that are holding back indexing, speed, mobile use or local visibility." },
  ],
  "/services/software": [
    { question: "What kind of software do you build?", answer: "Billing and inventory systems, school, institute and clinic management software, CRM and lead tracking, plus reports and dashboards." },
    { question: "Can the software connect to WhatsApp or payments?", answer: "Yes. We can integrate WhatsApp, payments and email when those connections fit the way your team already works." },
    { question: "Do we need to change our whole process?", answer: "No. We build tools around the way you already work so the software saves time instead of adding extra steps." },
  ],
};

const courseFaqs = {
  "/course/web-development": [
    { q: "Who can join the Web Development course?", a: "Students, job seekers and freelancers can join. No prior coding experience is required; we start with HTML, CSS and JavaScript." },
    { q: "What will I build?", a: "You will work on a business website, a portfolio and a small web app so you finish with a project portfolio." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3–6 months. Contact us for current batch timings and fees." },
    { q: "Will I get a certificate?", a: "Yes. Students who complete the course receive a Dezora Technologies certificate that can be verified on this website." },
  ],
  "/course/digital-marketing": [
    { q: "What topics are covered?", a: "SEO, Google Ads, Meta ads, social media, content writing, email marketing and analytics, with live practice." },
    { q: "Will I work on real campaigns?", a: "Yes. Projects include running a live campaign, auditing a website and building a content calendar." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3 months. Contact us for current batch timings and fees." },
    { q: "Is there a related service if my business needs marketing help?", a: "Yes. See our SEO Services and Digital Marketing service pages if you want Dezora to run campaigns for your business." },
  ],
  "/course/video-editing": [
    { q: "Which software is taught?", a: "Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, and CapCut for short-form content." },
    { q: "What projects will I make?", a: "You will edit a reel, a YouTube video and a promo ad, covering cutting, colour, sound and basic motion graphics." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3–6 months. Contact us for current batch timings and fees." },
    { q: "Do I need my own high-end PC?", a: "Classes use the institute lab. If you also practise at home, a laptop that can run the editing software is helpful." },
  ],
  "/course/graphic-design": [
    { q: "Which tools are taught?", a: "Photoshop, Illustrator, Canva and related design tools, covering logos, social media creatives and print design." },
    { q: "What projects will I make?", a: "You will create a logo, a brand kit, a poster and a social post set for your portfolio." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3–6 months. Contact us for current batch timings and fees." },
    { q: "Do I need drawing skills?", a: "No. The course focuses on visual communication, typography, colour and software practice." },
  ],
  "/course/basic-computer": [
    { q: "Who can join?", a: "School students, homemakers, job seekers and shop owners can join. No prior computer knowledge is required." },
    { q: "What will I learn?", a: "Computer fundamentals, Windows, MS Word, Excel, PowerPoint, internet, email, online forms and payments." },
    { q: "What is the duration and fee?", a: "The course currently runs about 2–3 months. Contact us for current batch timings and fees." },
    { q: "Will this help with office work?", a: "Yes. Word, Excel, email and everyday computer use are useful for office jobs and daily business tasks." },
  ],
  "/course/typing-course": [
    { q: "Do you teach English and Hindi typing?", a: "Yes. We teach English touch typing and Hindi typing practice for exams and office work." },
    { q: "Who is this course useful for?", a: "It is useful for government exam typing tests, office jobs and data entry." },
    { q: "What is the duration and fee?", a: "The course currently runs about 1–3 months. Contact us for current batch timings and fees." },
    { q: "Will I get a certificate?", a: "Yes. Students who complete the course receive a Dezora Technologies certificate with their typing result." },
  ],
  "/course/ui-ux": [
    { q: "Which tools are taught?", a: "Figma is the main design tool, along with user research, wireframes, prototyping and design systems." },
    { q: "What projects will I make?", a: "You will work on a website redesign and mobile app screens, then present them as portfolio case studies." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3–6 months. Contact us for current batch timings and fees." },
    { q: "Do I need coding knowledge?", a: "No. UI/UX focuses on research, wireframes, visual design and testing how people use a product." },
  ],
  "/course/app-development": [
    { q: "Which frameworks are taught?", a: "Flutter and React Native for Android and iOS apps, plus APIs, databases and publishing basics." },
    { q: "What will I build?", a: "You will build a working app that is ready to prepare for the Play Store." },
    { q: "What is the duration and fee?", a: "The course currently runs about 3–6 months. Contact us for current batch timings and fees." },
    { q: "Is prior programming experience needed?", a: "Basic logic helps, but we start from programming fundamentals before moving to app UI, APIs and databases." },
  ],
};

export function faqsForPath(pathname) {
  if (pathname === "/") return homeFaqs.map(({ question, answer }) => ({ question, answer }));
  if (pathname === "/courses") return coursesHubFaqs;
  if (pathname === "/about-us") return aboutFaqs.map(({ title, content }) => ({ question: title, answer: content }));
  if (serviceFaqs[pathname]) return serviceFaqs[pathname];
  if (courseFaqs[pathname]) return courseFaqs[pathname].map(({ q, a }) => ({ question: q, answer: a }));
  return [];
}

export function serviceFaqItems(pathname) {
  return serviceFaqs[pathname] || [];
}

export function courseFaqItems(pathname) {
  return courseFaqs[pathname] || [];
}
