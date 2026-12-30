// Content mirrored from ../my-app (lib/site.ts, lib/knowledge.ts, components/sections/*)

export const PROFILE = {
  name: "Noor ul Ain",
  short: "Noor",
  role: "Agentic AI & Full Stack Developer",
  email: "aina25239@gmail.com",
  github: "https://github.com/Noor-ul-ain001",
  linkedin: "https://linkedin.com/in/noor-mudasir",
  resume: "/noorulain.pdf",
  photo: "/img/noor.jpg",
};

export const STACK = ["Python", "FastAPI", "Next.js", "TypeScript", "OpenAI Agents SDK", "MCP", "PostgreSQL", "Docker"];

export const CONTRIBUTIONS = { closed: 76, merged: 73, open: 2, repo: "github/spec-kit" };

// Background tint used behind each case study while it is pinned
const tints = ["#141a12", "#0f1114", "#1a1410", "#140f12", "#11121a", "#0d1416", "#16120e"];

const projectData = [
  {
    title: "Iris Axis",
    subtitle: "Remote CCTV Monitoring",
    category: "Client Projects",
    description:
      "A site for a U.S. remote CCTV monitoring service: a WebGL radar point-cloud hero that sweeps and tilts as you scroll, a live camera wall with detection boxes, plans and pricing, an escalation walkthrough, and an on-page assistant that captures leads.",
    tags: ["React", "Three.js", "GSAP", "Lenis"],
    image: "/img/iris-axis.webp",
    live: "https://iris-axis.vercel.app",
    code: "https://github.com/Noor-ul-ain001/iris-axis",
  },
  {
    title: "PromptToInvoice",
    subtitle: "AI Invoicing for Freelancers",
    category: "Client Projects",
    description:
      "Paste a message, an email or a few notes and get an invoice: Gemini pulls out the client, line items and totals, you check the draft and send a branded PDF, with tax, USD/EUR, payment reminders and a dashboard to track what's paid.",
    tags: ["Next.js", "Express", "MongoDB", "Gemini API"],
    image: "/img/prompttoinvoice.webp",
    live: "https://prompttoinvoice-snowy.vercel.app",
    code: "https://github.com/Noor-ul-ain001/PromptToInvoice",
  },
  {
    title: "Frontier Boring & Drilling",
    subtitle: "Borewell Drilling Company",
    category: "Client Projects",
    description:
      "A multi-page site for a borewell drilling company: a scroll-scrubbed drone-video hero with a 3,000 ft depth gauge and rising water, a pinned video walkthrough of the boring process, GSAP-animated inner pages, a cost estimator by bore depth, and a site-survey form that sends the request straight to WhatsApp.",
    tags: ["React", "React Router", "GSAP", "Vite"],
    image: "/img/deepwell.webp",
    live: "https://deepwell-borewell.vercel.app",
    code: "https://github.com/Noor-ul-ain001/deepwell-borewell",
  },
  {
    title: "Buzz Crew ERP",
    subtitle: "AI-Powered Agency Operations",
    category: "Client Projects",
    description:
      "A full-stack ERP for a digital agency with separate COO, HR and employee workspaces: tasks, leads, attendance, leave, reports, team chat, invoices and payroll. Buzz AI, a Claude agent with role-checked tools over live company data, answers questions, writes daily management reports and files suggestions for a manager to approve.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Claude API"],
    image: "/img/buzz-crew-erp.webp",
    video: "/video/buzz-crew-erp.mp4",
    live: "https://my-app-beige-rho-20.vercel.app",
    code: "https://github.com/Noor-ul-ain001/buzz-crew-dashboards",
  },
  {
    title: "Kilo Strength Club",
    subtitle: "Barbell Gym Website",
    category: "UI / Frontend",
    description:
      "A one-page, scroll-animated site for a barbell gym: a condensed hero that scrubs through a clean-and-press clip frame by frame as you scroll, followed by programs, a six-week beginner course, schedule, coaches and pricing.",
    tags: ["React", "Vite", "GSAP", "Lenis"],
    image: "/img/gym.webp",
    live: "https://kilo-strength-club.vercel.app",
    code: "https://github.com/Noor-ul-ain001/kilo-strength-club",
  },
  {
    title: "Jesko Jets",
    subtitle: "Private Aviation Landing Page",
    category: "UI / Frontend",
    description:
      "A dark, editorial landing page for a private-jet charter brand: an oversized airplane-window hero framing the sky, expanded display type, a page loader and scroll-revealed sections for the fleet and global coverage.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "CSS Modules"],
    image: "/img/jesko-jets.webp",
    live: "https://jesko-jets-app.vercel.app",
    code: "https://github.com/Noor-ul-ain001/jesko-jets-app",
  },
  {
    title: "Palmo",
    subtitle: "3D Coconut Drinks Landing Page",
    category: "UI / Frontend",
    description:
      "A playful product page for a coconut-water brand: a real-time 3D coconut and can built with React Three Fiber, GSAP scroll choreography, flavour cards, a basket drawer and a mini-game hidden in the footer.",
    tags: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    image: "/img/palmo.webp",
    live: "https://palmo-coconut.vercel.app",
    code: "https://github.com/Noor-ul-ain001/palmo-coconut",
  },
  {
    title: "Aurelia",
    subtitle: "Luxury Fragrance Storefront",
    category: "UI / Frontend",
    description:
      "A multi-page eau de parfum storefront: a scroll-driven film hero that follows a single drop into the bottle, a mega menu, a custom cursor, collections, gift sets and a cart, all choreographed with GSAP.",
    tags: ["React", "TypeScript", "GSAP", "Vite"],
    image: "/img/perfume.webp",
    live: "https://aurelia-parfum.vercel.app",
    code: "https://github.com/Noor-ul-ain001/aurelia-parfum",
  },
  {
    title: "Nida Tabba",
    subtitle: "Jewelry Brand Website",
    category: "UI / Frontend",
    description:
      "A luxury jewelry storefront inspired by cultures around the world: collection-led storytelling for pieces drawn from Mexico, the Indus Valley, Italy and Turkey, with an editorial layout and a refined, gallery-like browsing experience.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/nida-tabba.webp",
    live: "https://vite-project-kappa-coral.vercel.app",
    code: "https://github.com/Noor-ul-ain001/nida-tabba",
  },
  {
    title: "Aurelia Learning",
    subtitle: "Kids Learning Platform",
    category: "UI / Frontend",
    description:
      "A playful learning site for kids: a bright hero, topic explorations across math, science and reading, story cards, mini-games and parent-focused sections, all wrapped in a warm, adventure-led visual language.",
    tags: ["Next.js", "React", "CSS"],
    image: "/img/aurelia-learning.webp",
    live: "https://aurelia-learning.vercel.app",
    code: "https://github.com/Noor-ul-ain001/aurelia-learning",
  },
  {
    title: "Aurelle",
    subtitle: "Aesthetics Clinic Website",
    category: "UI / Frontend",
    description:
      "A doctor-led aesthetic clinic site for a Marylebone practice: injectables, skin and laser treatments presented with a calm, conservative tone, clear treatment detail and a considered, premium feel.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/aurelle.webp",
    live: "https://aurelle-marylebone.vercel.app",
    code: "https://github.com/Noor-ul-ain001/aurelle",
  },
  {
    title: "Maison Lune",
    subtitle: "Hair & Beauty Atelier",
    category: "UI / Frontend",
    description:
      "A slow-beauty atelier site for a SoHo salon: precision cuts, hand-painted colour, glow facials and rituals, presented with an elegant, editorial layout and a soft, tactile visual style.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/maison-lune.webp",
    live: "https://salon-nine-kappa.vercel.app",
    code: "https://github.com/Noor-ul-ain001/salon-nine",
  },
  {
    title: "Aurel Estates",
    subtitle: "Private Residences Website",
    category: "UI / Frontend",
    description:
      "A premium real-estate site for private residences: a restrained, luxury-led presentation with property storytelling, refined typography and a calm browsing experience built around high-end listings.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/aurel-estates.webp",
    live: "https://real-estate-eta-one-49.vercel.app",
    code: "https://github.com/Noor-ul-ain001/real-estate",
  },
  {
    title: "Lumen Dental Studio",
    subtitle: "Premium Dental Clinic Website",
    category: "UI / Frontend",
    description:
      "A premium esthetic dentistry site for Lumen Dental Studio: clean, trust-led messaging around healthy, beautiful smiles, with service highlights and a polished, modern clinic presence.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/lumen-dental.webp",
    live: "https://lumen-dental-studio-ten.vercel.app",
    code: "https://github.com/Noor-ul-ain001/lumen-dental-studio",
  },
  {
    title: "Maison Hive",
    subtitle: "Fashion E-commerce Website",
    category: "UI / Frontend",
    description:
      "A considered fashion storefront for garment-dyed organic cotton essentials: a minimal, atelier-inspired product experience with clean merchandising and an understated brand feel.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/maison-hive.webp",
    live: "https://clothes-pi-three.vercel.app",
    code: "https://github.com/Noor-ul-ain001/clothes",
  },
  {
    title: "Kitchen at Fourteen",
    subtitle: "Home Kitchen Ordering Site",
    category: "UI / Frontend",
    description:
      "A home-kitchen ordering site for a Model Town, Lahore kitchen: slow family dishes in forty-portion daily batches, ordered by 8 pm the night before and delivered warm at lunch.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/kitchen-fourteen.webp",
    live: "https://resturant-umber-pi.vercel.app",
    code: "https://github.com/Noor-ul-ain001/resturant",
  },
  {
    title: "Joules Club",
    subtitle: "Strength Gym Website",
    category: "UI / Frontend",
    description:
      "A barbell gym site built around coached strength training: small classes, a six-week Foundations course for new lifters, and open platforms, presented with a bold, performance-led identity.",
    tags: ["React", "Vite", "GSAP", "Lenis"],
    image: "/img/joules-club.webp",
    live: "https://kilo-strength-club-eight.vercel.app",
    code: "https://github.com/Noor-ul-ain001/kilo-strength-club",
  },
  {
    title: "West Coast Properties",
    subtitle: "Dubai Real Estate Website",
    category: "UI / Frontend",
    description:
      "A Dubai real-estate investment advisory site: off-plan and ready properties tailored to investor goals, backed by market insight and a clear, trust-focused browsing experience.",
    tags: ["React", "Vite", "CSS"],
    image: "/img/westcoast-properties.webp",
    live: "https://westcoast-properties-alpha.vercel.app",
    code: "https://github.com/Noor-ul-ain001/westcoast-properties",
  },
  {
    title: "Kitchen Stories",
    subtitle: "Flip-through Recipe Book",
    category: "UI / Frontend",
    description:
      "A vintage, kitchen-worn recipe book with realistic 3D page turns by click, swipe or arrow keys, a synthesised paper-rustle sound, and 18 recipes laid out like a hand-made scrapbook with stamped titles and tossed ingredient cut-outs.",
    tags: ["React", "Vite", "CSS 3D", "Web Audio"],
    image: "/img/kitchen-stories.webp",
    live: "https://kitchen-stories-eight.vercel.app",
    code: "https://github.com/Noor-ul-ain001/kitchen-stories",
  },
  {
    title: "Aesthetoderm",
    subtitle: "Aesthetics & Dermatology Clinic",
    category: "UI / Frontend",
    description:
      "A multi-page marketing site for an injectables and dermatology practice in Karachi: a preloader, curtain page transitions, split-line heading reveals, a pinned horizontal scroll through signature treatments, and a velocity-reactive marquee.",
    tags: ["React", "GSAP", "Lenis", "React Router"],
    image: "/img/aesthetoderm.webp",
    live: "https://aesthetoderm-website.vercel.app",
    code: "https://github.com/Noor-ul-ain001/aesthetoderm-website",
  },
  {
    title: "Refine Aesthetics",
    subtitle: "Skin & Dental Clinic Website",
    category: "UI / Frontend",
    description:
      "A soft, editorial site for an aesthetics, skincare and dental clinic in Karachi: treatments with category filters and detail pages, a seven-step patient journey, reviews, FAQs, and a booking form that hands off to WhatsApp.",
    tags: ["React", "Vite", "React Router", "CSS"],
    image: "/img/refine-aesthetics.webp",
    live: "https://refine-aesthetics-website.vercel.app",
    code: "https://github.com/Noor-ul-ain001/refine-aesthetics-website",
  },
  {
    title: "The Buzz Crew",
    subtitle: "Agency Portfolio",
    category: "UI / Frontend",
    description:
      "A lavender-toned portfolio for a Karachi-based digital agency serving Pakistan, the UAE and the UK: a script-and-serif hero with device mockups, followed by about, services, process and client work.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Lenis"],
    image: "/img/buzzcrew.webp",
    live: "https://thebuzzcrew.vercel.app",
    code: "https://github.com/Noor-ul-ain001/buzz-crew",
  },
  {
    title: "Buzz Crew Web",
    subtitle: "Digital Agency Website",
    category: "Full Stack",
    description:
      "A full-stack agency website: a night-sky globe hero and a service constellation, plus about, services, work, blog and contact pages with lead capture, served by a Next.js front end and a FastAPI API.",
    tags: ["Next.js", "FastAPI", "Tailwind CSS", "React Hook Form"],
    image: "/img/crew-website.webp",
    live: "https://buzz-crew-web.vercel.app/",
    code: "https://github.com/Noor-ul-ain001/buzz-crew-website",
  },
  {
    title: "Buzz Crew Admin",
    subtitle: "Admin Dashboard",
    category: "Full Stack",
    description:
      "The admin side of the Buzz Crew website: leads, conversion rate and newsletter sign-ups, 30-day activity charts, a lead pipeline, and team, subscriber and content management on the same FastAPI service.",
    tags: ["Next.js", "FastAPI", "Recharts", "Zod"],
    image: "/img/admin.webp",
    live: "https://buzz-crew-web.vercel.app/admin",
    code: "https://github.com/Noor-ul-ain001/buzz-crew-website",
  },
  {
    title: "Visionary",
    subtitle: "Agency Command Center",
    category: "Full Stack",
    description:
      "An agency operations dashboard for managing clients, tracking website and CRM connections, monitoring sync health and viewing pipeline performance, with a public landing page and real persistence.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/img/vision.webp",
    live: "https://visionary-hq.vercel.app",
    code: "https://github.com/Noor-ul-ain001/visionary",
  },
  {
    title: "Digital Marketplace",
    subtitle: "Multi-vendor Products Store",
    category: "Full Stack",
    description:
      "A multi-vendor marketplace where creators sell ebooks, templates, courses and software: a Next.js storefront with faceted browsing and seller-owned product management, backed by FastAPI and Neon Postgres.",
    tags: ["Next.js", "FastAPI", "Neon Postgres", "Clerk"],
    image: "/img/ecommerce.webp",
    live: "https://ecommerce-app.vercel.app",
    code: "https://github.com/Noor-ul-ain001/ecommerce-app",
  },
  {
    title: "DentaCare",
    subtitle: "Clinic Booking Platform",
    category: "Full Stack",
    description:
      "A dental clinic site with live appointment scheduling by service, doctor, date and time, plus an optional voice AI assistant patients can talk to instead of filling out a form.",
    tags: ["Next.js", "Drizzle ORM", "Neon Postgres", "Vapi AI"],
    image: "/img/denta.webp",
    live: "https://dentalclinic-neon.vercel.app",
    code: "https://github.com/Noor-ul-ain001/dentalclinic",
  },
  {
    title: "DocMind",
    subtitle: "RAG Document Q&A",
    category: "RAG",
    description:
      "A multi-tenant platform where organizations upload PDF and DOCX files and ask questions over their own isolated knowledge base, with every answer cited to the source page and tagged with a confidence level.",
    tags: ["Next.js", "FastAPI", "Qdrant", "Claude"],
    image: "/img/rag.webp",
    live: "https://rag-document-qa-platform.vercel.app",
    code: "https://github.com/Noor-ul-ain001/rag-document-qa-platform",
  },
  {
    title: "CatalogIQ",
    subtitle: "Catalog Optimization Loop",
    category: "AI Agents",
    description:
      "An autonomous maker-checker pipeline that turns raw product CSVs into market-ready listings. A Writer agent drafts, SEO and brand-safety checkers grade, and nothing publishes without human approval.",
    tags: ["Next.js", "FastAPI", "Multi-Agent", "SSE"],
    image: "/img/intelligenceiq.webp",
    live: "https://ecommerce-catalog-intelligence.vercel.app",
    code: "https://github.com/Noor-ul-ain001/ecommerce-catalog-intelligence",
  },
  {
    title: "Supply Chain Tower",
    subtitle: "Agentic Control Tower",
    category: "AI Agents",
    description:
      "An enterprise-grade control tower where nine autonomous agents monitor suppliers, inventory and shipments, surface disruptions and route recommended actions through human approval.",
    tags: ["Next.js", "Prisma", "SQLite", "Multi-Agent"],
    image: "/img/inventory.webp",
    live: "https://supply-chain-inventory.vercel.app",
    code: "https://github.com/Noor-ul-ain001/supplychain",
  },
  {
    title: "Utility Bill Decoder",
    subtitle: "Hackathon · WTQ Build Track",
    category: "Hackathon",
    description:
      "Built for the WTQ Build Track challenge: an AI assistant that reads K-Electric, LESCO and IESCO electricity bills from photos, extracts every charge and tax as structured JSON, cross-checks the totals, and answers usage questions in plain English.",
    tags: ["Gemini", "FastAPI", "React", "TypeScript"],
    image: "/img/bill-decoder.webp",
    live: "https://utility-bill-decoder.vercel.app",
    code: "https://github.com/Noor-ul-ain001/utility-bill-decoder",
  },
  {
    title: "Shieldly",
    subtitle: "Digital Safety Case Agent",
    category: "Hackathon",
    description:
      "A bilingual safety platform for women in Pakistan facing online abuse: AI checks images for manipulation, a hashed evidence vault exports a case-file PDF, and a guided assistant drafts the NCCIA complaint, with everything kept on her own device.",
    tags: ["Next.js", "TypeScript", "Gemini", "AI SDK"],
    image: "/img/shieldly.webp",
    live: "https://shieldly-tau.vercel.app",
    code: "https://github.com/Noor-ul-ain001/shieldly",
  },
];

