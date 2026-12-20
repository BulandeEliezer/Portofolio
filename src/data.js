export const profile = {
  name: 'Bulande Eliezer',
  role: 'Senior Front-End Developer',
  stack: ['React', 'Next.js', 'TypeScript', 'Astro'],
  location: 'Kigali, Rwanda',
  availability: 'Available for remote work, with hours that overlap US Eastern Time',
  email: 'eliezerwilk3@gmail.com',
  phone: '+250 783 050 796',
  linkedin: 'https://linkedin.com/in/buleliezer',
  github: 'https://github.com/BulandeEliezer',
}

export const stats = [
  { value: '10+', label: 'live websites built, localised or maintained' },
  { value: '3', label: 'languages shipped: English, Arabic (RTL) and French' },
  { value: '84', label: 'pages fixed to exactly one H1 in one SEO clean-up' },
  { value: '4', label: 'domains hardened with HTTP security headers' },
]

// Case studies. Facts come from the live projects and the CV.
export const caseStudies = [
  {
    id: 'bizbridge',
    title: 'SOKRAB BizBridge Rwanda',
    kind: 'Web app · Marketplace',
    tags: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
    problem:
      'Rwandan business owners, investors, buyers, lenders and advisors had no single trusted place to find businesses for sale, investment and franchise opportunities.',
    work:
      'Built a full-stack marketplace in Next.js with profiles for each type of user, investment proposals, bookmarks, verification, confidentiality settings, credit-based contact requests, billing and an admin dashboard.',
    result: 'Live at bizbridgerwanda.com.',
    link: { href: 'https://bizbridgerwanda.com', label: 'Visit bizbridgerwanda.com' },
  },
  {
    id: 'chinaarabic',
    title: 'ChinaArabic.com',
    kind: 'Content platform · Arabic RTL',
    tags: ['Astro', 'TypeScript', 'RTL', 'GitHub Actions', 'Performance'],
    image: '/images/chinaarabic.jpg',
    imageAlt: 'ChinaArabic.com Arabic homepage',
    problem:
      'The owner had a detailed 37-page specification for a fast Arabic content platform: strict image licensing, unfinished content kept off the live site and no manual uploads to production.',
    work:
      'Built the site in Astro and TypeScript with a right-to-left design system. Every image goes through an approval step, draft guides only appear in preview, and GitHub Actions deploys each push to main over FTPS.',
    result: 'The brief was delivered in full and went live on 29 Sep 2026. Updates now deploy automatically.',
    link: { href: 'https://chinaarabic.com/', label: 'Visit chinaarabic.com' },
  },
  {
    id: 'training',
    title: 'Sokrab Training Platform',
    kind: 'Web app · Dashboard',
    tags: ['React', 'JavaScript', 'REST API'],
    problem: 'Training sessions needed a faster, more reliable way to manage participants and record attendance.',
    work:
      'Built the React front end: an admin dashboard, participant records and QR-code check-in, with attendance status tracked through the back-end API.',
    result: 'Attendance is recorded by QR code and followed from one dashboard.',
  },
  {
    id: 'stpaul',
    title: 'Collège Saint Paul School Management System',
    kind: 'Web app · Education',
    tags: ['Next.js', 'React', 'Vercel'],
    problem: 'The school needed one system for student, academic and financial records.',
    work:
      'Built a Next.js app with student registration, academic records, grades, school finances and a separate dashboard for each user role, designed mobile-first and deployed on Vercel.',
    result: 'Staff work from one app on phone or desktop.',
  },
  {
    id: 'smartsokrab',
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
    id: 'wayan',
    title: 'WAYAN: a French site that matches the English one',
    kind: 'Law firm · French localisation',
    tags: ['Localisation', 'HTML', 'CSS'],
    image: '/images/wayan-fr.jpg',
    imageAlt: 'WAYAN French website',
    problem:
      'A Rwandan law and advisory firm needed a French site that looked exactly like its English one, without redesigning anything.',
    work: 'Copied the live pages and translated only the text, so layout, styling and responsiveness stayed identical.',
    result: '28 French pages and posts live at wayan.rw/fr/.',
    link: { href: 'https://wayan.rw/fr/', label: 'Visit wayan.rw/fr' },
  },
  {
    id: 'hut',
    title: 'The Hut Hotel: a content plan driven by search data',
    kind: 'Hospitality · SEO',
    tags: ['SEO', 'Schema', 'Search Console'],
    problem:
      'Hotel pages were competing with each other for the same searches, and some pages got plenty of impressions but almost no clicks.',
    work:
      'Audited the site with Google Search Console data, fixed overlapping pages and schema issues, published a 20-article cluster on stays, dining and travel in Kigali and scheduled 12 more for Oct to Dec 2026.',
    result: 'Clear page targets, a 20-post cluster live and a quarter of content already scheduled.',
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
    note: 'Advisory, tax and technology firm in Dubai. Astro front end, SEO content and an Arabic version in progress.',
    tag: 'Astro · Localisation',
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
  { group: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Astro', 'HTML5', 'CSS3', 'Tailwind', 'Responsive / mobile-first', 'RTL layouts'] },
  { group: 'Back-end & data', items: ['Node.js', 'PHP', 'Python (FastAPI)', 'PostgreSQL', 'Prisma', 'REST APIs'] },
  { group: 'Performance & SEO', items: ['Core Web Vitals', 'Image optimisation', 'Schema.org', 'Search Console', 'GA4', 'Redirects'] },
  { group: 'DevOps & tools', items: ['Git', 'GitHub', 'GitHub Actions', 'Vite', 'Vercel', 'cPanel', 'Plesk', 'DNS', 'Security headers'] },
]

export const experience = [
  {
    date: 'Apr 2025 – Present',
    title: 'IT Manager & Software Developer',
    org: 'SOKRAB Group · Kigali, Rwanda',
    points: [
      "Lead front-end development for the group's sites in Rwanda, the UAE, Saudi Arabia and China.",
      'Built the Sokrab training platform in React, with QR-code attendance and an admin dashboard.',
      'Ship Arabic and French versions of sites, security hardening and automated deployments.',
      'Run technical SEO and performance work, tracked in GA4 and Search Console.',
    ],
  },
  {
    date: '2025 – Present',
    title: 'Web & SEO Specialist',
    org: 'SPN · Sokrab Professionals Network (Sokrab Group)',
    points: [
      'Build and customise pages for the network site, keeping layouts responsive and on brand.',
      'Optimise site structure, metadata and assets for speed and search, and apply security headers.',
    ],
  },
  {
    date: 'Jun 2025 – Present',
    title: 'IT Specialist',
    org: 'Friendship-CO · Bukavu, DRC',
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
    org: 'WEC Rwanda · Rogers Canada account',
    points: ['Supported North American customers, following procedures and resolving issues accurately.'],
  },
]

export const education = [
  { date: '2023', title: "Bachelor's Degree in Software Engineering", org: 'Adventist University of Central Africa (AUCA), Kigali' },
  { date: '2024', title: 'Certificate', org: 'Microverse' },
  { date: '', title: 'Full Stack Developer Certificate', org: 'kLab Rwanda' },
]
