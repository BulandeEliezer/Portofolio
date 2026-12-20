export const profile = {
  name: 'Bulande Eliezer',
  role: 'Senior Front-End Developer',
  stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  location: 'Kigali, Rwanda',
  availability: 'Available for remote work, with hours that overlap US Eastern Time',
  email: 'eliezerwilk3@gmail.com',
  phone: '+250 783 050 796',
  phones: [
    { n: '+250 783 050 796', c: 'RW' },
    { n: '+243 992 038 133', c: 'DRC' },
    { n: '+27 71 786 0960', c: 'ZA' },
  ],
  linkedin: 'https://linkedin.com/in/buleliezer',
  github: 'https://github.com/BulandeEliezer',
}

export const stats = [
  { value: '15+', label: 'live websites and web apps built or maintained' },
  { value: '13', label: 'languages served from one codebase on wayan.rw' },
  { value: '84', label: 'pages fixed to exactly one H1 in one SEO clean-up' },
  { value: '4', label: 'domains hardened with HTTP security headers' },
]

// Case studies. Facts come from the live projects and the CV.
export const caseStudies = [
  {
    id: 'bizbridge',
    role: 'Full-stack developer (front end & back end)',
    title: 'SOKRAB BizBridge Rwanda',
    kind: 'Web app · Marketplace',
    tags: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
    problem:
      'Rwandan business owners, investors, buyers, lenders and advisors had no single trusted place to find businesses for sale, investment and franchise opportunities.',
    work:
      'Built a full-stack marketplace in Next.js with profiles for each type of user, investment proposals, bookmarks, verification, confidentiality settings, credit-based contact requests, billing and an admin dashboard.',
    result: 'Live at bizbridgerwanda.com.',
    image: '/images/bizbridge.jpg',
    imageAlt: 'SOKRAB BizBridge Rwanda home page',
    link: { href: 'https://bizbridgerwanda.com', label: 'Visit bizbridgerwanda.com' },
  },
  {
    id: 'chinaarabic',
    role: 'Developer',
    title: 'ChinaArabic.com',
    kind: 'Content platform · Arabic RTL',
    tags: ['Jamstack', 'TypeScript', 'RTL', 'GitHub Actions', 'Performance'],
    image: '/images/chinaarabic.jpg',
    imageAlt: 'ChinaArabic.com Arabic homepage',
    problem:
      'The owner had a detailed 37-page specification for a fast Arabic content platform: strict image licensing, unfinished content kept off the live site and no manual uploads to production.',
    work:
      'Built a lightning-fast, pre-rendered TypeScript front end with a right-to-left design system. Every image goes through an approval step, draft guides only appear in preview, and GitHub Actions deploys each push to main over FTPS.',
    result: 'The brief was delivered in full and went live on 29 Sep 2026. Updates now deploy automatically.',
    link: { href: 'https://chinaarabic.com/', label: 'Visit chinaarabic.com' },
  },
  {
    id: 'stpaul',
    role: 'Full-stack developer (front end & back end)',
    title: 'Collège Saint Paul School Platform',
    kind: 'Web app · Education',
    tags: ['React', 'TypeScript', 'Tailwind', 'HeroUI', 'PostgreSQL', 'REST API', 'i18n'],
    image: '/images/college-sms.jpg',
    imageAlt: 'Collège Saint Paul school platform sign-in page',
    problem:
      'The school needed one platform for students, classes, grades, attendance and communication, with five kinds of users who each need different access.',
    work:
      'Built a React 19 + TypeScript app with Vite, Tailwind and HeroUI: role-based sign-in for leadership, teachers, parents, students and the librarian, dashboards, attendance, grades, timetable, homework, library, messaging, notifications, admissions and an audit log, in French, English and Italian. On the back end I built a TypeScript API on Vercel with PostgreSQL, token-based sign-in, cashier, grades and evaluations modules, SQL migrations and automated tests. I also built the school\'s animated public website.',
    result: 'Public site and platform live on Vercel, front end and back end built by me.',
    link: { href: 'https://collegesaintpaul.vercel.app/', label: 'Visit the school website' },
  },
  {
    id: 'training',
    role: 'Full-stack developer (front end & back end)',
    title: 'Sokrab Training Platform',
    kind: 'Web app · Registration & attendance',
    tags: ['SSR', 'TypeScript', 'Node.js', 'MySQL', 'QR codes'],
    image: '/images/training.jpg',
    imageAlt: 'Sokrab Training home page',
    problem:
      'Sokrab needed one place to publish courses, take registrations, follow each trainee from application to certificate and record attendance at every session.',
    work:
      'Built both sides: the server-rendered TypeScript front end and admin dashboard, and the Node.js API and MySQL database behind them: programme pages, validated registration, an admin pipeline that sends the right email at each step, QR-code check-in and certificate verification. Secured with sessions, CSRF checks, a strict CSP and rate limits, and covered by automated tests.',
    result: 'Live at training.sokrab.com, handling registrations for AI, digital skills and business courses.',
    link: { href: 'https://training.sokrab.com/', label: 'Visit training.sokrab.com' },
  },
  {
    id: 'smartsokrab',
    role: 'Developer & SEO',
    title: 'Smart Sokrab: SEO fix and a full Arabic version',
    kind: 'Technical SEO · Arabic localisation',
    tags: ['RTL', 'SEO', 'Python', 'REST API', 'PHP'],
    image: '/images/smartsokrab-ar.jpg',
    imageAlt: 'Smart Sokrab Arabic right-to-left homepage',
    problem:
      'An SEO audit flagged heading errors on almost every page. A site-wide chat widget was adding a hidden H1 to 75 pages, and the real page titles were not H1s at all.',
    work:
      "Traced the problem to the widget's code and fixed its markup. Then, using the site's REST API and Python scripts with backups, I made each page's main heading its H1 and filled the missing meta fields. I also built a complete right-to-left Arabic version.",
    result: 'All 84 pages now have exactly one correct H1, and the Arabic site is live with 85 localised pages.',
    link: { href: 'https://smartsokrab.com/ar/', label: 'View the Arabic site' },
  },
  {
    id: 'parker',
    role: 'Developer & SEO manager',
    title: 'Parker Russell UAE: one fast site in three languages',
    kind: 'Corporate site · Rebuild & migration',
    tags: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Jamstack', 'RTL', 'Vercel'],
    image: '/images/parker.jpg',
    imageAlt: 'Parker Russell UAE home page',
    problem:
      'An audit, tax and advisory firm with four UAE offices ran its English, Arabic and Russian sites as three separate CMS installs, and could not afford to lose its search rankings in a rebuild.',
    work:
      'Rebuilt the site as a high-performance Jamstack front end with TypeScript, Tailwind CSS and restyled shadcn/ui components, using interactive React components for the mobile menu, search, filters and contact form. Migrated 287 pages and posts, kept every indexed URL, managed 350+ redirects from one file, and wrote QA scripts that check headings, titles, canonicals and links on every build. Each office gets its own form mailbox, with spam protection.',
    result: 'Live at parkerrusselluae.com in English, Arabic (RTL) and Russian, deployed on Vercel with preview builds for every change.',
    link: { href: 'https://www.parkerrusselluae.com/', label: 'Visit parkerrusselluae.com' },
  },
  {
    id: 'wayan',
    role: 'Developer & SEO manager',
    title: 'WAYAN: one codebase, 13 languages',
    kind: 'Law firm · Multilingual site',
    tags: ['Jamstack', 'i18n', 'RTL', 'GitHub Actions', 'Vercel'],
    image: '/images/wayan.jpg',
    imageAlt: 'WAYAN law firm home page',
    problem:
      'A Rwandan law and advisory firm needed a fast, professional site that serves clients in many languages, without the team updating each language by hand.',
    work:
      'Designed, built and run SEO for wayan.rw as a lightning-fast Jamstack site with its own design system. English is the single source: a build step generates 12 more languages from a translation memory, GitHub Actions translates only new or changed text, and service pages publish only after review. Contact and consultation forms run on a Vercel function, and per-language sitemaps and RSS are generated at build.',
    result: 'One edit in English reaches all 13 languages in the same build, live at wayan.rw.',
    link: { href: 'https://wayan.rw/', label: 'Visit wayan.rw' },
  },
  {
    id: 'hut',
    role: 'Developer & SEO manager',
    title: 'The Hut Hotel: a content plan driven by search data',
    kind: 'Hospitality · SEO',
    tags: ['SEO', 'Schema', 'Search Console'],
    problem:
      'Hotel pages were competing with each other for the same searches, and some pages got plenty of impressions but almost no clicks.',
    work:
      'Audited the site with Google Search Console data, fixed overlapping pages and schema issues, published a 20-article cluster on stays, dining and travel in Kigali and scheduled 12 more for Oct to Dec 2026.',
    result: 'Clear page targets, a 20-post cluster live and a quarter of content already scheduled.',
    image: '/images/hut.jpg',
    imageAlt: 'The Hut Hotel home page',
    link: { href: 'https://thehuthotelrwanda.com/', label: 'Visit thehuthotelrwanda.com' },
  },
]