export const PROJECTS = projectData.map((p, i) => ({
  ...p,
  index: String(i + 1).padStart(2, "0"),
  tint: tints[i % tints.length],
}));

export const SERVICES = [
  {
    title: "Agentic AI",
    full: "Agentic AI Development",
    time: "2–5 weeks",
    description: "Multi-agent systems, tool-calling pipelines and autonomous workflows that plan, act and self-correct.",
    stack: ["OpenAI Agents SDK", "MCP", "Python"],
  },
  {
    title: "Full Stack Web",
    full: "Full Stack Web Development",
    time: "3–8 weeks",
    description: "End-to-end web applications, from the interface a user touches to the database behind it.",
    stack: ["Next.js", "TypeScript", "FastAPI"],
  },
  {
    title: "RAG Systems",
    full: "RAG & Knowledge Systems",
    time: "2–4 weeks",
    description: "Retrieval-augmented assistants over your own documents and data, with answers you can trust.",
    stack: ["Vector DB", "Hybrid Search", "LangChain"],
  },
  {
    title: "APIs & Backend",
    full: "API & Backend Engineering",
    time: "2–6 weeks",
    description: "Robust, well-tested APIs and services designed to scale cleanly as usage grows.",
    stack: ["FastAPI", "PostgreSQL", "Docker"],
  },
  {
    title: "Open Source",
    full: "Open Source Collaboration",
    time: "Ongoing, per PR",
    description: "Hands-on contributions, code review and maintenance support for existing codebases.",
    stack: ["Git", "GitHub Actions", "Python"],
  },
];

