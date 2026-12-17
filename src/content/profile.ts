/**
 * Centralized content for Emillyn Muniz's portfolio.
 * Edit this file to update the site copy, links, and lists.
 * The components only render what lives here.
 *
 * Known gaps (not invented): personal photo, GitHub,
 * public email, and resume PDF. When they exist, add the
 * fields to `profile.links` and the buttons will appear.
 */

export const profile = {
  name: "Emillyn Muniz",
  initials: "EM",
  role: "Software Engineer @ Nubank",
  headline:
    "Software Engineer @ Nubank | Clojure • Datomic • React • TypeScript | Microservices and high-scale platforms",
  location: "Praia Grande, São Paulo, Brazil",
  quote: "Wherever you go, go with all your heart.",
  summary:
    "I'm a Software Engineer at Nubank since 2022, where I build high-scale distributed platforms with Clojure, Datomic, and React. I really enjoy turning complex problems into reliable products that people can use with confidence. Today I work in the Credit Card product area on the new architecture that helps our platform expand into new countries. Before that, on the Marketing & Messaging platform team, I helped build Template Studio, part of a notifications system delivering more than 9 billion messages per month across Brazil, Mexico, and Colombia.",
  links: {
    linkedin: "https://www.linkedin.com/in/emimuniz/",
    // github: "", // TODO: add when confirmed
    // resumePdf: "", // TODO: add resume PDF to public/
  },
} as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "signals", label: "Signals" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "cases", label: "Cases" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

/** Signals panel: a quick read for recruiters. */
export const signals = [
  {
    value: "9B+",
    label: "notifications per month",
    detail:
      "The Marketing & Messaging notifications system at Nubank, across 3 countries and 5 channels.",
  },
  {
    value: "3 countries",
    label: "BR • MX • CO",
    detail:
      "Customer communications for Brazil, Mexico, and Colombia: push, email, SMS, WhatsApp, and in-app messages.",
  },
  {
    value: "Since 2022",
    label: "at Nubank",
    detail:
      "From messaging platforms to the new credit card architecture built for international expansion.",
  },
  {
    value: "9.5",
    label: "final project grade",
    detail:
      "A facial recognition app to support people with Alzheimer's, at Universidade Santa Cecília.",
  },
] as const;