export const liveSites = [
  {
    name: 'TGHA Halal Certification',
    note: 'Website for a halal certification body in Abu Dhabi: services, industries served and accreditations.',
    tag: 'Design · Build',
    href: 'https://tgha.ae/',
    image: '/images/tgha.jpg',
  },
  {
    name: 'Sokrab China',
    note: 'Trade and advisory site. Planned a 16-post blog calendar from Search Console data and restored the site after an outage.',
    tag: 'SEO · Maintenance',
    href: 'https://sokrabchina.com/',
    image: '/images/sokrab-china.jpg',
  },
  {
    name: 'Sokrab UAE',
    note: 'Advisory, tax and technology firm in Dubai. Fast modern front end, SEO content and an Arabic version in progress.',
    tag: 'Front end · Localisation',
    href: 'https://sokrabuae.com/',
    image: '/images/sokrab-uae.jpg',
  },
  {
    name: 'Sokrab Professionals Network',
    note: 'Global membership network. Site updates, SEO publishing and security hardening.',
    tag: 'SEO · Security',
    href: 'https://sokrabnetwork.com/',
    image: '/images/sokrab-network.jpg',
  },
  {
    name: 'Sokrab Group',
    note: "The group's corporate site. Page improvements, content consolidation with 301 redirects and the newsletter.",
    tag: 'Front end · SEO',
    href: 'https://sokrab.com/',
    image: '/images/sokrab-com.jpg',
  },
  {
    name: 'Collège Saint Paul',
    note: 'Animated public website for a school in Bukavu, with history timeline, gallery and admissions pages.',
    tag: 'Design · Build',
    href: 'https://collegesaintpaul.vercel.app/',
    image: '/images/college.jpg',
  },
  {
    name: 'Talc Investment',
    note: 'Abu Dhabi investment firm site in English, Arabic (RTL) and French: 13 page types per language, hreflang and canonical tags, secure forms with file checks. Pre-launch preview.',
    tag: 'Front end · Developer & SEO manager',
    href: 'https://talc-website.vercel.app/en/',
    image: '/images/talc.jpg',
  },
  {
    name: 'AHEF ASBL',
    note: 'French-language website for a Congolese non-profit that engages men and boys as partners in women\'s empowerment. Sitemap, structured data, canonical and social tags.',
    tag: 'Front end · Developer & SEO manager',
    href: 'https://ahefrdc.org/',
    image: '/images/ahef.jpg',
  },
  {
    name: 'RCGF Rwanda',
    note: 'Website for a Kigali maker of precast concrete outdoor furniture. Sitemap, structured data, language tags and a keyphrase coverage audit.',
    tag: 'Front end · Developer & SEO manager',
    href: 'https://concretegfurniture.com/',
    image: '/images/rcgf.jpg',
  },
  {
    name: 'Smart Sokrab (English)',
    note: 'Strategic advisory and IT services site for Saudi Arabia.',
    tag: 'Build · SEO',
    href: 'https://smartsokrab.com/',
    image: '/images/smartsokrab-en.jpg',
  },
  {
    name: 'Niyo Flowers',
    note: 'Online flower shop with product browsing by category and a simple checkout.',
    tag: 'E-commerce',
    href: 'https://niyoflowers.com/',
    image: '/images/niyo-flowers.jpg',
  },
]

