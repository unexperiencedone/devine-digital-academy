// Single source of truth for page copy. The landing page, the enroll flow and
// the JSON-LD structured data all read from here, so they cannot drift apart.

export const SITE_URL = "https://devinedigitalacademy.co.in";
export const ENROLL_LINK = "https://rzp.io/rzp/G9oTVv8Z";
export const GOOGLE_REVIEWS_URL =
  "https://search.google.com/local/reviews?placeid=ChIJeYV5yA_kDDkR8Z_Lh6s8aJc";
export const SUPPORT_EMAIL = "support@devinedigitalacademy.co.in";

// Institute details as printed on the issued certificate (public/devine_certificate.jpg).
// CONFIRM WITH CLIENT before launch: phone, address and registrations.
export const INSTITUTE = {
  phone: "+919915816782",
  phoneDisplay: "99158 16782",
  address: "11, Shri Baba Ji Golf View, Haibatpur Road, Derabassi, Mohali, Punjab 140507",
  city: "Mohali, Punjab",
  iso: "ISO 9001:2015",
  director: "Vivek Maurya",
};

export const PRICE = "₹999";
export const INSTITUTE_PRICE_RANGE = "₹10,000 to ₹20,000";

export const MENTOR = {
  name: "Mr. Vivek Maurya",
  shortName: "Vivek Maurya",
  role: "Co-Founder, Devine Digital Academy",
  years: "12+",
  skills: [
    "Performance marketing",
    "Facebook & Instagram Ads",
    "Google Ads",
    "Lead generation systems",
    "Client acquisition & closing",
    "Freelancing business setup",
  ],
};

export type Module = { no: string; title: string; desc: string };

export const CURRICULUM: { group: string; tools: string[]; modules: Module[] }[] = [
  {
    group: "Set up & launch ads",
    tools: ["Meta Ads", "Instagram", "Google Ads"],
    modules: [
      { no: "01", title: "Digital Marketing Fundamentals", desc: "Core concepts behind every successful campaign" },
      { no: "02", title: "Facebook & Instagram Ads (Live Setup)", desc: "Live ad setup with real targeting strategies" },
      { no: "03", title: "Google Ads Basics Training Program", desc: "Search, Display and remarketing campaigns" },
      { no: "04", title: "Lead Generation Method", desc: "Systems that bring in consistent, quality leads" },
    ],
  },
  {
    group: "Land your clients",
    tools: ["Fiverr", "Upwork"],
    modules: [
      { no: "05", title: "How to Find Clients for Business", desc: "Where to find clients and how to approach them" },
      { no: "06", title: "How to Communicate with Clients", desc: "Scripts, proposals and professional handling" },
      { no: "07", title: "Freelancing Setup (Fiverr, Upwork Guide)", desc: "Fiverr and Upwork profiles that get hired" },
      { no: "08", title: "How to Set Up a Pricing Strategy", desc: "Package your skills for maximum revenue" },
    ],
  },
  {
    group: "Run & grow",
    tools: [],
    modules: [
      { no: "09", title: "How to Do Campaign Management", desc: "Day-to-day management of live campaigns" },
      { no: "10", title: "Reporting & Client Handling", desc: "Client-ready reports that keep the business" },
      { no: "11", title: "Advanced Growth Strategies", desc: "Scaling techniques used by top agencies" },
      { no: "12", title: "How to Close Deals and Get Paid Easily", desc: "Frameworks that turn prospects into paying clients" },
    ],
  },
];

export const TOOLS = [
  { name: "Meta Ads", logo: "/meta.png", use: "Facebook and Instagram ad campaigns" },
  { name: "Google Ads", logo: "/google.png", use: "Search, display and remarketing ads" },
  { name: "Instagram", logo: "/instagram.png", use: "Business profiles that bring in leads" },
  { name: "ChatGPT", logo: "/chatgpt.png", use: "Ad copy, captions and client messages" },
  { name: "Canva", logo: "/canva.png", use: "Ad creatives and post designs" },
  { name: "InVideo AI", logo: "/invideo.png", use: "Short video ads from a script" },
  { name: "Gamma", logo: "/gamma.png", use: "Proposals and client reports" },
];

export const OUTCOMES = [
  "Start freelancing on global platforms",
  "Handle clients professionally",
  "Run paid ads for businesses",
  "Work fully from home",
  "Build a steady side income",
  "Grow into your own digital agency",
];

export const INCLUDED = [
  "30 video lessons, basic to advanced",
  "Live ad setups on Facebook, Instagram and Google",
  "Client finding, pitching and closing scripts",
  "Fiverr and Upwork profile setup",
  "Certificate of completion",
  "Lifetime access, including future updates",
];

export const VIDEOS = {
  overview: {
    id: "2wx8YFyenbc",
    title: "Course overview with Vivek Maurya",
    desc: "How the course is structured and what you will be able to do by the end.",
  },
  stories: [
    { id: "YqWambOuoC0", name: "Aarti Rai", desc: "Finished the course and now runs lead generation." },
    { id: "eQh4P4bl5TA", name: "Doshant Singh", desc: "Runs ads and closes remote clients." },
  ],
};

// Review text is quoted verbatim from Google. Do not copy-edit it.
export type Review = { name: string; text: string; link: string };

