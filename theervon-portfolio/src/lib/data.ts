export const SITE = {
  name: "Theervon",
  founder: "Thinakar K.",
  tagline: "Ideas into Digital Reality.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theervon.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "theervon@gmail.com",
  phone: "+91 96768 43210",
  location: "Chennai, Tamil Nadu, India",
  hours: "Monday to Saturday, 9 AM to 6 PM",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};
export const waLink = (msg = "Hi Theervon, I'd like to discuss a project.") =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : "/contact";

export const NAV = [
  ["Home", "/"], ["Services", "/services"], ["Our Work", "/projects"],
  ["About", "/about"], ["Process", "/process"], ["Contact", "/contact"],
] as const;

export const PROJECT_TYPES = ["Website Development", "E-commerce & Digital Catalogues", "Web Application Development", "Custom Software Development", "AI & Machine Learning", "Mobile Application Development", "Maintenance & Technical Support", "Other"] as const;
export const BUDGETS = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000+", "Not sure yet"] as const;

export const SERVICES = [
 {
  "slug": "website-development",
  "title": "Website Development",
  "desc": "Business, corporate and landing page websites, plus redesigns.",
  "problems": [
   "Customers can't find you online",
   "An outdated site that fails on phones"
  ],
  "includes": [
   "Responsive pages",
   "On-page SEO",
   "Enquiry form",
   "Deployment and handover"
  ],
  "tech": [
   "Next.js",
   "React",
   "Tailwind CSS"
  ],
  "q": "Can you redesign my current site?",
  "a": "Yes. We review what works today and keep it while rebuilding the rest.",
  "type": "Website Development"
 },
 {
  "slug": "ecommerce-development",
  "title": "E-commerce & Digital Catalogues",
  "desc": "Online stores, product catalogues and enquiry-based ordering.",
  "problems": [
   "Sharing products one photo at a time",
   "Orders getting lost in chats"
  ],
  "includes": [
   "Product catalogue",
   "Cart or enquiry flow",
   "Mobile-first browsing"
  ],
  "tech": [
   "Next.js",
   "Node.js",
   "MongoDB"
  ],
  "q": "Do I need online payments?",
  "a": "No. A catalogue with enquiry ordering is often enough to start.",
  "type": "E-commerce & Digital Catalogues"
 },
 {
  "slug": "web-application-development",
  "title": "Web Application Development",
  "desc": "Dashboards, customer portals, management platforms and SaaS products.",
  "problems": [
   "Work spread across spreadsheets",
   "No single view of operations"
  ],
  "includes": [
   "User roles and login",
   "Dashboards",
   "API and database"
  ],
  "tech": [
   "React",
   "Node.js",
   "MongoDB",
   "MySQL"
  ],
  "q": "Can it be built in stages?",
  "a": "Yes. We start with the core workflow and add features in milestones.",
  "type": "Web Application Development"
 },
 {
  "slug": "custom-software-development",
  "title": "Custom Software Development",
  "desc": "Workflow tools, API integrations and internal systems.",
  "problems": [
   "Off-the-shelf tools don't fit",
   "Repeated manual data entry"
  ],
  "includes": [
   "Scoped feature plan",
   "Integrations",
   "Documentation"
  ],
  "tech": [
   "Python",
   "Node.js",
   "REST APIs"
  ],
  "q": "Can it connect to tools we use?",
  "a": "Usually, if the tool offers an API. We check during discovery.",
  "type": "Custom Software Development"
 },
 {
  "slug": "ai-ml-solutions",
  "title": "AI & Machine Learning",
  "desc": "AI integration, automation, data analysis and predictive features.",
  "problems": [
   "Slow repetitive review work",
   "Data that isn't informing decisions"
  ],
  "includes": [
   "Feasibility check",
   "Model or API integration",
   "Performance review"
  ],
  "tech": [
   "Python",
   "AI/ML",
   "REST APIs"
  ],
  "q": "Is AI right for my problem?",
  "a": "We check feasibility first and say so if a simpler method works.",
  "type": "AI & Machine Learning"
 },
 {
  "slug": "mobile-app-development",
  "title": "Mobile Application Development",
  "desc": "Android and cross-platform business applications.",
  "problems": [
   "Staff or customers work on the move",
   "A website alone isn't enough"
  ],
  "includes": [
   "App screens and flows",
   "Backend connection",
   "Release support"
  ],
  "tech": [
   "Cross-platform frameworks",
   "REST APIs"
  ],
  "q": "Android or both platforms?",
  "a": "We decide with you based on who will use the app and your budget.",
  "type": "Mobile Application Development"
 },
 {
  "slug": "maintenance-support",
  "title": "Maintenance & Technical Support",
  "desc": "Fixes, updates and improvements for sites already live.",
  "problems": [
   "Broken forms or pages",
   "No one to make changes"
  ],
  "includes": [
   "Bug fixes",
   "Dependency updates",
   "Content and performance changes"
  ],
  "tech": [
   "Next.js",
   "Node.js",
   "Firebase"
  ],
  "q": "Can you maintain a site you didn't build?",
  "a": "Possibly. We review the code first.",
  "type": "Maintenance & Technical Support"
 }
];