export const skills = [
  { group: 'Front-end', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'Responsive / mobile-first', 'API integration', 'Accessibility', 'RTL layouts'] },
  { group: 'Back-end & data', items: ['Node.js', 'PHP', 'Python (FastAPI)', 'REST APIs', 'PostgreSQL', 'MySQL', 'Prisma', 'JWT & session auth', 'Role-based access', 'CSRF / CSP / rate limits', 'Vitest'] },
  { group: 'Performance & SEO', items: ['Core Web Vitals', 'Image optimisation', 'Schema.org', 'Search Console', 'GA4', 'Redirects'] },
  { group: 'DevOps & tools', items: ['Git', 'GitHub', 'GitHub Actions', 'Vite', 'Vercel', 'cPanel', 'Plesk', 'DNS', 'Security headers'] },
]

export const experience = [
  {
    date: 'Apr 2025 – Present',
    title: 'IT Manager & Software Developer',
    org: 'SOKRAB Group · Kigali, Rwanda · Remote',
    points: [
      "Lead front-end development for the group's sites in Rwanda, the UAE, Saudi Arabia and China.",
      'Built training.sokrab.com as a server-rendered TypeScript app: course pages, registration, QR-code check-in and an admin dashboard.',
      'Ship Arabic and French versions of sites, security hardening and automated deployments.',
      'Run technical SEO and performance work, tracked in GA4 and Search Console.',
    ],
  },
  {
    date: '2025 – Present',
    title: 'Web & SEO Specialist',
    org: 'SPN · Sokrab Professionals Network (Sokrab Group) · Remote',
    points: [
      'Build and customise pages for the network site, keeping layouts responsive and on brand.',
      'Optimise site structure, metadata and assets for speed and search, and apply security headers.',
    ],
  },
  {
    date: 'Jun 2025 – Present',
    title: 'IT Specialist',
    org: 'Friendship-CO · Bukavu, DRC · Remote',
    points: [
      "Maintain the organisation's website and fix technical issues on it as they come up.",
      'Support staff with the digital tools they use day to day.',
    ],
  },
  {
    date: '',
    title: 'Web Developer & Technical Support',
    org: 'The Hut Hotel Rwanda · Kigali',
    points: [
      'Built and maintain the responsive hotel website, thehuthotelrwanda.com.',
      'Fixed overlapping pages and schema issues using Search Console data, and improved page load times.',
      'Published a 20-article content cluster and planned the next quarter of content.',
    ],
  },
  {
    date: '',
    title: 'Web & Digital Developer',
    org: 'Niyo Flowers · Kigali',
    points: [
      'Worked on the online shop: category browsing, mobile layout, page speed, content and SEO.',
    ],
  },
  {
    date: '',
    title: 'Web Developer',
    org: 'Digital Cube Rwanda',
    points: [
      'Built responsive business websites with a focus on usability and clear content structure.',
    ],
  },
  {
    date: '2025',
    title: 'Customer Support & Digital Operations',
    org: 'WEC Rwanda · Rogers Canada account · Remote',
    points: ['Supported North American customers, following procedures and resolving issues accurately.'],
  },
]

