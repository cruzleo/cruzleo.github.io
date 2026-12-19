/*
 * content.js — the only file you need to edit.
 * Anything marked "PLACEHOLDER" is sample text: replace it with your own.
 * To add a project, copy one block in `projects`. To remove one, delete its block.
 */
window.CONTENT = {
  profile: {
    name: "Leo Cruz",
    role: "Full-stack developer", // PLACEHOLDER
    headline: "I build fast, reliable web apps that help businesses grow.", // PLACEHOLDER
    intro:
      "I turn ideas into clean, working products — from first sketch to launch and beyond.", // PLACEHOLDER
    location: "Remote · available worldwide", // PLACEHOLDER
    available: true, // shows the "Available for new projects" badge
    email: "hello@example.com", // PLACEHOLDER — your contact email
    resume: "assets/resume.pdf", // PLACEHOLDER — drop your résumé at this path
    photo: "", // e.g. "assets/leo.webp" — empty shows your initials
    links: {
      linkedin: "https://www.linkedin.com/in/zleo-cruz/",
      github: "https://github.com/cruzleo",
    },
  },

  about: {
    bio: [
      "I'm Leo, a developer who cares about building things that work well and feel simple to use.", // PLACEHOLDER
      "I work closely with clients to understand the problem first, then ship in small, visible steps so there are no surprises.", // PLACEHOLDER
    ],
    stats: [
      { value: "2022", label: "Building since" },
      { value: "4", label: "Featured projects" },
    ],
    skills: ["JavaScript", "TypeScript", "React", "Angular", "Node.js", "Express", "Tailwind CSS", "Material UI", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Google Cloud", "CI/CD"],
  },

  services: [
    {
      title: "Web apps",
      text: "Dashboards, portals and tools built to be fast, secure and easy to maintain.",
    },
    {
      title: "Websites & landing pages",
      text: "Clean, responsive sites that load quickly and turn visitors into customers.",
    },
    {
      title: "APIs & integrations",
      text: "Connect your systems, automate the busywork and keep your data in sync.",
    },
  ],

  projects: [
    {
      title: "AgriBridge — Farm-to-Market Platform",
      outcome: "A marketplace that connects farmers directly with wholesalers, with crop orders, payments, farmer training courses and an admin dashboard.",
      role: "Team project · design, frontend and backend",
      tags: ["Angular", "NgRx", "PrimeNG", "Spring Boot", "Spring Security + JWT", "PostgreSQL"],
      image: "assets/agribridge.webp",
      live: "",
      code: "https://github.com/patzluke/final_revalida_frontend",
      backend: "https://github.com/patzluke/final_revalida_backend",
      caseStudy: {
        problem: "Farmers depend on middlemen to sell their crops, and wholesalers struggle to find reliable supply. Both sides needed one trusted place to trade.",
        solution: "A full-stack platform with three roles. Wholesalers post crop advertisements, farmers respond and sell, and orders and payments are tracked end to end. Farmers can enrol in courses and read farming tips, both sides can file complaints, and admins manage everything from a dashboard with Chart.js reports. The Angular 16 frontend uses NgRx for state, PrimeNG and Bootstrap for UI and GSAP/AOS for motion; the Spring Boot 3 REST API uses Spring Security with JWT, JPA on PostgreSQL, email OTP verification, notifications and file uploads.",
        result: "A working real-time marketplace with role-based dashboards for farmers, wholesalers and admins, built as a team. I worked across the design, the frontend and the backend.",
      },
    },
    {
      title: "Domescape — Boutique Glamping",
      outcome: "An image-led website for a glamping retreat in Nasugbu, Philippines, with a film, gallery and booking request form.",
      tags: ["HTML", "Tailwind CSS", "JavaScript"],
      image: "assets/domescape.webp",
      live: "", // add the live URL if the site is hosted
      code: "https://github.com/cruzleo/domescape",
      caseStudy: {
        problem: "A new glamping brand needed a website that sells the feeling of the place: quiet, nature-first and premium.",
        solution: "A single-page site built around large photography and a brand film, with calm typography (Playfair Display + Lato), a booking bar for arrival, departure and guests, and sections for the philosophy, the domes and the pool.",
        result: "A fast, responsive brand site that looks at home on phones and large screens alike.", // add a real result if you have one (launch date, bookings)
      },
    },
    {
      title: "Movies & Series Web App",
      outcome: "A streaming-style app to browse trending titles, search and filter by genre, and save a personal watch list.",
      tags: ["React", "Material UI", "TMDB API", "EmailJS"],
      image: "assets/movie-app.svg", // replace with a real screenshot
      live: "",
      code: "", // private repo — make it public to show a Code button
      caseStudy: {
        problem: "Finding something to watch means jumping between sites. The goal was one clean place to discover movies and shows.",
        solution: "A React app on the TMDB API with trending, genre filters, multi-search and detail pages, plus sign up, login, OTP email verification and password reset via EmailJS, and a saved 'My List'. Built with Material UI and bundled with esbuild.",
        result: "A complete multi-page app with accounts, search and personal lists, responsive down to mobile with its own mobile nav and search.",
      },
    },
    {
      title: "Multi-Container App on Kubernetes",
      outcome: "A React + Express app with a Redis worker and Postgres, containerised with Docker and deployed to Google Kubernetes Engine by CI.",
      tags: ["Kubernetes", "Docker", "GKE", "Travis CI", "Redis", "PostgreSQL"],
      image: "assets/k8s-app.svg",
      live: "",
      code: "", // private repo
      caseStudy: {
        problem: "Practise running a real multi-service system in production: separate frontend, API, background worker, cache and database.",
        solution: "Split the app into client, server and worker services with their own Dockerfiles, wrote Kubernetes deployments, services, an ingress and a persistent volume for Postgres, and a Travis CI pipeline that builds, tags and pushes images, then rolls them out to a GKE cluster.",
        result: "Every push builds and deploys automatically, with versioned images so each release can be traced and rolled back.",
      },
    },
    {
      title: "Angular PWA — Blog & Books",
      outcome: "An installable Angular app with blog, book and user modules that keeps working offline.",
      tags: ["Angular", "TypeScript", "Angular Material", "PWA"],
      image: "assets/angular-pwa.svg", // replace with a real screenshot
      live: "", // add the Netlify URL if it is still live
      code: "https://github.com/cruzleo/cruzleo-exercise8-pwadeploy",
      caseStudy: {
        problem: "Build a content app that loads fast and stays usable on poor connections.",
        solution: "An Angular 15 app split into lazy-loaded feature modules (blog, book, user) with Angular Material, CRUD forms, and an Angular service worker for offline caching, deployed to Netlify.",
        result: "An installable progressive web app with a clean modular structure that is easy to extend.",
      },
    },
  ],

  // Real client quotes only. Leave the list empty and the section stays hidden.
  testimonials: [
    // { quote: "Leo delivered ahead of schedule…", name: "Jane Doe", role: "Founder, Acme" },
  ],
};
