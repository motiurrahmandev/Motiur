// all projects

export type Project = {
  id: number;
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
  role: string;
  year: string;
  duration: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  results: { value: string; label: string }[];
  projectContent: { id: number; badge: string; title: string; description: string }[];
  process: string[];
  gallery?: { src: string; alt: string; caption?: string }[];
};

export const projects: Project[] = [


{
  id: 1,
  slug: "meta-ads-expert-portfolio",
  title: "Portfolio Website for a Meta Ads Expert",
  category: "Web Development",
  image:"/jubair.png", // replace with a real screenshot of the live site
  description:
    "A fast, clear portfolio for Jubair Aktar, a Meta Ads expert. It shows his work, explains his services, and makes it easy for brands to get in touch.",
  role: "Web Developer",
  year: "2026",
  duration: "2–3 Weeks", // VERIFY
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS", // VERIFY
    "Netlify",
  ],
  liveUrl: "https://jubairakter.netlify.app/",
  githubUrl: "", // add the repo link if it is public

  // Real counts from the live site. After testing, you can swap in Lighthouse scores.
  results: [
    { value: "4", label: "Core pages: Home, Projects, Blog and Contact" },
    { value: "4", label: "Case study pages built from one reusable template" },
    { value: "3", label: "Blog articles, ready for more" },
  ],

  projectContent: [
    {
      id: 1,
      badge: "overview",
      title: "A Portfolio That Sells Ad Expertise",
      description:
        "Jubair runs Meta ad campaigns for brands. He needed a website that shows his work, explains his services clearly, and gives new clients an easy way to reach him.",
    },
    {
      id: 2,
      badge: "requirements",
      title: "Work, Skills and Social Presence in One Place",
      description:
        "The site had to present his case studies, services, tools and results, link to his social channels, and keep the contact button one click away on every page.",
    },
    {
      id: 3,
      badge: "problems",
      title: "A Lot to Say, Little Time to Say It",
      description:
        "Brands decide quickly who to hire. Services, tools, results and articles all compete for attention, and some numbers are still being confirmed, so the site cannot claim more than it can prove.",
    },
    {
      id: 4,
      badge: "solutions",
      title: "A Clear Page Flow and Reusable Case Studies",
      description:
        "The homepage follows one simple order: intro, about, work, services, results, articles, FAQ and contact. Every case study uses the same template, so adding a project only means adding data. Figures that are not confirmed yet are labelled as such.",
    },
  ],

  process: [
    "Discovery & Content Planning",
    "Wireframing & Visual Design",
    "Development in Next.js",
    "Testing & Deployment",
  ],

  // gallery: [
  //   {
  //     src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
  //     alt: "Portfolio homepage",
  //     caption: "Replace with: a screenshot of the homepage hero.",
  //   },
  //   {
  //     src: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1600&q=80",
  //     alt: "Case study page",
  //     caption: "Replace with: a screenshot of one case study page.",
  //   },
  // ],
},

