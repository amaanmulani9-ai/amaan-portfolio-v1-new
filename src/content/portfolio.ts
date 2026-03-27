import type { PortfolioContent } from "../types/portfolio";

export const portfolioContent: PortfolioContent = {
  meta: {
    title: "Amaan Mulani | Spider-Red Portfolio",
    description:
      "Entry-level Web Developer and Full-Stack Developer portfolio with a cinematic red-lime visual system, premium scroll motion, and content sourced from Amaan's live portfolio."
  },
  hero: {
    availability: "Open to internships, freelance work, and junior developer roles",
    yearLabel: "2026 portfolio edition",
    eyebrow: "Amaan Asif Mulani",
    firstName: "Amaan",
    lastName: "Mulani",
    role: "Entry-level Web Developer / Full-Stack Developer",
    intro:
      "Entry-level Web Developer and Full-Stack Developer with hands-on experience in Python, Django, React, and AWS cloud services. Skilled in building responsive web applications, developing RESTful APIs, and deploying scalable solutions on AWS. Experienced in database management, backend logic, and cloud infrastructure. Currently pursuing an M.Sc. in Information Technology.",
    bullets: [
      "Hands-on experience in Python, Django, React, and AWS cloud services.",
      "Builds responsive web applications, RESTful APIs, and database-backed systems.",
      "Project work spans AI diagnosis, finance tracking, e-commerce, and robotics."
    ],
    motionPhrases: [
      "Full Stack Developer",
      "Python Django Builder",
      "Cloud and API Mindset",
      "AI and Systems Learner"
    ],
    resumeHref: "/amaan.pdf",
    resumeSummary: [
      "Entry-level Web Developer / Full-Stack Developer profile",
      "Projects across Django, Flask, PHP, React, AWS, and Arduino",
      "Includes education, skills, certificates, and contact details"
    ]
  },
  marqueeItems: [
    "Full Stack Web",
    "Django APIs",
    "Responsive Interfaces",
    "Cloud Workflows",
    "AWS Services",
    "Robotics Logic",
    "Production UI",
    "Database Systems"
  ],
  about: {
    eyebrow: "About Me",
    title: "Professional profile and hands-on project depth",
    description:
      "Amaan's current portfolio content is reorganized into the same scene-based rhythm as the reference site: profile first, then GitHub-style activity, stack visibility, proof points, and capability cards.",
    portraitSrc: "/amaan-portrait.jpg",
    portraitAlt: "Portrait of Amaan Mulani",
    leadQuote:
      "I'm Amaan - an entry-level developer building full-stack web apps, backend systems, and practical software that solves real problems.",
    profileFacts: [
      { label: "Role", value: "Entry-level Web Developer / Full-Stack Developer" },
      { label: "Location", value: "Malad (E), Mumbai 97, India" },
      { label: "Languages", value: "English, Hindi, Marathi" }
    ],
    summaryCards: [
      {
        title: "Development profile",
        description:
          "Comfortable working across backend logic, responsive interfaces, API integration, and deployment-oriented thinking. The resume highlights practical work in Python, Django, Flask, PHP, React, MySQL, and AWS-backed development."
      },
      {
        title: "Hands-on project range",
        description:
          "Project experience includes AI-based diagnosis systems, finance tracking, shopping and jewellery management systems, and Arduino-based robotics with fire detection and SMS alerts."
      }
    ],
    capabilityCards: [
      {
        id: "fullstack",
        kicker: "01",
        title: "Full-stack web development",
        description:
          "Builds database-driven web apps with frontend, backend, CRUD operations, authentication, and responsive layouts."
      },
      {
        id: "python",
        kicker: "02",
        title: "Python and framework work",
        description:
          "Hands-on work with Django, Flask, TensorFlow, OpenCV, and backend logic for data-heavy or AI-supported applications."
      },
      {
        id: "cloud",
        kicker: "03",
        title: "Cloud and deployment mindset",
        description:
          "Comfortable with AWS services, REST APIs, databases, and the infrastructure side of building scalable applications."
      },
      {
        id: "hardware",
        kicker: "04",
        title: "Robotics and IoT",
        description:
          "Experience integrating sensors, GSM modules, motor drivers, and Arduino-based control systems for real-world hardware projects."
      }
    ],
    githubActivity: {
      title: "GitHub Activity",
      profileHref: "https://github.com/amaan0920",
      months: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
      dayLabels: ["Mon", "Wed", "Fri"],
      weeks: [
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 1],
        [0, 0, 0, 0, 1, 2, 1],
        [0, 0, 0, 1, 2, 3, 2],
        [0, 0, 1, 2, 2, 3, 2],
        [0, 1, 2, 3, 2, 4, 2],
        [1, 2, 2, 3, 4, 2, 3],
        [2, 3, 2, 4, 3, 4, 2]
      ]
    },
    skills: [
      "Python",
      "PHP",
      "Java",
      "ReactJS",
      "Django",
      "Flask",
      "REST APIs",
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "MS SQL",
      "AWS",
      "Git",
      "GitHub",
      "Linux",
      "Arduino",
      "Raspberry Pi"
    ],
    stats: [
      { value: 5, suffix: "+", label: "Projects built" },
      { value: 8, suffix: "+", label: "Certificates listed" },
      { value: 20, suffix: "+", label: "Core skills used" },
      { value: 3, label: "Languages known" }
    ]
  },
  projects: {
    eyebrow: "Projects",
    title: "Featured builds across AI, business systems, and hardware",
    description:
      "The reference site uses a guided project showcase, so these five builds are adapted into a left-rail list with one active feature panel at a time.",
    items: [
      {
        id: "mediscan-ai",
        indexLabel: "01",
        title: "MediScanAI - Intelligent Diagnosis System",
        category: "Python / TensorFlow / OpenCV / Flask",
        year: "2026",
        description:
          "Developed an AI-based diagnostic system that processed 200+ medical images, supported 20+ test uploads per session, and improved diagnostic reliability with neural network based classification and anomaly detection.",
        tags: ["AI/ML", "Medical imaging", "Flask app"],
        note: "Detailed walkthrough available in the resume and on request."
      },
      {
        id: "finance-tracker",
        indexLabel: "02",
        title: "Finance Tracking App",
        category: "Python / Django / HTML / CSS",
        year: "2025",
        description:
          "Built a full-stack Django application to manage 500+ financial transactions, including loans, repayments, balances, dashboards, filters, and responsive views for desktop and mobile.",
        tags: ["Django", "Dashboards", "Transaction tracking"],
        note: "Focused on workflow clarity, filtering, and practical dashboard UX."
      },
      {
        id: "jewellery-management",
        indexLabel: "03",
        title: "Jewellery Shop Management System",
        category: "PHP / MySQL / HTML / CSS / JavaScript",
        year: "2025",
        description:
          "Created a real-world management system for inventory, billing, customer records, role-based admin access, and 300+ product records with optimized MySQL queries.",
        tags: ["Inventory", "Admin auth", "CRUD"],
        note: "Built around day-to-day business operations and record management."
      },
      {
        id: "shopping-website",
        indexLabel: "04",
        title: "Shopping Website Development",
        category: "PHP / MySQL / Bootstrap",
        year: "2024",
        description:
          "Developed a shopping website with product CRUD, secure user registration and login, account management, and responsive storefront interfaces across devices.",
        tags: ["E-commerce", "Authentication", "Responsive UI"],
        note: "Designed to cover the full storefront flow from browsing to account handling."
      },
      {
        id: "fire-alert-robot",
        indexLabel: "05",
        title: "Arduino Fire Detecting and SMS Alert Robot Car",
        category: "Arduino / Embedded C++ / GSM",
        year: "2024",
        description:
          "Designed a robot car that detects fire with flame and temperature sensors, navigates toward the source, triggers suppression logic, and sends real-time SMS alerts through a GSM module.",
        tags: ["Robotics", "IoT", "Automation"],
        note: "Blends software logic with hardware integration and real-world alerts."
      }
    ]
  },
  journey: {
    eyebrow: "Journey",
    title: "Education, upskilling, and the path behind the portfolio",
    description:
      "The experience scene in the reference site is translated here into an education-and-learning timeline, using Amaan's actual study path and bootcamp momentum.",
    stages: [
      {
        id: "01",
        title: "Master of Science in Information Technology",
        subtitle:
          "Chikitsak Samuha's Sir Sitaram and Lady Shantabai Patkar-Varde College, Mumbai University",
        status: "Current",
        description:
          "Currently pursuing M.Sc. IT while sharpening full-stack fundamentals, systems thinking, and deployment confidence through practical builds.",
        period: "2024 - Present",
        tone: "current",
        badgeVariant: "lime",
        accentLabel: "Current focus"
      },
      {
        id: "02",
        title: "Bachelor of Science in Information Technology",
        subtitle:
          "Nirmala Memorial Foundation College of Commerce and Science, Mumbai University",
        status: "Completed",
        description:
          "Built the technical base across programming, databases, and web systems, finishing with a CGPA of 7.06 / 10.",
        period: "2021 - 2024",
        tone: "completed",
        badgeVariant: "neutral",
        accentLabel: "CGPA 7.06 / 10"
      },
      {
        id: "03",
        title: "Higher Secondary and Continuous Bootcamp Learning",
        subtitle:
          "Maharashtra Board foundations plus self-driven React, Node, SQL, JavaScript, and Python practice",
        status: "Ongoing",
        description:
          "Higher Secondary Certificate completed with 75.5%, followed by continuous upskilling through targeted bootcamps and hands-on portfolio work.",
        period: "2019 - 2026",
        tone: "upcoming",
        badgeVariant: "red",
        accentLabel: "75.5% HSC"
      }
    ],
    certificates: [
      "React JS Node Mastery Boot Camp",
      "C Programming Essential Bootcamp",
      "SQL Essential Bootcamp",
      "Java Programming Essential Bootcamp",
      "Python Programming Essential Bootcamp",
      "JavaScript Programming Essential Bootcamp",
      "Node.js Bootcamp",
      "YouTube Clone API Bootcamp"
    ]
  },
  contact: {
    eyebrow: "Contact",
    title: "Build something sharp, reliable, and production-minded",
    description:
      "Reach out for internships, junior full-stack roles, freelance builds, or project collaborations. The contact form can send through Formspree when configured, and it falls back to your mail app otherwise.",
    leadTitle: "Let's build something",
    methods: [
      {
        label: "Email",
        value: "Amaanmulani9@gmail.com",
        href: "mailto:Amaanmulani9@gmail.com"
      },
      {
        label: "Phone",
        value: "+91 93248 32187",
        href: "tel:+919324832187"
      },
      {
        label: "Location",
        value: "Malad (E), Mumbai 97, India",
        href: "#contact"
      }
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/amaan0920" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/amaan.mulani_?igsh=b3E2bWdyNjZldndn"
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/amaan-m-b51773312"
      }
    ],
    socialCards: [
      {
        label: "GitHub",
        href: "https://github.com/amaan0920",
        handle: "amaan0920"
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/amaan.mulani_?igsh=b3E2bWdyNjZldndn",
        handle: "@amaan.mulani_"
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/amaan-m-b51773312",
        handle: "amaan-m-b51773312"
      }
    ]
  },
  footer: {
    role: "Entry-level Web Developer / Full-Stack Developer",
    location: "Mumbai, India"
  }
};