export const CERTIFICATES = [
  { title: "General Agents Fundamentals Part 1 Exam", issuer: "Panaversity", issued: "Apr 2026", href: "https://panaversity.org/p/aina25239-vdey" },
  { title: "Model Context Protocol", issuer: "Anthropic", issued: "Mar 2026" },
  { title: "Claude Code in Action", issuer: "Anthropic", issued: "Mar 2026" },
  { title: "React Fundamental", issuer: "Freeacademy", issued: "Mar 2026" },
  { title: "Micro Claude Projects Artifacts", issuer: "Freeacademy", issued: "Mar 2026" },
  { title: "Claude 101", issuer: "Anthropic", issued: "Feb 2026" },
  {
    title: "Vista Equity Partners: AI in Action",
    issuer: "Forage",
    issued: "Mar 2026",
    href: "https://www.theforage.com/completion-certificates/BotenCEjm3LFxtq9A/EregFenDKXDDeTGR2_BotenCEjm3LFxtq9A_69b65035fc1ffcbc5a892c3e_1773643854220_completion_certificate.pdf",
  },
  {
    title: "Resume Writing with AI Support",
    issuer: "Forage",
    issued: "Mar 2026",
    href: "https://www.theforage.com/completion-certificates/rm6of58ywoJoNuiBt/ohm6nvufSdZc2aQAA_rm6of58ywoJoNuiBt_69b65035fc1ffcbc5a892c3e_1773642402079_completion_certificate.pdf",
  },
  {
    title: "Skyscanner: Front-End Software Engineering",
    issuer: "Forage",
    issued: "Mar 2026",
    href: "https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_69b65035fc1ffcbc5a892c3e_1773595607687_completion_certificate.pdf",
  },
];
