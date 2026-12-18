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
      github: "", // PLACEHOLDER — e.g. "https://github.com/your-username"
    },
  },

  about: {
    bio: [
      "I'm Leo, a developer who cares about building things that work well and feel simple to use.", // PLACEHOLDER
      "I work closely with clients to understand the problem first, then ship in small, visible steps so there are no surprises.", // PLACEHOLDER
    ],
    stats: [
      { value: "3+", label: "Years building" }, // PLACEHOLDER
      { value: "10+", label: "Projects shipped" }, // PLACEHOLDER
    ],
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "SQL", "REST APIs", "Git", "Cloud deploys"], // PLACEHOLDER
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
      title: "Project One", // PLACEHOLDER
      outcome: "One line on the result — e.g. cut order processing time by 40%.", // PLACEHOLDER
      tags: ["React", "Node.js", "PostgreSQL"],
      image: "assets/project-1.svg",
      live: "", // live demo URL — leave empty to hide the button
      code: "", // public repo URL — leave empty to hide the button
      caseStudy: {
        problem: "What the client or users were struggling with.",
        solution: "What you built and the key decisions you made.",
        result: "What changed afterwards — numbers if you have them.",
      },
    },
    {
      title: "Project Two", // PLACEHOLDER
      outcome: "One line on the result — e.g. launched in 3 weeks, 1,000 sign-ups in month one.", // PLACEHOLDER
      tags: ["Next.js", "Tailwind", "Stripe"],
      image: "assets/project-2.svg",
      live: "",
      code: "",
      caseStudy: {
        problem: "What the client or users were struggling with.",
        solution: "What you built and the key decisions you made.",
        result: "What changed afterwards — numbers if you have them.",
      },
    },
    {
      title: "Project Three", // PLACEHOLDER
      outcome: "One line on the result — e.g. replaced a manual spreadsheet process.", // PLACEHOLDER
      tags: ["Python", "FastAPI", "Docker"],
      image: "assets/project-3.svg",
      live: "",
      code: "",
      caseStudy: {
        problem: "What the client or users were struggling with.",
        solution: "What you built and the key decisions you made.",
        result: "What changed afterwards — numbers if you have them.",
      },
    },
  ],

  // Real client quotes only. Leave the list empty and the section stays hidden.
  testimonials: [
    // { quote: "Leo delivered ahead of schedule…", name: "Jane Doe", role: "Founder, Acme" },
  ],
};