{
  id: 2,
  slug: "verdant-landscapes-website",
  title: "Verdant Landscapes Website",
  category: "Business Website",
  image:
    "/landscape.png", // same hero photo the live site uses
  description:
    "A concept website for an Austin landscape design studio. It shows off the gardens first, explains the services clearly, and turns visitors into quote requests.",
  role: "Web Designer & Developer", // VERIFY
  year: "2026",
  duration: "1–4 Weeks", // VERIFY
  stack: [
    "Next.js",
    "React",
    "TypeScript", // VERIFY
    "Tailwind CSS", // VERIFY
    "Responsive Design",
    "SEO & Metadata",
    "Vercel",
  ],
  liveUrl: "https://verdant-landscapes-eta.vercel.app/",
  githubUrl: "", // add the repo link if it is public

  // Real counts from the live site.
  results: [
    { value: "6", label: "Core pages: Home, About, Services, Projects, Contact and Quote" },
    { value: "5", label: "Services, each with its own clear section" },
    { value: "2", label: "Ways to convert: a quote request and click-to-call" },
  ],

  projectContent: [
    {
      id: 1,
      badge: "overview",
      title: "A Website as Considered as the Gardens",
      description:
        "Verdant is a concept studio that designs and builds high-end gardens in Austin, Texas. The brief was a website that feels as calm and well finished as its work, and that makes asking for a quote easy.",
    },
    {
      id: 2,
      badge: "requirements",
      title: "Show the Work, Explain the Service, Ask for the Quote",
      description:
        "The site needed to present the studio's story, five services, featured projects and client reviews, and keep the quote button and phone number within reach from the first screen to the footer.",
    },
    {
      id: 3,
      badge: "problems",
      title: "A Big Decision Made on a First Impression",
      description:
        "A landscape project takes weeks and a serious budget. Visitors judge quality from photos and trust within seconds, and they worry about what happens between the first call and the finished garden.",
    },
    {
      id: 4,
      badge: "solutions",
      title: "Photo-Led Pages and Proof Up Front",
      description:
        "A full-width hero photo and a featured project open the page, followed straight away by the rating, years in business and number of gardens built. Services, a four-step process with timeframes, and client stories answer the next questions in order.",
    },
    {
      id: 5,
      badge: "design",
      title: "Deep Green, Quiet Type, Plenty of Space",
      description:
        "A dark forest green sets the tone, and headings pair plain text with one italic phrase for warmth. Large photography does most of the talking, so the layout stays simple and generous with whitespace.",
    },
    {
      id: 6,
      badge: "outcome",
      title: "A Template Ready for a Real Client",
      description:
        "The site is fast, responsive and easy to extend. It includes a skip-to-content link and proper page metadata for search and social sharing. Swapping in a real studio's content would take hours, not weeks.",
    },
  ],

  process: [
    "Brand & Content Planning",
    "Wireframing & Visual Design",
    "Development in Next.js",
    "Testing & Deployment",
  ],

},


{
  id: 3,
  slug: "online-nutritionist-website",
  title: "Online Nutritionist Website",
  category: "Web Design",
  image:
    "/sami.png", // placeholder: replace with a real screenshot of the live site
  description:
    "A warm, clear website for certified nutritionist Sami Osman. It explains the one-to-one coaching, sells the food guides, and guides women to book a free consultation.",
  role: "Web Designer & Developer", // VERIFY
  year: "2026",
  duration: "2–3 Weeks", // VERIFY
  stack: [
    "WordPress",
    "Elementor",
    "UI/UX Design",
    "Responsive Design",
    
  ],
  liveUrl: "https://drsamiosman.com/",
  githubUrl: "",

  // Real counts from the live site, not business results.
  results: [
    { value: "7", label: "Pages: Home, About, Services, two program pages, Guides and Contact" },
    { value: "3", label: "Ways to get in touch: consultation booking, WhatsApp and email" },
    { value: "4", label: "Guides linked to a separate store with tracked referral links" },
  ],

  projectContent: [
    {
      id: 1,
      badge: "overview",
      title: "A Website That Feels Like the First Consultation",
      description:
        "Sami Osman is a certified nutritionist who works one to one with busy women and mothers. The site needed to feel as calm and personal as the coaching itself, and lead visitors to book a free consultation.",
    },
    {
      id: 2,
      badge: "requirements",
      title: "Explain Two Offers and Sell Guides",
      description:
        "The site had to present the nutritionist's story, a one-to-one coaching program, a lower-cost plan followed alone, and a library of printable guides, with a booking button and WhatsApp always in reach.",
    },
    {
      id: 3,
      badge: "problems",
      title: "Visitors Who Have Been Let Down Before",
      description:
        "Many visitors have tried strict diets and failed. They are cautious, short on time, and unsure which offer fits them. The guides also live on a separate store, so the journey between the two sites had to feel natural.",
    },
    {
      id: 4,
      badge: "solutions",
      title: "Start With Empathy, Then Make the Next Step Obvious",
      description:
        "The page opens by speaking to the diet-fatigue visitors know well, then shows a simple four-step process and the two offers side by side, each pointing to the other for visitors who need the alternative. One main call to action, booking a free consultation, repeats from the header to the footer, with WhatsApp always available.",
    },
    {
      id: 5,
      badge: "trust",
      title: "Credentials, Client Stories and Honest Limits",
      description:
        "Certifications and experience sit right under the hero, followed by real client stories and an FAQ that answers the biggest worries plainly. A clear note says the support works alongside a doctor, never instead of one, and results are never promised.",
    },
  ],

  process: [
    "Discovery & Content Planning",
    "Wireframing & Visual Design",
    "WordPress & Elementor Build",
    "Testing, SEO & Launch",
  ],

 
  
},

 
];



