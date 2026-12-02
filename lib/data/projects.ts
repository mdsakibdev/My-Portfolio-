export interface ProjectData {
  slug: string;
  name: string;
  tagline: string;
  /** Short description shown on the featured-projects card. */
  description: string;
  /** Longer overview shown on the details page. */
  overview: string;
  /** The problem / purpose the project addresses. Only kept when verifiable. */
  purpose: string | null;
  /** Verified key features. `null` means not enough verified information. */
  features: string[] | null;
  /** A real development challenge faced while building this project, and how it was solved. */
  challenges: string;
  /** Planned next steps for this project. */
  improvements: string;
  /** Verified from the repository's package.json / README. */
  technologies: string[];
  /** Local screenshot of the live site, shown below /public. */
  screenshot: string;
  screenshotAlt: string;
  links: {
    live: string;
    github: string;
  };
}

export const projects: ProjectData[] = [
  {
    slug: "shopnest",
    name: "ShopNest",
    tagline: "Fashion eCommerce store",
    description:
      "A single-vendor fashion store for men and women — with cart, checkout, order tracking, and a full admin panel.",
    overview:
      "ShopNest is a complete fashion eCommerce store for a single seller. Customers browse 40 products across 8 categories, order with Cash on Delivery or manual bKash, and track every order — while the admin manages products, categories, banners, orders, and store settings from one panel.",
    purpose:
      "Built so a small fashion seller in Bangladesh can run a full online store — no marketplace fees, no hard-coded branding, and payments that work without a trade licence.",
    features: [
      "40 products in 8 categories, with server-side search, filters, sorting, and pagination",
      "Checkout with Cash on Delivery and manual bKash, from Pending to Delivered",
      "Admin panel for products, categories, banners, orders, and store settings",
      "Store name and logo live in Settings, so the store can be rebranded per client",
    ],
    challenges:
      "The hardest part was the cold first visit: the free-tier database sometimes answered slowly, so the shop could open showing '0 products found'. I fixed it with automatic retry logic in the data loaders, loading skeletons, and a database connection that retries — so a slow first hit now loads the products instead of an empty store.",
    improvements:
      "Next I want to add online payment through SSLCommerz, reviews from verified buyers, and real category images uploaded from the admin panel.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
    ],
    screenshot: "/projects/shopnest.png",
    screenshotAlt: "Homepage of the ShopNest fashion eCommerce store",
    links: {
      live: "https://shopnest-client-fghr.vercel.app",
      github: "https://github.com/mdsakibdev/Shopnest-Client",
    },
  },
  {
    slug: "fixmate",
    name: "FixMate",
    tagline: "Repair service platform",
    description:
      "A role-based platform to book verified technicians, track each repair step by step, and pay only after the work is done.",
    overview:
      "FixMate connects customers with verified technicians for device and home-appliance repairs. Customers, technicians, and admins each get their own dashboard, bookings move through a clear status pipeline, and payment is released through Stripe only after the job is completed.",
    purpose:
      "Repair bookings are usually handled over phone calls with no tracking and no payment safety. FixMate gives both sides one clear flow — request, track, complete, then pay.",
    features: [
      "Separate Customer, Technician, and Admin dashboards with role and ownership rules",
      "Booking pipeline: Requested → Accepted → In-Progress → Completed",
      "Stripe Checkout payment only after completion, confirmed by webhook",
      "Search, ratings, and reviews after a paid job",
    ],
    challenges:
      "The trickiest part was splitting authentication across two apps: Better Auth runs inside the Next.js client, while the Express server has to verify every request's JWT on its own and enforce role and ownership rules. Stripe taught a second lesson — confirming a payment safely needed a webhook, with a guard so the same payment is never recorded twice.",
    improvements:
      "Planned next: notifications for technicians when a job changes status, and an availability calendar so customers can see when a technician is free before booking.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
    ],
    screenshot: "/projects/fixmate.png",
    screenshotAlt: "Homepage of the FixMate repair service platform",
    links: {
      live: "https://fix-mate-client-fghr.vercel.app",
      github: "https://github.com/mdsakibdev/Fix-Mate",
    },
  },
  {
    slug: "studiospace",
    name: "StudioSpace",
    tagline: "Studio booking platform",
    description:
      "A platform to discover and book creative studios — photography, podcast, and music spaces — in one place.",
    overview:
      "StudioSpace helps creators find and book creative studios by category, and helps studio owners list and manage their spaces. Bookings, listings, and accounts are all handled inside one full-stack app with secure authentication.",
    purpose:
      "Finding a creative studio usually means scrolling social media and messaging strangers, with no clear prices or availability. StudioSpace puts photography, podcast, and music studios in one searchable place, where creators can book directly and owners manage everything from one dashboard.",
    features: [
      "Browse studios by category — photography, podcast rooms, music suites, and more",
      "Owners create and manage their own listings and bookings",
      "Users request, view, and cancel eligible bookings",
      "Secure authentication with protected routes and ownership checks",
    ],
    challenges:
      "The main challenge was modelling one booking for two very different users: owners manage listings and incoming requests, while customers track and cancel their own bookings. Every server route checks ownership, so one user's data can never touch another's.",
    improvements:
      "Next I plan to add a per-studio availability calendar, online payments, and verified reviews after completed bookings.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    screenshot: "/projects/studiospace.png",
    screenshotAlt: "Homepage of the StudioSpace studio booking platform",
    links: {
      live: "https://studio-spach.vercel.app",
      github: "https://github.com/mdsakibdev/Studio-Space",
    },
  },
];

export function getProject(slug: string): ProjectData | undefined {
  return projects.find((project) => project.slug === slug);
}
