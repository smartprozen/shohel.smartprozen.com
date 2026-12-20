export const DEVOPS_CATEGORY_PREFIX = 'DevOps · ';

export const DEVOPS_SKILL_GROUPS = [
  { label: 'CI/CD & Automation', icon: 'workflow' },
  { label: 'Secrets & Access Management', icon: 'shield' },
  { label: 'Server & Hosting Operations', icon: 'server' },
  { label: 'Scripting & Version Control', icon: 'terminal' },
] as const;

export const DEFAULT_SETTINGS: Record<string, string> = {
  site_name: 'Mohammed Shohel',
  logo_text: 'shohel',
  role: 'Full-stack web developer · DevOps automation',
  meta_title: 'Mohammed Shohel — Full-Stack Developer & DevOps Automation',
  meta_description:
    'Mohammed Shohel is a full-stack developer in Chattogram. He builds web apps and automates CI/CD deployment with GitHub Actions, SSH, rsync, cPanel API and secrets management.',

  hero_eyebrow: 'Full-stack developer · DevOps automation · Chattogram, Bangladesh',
  hero_title: 'I turn ideas into',
  hero_highlight: 'web products that work.',
  hero_description:
    "I'm Mohammed Shohel, a full-stack developer. I design, build and ship fast, reliable websites, online shops and admin panels, from first idea to launch. I automate builds and deployments with GitHub Actions, SSH and rsync, so every release is fast and safe.",
  availability: 'Available for new projects',
  hero_note: 'Websites · Online shops · Admin panels · CMS · CI/CD automation',

  about_title: 'A developer who cares about the whole product.',
  about_lead:
    "I'm Mohammed Shohel. I build complete web products: the customer-facing site, the admin panel behind it and the database that connects them. I also automate releases with CI/CD pipelines, GitHub Actions and secure server deployments.",
  about_body:
    "My work includes online shops, food ordering platforms and custom business tools. I focus on clear layouts, quick load times and systems that are easy for a business to run every day.\n\nI work from West Nasirabad, Paharali, Chattogram. I enjoy turning a rough idea into a working product, then improving it with real feedback.\n\nI automate deployments with GitHub Actions, SSH keys, rsync and cPanel API tokens. Credentials stay in GitHub encrypted secrets, so no secrets are hardcoded in the codebase.",
  about_facts:
    'Based in Chattogram, Bangladesh\nWorking with clients anywhere\nClear updates at every step\nCI/CD deployments with zero hardcoded secrets',

  email_primary: 'smartprozen@gmail.com',
  email_secondary: 'mohammedshohel.inf@gmail.com',
  phone_primary: '01558123567',
  phone_secondary: '01875385858',
  address: 'West Nasirabad, Paharali, Chattogram',
  whatsapp: '01558123567',
  contact_note: 'Have a project in mind or a problem to solve? Send a few lines about it. I usually reply within one working day.',

  social_github: '',
  social_linkedin: '',
  social_facebook: '',
  social_youtube: '',

  footer_text: 'I build websites, online shops and admin tools that help businesses grow, with CI/CD deployment automation.',

  work_title: 'Work that ships and keeps working.',
  work_intro: 'A few live products I have designed and built, with CI/CD and deployment automation behind them. Open any project to see how it works.',
  services_title: 'From first idea to a live product.',
  services_intro:
    'I take care of the parts that make a website useful: the look, the logic, the data and the tools behind it. I also build CI/CD pipelines and automated deployments with GitHub Actions, SSH and rsync.',
  contact_title: "Let's build something useful.",
  contact_intro: 'Tell me what you need. I will read your message and get back to you.',
  skills_intro: 'Tools I use to design, build and ship web products, plus the DevOps and CI/CD tools I automate deployments with.',
};

