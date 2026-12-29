/*
 * content.js — the only file you need to edit.
 * Anything marked "PLACEHOLDER" is sample text: replace it with your own.
 * The first project is shown large; the others follow as rows.
 * To add a project, copy one block in `projects`. To remove one, delete its block.
 */
window.CONTENT = {
  profile: {
    name: "Leo Cruz",
    headline: "I build reliable, scalable web apps, from microservices to polished frontends.",
    intro:
      "Fullstack developer at Mynt (GCash). Backend-focused with Java, Spring Boot and Go, and at home on the frontend with React and Angular.",
    // Rows beside the headline. Keep them short, and only facts you can back up.
    facts: [
      { label: "Now", value: "Mynt (GCash), since 2024" },
      { label: "Before", value: "Seven Seven Global Services, 2022–2024" },
      { label: "Works in", value: "Java, Spring Boot, Go, React, Angular" },
      { label: "Based in", value: "Mandaluyong City, Philippines" },
    ],
    available: true, // adds the "Status: Available for new projects" row
    email: "leocruz0899@gmail.com",
    resume: "assets/Leo-Cruz-Resume.pdf",
    photo: "", // e.g. "assets/leo.webp", 4:5, at least 800 by 1000px; empty shows no photo
    links: {
      linkedin: "https://www.linkedin.com/in/zleo-cruz/",
      github: "https://github.com/cruzleo",
    },
  },

  about: {
    bio: [
      "I'm Leo, a fullstack developer with a backend focus. Since 2024 I've been at Mynt (GCash), where I help manage and scale a microservices architecture, built backend features for bills payment and load management, and own the parent-led and kid-led registration flows.",
      "Before that, at Seven Seven Global Services (2022–2024), I led end-to-end development of a corporate learning management system with React and Spring Boot: automated course-approval workflows, admin tools and faster APIs.",
      "I work in Agile teams and care about the unglamorous parts too: unit tests, monitoring with Prometheus and Grafana, and code reviews. I hold a BS in Computer Engineering from La Consolacion University of the Philippines.",
    ],
    skills: [
      { label: "Backend", value: "Java, Spring Boot, Go, Microservices, REST APIs, Hibernate, COBOL / DB2 / CICS" },
      { label: "Frontend", value: "Angular, React, JavaScript, TypeScript, Material UI" },
      { label: "Data", value: "PostgreSQL, MongoDB, MariaDB" },
      { label: "Operations", value: "AWS Elastic Beanstalk, Kubernetes, Docker, CI/CD, Prometheus, Grafana" },
      { label: "Ways of working", value: "Agile & Scrum" },
    ],
  },

  services: [
    {
      title: "Web apps",
      text: "Portals and dashboards, like the corporate learning platform I led at Seven Seven.",
    },
    {
      title: "Online stores",
      text: "Catalog, cart, checkout and order tracking, like Jewels in the Palace.",
    },
    {
      title: "APIs and backend services",
      text: "Java and Go services with tests and monitoring, the kind of work I do at GCash.",
    },
  ],

  projects: [
    {
      title: "GCash Jr",
      kind: "Digital wallet for teens",
      outcome: "GCash's e-wallet for minors aged 7 to 17: load, online payments, a Visa card and accounts linked to a parent, all built on a safe parent-led onboarding.",
      facts: [
        { label: "Company", value: "Mynt (GCash)" },
        { label: "My part", value: "Backend and native Android" },
      ], // "Built with" is added from `tags`
      tags: ["Native Android", "Java", "Go", "Microservices", "Prometheus", "Grafana"],
      image: "assets/gcash-jr.svg", // replace with an approved screenshot if allowed
      drawing: true, // an illustration, not a screenshot: shown whole instead of cropped
      live: "https://gcash.com/getting-started/gcash-jr",
      liveLabel: "Product page",
      code: "", // proprietary
      caseStudy: {
        problem: "Teens need a way to pay digitally, but onboarding a minor has to be safe, verified and led by a parent, without making the experience painful for either of them.",
        solution: "I work on the backend and the native Android app. I engineer and maintain the parent-led registration flow, where a parent enters the child's details, sets a temporary MPIN, uploads documents and completes a face scan with the child, and I revamped the kid-led registration flow to make onboarding for underage users simpler. The work runs on a Java and Go microservices backend, with unit tests and monitoring in Prometheus and Grafana.",
        result: "A secure, smoother onboarding for minors on one of the Philippines' largest e-wallets, with parents able to link up to five teen accounts.",
      },
    },
    {
      title: "Seven Seven Institute of Technology",
      kind: "Corporate LMS",
      outcome: "The company learning platform for employees: course catalog, enrollment, quizzes and exams, certificates, leaderboards, forums and manager approvals.",
      facts: [
        { label: "Company", value: "Seven Seven Global Services" },
        { label: "My part", value: "Application developer, frontend and backend" },
      ], // "Built with" is added from `tags`
      tags: ["React", "Spring Boot", "Spring Security + JWT", "PostgreSQL", "JasperReports", "Java"],
      image: "assets/77lms-catalog.webp",
      detailImage: "assets/77lms-home.webp",
      screens: [
        { src: "assets/screens/77lms-catalog.webp", caption: "Course catalog" },
        { src: "assets/screens/77lms-home.webp", caption: "Home page" },
      ],
      live: "",
      code: "", // private company repo
      caseStudy: {
        problem: "Employees needed one place to find training, enroll and prove completion, and managers needed a clear way to approve course requests.",
        solution: "A React frontend on a Spring Boot REST API (Spring Security with JWT, JPA, PostgreSQL, Mail and JasperReports) covering courses and modules, quizzes and exams, certificates and badges, leaderboards, forums, trainer schedules and training bonds. I led end-to-end development of key features: I revamped the course list page and other UI components, built automated approval workflows for course requests, created admin tools such as logic that assigns a default training approver to learners without a manager, and worked with QA to fix critical bugs and speed up slow API calls.",
        result: "A faster, more responsive learning portal with a streamlined course-request lifecycle, used across the company for internal training.",
      },
    },
    {
      title: "AgriBridge",
      kind: "Farm-to-market platform",
      outcome: "A marketplace that connects farmers directly with wholesalers, with crop orders, payments, farmer training courses and an admin dashboard.",
      facts: [
        { label: "Team", value: "Group project" },
        { label: "My part", value: "Design, frontend and backend" },
      ], // "Built with" is added from `tags`
      tags: ["Angular", "NgRx", "PrimeNG", "Spring Boot", "Spring Security + JWT", "PostgreSQL"],
      image: "assets/agribridge.webp",
      detailImage: "assets/agribridge-ads.webp", // crop advertisements page, shown in the case study
      // Full-page screenshots, opened when a visitor clicks the image
      screens: [
        { src: "assets/screens/agribridge-home.webp", caption: "Home page" },
        { src: "assets/screens/agribridge-ads.webp", caption: "Crop advertisements" },
      ],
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
      title: "CALM University",
      kind: "School management system",
      outcome: "A school system with a public site and portals for admins, faculty, students and parents: admissions, enrollment, grades, attendance, schedules and evaluations.",
      facts: [
        { label: "Team", value: "Team of 4" },
        { label: "My part", value: "Design, frontend and backend (179 commits)" },
      ], // "Built with" is added from `tags`
      tags: ["Angular", "Angular Material", "FullCalendar", "Spring Boot", "jOOQ", "PostgreSQL", "JWT"],
      image: "assets/lms-home.webp",
      detailImage: "assets/lms-programs.webp", // programs page, shown in the case study
      screens: [
        { src: "assets/screens/lms-home.webp", caption: "Home page" },
        { src: "assets/screens/lms-programs.webp", caption: "Programs" },
        { src: "assets/screens/lms-admissions.webp", caption: "Admissions requirements and procedure" },
      ],
      live: "",
      code: "", // private repo
      caseStudy: {
        problem: "A university needed one system to run admissions, enrollment, classes and grading, with a separate view for each kind of user.",
        solution: "An Angular 16 frontend (Angular Material, FullCalendar schedules, PDF and Excel exports with jsPDF and ExcelJS) on a Spring Boot REST API with jOOQ, PostgreSQL and JWT security. I built most of the Faculty portal (dashboard, subject loads, grades, attendance, profile), the faculty evaluation feature end to end (student form, admin results and backend), the admission and application flow and the public pages, login and the API services, and admin screens for professors, loads and schedules, students, parents and departments. On the backend I worked across professors, grades, attendance, enrollment, schedules, courses and curriculum, plus schema updates, image uploads and CORS/JWT fixes.",
        result: "A complete multi-portal system delivered by a team of four over three months (June–August 2023), with my work spanning every layer.",
      },
    },
    {
      title: "Jewels in the Palace",
      kind: "Online jewelry store",
      outcome: "A full-stack jewelry shop with categories, product pages, cart, checkout and order tracking, plus an admin dashboard with top-5 best sellers.",
      facts: [
        { label: "Team", value: "Team of 3" },
        { label: "My part", value: "Frontend and backend (80 commits)" },
      ], // "Built with" is added from `tags`
      tags: ["Angular", "Angular Material", "Spring Boot", "Spring Security + JWT", "PostgreSQL"],
      image: "assets/jewels-home.webp",
      detailImage: "assets/jewels.webp", // shop page, shown in the case study
      detailScreen: 1, // which screenshot to open first from the case study (0 = first)
      screens: [
        { src: "assets/screens/jewels-home.webp", caption: "Home page" },
        { src: "assets/screens/jewels-shop.webp", caption: "Shop" },
        { src: "assets/screens/jewels-orders.webp", caption: "Order history" },
        { src: "assets/screens/jewels-profile.webp", caption: "Profile" },
      ],
      live: "",
      code: "", // private repo
      caseStudy: {
        problem: "A jewelry business needed an online store customers could trust, and a simple way for staff to manage products and orders.",
        solution: "Customers browse by category, view products, add to cart, check out, track orders and edit their profile; admins get a secured dashboard for products, customers and orders. Built with Angular 16 and Angular Material on a Spring Boot 3.1 API (Spring Security, JWT, JPA, Mail) and PostgreSQL. On the frontend I built the main and shared modules, navbar, landing, shop, category and product pages, cart, checkout, orders, profile update, the admin dashboard and the add/update product pages. On the backend I built the Category, Product and Cart APIs with image upload, the full Orders feature, product status, and reworked the User model and service.",
        result: "A working store with a full purchase flow and admin tools, shipped by a three-person team in June 2023, with most of the shopping experience built by me.",
      },
    },
  ],

  // Real client quotes only. Leave the list empty and the section stays hidden.
  testimonials: [
    // { quote: "Leo delivered ahead of schedule…", name: "Jane Doe", role: "Founder, Acme" },
  ],
};