export const PROJECTS = [
  { slug: "devstudenttools", name: "DevStudentTools", category: "Web platform", visible: true, image: "", live: "", repo: "",
    summary: "An online tools platform for students and developers.",
    problem: "Students and developers lose time hunting across many sites for small utilities.",
    solution: "A single, fast platform that brings useful tools together behind a clean, consistent interface.",
    features: ["Multiple tool interfaces in one place", "Instant in-browser results", "Responsive layout", "Fast page loads"],
    tech: ["Next.js", "React", "JavaScript"] },
  { slug: "tailorsmade", name: "Tailorsmade", category: "Client website", visible: true, image: "", live: "", repo: "",
    summary: "Modernisation and migration of a client's tailoring website.",
    problem: "The client's website needed modernising and a dependable way to receive enquiries.",
    solution: "Rebuilt as a static Next.js site on Firebase Hosting, with enquiries handled through Google Sheets.",
    features: ["Website migration", "Enquiry workflow", "Analytics setup"],
    tech: ["Next.js", "Firebase Hosting", "Google Sheets", "Google Analytics 4", "Google Tag Manager"] },
  { slug: "student-document-alignment-platform", name: "Student Document Alignment Platform", category: "AI/ML & automation", visible: true, image: "", live: "", repo: "",
    summary: "A document alignment and processing project for student documents.",
    problem: "Preparing documents to a required format by hand is slow and error-prone.",
    solution: "An application that processes uploaded documents and aligns them to the required layout.",
    features: ["Document upload and processing", "Automated alignment", "Preview of results"],
    tech: ["Python", "React", "REST APIs"] },
];
export const visibleProjects = () => PROJECTS.filter((p) => p.visible);

export const PROCESS = [
  ["Discovery & requirements", "We talk through your idea, goals, budget and expectations so nothing is guessed."],
  ["Planning & proposal", "You receive a clear scope, feature list, technology choice, timeline and estimated cost."],
  ["UI/UX & design", "Layouts, user flows and interface designs are prepared and reviewed with you."],
  ["Development", "Frontend, backend, database and integrations are built in reviewable milestones."],
  ["Testing & review", "Functionality, responsiveness, browser compatibility and performance are tested."],
  ["Deployment & handover", "The project goes live and you receive the agreed documentation and handover."],
] as const;

export const WHY = [
  ["Practical approach", "Every decision starts from your requirements, not from a trend."],
  ["Responsive by default", "Layouts are built and tested from 320px phones to wide desktops."],
  ["Modern technology", "Next.js, React, TypeScript and Node.js for fast, maintainable products."],
  ["Clear communication", "Plain-language updates and a defined process from first call to handover."],
  ["Built to be found", "Technical SEO and performance are part of the build, not an add-on."],
] as const;

export const SKILLS = [
  ["Frontend", "React.js, Next.js, JavaScript"], ["Backend", "Node.js, Python"], ["APIs", "REST APIs"],
  ["Database", "MongoDB, MySQL"], ["Tools", "Git, GitHub"], ["Additional", "AI/ML, IoT"],
] as const;