export const SEED_PROJECTS = [
  {
    title: 'Chal Bazar Pro',
    slug: 'chal-bazar-pro',
    category: 'E-commerce · Online shop',
    tagline: 'An online rice shop with mill-gate prices and home delivery, shipped with automated CI/CD release checks.',
    summary:
      'Chal Bazar Pro brings premium Bangladeshi rice online. Customers can browse varieties, compare prices and order home delivery across Chattogram and Bangladesh. Automated CI/CD release checks keep updates consistent.',
    description:
      "Chal Bazar Pro is an online shop for premium Bangladeshi rice. It serves retail and wholesale buyers from one clear storefront, with a bilingual interface in Bangla and English.\n\nCustomers can explore varieties such as Chinigura, Kalijira, Miniket, Nazirshail and BR-28, check current prices and place an order for home delivery.\n\nThe goal was simple: make buying rice online as easy as a quick chat, while keeping the shop's mill-gate pricing clear and honest.\n\nThe release flow uses CI/CD checks to build and verify changes before they go live, so storefront updates reach customers with fewer manual steps.",
    coverImage: '/projects/chal-logo.png',
    coverAccent: 'green',
    liveUrl: 'https://chal-bazar-pro.web.app/',
    repoUrl: '',
    tech: ['Firebase', 'E-commerce', 'Bangla + English', 'Responsive UI', 'CI/CD', 'Release Automation'],
    featured: true,
    sortOrder: 1,
    published: true,
  },
  {
    title: 'FreshNest Organic Grocery',
    slug: 'freshnest-demo-shop',
    category: 'E-commerce · Demo store',
    tagline: 'A fresh grocery storefront built around speed and trust, shipped with GitHub Actions CI/CD and zero-hardcoded-secrets SSH/rsync deploys.',
    summary:
      'FreshNest is a demo online grocery shop. It pairs a clean product catalogue with a clear delivery promise and a smooth checkout flow. Deployments use GitHub Actions CI/CD, SSH/rsync and encrypted secrets, so releases stay fast and safe.',
    description:
      'FreshNest Organic Grocery is a demo storefront that shows how an online shop can feel calm, clear and quick. Every part of the page works to answer one question: why should I buy my groceries here?\n\nThe storefront highlights organic sourcing, a 45-minute delivery promise, plastic-free packing and carbon-neutral routes. Products are grouped in a way that is easy to scan on a phone, and the checkout path stays short.\n\nIt is a public demo, so anyone can explore the layout, product pages and buying flow.\n\nFor releases, GitHub Actions builds the app and runs checks before deployment. SSH key authentication and rsync over SSH push only the needed files with safe excludes, while GitHub PAT, cPanel API token and encrypted secrets keep credentials out of the codebase.',
    coverImage: '',
    coverAccent: 'amber',
    liveUrl: 'https://demo-shop.smartprozen.com/',
    repoUrl: '',
    tech: ['Laravel', 'E-commerce', 'Responsive UI', 'UX Design', 'CI/CD', 'GitHub Actions', 'SSH/rsync', 'Secrets Management'],
    featured: true,
    sortOrder: 2,
    published: true,
  },
  {
    title: 'Crush Cafe',
    slug: 'crush-cafe',
    category: 'Food ordering · Restaurant',
    tagline: 'A food ordering site that turns cravings into orders, shipped with GitHub Actions CI/CD, SSH/rsync and zero-hardcoded-secrets automation.',
    summary:
      'Crush Cafe lets customers order chicken chaap, Arabian nun, waffle cones and shakes online, with delivery across Chattogram and local payment options. Releases use GitHub Actions, SSH key authentication, rsync and cPanel API automation with credentials kept in encrypted secrets.',
    description:
      'Crush Cafe is a food ordering website for a Chattogram restaurant. The menu is built to make people hungry: bold food photos, clear names and quick add-to-cart actions.\n\nCustomers can order dishes such as chicken chaap, Arabian nun and chicken waffle cones, then pay with cash on delivery, bKash or Nagad.\n\nThe site also includes an admin side to manage menu items, orders and daily operations, so the team can keep the shop running without touching code.\n\nThe deployment pipeline uses GitHub Actions to build and check each release before it goes live. SSH key-based authentication and rsync over SSH send only the required files with safe excludes; GitHub PAT tokens and cPanel API tokens live in GitHub encrypted secrets, so no credentials are hardcoded.',
    coverImage: '',
    coverAccent: 'berry',
    liveUrl: 'https://crush-cafe.smartprozen.com/',
    repoUrl: '',
    tech: ['PHP', 'MySQL', 'Food Ordering', 'bKash & Nagad', 'CI/CD', 'GitHub Actions', 'SSH/rsync', 'Secrets Management'],
    featured: true,
    sortOrder: 3,
    published: true,
  },
];

