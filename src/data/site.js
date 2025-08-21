// src/data/site.js
export const site = {
  // Brand / header
  initials: "KG",
  name: "Kandur Ganesh",
  title: "Associate Software Engineer • Front-End Developer",
  location: "Hyderabad, Telangana, India",
  tagline: "Front-end specialist crafting distinctive, high-polish web apps.",

  // Contact
  email: "kandurganesh.kg@gmail.com",
  phone: "+91 7013154855",
  contact: {
    // Paste your Formspree endpoint, e.g. "https://formspree.io/f/abcd1234"
    formEndpoint: ""
  },

// --- socials: update your GitHub link ---
socials: [
  { label: "Email",    href: "mailto:kandurganesh.kg@gmail.com", icon: "Mail" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kandurganesh", icon: "Linkedin" },
  { label: "GitHub",   href: "https://github.com/GaneshKandur",   icon: "Github" } // ✅ your real profile
],

  // Hero (right side image can be a remote URL or a local file in /public)
  hero: {
  photo: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80", // put a file named desk.jpg in /public OR use a full URL
    headline: "Experienced software professional with a passion for building elegant, reliable solutions.",
    blurb:
    "I design and ship clean, user-focused software. My work spans accessible, high-quality interfaces and dependable backend services, with a focus on performance, maintainability, and clear communication."  },

  // About Me (used by About.jsx)
  aboutIntro:
    "I’m a front-end-leaning software engineer who loves turning product ideas into clean, performant UI. I care about component design, accessibility, and micro-interactions that make apps feel premium. When needed, I wire up APIs and data models with Node.js/Python and PostgreSQL to ship features end-to-end. I’ve contributed to geospatial workflows (ArcGIS/CoCon → IQGeo) and collaborated closely with clients to land the details.",
  bringToTable: [
    "Product-minded front-end: reusable components, design-system thinking, and accessible UI.",
    "Performance & quality: responsive layouts, a11y, clean state management, and code reviews.",
    "End-to-end delivery: comfortable shaping endpoints, data flows, and CI/CD for smooth releases.",
    "Clear collaboration: specs, PR reviews, and direct stakeholder communication."
  ],
  proficiency: [
    "Front-end: React, JavaScript (ES6+), HTML, CSS, Tailwind CSS, Ant Design",
    "Back-end: Node.js, Express, Python, REST APIs",
    "Data: PostgreSQL, SQL, MongoDB, Firebase",
    "Geospatial: ArcGIS, IQGeo",
    "Tools: Git/GitHub, GitHub Actions, Vercel, Jira, DBeaver, Postman"
  ],
  beyondCode: [
    "Volunteer: Comic-Con Hyderabad (operations & attendee experience).",
    "Fitness: consistent training; I bring energy, focus, and discipline to teams."
  ],


// --- projects: replace whole array with your repos ---
projects: [
  {
    title: "Rasp-Pi Health Monitoring",
    description: "Raspberry Pi–based device health/telemetry monitoring with sensor readouts and a simple dashboard/API.",
    tags: ["Python","Raspberry Pi","Flask/REST","Sensors"],
    code: "https://github.com/GaneshKandur/RASP-PI-HEALTH-MONITORING",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Ping Pong Game",
    description: "Classic 2D Ping Pong built with JS/Canvas — game loop, collisions, and keyboard controls.",
    tags: ["JavaScript","HTML5 Canvas","Game Loop","Physics"],
    code: "https://github.com/GaneshKandur/PING-PONG-GAME",
  image: "https://commons.wikimedia.org/wiki/Special:FilePath/Table_Tennis_racquet_and_ball_on_table_-_top_view.jpg"  },
  
  {
    title: "Delivery Page Clone",
    description: "Responsive landing page clone for a delivery service with clean layout and modern CSS.",
    tags: ["HTML","CSS","Responsive","Clone"],
    code: "https://github.com/GaneshKandur/DEVILERY-PAGE-CLONE",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80"
  }
],

  // Skills (front-end first, plus back-end & tools)
  skills: [
    // Front-end
    "React","JavaScript (ES6+)","HTML5","CSS3","Tailwind CSS","Ant Design",
    "Responsive UI","Accessibility (a11y)","Performance Optimization",

    // Back-end
    "Node.js","Express","Python","REST APIs",

    // Data
    "PostgreSQL","SQL","MongoDB","Firebase",

    // Geospatial
    "ArcGIS","IQGeo",

    // Tools & DevOps
    "Git","GitHub","GitHub Actions","Vercel","Jira","DBeaver","Postman",

    // Libraries (optional showcase)
    "Chart.js","Mapbox"
  ],

  // Experience (timeline)
  experience: [
    {
      company: "Tech Mahindra",
      role: "Associate Software Engineer",
      period: "Nov 2023 — Jun 2025",
      location: "Hyderabad, India",
      bullets: [
        "Built and maintained responsive React UI (Ant Design), creating reusable components and form flows.",
        "Integrated REST APIs and handled client-side state, validation, and error handling.",
        "Improved performance and accessibility (lazy loading, bundle sizing, semantic HTML).",
        "Migrated and managed geospatial data (ArcGIS/CoCon → IQGeo) and supported mapping/ETL workflows.",
        "Wrote SQL for PostgreSQL and debugged data issues using DBeaver; created internal docs and demos.",
        "Collaborated in Agile teams using Jira; performed code reviews and Git branching workflows."
      ]
    },
    {
      company: "Rakfor (Startup)",
      role: "Volunteer Software Engineer (Intern)",
      period: "Jul 2025 — Present",
      location: "Hyderabad, India",
      bullets: [
        "Rapid-prototype front-end features with React + Tailwind; defined component patterns and tokens.",
        "Built small Node/Express endpoints and connected to a database (PostgreSQL/MongoDB) for CRUD flows.",
        "Set up preview deployments on Vercel and basic CI with GitHub Actions for quick reviews.",
        "Worked with founders to triage issues and ship fast iterations with clear UX."
      ]
    }
  ]
}