export const recruiterNotes = [
  "Backend and platform work in Clojure and Datomic, with React and TypeScript on the front end.",
  "Experience with very high throughput distributed systems and multi-country architecture.",
  "A fintech path through Nubank and Creditas, plus financial market systems at BDS.",
  "A strong focus on reliability, observability, and automated testing.",
] as const;

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  discreet?: boolean;
  description: string;
  highlights: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    company: "Nubank",
    role: "Software Engineer",
    period: "Sep 2024 to present",
    current: true,
    description:
      "I'm a Software Engineer in the Credit Card product area, where I work on the new architecture that helps Nubank's credit card platform expand into new countries. It's part of an exciting international chapter, with Nubank's launch in the United States and Nu Global connecting more than 35 countries across Latin America and Europe.",
    highlights: [
      "I build and evolve high-scale distributed microservices with Clojure and Datomic, using functional programming and the engineering practices I care about.",
      "I contribute to a platform architecture designed for multiple products and geographies, keeping reusable platform capabilities separate from country specific rules and regulations.",
      "I focus on reliability, observability, and operational excellence, from solution design to testing and production monitoring.",
      "I'm proud to be part of the engineering organization behind a platform serving more than 140 million customers across Brazil, Mexico, and Colombia.",
    ],
    tech: ["Clojure", "Datomic", "Microservices", "Software observability"],
  },
  {
    company: "Nubank",
    role: "Associate Software Engineer",
    period: "Apr 2022 to Sep 2024",
    description:
      "I worked on the Marketing & Messaging platform team, where I helped build and evolve the systems that send customer communications at a very large scale. I loved making something complex feel simple for the people using it.",
    highlights: [
      "I helped build Template Studio, a self-service platform where anyone at Nubank can create a communication template and send it to customers in just a few seconds.",
      "I built and evolved high-throughput backend microservices in a distributed notifications system delivering more than 9 billion notifications per month across Brazil, Mexico, and Colombia.",
      "I worked with Clojure, Datomic, and functional programming, caring about reliability and observability.",
      "I supported push, email, SMS, WhatsApp, and in-app messages, helping customers get the right message at the right time.",
      "I collaborated with multidisciplinary teams in an agile environment, with a focus on quality, testing, and continuous improvement.",
    ],
    tech: ["Clojure", "Datomic", "React"],
  },
  {
    company: "Creditas",
    role: "Software Engineer I",
    period: "Sep 2021 to Apr 2022",
    location: "São Paulo, Brazil",
    description:
      "I worked on the Home Equity product, Creditas' loan secured by real estate, where customers use their property as collateral to access credit with lower interest rates and longer terms. I really enjoyed working on a product that could make such a meaningful difference for people.",
    highlights: [
      "I built the entire financing application screen, the entry point of the customer journey.",
      "I supported bug fixes across the customer pipeline, helping applicants move forward without friction toward contracting.",
      "I worked full-stack on a real credit product, connecting the customer experience with backend services.",
    ],
    tech: ["Kotlin", "Spring Boot", "Node.js", "React", "NestJS", "TypeScript"],
  },
  {
    company: "Creditas",
    role: "Tech Intern",
    period: "Jan 2021 to Sep 2021",
    description:
      "I joined Creditas through Academy Tech, its full-stack training program, where I learned Node.js, React, and NestJS and got ready to work on real product squads.",
    highlights: ["Intensive full-stack training at Academy Tech"],
    tech: ["Node.js", "React", "NestJS"],
  },
  {
    company: "BDS DataSolution",
    role: "Backend Developer Intern",
    period: "Aug 2019 to Dec 2020",
    location: "Santos, Brazil",
    description:
      "I worked as a Backend Developer Intern at BDS DataSolution, a company with more than 20 years in the market providing risk management systems for major financial market players. It was a great place to build my backend foundations.",
    highlights: [
      "I built APIs for internal risk management systems using ASP.NET Core (C#) and SQL, with clean architecture and object-oriented design.",
      "I applied practices I still carry with me, including SOLID principles, Entity Framework Core, and MySQL.",
      "I also built screens for the company's internal systems, collaborating across the full development cycle.",
    ],
    tech: ["C#", "ASP.NET Core", "SQL", "Entity Framework Core", "MySQL"],
  },
  {
    company: "USIMINAS",
    role: "Information Technology Intern",
    period: "Sep 2018 to Jul 2019",
    location: "Cubatão, Brazil",
    description:
      "I worked as an Information Technology Intern at Usiminas, one of Brazil's largest flat steel producers, at the Cubatão plant. It was an important early step in my technology journey.",
    highlights: [
      "I worked with IT infrastructure and internal systems, supporting the technology operations that keep a large industrial plant running.",
      "I learned how much reliable systems matter for the people who depend on them every day.",
    ],
    tech: ["IT infrastructure", "Internal systems"],
  },
  {
    company: "Tribunal de Justiça de São Paulo",
    role: "Receptionist",
    period: "2014",
    location: "Guarujá, Brazil",
    discreet: true,
    description:
      "I worked as a Receptionist at the Tribunal de Justiça de São Paulo, in the Forum of Guarujá. It was my first professional experience, and it taught me a lot about helping people with care and patience.",
    highlights: [
      "I welcomed and assisted the public, giving guidance and information to the people who came to the forum.",
      "I supported the administrative routines of the forum, helping with day-to-day organization and service.",
    ],
    tech: [],
  },
];