export const SEED_SERVICES = [
  {
    title: 'Full-stack web development',
    description:
      'Complete web apps built from the ground up. I plan the database, build the interface and connect every part so the product works as one.',
    icon: 'code',
    sortOrder: 1,
    published: true,
  },
  {
    title: 'E-commerce and online shops',
    description:
      'Product catalogues, carts, delivery options and mobile-friendly checkout that help people buy with ease, and help you sell more.',
    icon: 'shopping-bag',
    sortOrder: 2,
    published: true,
  },
  {
    title: 'Admin panels and CMS',
    description:
      'Clear dashboards to manage orders, content, users and reports. You stay in control of your business without waiting for a developer.',
    icon: 'layout-dashboard',
    sortOrder: 3,
    published: true,
  },
  {
    title: 'Payment and API integration',
    description:
      'Connect local payment methods, messaging tools and other services into one smooth flow, so daily work takes fewer steps.',
    icon: 'plug',
    sortOrder: 4,
    published: true,
  },
];

export const SEED_SKILLS = [
  { name: 'HTML5', category: 'Frontend', level: 95, sortOrder: 1 },
  { name: 'CSS3', category: 'Frontend', level: 92, sortOrder: 2 },
  { name: 'JavaScript', category: 'Frontend', level: 90, sortOrder: 3 },
  { name: 'React', category: 'Frontend', level: 82, sortOrder: 4 },
  { name: 'Next.js', category: 'Frontend', level: 80, sortOrder: 5 },
  { name: 'PHP', category: 'Backend', level: 92, sortOrder: 6 },
  { name: 'Laravel', category: 'Backend', level: 84, sortOrder: 7 },
  { name: 'Node.js', category: 'Backend', level: 78, sortOrder: 8 },
  { name: 'REST APIs', category: 'Backend', level: 88, sortOrder: 9 },
  { name: 'MySQL', category: 'Database', level: 88, sortOrder: 10 },
  { name: 'SQLite', category: 'Database', level: 82, sortOrder: 11 },
  { name: 'Firebase', category: 'Database', level: 80, sortOrder: 12 },
  { name: 'Flutter', category: 'Mobile & tools', level: 76, sortOrder: 13 },
  { name: 'Git', category: 'Mobile & tools', level: 86, sortOrder: 14 },
  { name: 'cPanel', category: 'Mobile & tools', level: 82, sortOrder: 15 },
  { name: 'GitHub Actions', category: 'DevOps · CI/CD & Automation', level: 90, sortOrder: 16 },
  { name: 'Automated Build & Deployment Pipelines', category: 'DevOps · CI/CD & Automation', level: 88, sortOrder: 17 },
  { name: 'Release Automation', category: 'DevOps · CI/CD & Automation', level: 85, sortOrder: 18 },
  { name: 'SSH Key-Based Authentication', category: 'DevOps · Secrets & Access Management', level: 88, sortOrder: 19 },
  { name: 'GitHub Personal Access Tokens (PAT)', category: 'DevOps · Secrets & Access Management', level: 86, sortOrder: 20 },
  { name: 'cPanel API Token Authentication', category: 'DevOps · Secrets & Access Management', level: 84, sortOrder: 21 },
  { name: 'GitHub Encrypted Secrets', category: 'DevOps · Secrets & Access Management', level: 88, sortOrder: 22 },
  { name: 'cPanel/WHM API Automation', category: 'DevOps · Server & Hosting Operations', level: 84, sortOrder: 23 },
  { name: 'Linux Server Administration', category: 'DevOps · Server & Hosting Operations', level: 82, sortOrder: 24 },
  { name: 'SSH & rsync Deployment Scripting', category: 'DevOps · Server & Hosting Operations', level: 87, sortOrder: 25 },
  { name: 'Git & GitHub Workflows', category: 'DevOps · Scripting & Version Control', level: 90, sortOrder: 26 },
  { name: 'PowerShell / Shell Scripting', category: 'DevOps · Scripting & Version Control', level: 82, sortOrder: 27 },
  { name: 'Automated Post-Deployment Scripts', category: 'DevOps · Scripting & Version Control', level: 85, sortOrder: 28 },
];

export const SERVICE_ICONS = [
  { value: 'code', label: 'Code' },
  { value: 'shopping-bag', label: 'Shopping bag' },
  { value: 'layout-dashboard', label: 'Dashboard' },
  { value: 'plug', label: 'Plug' },
  { value: 'smartphone', label: 'Phone' },
  { value: 'gauge', label: 'Speed' },
  { value: 'palette', label: 'Palette' },
  { value: 'wrench', label: 'Wrench' },
] as const;

export const COVER_ACCENTS = [
  { value: 'lime', label: 'Lime' },
  { value: 'green', label: 'Emerald' },
  { value: 'amber', label: 'Amber' },
  { value: 'berry', label: 'Berry' },
  { value: 'sky', label: 'Sky' },
  { value: 'violet', label: 'Violet' },
] as const;