export const REVIEWS: Review[] = [
  { name: "Parveen Garg", text: "Thankyou Devine Digital Academy. I have learnt a Digital Marketing Couse. I'm working as a freelance and learn 50,000 per month.", link: "https://share.google/1B54eWxdQgK4U6hCm" },
  { name: "Rajnish Goyal", text: "I did a digital marketing course from them and i landed a consultancy job in the same field, Great experience.", link: "https://share.google/mNayxJEt1oPx0xgNz" },
  { name: "Twinkle Garg", text: "Maine yaha c Digital Marketing ka course sikha hai...Trainers are very good...main as a Social Media Manager work Kar Rahi hu...thank you devine Digital academy.", link: "https://share.google/fJUilsYdFn37eirAm" },
  { name: "Lakhwinder Chouhan", text: "Devine academy offers an excellent experience for students. The curriculum is very relevant and covers important topics.", link: "https://share.google/7NA7TrE2df5UV6h5l" },
  { name: "Satyam Kumar Maurya", text: "Great learning experience. Practical ad setup and lead generation strategies were very useful.", link: "https://share.google/tWgSHh0jReLHnXBAn" },
  { name: "Neelu Khan", text: "Very affordable course compared to others. Highly recommended for work from home options.", link: "https://share.google/8NVIw0pFpn2dAcrCv" },
  { name: "amisha goyal", text: "Outstanding digital marketing course! The mentor is highly knowledgeable, and the support is top-notch.", link: "https://share.google/1f27tffrhrLYkB9Q3" },
  { name: "Nilofar digital", text: "My experience at devine academy was exceptional the curriculum was robust and engaging for all students", link: "https://share.google/NWZmxz6xDb8LrVHsV" },
  // Isha's review previously reused Amisha's share link. Until the correct link is
  // provided, point to the full Google reviews list rather than the wrong review.
  { name: "Isha Kaushik", text: "The certification program is great and Vivek sir explains everything in a very simple language.", link: GOOGLE_REVIEWS_URL },
];

export const FAQS = [
  {
    q: "Is this course suitable for complete beginners?",
    a: "Absolutely. The course starts from zero, with no prior marketing or technical knowledge needed. Mr. Vivek Maurya designed it specifically for people entering digital marketing for the first time.",
  },
  {
    q: "How do I access the course after payment?",
    a: "Right after a successful payment you receive login details on your email. The course runs in a mobile app, so you can learn 24/7 from your phone.",
  },
  {
    q: "Is there lifetime access?",
    a: "Yes. Once enrolled, you get lifetime access to all 30 video lessons and any future updates added to the curriculum.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Yes. On completion you receive a Digital Marketing certificate from Devine Digital Academy that you can show to clients and employers.",
  },
  {
    q: "Why is it priced at only ₹999?",
    a: "Our mission is to make quality skill development accessible to everyone. Institutes charge ₹10,000 to ₹20,000, and we believe cost should not stop talented people from growing.",
  },
  {
    q: "Can I earn money after this course?",
    a: "The course is built around practical, income-generating skills: running ads, getting clients, setting up freelance profiles and closing deals. Many students start earning within weeks.",
  },
];

// Phase tool badges only name tools the module titles themselves mention.

/** Hero campaign builder: each goal maps to the three modules that matter most for it. */
export const GOALS = [
  {
    id: "freelancing",
    label: "Freelancing",
    modules: ["07", "08", "12"],
    milestone: "Fiverr and Upwork profiles live, a price package ready, and a script to close your first client.",
  },
  {
    id: "job",
    label: "Get a job",
    modules: ["02", "09", "10"],
    milestone: "A live ad campaign you ran yourself and a client-ready report to show in interviews.",
  },
  {
    id: "side-income",
    label: "Side income",
    modules: ["04", "05", "06"],
    milestone: "A lead generation offer you can pitch to local shops, with the messages to send them.",
  },
  {
    id: "business",
    label: "Grow business",
    modules: ["02", "03", "11"],
    milestone: "Your own Facebook, Instagram and Google ads running, and a plan to scale what works.",
  },
] as const;

export function moduleByNo(no: string): Module {
  for (const group of CURRICULUM) {
    const found = group.modules.find((m) => m.no === no);
    if (found) return found;
  }
  throw new Error(`Unknown module ${no}`);
}

/**
 * "Spot the winning ad" challenge. The numbers are an illustrative example for
 * teaching, not results from a real campaign, and the page says so.
 */
export const CHALLENGE = {
  question: "Same budget, same week. Which ad got cheaper leads?",
  context: "A home-baking class spent ₹500 a day on each ad.",
  ads: [
    {
      id: "a",
      page: "Sweet Crumbs Bakery",
      headline: "BEST BAKING CLASSES IN TOWN!!",
      body: "Limited seats. Enroll now. Call today!",
      cta: "Learn more",
      ctr: "0.6%",
      cpl: "₹184",
      winner: false,
    },
    {
      id: "b",
      page: "Sweet Crumbs Bakery",
      headline: "Bake 5 cakes you can sell from home",
      body: "First class free on WhatsApp. Hindi and English.",
      cta: "Send message",
      ctr: "1.9%",
      cpl: "₹58",
      winner: true,
    },
  ],
  verdict: "Ad B names a result people want and an easy first step. Specific beats loud.",
  modules: ["02", "04"],
  shareText: "I spotted the winning ad in 5 seconds. Can you? Try the Devine Digital Academy challenge:",
};

/** What happens after someone taps Enroll. Sourced from the FAQ and the /success page. */
export const STEPS = [
  { title: "Enroll and pay", desc: "Enter your name, WhatsApp and email, then pay once on Razorpay." },
  { title: "Get your login", desc: "Login details arrive on your email right after payment." },
  { title: "Learn on your phone", desc: "30 video lessons in Hindi in the course app. Watch any time, for life." },
  { title: "Get certified", desc: "Finish the lessons and receive your certificate with online verification." },
];