export const education = [
  { date: '2023', title: "Bachelor's Degree in Software Engineering", org: 'Adventist University of Central Africa (AUCA), Kigali' },
  { date: '2024', title: 'Certificate', org: 'Microverse' },
  { date: '2022', title: 'Full Stack Developer Certificate', org: 'kLab Rwanda' },
]

export const about = {
  paragraphs: [
    "I'm a front-end developer based in Kigali. I studied Software Engineering at the Adventist University of Central Africa (Bachelor's, 2023), then sharpened my front-end skills through Microverse (2024) and kLab Rwanda's Full Stack Developer programme.",
    "Today I lead web development at Sokrab Group, where I build and run sites and web apps for teams in Rwanda, the UAE, Saudi Arabia and China. That work has taught me to build interfaces that load fast on slow connections, read correctly right to left, and stay easy for non-technical teams to update.",
    "I speak English, French, Swahili, Kinyarwanda and Lingala, which helps me work closely with clients and colleagues across Africa and the Gulf.",
  ],
  highlights: [
    { title: 'Component-driven UI', text: 'Reusable, typed TypeScript components, that keep large sites consistent.' },
    { title: 'Multilingual & RTL', text: 'English, French and full right-to-left Arabic versions that keep the original design intact.' },
    { title: 'Performance first', text: 'Optimised images and scripts, clean page structure and Core Web Vitals checked before launch.' },
    { title: 'Secure delivery', text: 'Automated deployments with GitHub Actions, security headers and role-based access.' },
  ],
}

export const process = [
  { step: '01', title: 'Understand', text: 'Read the brief, the analytics and the current pages, and agree what success looks like.' },
  { step: '02', title: 'Design the system', text: 'Plan layouts, components and content structure so every page shares the same building blocks.' },
  { step: '03', title: 'Build & test', text: 'Build responsive, accessible components, connect the APIs and test on real phones and desktops.' },
  { step: '04', title: 'Ship & improve', text: 'Deploy with backups or CI, then track Search Console and analytics and keep improving.' },
]
