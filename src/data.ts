export const email = 'alazar.damena01@gmail.com';
export const cvUrl = '/Alazar_Damena_CV.pdf';

export const links = {
  github: 'https://github.com/Alazar-da',
  linkedin: 'https://www.linkedin.com/in/alazar-da',
  whatsapp: 'https://wa.me/251922313333',
  telegram: 'https://t.me/Alazar_da',
};

export interface Project {
  name: string;
  kind: string;
  when: string;
  text: string;
  detail: string;
  stack: string;
  image?: string;
  alt?: string;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'Wulude Yared',
    kind: 'Community app and website, live and in active development',
    when: 'Dec 2026 – Present',
    text: "Members’ platform for a church deacons’ association: registration and approval, hymn and book library, quizzes, chat, gatherings and attendance, in Amharic with Ethiopian calendar dates.",
    detail:
      'I built the website first, then a React Native app, and moved both from Supabase to a shared Next.js API. The database’s row-level permissions became server-side rules: each write is checked inside its transaction and rolled back if not allowed. Built with Claude Code.',
    stack: 'React Native, Expo, Next.js, PostgreSQL, Prisma',
    image: '/work/wulude-yared.webp',
    alt: 'Wulude Yared sign-in screen in Amharic, on a navy and gold church pattern',
    links: [
      { label: 'Live site', href: 'https://wulude-yared-learning.vercel.app' },
      { label: 'Code', href: 'https://github.com/Alazar-da/wulude-yared-learning' },
    ],
  },
  {
    name: 'Power Bet',
    kind: 'Settlement system, client contract',
    when: 'May 2026 – Jul 2026',
    text: 'Replaced a weekly manual Excel reconciliation across two gaming systems with one application for the owner and the staff member who handles daily work.',
    detail:
      'Spreadsheet import with validation, cashier-to-agent matching, commission and partial-payment calculations, server-side pagination, and revenue and payment reports.',
    stack: 'Next.js, TypeScript, Supabase',
    image: '/work/power-bet.webp',
    alt: 'Settlement dashboard with revenue, agent and unpaid totals, amounts hidden',
    links: [],
  },
  {
    name: 'Task Management System',
    kind: 'Project tracker, solo build',
    when: 'Aug 2026 – Nov 2026',
    text: 'Drag-and-drop Kanban, list and calendar views, file attachments, activity history and reports.',
    detail:
      'Runs on an 8-table PostgreSQL schema with Row Level Security policies for admin, member and viewer roles.',
    stack: 'Next.js, TypeScript, Supabase, PostgreSQL, TanStack Query',
    image: '/work/task-management.webp',
    alt: 'Task management dashboard with task totals and progress charts',
    links: [
      { label: 'Live site', href: 'https://my-task-management-system.vercel.app/' },
      { label: 'Code', href: 'https://github.com/Alazar-da/task-management-system' },
    ],
  },
  {
    name: 'AMANAH Corporate Advisory',
    kind: 'Corporate website, client contract in the UAE',
    when: 'Jun 2026',
    text: 'The public website for a UAE business-setup firm, delivered in one month.',
    detail:
      'Optimised images, search metadata, responsive navigation and an email contact form.',
    stack: 'Next.js',
    image: '/work/amanah.webp',
    alt: 'AMANAH Corporate Advisory home page over the Dubai skyline',
    links: [{ label: 'Live site', href: 'https://amanahcorporateadvisory.com/' }],
  },
  {
    name: 'Wereb Zejate',
    kind: 'Church song app',
    when: 'Nov 2026',
    text: 'Mobile song library with lyrics, translations, audio playback and offline data.',
    detail:
      'Includes an in-app admin area and a REST API for managing songs, media and administrators.',
    stack: 'React Native, Expo, TypeScript, Express.js, Supabase',
    links: [
      { label: 'App code', href: 'https://github.com/Alazar-da/wereb-zjati' },
      { label: 'API code', href: 'https://github.com/Alazar-da/wereb-zjati-backend' },
    ],
  },
];

export interface Job {
  role: string;
  org: string;
  href?: string;
  when: string;
  text: string;
  builds?: { name: string; when: string; text: string }[];
}

export const jobs: Job[] = [
  {
    role: 'Full-Stack Developer (Contract)',
    org: 'DES PLC',
    when: 'Dec 2026 – Present',
    text: 'I own the full build of e-Hisaab POS: web app, API and a separate e-invoicing client in one TypeScript monorepo.',
  },
  {
    role: 'Co-Founder and Full-Stack Software Engineer',
    org: 'Mina Technologies',
    href: 'https://minatechnologies.com/',
    when: 'Jul 2022 – Present',
    text: 'Software studio in Addis Ababa building web and mobile products for business clients. I lead frontend delivery across concurrent projects, standardising shared forms, tables, modals, typed query hooks and loading, error and empty states.',
    builds: [
      {
        name: 'Mina Property Management ERP',
        when: 'Sep 2025 – May 2026',
        text: 'Next.js modules for units, tenants, contracts, requests, payments and reporting, with multi-step forms and cached API data.',
      },
      {
        name: 'Ethio HomeDepot, e-commerce',
        when: 'Apr 2025 – Jul 2026',
        text: '20+ responsive screens in Next.js and React Native, with separate experiences for customers, suppliers, drivers and super admins.',
      },
      {
        name: 'Bahran Inventory for Tsehay Paints',
        when: 'Feb 2025 – May 2025',
        text: 'Stock dashboard with validated workflows, and route guards that limit admins, storekeepers and sales staff to their own screens.',
      },
      {
        name: 'Palm Real Estate',
        when: 'Sep 2024 – Feb 2025',
        text: 'Property listings and inventory in one Next.js dashboard, with filtering, pagination and role-based access.',
      },
      {
        name: 'Super Start GYM',
        when: 'Jul 2022 – Dec 2022',
        text: 'PHP and MySQL system for memberships, payments, QR-code attendance and expiry tracking.',
      },
    ],
  },
  {
    role: 'Full-Stack Developer (Contract)',
    org: 'Power Bet',
    when: 'May 2026 – Jul 2026',
    text: 'Built the settlement system shown above.',
  },
  {
    role: 'Full-Stack Developer (Contract)',
    org: 'AMANAH Corporate Advisory, UAE',
    when: 'Jun 2026',
    text: 'Delivered the corporate website shown above.',
  },
  {
    role: 'Full-Stack Web Developer Intern',
    org: 'Addis Ababa Science and Technology University',
    when: 'Jan 2022 – Apr 2022',
    text: "Added a results dashboard to the university’s online exam system, with student ranking, filtering, Excel export and charts (PHP, MySQL, Chart.js).",
  },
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