export  const services = [
    {
      id: 1,
      number: "01.",
      title: "Web Design & UI design",
      description:
        "Thoughtful, modern, and user-focused website designs that turn ideas into clear digital experiences.",
      offer: [
        "Website UI/UX",
        "Landing Page Design",
        "Business Websites",
        "Portfolio Websites",
        "Responsive Design",
        "Design Systems",
      ],
      techStack: [
        {
          name: "Figma",
          logo: "https://cdn.simpleicons.org/figma",
        },
        {
          name: "Framer",
          logo: "https://cdn.simpleicons.org/framer",
        },
      ],
    },
    {
      id: 2,
      number: "02.",
      title: "No-Code Development",
      description:
        "Fast, flexible websites built with modern no-code and low-code tools — without sacrificing design or functionality.",
      offer: [
        "Framer Websites",
        "Webflow Websites",
        "WordPress",
        "Elementor",
        "Shopify",
        "CMS Integration",
        "Website Customization",
      ],
      techStack: [
        {
          name: "Framer",
          logo: "https://cdn.simpleicons.org/framer",
        },
        {
          name: "Webflow",
          logo: "https://cdn.simpleicons.org/webflow",
        },
        {
          name: "WordPress",
          logo: "https://cdn.simpleicons.org/wordpress",
        },
        {
          name: "Elementor",
          logo: "https://cdn.simpleicons.org/elementor",
        },
        {
          name: "Shopify",
          logo: "https://cdn.simpleicons.org/shopify",
        },
      ],
    },
    {
      id: 3,
      number: "03.",
      title: "Frontend Development",
      description:
        "When templates aren't enough, I build custom frontend experiences with clean code, responsive layouts, and smooth interactions.",
      offer: [
        "React Applications",
        "Next.js Websites",
        "Custom UI",
        "Responsive Development",
        "Interactive Experiences",
        "API Integration",
      ],
      techStack: [
        {
          name: "React",
          logo: "https://cdn.simpleicons.org/react",
        },
        {
          name: "Next.js",
          logo: "https://cdn.simpleicons.org/nextdotjs",
        },
        {
          name: "Tailwind CSS",
          logo: "https://cdn.simpleicons.org/tailwindcss",
        },
        {
          name: "JavaScript",
          logo: "https://cdn.simpleicons.org/javascript",
        },
      ],
    },
  ];



 export const process = [
  {
    number: "01",
    title: "Discover & Define",
    description:
      "Understand the business, problem, target audience, project requirements, and goals before starting the work."
  },
  {
    number: "02",
    title: "Research & Design",
    description:
      "Research the industry and users, then create a clear structure and visual design focused on usability and user experience."
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Bring the design to life using the right tools and technology, with a focus on responsiveness, performance, and functionality."
  },
  {
    number: "04",
    title: "Review & Optimize",
    description:
      "Collect feedback, test the website across devices, fix issues, and refine the experience until everything feels polished."
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Complete the final checks, optimize the website, publish it, and make sure everything works smoothly for real users."
  }
];




