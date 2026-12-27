export const email = 'alazar.damena01@gmail.com';
export const cvUrl = '/Alazar_Damena_CV.pdf';

export const links = {
  github: 'https://github.com/Alazar-da',
  linkedin: 'https://www.linkedin.com/in/alazar-da',
  whatsapp: 'https://wa.me/251922313333',
  telegram: 'https://t.me/Alazar_da',
};

export interface Link { label: string; href: string }

export interface Featured {
  name: string;
  kind: string;
  when: string;
  text: string;
  detail: string;
  stack: string;
  image: string;
  alt: string;
  links: Link[];
}

const repo = (name: string): Link => ({ label: 'Code', href: `https://github.com/Alazar-da/${name}` });
const live = (href: string): Link => ({ label: 'Live site', href });

export const featured: Featured[] = [
  {
    name: 'Wulude Yared',
    kind: 'Community app and website',
    when: 'Dec 2026 – Present',
    text: 'Members’ platform for a church deacons’ association: registration and approval, hymn and book library, quizzes, chat, gatherings and attendance, in Amharic with Ethiopian calendar dates.',
    detail: 'Website first, then a React Native app, both on one shared API. Every write is checked inside its transaction and rolled back if not allowed. Built with Claude Code.',
    stack: 'React Native, Expo, Next.js, PostgreSQL, Prisma',
    image: '/work/wulude-yared.webp',
    alt: 'Wulude Yared sign-in screen in Amharic, on a navy and gold church pattern',
    links: [live('https://wulude-yared-learning.vercel.app'), repo('wulude-yared-learning')],
  },
  {
    name: 'Power Bet',
    kind: 'Settlement system for a client',
    when: 'May 2026 – Jul 2026',
    text: 'Replaced a weekly manual Excel reconciliation across two gaming systems with one application for the owner and the staff member who handles daily work.',
    detail: 'Spreadsheet import with validation, cashier-to-agent matching, commission and partial-payment calculations, and revenue and payment reports.',
    stack: 'Next.js, TypeScript, Supabase',
    image: '/work/power-bet.webp',
    alt: 'Settlement dashboard with revenue, agent and unpaid totals, amounts hidden',
    links: [],
  },
  {
    name: 'Real Cars',
    kind: 'Vehicle showroom',
    when: '2026',
    text: 'A car showroom on the web, where visitors browse the inventory and turn each vehicle to see it from every side.',
    detail: 'Inventory and vehicle pages, a visitor chatbot and an admin page.',
    stack: 'Next.js, TypeScript, Three.js, Zustand',
    image: '/work/real-cars.webp',
    alt: 'Real Cars home page with a white off-road car crossing water',
    links: [live('https://real-cars.vercel.app'), repo('real-cars')],
  },
  {
    name: 'Task Management System',
    kind: 'Project tracker',
    when: 'Aug 2026 – Nov 2026',
    text: 'Drag-and-drop Kanban, list and calendar views, file attachments, activity history and reports.',
    detail: 'Built solo on an 8-table PostgreSQL schema with Row Level Security policies for admin, member and viewer roles.',
    stack: 'Next.js, TypeScript, Supabase, TanStack Query',
    image: '/work/task-management.webp',
    alt: 'Task management dashboard with task totals and progress charts',
    links: [live('https://my-task-management-system.vercel.app/'), repo('task-management-system')],
  },
  {
    name: 'AMANAH Corporate Advisory',
    kind: 'Corporate website for a UAE client',
    when: 'Jun 2026',
    text: 'The public website for a UAE business-setup firm, delivered in one month.',
    detail: 'Optimised images, search metadata, responsive navigation and an email contact form.',
    stack: 'Next.js',
    image: '/work/amanah.webp',
    alt: 'AMANAH Corporate Advisory home page over the Dubai skyline',
    links: [live('https://amanahcorporateadvisory.com/')],
  },
];

export const groups = ['Business systems', 'Online stores', 'Mobile apps', 'Education'] as const;
export type Group = (typeof groups)[number];

export interface Project {
  name: string;
  group: Group;
  when: string;
  text: string;
  stack: string;
  links?: Link[];
}