export const stackGroups = [
  {
    title: "Backend and platform",
    items: [
      "Clojure",
      "Datomic",
      "Microservices",
      "Functional programming",
      "Kotlin",
      "Spring Boot",
      "Node.js",
      "NestJS",
      "Java",
      "C#",
      "SQL",
      "REST API",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS"],
  },
  {
    title: "Cloud and quality",
    items: [
      "Amazon Web Services",
      "Docker",
      "Git",
      "Software observability",
      "Automated software testing",
      "Python",
    ],
  },
] as const;

export const cases = [
  {
    title: "Template Studio",
    context: "Nubank • Marketing & Messaging",
    problem:
      "Creating a new customer communication depended on the engineering team, even for simple messages.",
    solution:
      "A self-service platform where anyone at Nubank can create a template and send it to customers in just a few seconds, on top of the existing notifications system.",
    impact:
      "Autonomy for teams and a scale of more than 9 billion notifications per month across Brazil, Mexico, and Colombia, through push, email, SMS, WhatsApp, and in-app messages.",
    tech: ["Clojure", "Datomic", "React"],
  },
  {
    title: "Multi-country credit card platform",
    context: "Nubank • Credit Card",
    problem:
      "Expanding a credit card platform into new countries means separating local rules and regulations from reusable platform capabilities, without losing reliability.",
    solution:
      "A new credit card architecture designed for multiple products and geographies, in the context of Nubank's international expansion, with the United States launch and Nu Global connecting more than 35 countries.",
    impact:
      "A foundation to grow beyond Brazil, Mexico, and Colombia, serving more than 140 million customers today.",
    tech: ["Clojure", "Datomic", "Microservices", "Software observability"],
  },
  {
    title: "Financing application screen",
    context: "Creditas • Home Equity",
    problem:
      "People looking for a loan secured by real estate need a clear and frictionless application journey. It is the first step of a big financial decision.",
    solution:
      "I built the entire financing application screen and supported bug fixes across the customer pipeline, using Kotlin, Spring Boot, Node.js, React, and NestJS.",
    impact:
      "A complete and more reliable application journey for customers, from the first screen to contracting.",
    tech: ["Kotlin", "Spring Boot", "Node.js", "React", "NestJS", "TypeScript"],
  },
] as const;

export const education = {
  degree: "Bachelor's Degree in Information Systems",
  school: "Universidade Santa Cecília",
  period: "2018 to 2021",
  detail:
    "Final project graded 9.5 out of 10: using artificial intelligence to support facial recognition for people living with Alzheimer's.",
  coauthors:
    "Built with Aryanne Silva, Larissa Souza, Claudio Adalberto, and Octávio Martins.",
  videos: [
    {
      label: "Caregiver and family module demo",
      href: "https://www.youtube.com/watch?v=qtT6mF15il8",
    },
    {
      label: "Module for the person living with Alzheimer's demo",
      href: "https://www.youtube.com/watch?v=eTKs3heUDxU",
    },
  ],
} as const;

export const aboutParagraphs = [
  "I'm a Software Engineer at Nubank since 2022, where I build high-scale distributed platforms with Clojure, Datomic, and React. I really enjoy turning complex problems into reliable products that people can use with confidence.",
  "Today, I work in the Credit Card product area on the new architecture that enables Nubank's credit card platform to expand into new countries, as Nubank grows internationally with its launch in the United States and Nu Global, connecting more than 35 countries across Latin America and Europe. It's exciting to help build something with such a wide reach.",
  "Previously, on the Marketing & Messaging platform team, I helped build Template Studio, a self-service platform where anyone at Nubank can create a communication template and send it to customers in just a few seconds. I also worked on services in a high-throughput notifications system delivering more than 9 billion notifications per month across Brazil, Mexico, and Colombia, through push, email, SMS, WhatsApp, and in-app messages.",
  "Before Nubank, I worked at Creditas on the Home Equity product, the loan secured by real estate, where I built the entire financing application screen and supported bug fixes across the customer pipeline, using Kotlin, Spring Boot, Node.js, React, and NestJS. My backend foundation came from internships at BDS DataSolution, working with ASP.NET Core and SQL on risk management systems for the financial market, and at Usiminas, in IT infrastructure and internal systems. Those early experiences taught me a lot about building software that people rely on every day.",
  "I hold a bachelor's degree in Information Systems from Universidade Santa Cecília, where my final project was a facial recognition app to support people with Alzheimer's, graded 9.5 out of 10. I'm proud of that work and of everything I learned along the way.",
  "Stack: Clojure, Datomic, TypeScript, React, Kotlin, Spring Boot, Node.js, NestJS, AWS, Docker, SQL.",
] as const;