//10 faws
// export const faqs = [
//   {
//     id: 1,
//     question: "What types of websites do you build?",
//     answer:
//       "I build modern, responsive websites for businesses, startups, agencies, and personal brands. Depending on the project, I work on business websites, landing pages, portfolios, WordPress websites, and custom frontend experiences."
//   },
//   {
//     id: 2,
//     question: "Which tools and technologies do you use?",
//     answer:
//       "I choose the tools based on the project's goals and requirements. I work with Figma, Framer, WordPress, Elementor, React, Next.js, and Tailwind CSS, using the right technology for each project."
//   },
//   {
//     id: 3,
//     question: "Can you redesign or improve an existing website?",
//     answer:
//       "Yes. I can redesign an existing website to improve its visual quality, user experience, responsiveness, performance, and overall conversion potential while keeping the useful parts of the existing site."
//   },
//   {
//     id: 4,
//     question: "Do you design the website before development?",
//     answer:
//       "Yes. For projects that require custom design, I first understand the goals and audience, research the project, plan the structure, and create the visual direction before moving into development."
//   },
//   {
//     id: 5,
//     question: "How do you make sure a website is user-friendly?",
//     answer:
//       "I focus on clear content structure, intuitive navigation, responsive layouts, readable typography, visual hierarchy, and purposeful interactions so visitors can quickly understand the website and take the intended action."
//   },
//   {
//     id: 6,
//     question: "How long does it take to complete a website?",
//     answer:
//       "The timeline depends on the project's scope, number of pages, functionality, and feedback process. A simple landing page may take a few days, while a larger website or custom frontend project can take several weeks."
//   },
//   {
//     id: 7,
//     question: "Do you optimize websites for performance?",
//     answer:
//       "Yes. I consider performance throughout the development process by optimizing images, layouts, assets, code, and other elements that can affect loading speed and the overall user experience."
//   },
//   {
//     id: 8,
//     question: "Can you integrate custom functionality into a website?",
//     answer:
//       "Yes. When a project requires functionality beyond standard website features, I can build or integrate custom frontend components, APIs, forms, CMS functionality, and other project-specific features."
//   },
//   {
//     id: 9,
//     question: "Will the website work on mobile and tablet devices?",
//     answer:
//       "Yes. Responsive design is an important part of my process. I make sure the website adapts properly to desktop, tablet, and mobile screen sizes."
//   },
//   {
//     id: 10,
//     question: "What do you need from me to start a project?",
//     answer:
//       "I usually start by understanding your business, goals, target audience, required pages, content, references, and any specific functionality you need. This helps define the right direction before the project begins."
//   }
// ];


export const faqs = [
  {
    id: 1,
    question: "What types of websites do you build?",
    answer:
      "I build modern, responsive websites for businesses, startups, agencies, and personal brands, including business websites, landing pages, portfolios, WordPress websites, and custom frontend experiences.",
  },
  {
    id: 2,
    question: "Which tools and technologies do you use?",
    answer:
      "I choose the right tools based on the project's goals and requirements. I work with Figma, Framer, WordPress, Elementor, React, Next.js, and Tailwind CSS.",
  },
  {
    id: 3,
    question: "Can you redesign or improve an existing website?",
    answer:
      "Yes. I can redesign existing websites to improve their visual quality, user experience, responsiveness, performance, and overall conversion potential.",
  },
  {
    id: 4,
    question: "How do you make sure a website is user-friendly?",
    answer:
      "I focus on clear content structure, intuitive navigation, responsive layouts, readable typography, visual hierarchy, and purposeful interactions so visitors can easily understand the website and take action.",
  },
  {
    id: 5,
    question: "How long does it take to complete a website?",
    answer:
      "The timeline depends on the project's scope, number of pages, functionality, and feedback process. A simple landing page may take a few days, while a larger website can take several weeks.",
  },
  {
    id: 6,
    question: "Do you optimize websites for performance?",
    answer:
      "Yes. I consider performance throughout the development process by optimizing images, assets, code, and other elements that can affect loading speed and the overall user experience.",
  },
];







export type Service = (typeof services)[number];
export type ProcessStep = (typeof process)[number];
export type Faq = (typeof faqs)[number];