export const projects: Project[] = [
  { name: 'Mina Property Management ERP', group: 'Business systems', when: '2025 – 2026', text: 'Units, tenants, contracts, requests, payments and reporting, with multi-step forms and cached API data.', stack: 'Next.js, TanStack Query' },
  { name: 'Ethio HomeDepot', group: 'Online stores', when: '2025 – 2026', text: '20+ responsive screens for discovery, cart and checkout, with separate experiences for customers, suppliers, drivers and super admins.', stack: 'Next.js, React Native' },
  { name: 'Damena Construction Materials ERP', group: 'Business systems', when: '2026', text: 'Cement stock, daily block production, sales, workshop services and payroll, with an owner portal and audit history. Mainly in Amharic.', stack: 'Next.js, Supabase, Electron', links: [repo('Damena-Construction-Materials-ERP')] },
  { name: 'Wereb Zejate', group: 'Mobile apps', when: '2026', text: 'Church song library with lyrics, translations, audio playback and offline data, plus an in-app admin area and its own REST API.', stack: 'React Native, Expo, Express.js, Supabase', links: [{ ...repo('wereb-zjati'), label: 'App code' }, { ...repo('wereb-zjati-backend'), label: 'API code' }] },
  { name: 'Bahran Inventory', group: 'Business systems', when: '2025', text: 'Stock dashboard for Tsehay Paints, with route guards that keep admins, storekeepers and sales staff on their own screens.', stack: 'Next.js' },
  { name: 'Realtime Commerce Platform', group: 'Online stores', when: '2026', text: 'Storefront with card checkout and orders, and an admin side for products, inventory, sales and reports.', stack: 'Next.js, Supabase, Stripe', links: [live('https://realtime-commerce-platform.vercel.app'), repo('Realtime-Commerce-Platform')] },
  { name: 'Palm Real Estate', group: 'Business systems', when: '2024 – 2025', text: 'Property listings and inventory in one dashboard, with filtering, pagination and role-based access.', stack: 'Next.js, REST APIs' },
  { name: 'E-Commerce Storefront', group: 'Online stores', when: '2025', text: 'Product search, cart and Stripe checkout for customers, with product management and sales charts for admins.', stack: 'Next.js, MongoDB, Zustand, Stripe', links: [live('https://ecommerce-storefront-drab.vercel.app'), repo('ecommerce-storefront')] },
  { name: 'Mina CRM', group: 'Business systems', when: '2026', text: 'Customers, leads and pipeline, follow-ups, support tickets, contracts and reports.', stack: 'Next.js, Supabase, TanStack Table', links: [repo('mina-crm')] },
  { name: 'Complaint App', group: 'Mobile apps', when: '2025', text: 'People file and track complaints with photos in more than one language, while admins follow them on an analytics page.', stack: 'Next.js, Capacitor, MongoDB', links: [repo('complain-app')] },
  { name: 'Chat App', group: 'Mobile apps', when: '2025', text: 'Group and private chat with Google sign-in, image sharing and push notifications, packaged for Android.', stack: 'Next.js, Firebase, Capacitor', links: [live('https://chat-app-blond-pi.vercel.app'), repo('chat-app')] },
  { name: 'Student Management App', group: 'Education', when: '2026', text: 'Student records with sign-in, profiles and Excel files.', stack: 'Next.js, Supabase', links: [repo('abinet-student-management-app')] },
  { name: 'Online Exam Results Dashboard', group: 'Education', when: '2022', text: 'Student ranking, filtering, Excel export and charts, added to the AASTU online exam system.', stack: 'PHP, MySQL, Chart.js' },
  { name: 'Super Start GYM', group: 'Business systems', when: '2022', text: 'Memberships, payments, QR-code attendance and expiry tracking.', stack: 'PHP, MySQL' },
];

/** The four plates of the 3D model, top to bottom. */
export const layers = [
  { name: 'Interface', tech: 'React, Next.js, React Native' },
  { name: 'API', tech: 'Node.js, NestJS, Express.js' },
  { name: 'Data', tech: 'PostgreSQL, Supabase, Prisma' },
  { name: 'Cloud', tech: 'Docker, GitHub Actions, Vercel' },
];

export interface Job { role: string; org: string; href?: string; when: string; text: string }

export const jobs: Job[] = [
  { role: 'Full-Stack Developer (Contract)', org: 'DES PLC', when: 'Dec 2026 – Present', text: 'I own the full build of e-Hisaab POS: web app, API and a separate e-invoicing client in one TypeScript monorepo.' },
  { role: 'Co-Founder and Full-Stack Software Engineer', org: 'Mina Technologies', href: 'https://minatechnologies.com/', when: 'Jul 2022 – Present', text: 'Software studio in Addis Ababa building web and mobile products for business clients. I lead frontend delivery across concurrent projects, including Ethio HomeDepot, Mina Property Management ERP, Bahran Inventory, Palm Real Estate and Super Start GYM.' },
  { role: 'Full-Stack Developer (Contract)', org: 'Power Bet', when: 'May 2026 – Jul 2026', text: 'Built the settlement system that replaced a weekly manual Excel reconciliation.' },
  { role: 'Full-Stack Developer (Contract)', org: 'AMANAH Corporate Advisory, UAE', when: 'Jun 2026', text: 'Delivered the corporate website in one month.' },
  { role: 'Full-Stack Web Developer Intern', org: 'Addis Ababa Science and Technology University', when: 'Jan 2022 – Apr 2022', text: 'Added a results dashboard to the university’s online exam system.' },
];

export const skills: [string, string[]][] = [
  ['Languages', ['TypeScript', 'JavaScript', 'SQL', 'PHP', 'Python', 'HTML5', 'CSS3']],
  ['Frontend and mobile', ['React', 'Next.js (App Router)', 'React Native', 'Expo', 'TanStack Query', 'Tailwind CSS', 'shadcn/ui', 'Chart.js']],
  ['Backend', ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'OpenAPI (Swagger)', 'JWT', 'OAuth 2.0', 'NextAuth.js', 'RBAC', 'Stripe']],
  ['Databases', ['PostgreSQL', 'Supabase', 'Row Level Security', 'Prisma', 'TypeORM', 'MySQL', 'MongoDB']],
  ['Cloud and DevOps', ['Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'S3-compatible storage']],
  ['Testing', ['Jest', 'Vitest', 'React Testing Library', 'Supertest', 'End-to-end API testing']],
  ['Tools', ['Git', 'GitHub', 'Claude Code (AI-assisted development)']],
];
