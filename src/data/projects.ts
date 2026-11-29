export type ProjectImage = {
  src: string
  alt: string
}

export type CaseStudyScreenshot = ProjectImage & {
  caption: string
  device: 'desktop' | 'mobile'
}

export type CaseStudyDecision = {
  title: string
  detail: string
}

export type CaseStudy = {
  summary: string
  overview: string
  problem: string
  functionality: string[]
  architecture: CaseStudyDecision[]
  contributions: string[]
  validation: string[]
  limitations: string[]
  futureImprovements: string[]
  screenshots: CaseStudyScreenshot[]
}

export type Project = {
  id: string
  title: string
  category: string
  description: string
  image: ProjectImage
  technologies: string[]
  features: string[]
  liveUrl: string
  githubUrl: string
  note?: string
  caseStudy?: CaseStudy
}

export const projects: Project[] = [
  {
    id: 'marketplace',
    title: 'MarketPlace',
    category: 'Multi-Vendor E-commerce Platform',
    description:
      'MarketPlace is a multi-vendor e-commerce platform designed to support customers, sellers and administrators through organised product listings, seller storefronts and order management workflows.',
    image: {
      src: '/projects/marketplace.png',
      alt: 'MarketPlace homepage showing the headline "Good things have good stories" beside a styled product photograph.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    features: [
      'Customer, seller and administrator roles',
      'Product listings',
      'Seller storefronts',
      'Product categories',
      'Order management workflows',
      'Responsive user interface',
      'Demo mode',
    ],
    liveUrl: 'https://multi-vendor-e-commerce-platform-orcin.vercel.app/',
    githubUrl: 'https://github.com/itsdanielworksdev/multi-vendor-e-commerce-platform',
    note: 'Deployed as a portfolio demo. No real payments or transactions are processed.',
    caseStudy: {
      summary:
        'A multi-vendor storefront that brings customers, sellers and administrators together in one application.',
      overview:
        'MarketPlace is a multi-vendor e-commerce platform where independent sellers can present their products through their own storefronts, customers can browse and discover products, and administrators can oversee the platform. It is deployed as a portfolio demo to show how a multi-role commerce application can be structured.',
      problem:
        'A marketplace has to serve several groups with very different needs at the same time. Customers want to find products quickly, sellers need a space to present and manage what they sell, and administrators need oversight of the whole platform. MarketPlace explores how to support all three roles in a single, organised application without the experience feeling cluttered for any of them.',
      functionality: [
        'Separate customer, seller and administrator roles',
        'Customer account sign-up, with seller access reviewed separately',
        'Product listings organised into categories',
        'Seller storefronts for independent makers',
        'Product filtering by category, sort order, currency, price range and stock availability',
        'Search across products and makers',
        'Shopping bag and order management workflows',
        'Demo mode for exploring the platform safely',
        'Responsive layout for mobile, tablet and desktop',
      ],
      architecture: [
        {
          title: 'Next.js App Router with TypeScript',
          detail:
            'The application is built with Next.js, React and TypeScript, giving the storefront, account and role-specific areas a typed, component-based structure.',
        },
        {
          title: 'Supabase for authentication and data',
          detail:
            'Supabase provides user authentication and a PostgreSQL database for the data behind products, categories, storefronts and orders.',
        },
        {
          title: 'Role-based access',
          detail:
            'Customers, sellers and administrators are treated as distinct roles. New sign-ups start as customer accounts, and seller access is reviewed separately rather than granted automatically.',
        },
        {
          title: 'Demo mode instead of live payments',
          detail:
            'Because the platform is a portfolio piece, it runs in demo mode. Real payments are deliberately not enabled, so no real transactions take place.',
        },
        {
          title: 'Tailwind CSS design system',
          detail:
            'Tailwind CSS keeps spacing, typography and colour consistent across pages and makes the responsive layouts straightforward to maintain.',
        },
      ],
      contributions: [
        'Planned the product structure around customer, seller and administrator roles',
        'Designed and built the responsive user interface',
        'Integrated Supabase authentication and the PostgreSQL database',
        'Implemented product listings, categories, storefronts and order workflows',
        'Used AI-assisted development tools as part of the development workflow',
        'Deployed the live demo on Vercel',
      ],
      validation: [
        'Manual, browser-based testing of the main user flows during development',
        'Responsive layout reviewed at mobile and desktop screen sizes',
        'Live demo deployed on Vercel and publicly accessible',
      ],
      limitations: [
        'Runs as a portfolio demo. Real payments are not enabled and no real transactions are processed.',
        'The public product catalogue is still being populated, so the storefront currently shows few or no products.',
        'There is no automated test suite yet.',
        'The project is not presented as production-ready.',
      ],
      futureImprovements: [
        'Integrate a payment provider in test mode before considering real payments',
        'Add sample products so visitors can explore the full shopping flow',
        'Add automated unit and end-to-end tests',
        'Expand seller tools with more detailed order and inventory views',
      ],
      screenshots: [
        {
          src: '/projects/marketplace.png',
          alt: 'MarketPlace desktop homepage with the headline "Good things have good stories" and a product photograph.',
          caption: 'Storefront homepage on desktop',
          device: 'desktop',
        },
        {
          src: '/projects/marketplace-signup.png',
          alt: 'MarketPlace "Join the marketplace" sign-up form noting that seller access is reviewed separately.',
          caption: 'Customer sign-up, with seller access reviewed separately',
          device: 'desktop',
        },
        {
          src: '/projects/marketplace-mobile.png',
          alt: 'MarketPlace homepage on a mobile screen with a compact header and stacked hero content.',
          caption: 'Responsive homepage on mobile',
          device: 'mobile',
        },
      ],
    },
  },
  {
    id: 'taskflow',
    title: 'TaskFlow SaaS',
    category: 'Team Project and Task Management Application',
    description:
      'TaskFlow is a responsive team project management application that helps teams organise workspaces, projects, tasks, deadlines and progress.',
    image: {
      src: '/projects/taskflow.png',
      alt: 'TaskFlow sign-in screen with the headline "Bring your best work into focus" next to the login form.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Zod'],
    features: [
      'User authentication',
      'Workspace management',
      'Project creation and management',
      'Task creation and management',
      'Task priorities and deadlines',
      'Progress tracking',
      'Responsive dashboard',
      'Supabase-backed database',
    ],
    liveUrl: 'https://build-taskflow-saas-one.vercel.app/',
    githubUrl: 'https://github.com/itsdanielworksdev/build-taskflow-saas',
    caseStudy: {
      summary:
        'A team workspace for organising projects, tasks, priorities and deadlines in one calm, focused dashboard.',
      overview:
        'TaskFlow is a responsive team project management application. Teams sign up into their own workspace, then organise their work into projects and tasks with priorities, deadlines and progress tracking, all backed by a Supabase database.',
      problem:
        'Small teams often spread their work across chats, documents and spreadsheets, which makes it hard to see priorities, deadlines and progress in one place. TaskFlow gives a team a shared workspace where projects and tasks are organised clearly, so everyone can see what matters and what is due.',
      functionality: [
        'User sign-up and sign-in',
        'A team workspace created as part of sign-up',
        'Project creation and management',
        'Task creation and management',
        'Task priorities and deadlines',
        'Progress tracking across projects and tasks',
        'Responsive dashboard for desktop and mobile',
        'Supabase-backed data storage',
      ],
      architecture: [
        {
          title: 'Next.js App Router with TypeScript',
          detail:
            'Next.js, React and TypeScript provide the application structure, with typed components for the authentication screens and dashboard.',
        },
        {
          title: 'Supabase authentication and PostgreSQL',
          detail:
            'Supabase handles user accounts and stores workspaces, projects and tasks in a PostgreSQL database.',
        },
        {
          title: 'Workspace-first data model',
          detail:
            'Each account is set up with a named workspace during sign-up, so projects and tasks are organised within a team workspace from the start.',
        },
        {
          title: 'Zod for input validation',
          detail:
            'Zod schemas describe the shape of user input so form data can be validated consistently before it is saved.',
        },
        {
          title: 'Tailwind CSS responsive interface',
          detail:
            'Tailwind CSS is used to build a calm, consistent interface that adapts from mobile screens to large desktop dashboards.',
        },
      ],
      contributions: [
        'Planned the workspace, project and task structure',
        'Designed and built the authentication screens and responsive dashboard',
        'Integrated Supabase authentication and the PostgreSQL database',
        'Implemented project and task management with priorities and deadlines',
        'Added Zod-based input validation',
        'Used AI-assisted development tools as part of the development workflow',
        'Deployed the live demo on Vercel',
      ],
      validation: [
        'Manual, browser-based testing of the main user flows during development',
        'Form input validated with Zod schemas',
        'Responsive layout reviewed at mobile and desktop screen sizes',
        'Live demo deployed on Vercel and publicly accessible',
      ],
      limitations: [
        'Task comments and notifications are not fully implemented yet.',
        'There is no automated test suite yet.',
        'The dashboard requires an account, so there is no public guest demo yet.',
      ],
      futureImprovements: [
        'Complete task comments and notifications',
        'Add automated unit and end-to-end tests',
        'Provide a read-only guest workspace so visitors can explore without signing up',
        'Add team member invitations and activity history',
      ],
      screenshots: [
        {
          src: '/projects/taskflow.png',
          alt: 'TaskFlow sign-in screen with the headline "Bring your best work into focus" next to the login form.',
          caption: 'Sign-in screen on desktop',
          device: 'desktop',
        },
        {
          src: '/projects/taskflow-signup.png',
          alt: 'TaskFlow sign-up form asking for name, workspace name, work email and password.',
          caption: 'Sign-up creates a named team workspace',
          device: 'desktop',
        },
        {
          src: '/projects/taskflow-mobile.png',
          alt: 'TaskFlow sign-in form on a mobile screen.',
          caption: 'Responsive sign-in on mobile',
          device: 'mobile',
        },
      ],
    },
  },
]

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id)
}

export function getCaseStudyHref(project: Project) {
  return project.caseStudy ? `/case-studies/${project.id}` : null
}
