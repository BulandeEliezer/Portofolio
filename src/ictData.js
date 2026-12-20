// ICT & IT Infrastructure page. Content comes from Bulande's own CVs and statements:
// keep it factual, and never mark a planned certification as earned.

export const ictIntro = {
  title: 'ICT Specialist',
  roles: ['IT Support', 'Network Administration', 'Microsoft 365', 'Systems Administration'],
  text:
    "I look after an organisation's whole IT environment: computers, networks, Microsoft technologies, information systems and the people who use them. I've done this for Sokrab Group, Friendship-CO and AHEF ASBL, a national NGO in South Kivu, and I'm ready to support ICT operations for international NGOs, humanitarian and UN agencies, development organisations and companies.",
  facts: [
    { k: 'Countries', v: 'Rwanda & DRC' },
    { k: 'Sectors', v: 'NGO & corporate' },
    { k: 'Languages', v: 'EN · FR · SW · RW · LN' },
    { k: 'Works', v: 'On-site & remote' },
  ],
}

export const ictSkills = [
  {
    group: 'IT Support & Helpdesk',
    icon: '🛠',
    items: [
      'Hardware installation and maintenance',
      'Windows installation and configuration',
      'Desktop and laptop troubleshooting',
      'Software installation and updates',
      'Printer and scanner configuration',
      'User account and access support',
      'Remote technical assistance',
      'Incident management and documentation',
      'Preventive maintenance',
      'End-user support',
    ],
  },
  {
    group: 'Network Administration',
    icon: '🌐',
    items: [
      'LAN and WAN infrastructure',
      'TCP/IP networking',
      'IP addressing and subnetting',
      'DHCP and DNS',
      'Routers and switches',
      'Wi-Fi configuration and troubleshooting',
      'Network cabling and connectivity',
      'VLAN fundamentals',
      'Firewall and VPN fundamentals',
      'Network diagnostics and monitoring',
      'Network documentation',
    ],
  },
  {
    group: 'Microsoft Technologies',
    icon: '🪟',
    items: [
      'Windows 10/11',
      'Microsoft 365',
      'Word',
      'Excel',
      'PowerPoint',
      'Outlook',
      'Teams',
      'SharePoint',
      'OneDrive',
      'Forms',
      'Entra ID',
      'Intune fundamentals',
      'Defender fundamentals',
      'Windows Server & Active Directory fundamentals',
    ],
  },
  {
    group: 'Systems Administration & IT Security',
    icon: '🔐',
    items: [
      'User account management',
      'Access permissions and privileges',
      'Computer configuration and maintenance',
      'Data backup and recovery',
      'Antivirus and endpoint protection',
      'IT equipment inventory',
      'IT asset management',
      'Password and access management',
      'Security awareness',
      'Data protection and confidentiality',
      'IT policies and documentation',
      'Business continuity fundamentals',
    ],
  },
  {
    group: 'NGO & Humanitarian ICT Support',
    icon: '🤝',
    wide: true,
    items: [
      'Office and field staff IT support',
      'ICT equipment inventory and tracking',
      'Computer and network maintenance',
      'Equipment distribution and handover',
      'Digital data collection with KoboToolbox',
      'Data management and reporting in Excel',
      'Information management',
      'Staff technical training and orientation',
      'ICT incident reporting',
      'IT needs assessment',
      'Technical documentation',
      'Field-office connectivity support',
      'Information security and data confidentiality',
    ],
  },
]

export const ictProjects = [
  {
    n: '01',
    title: 'Office Network Infrastructure',
    icon: '🌐',
    summary:
      "Set up and look after the office network: the connection from the internet router through switches and wireless access points to every computer and printer.",
    covers: ['Router and switches', 'LAN and Wi-Fi access points', 'IP addressing', 'DHCP and DNS', 'VLAN segmentation', 'Network topology documentation'],
    diagram: true,
  },
  {
    n: '02',
    title: 'Microsoft 365 Administration',
    icon: '☁️',
    summary:
      'Run the Microsoft 365 environment so staff can sign in, share files and work together securely.',
    covers: ['User account management', 'Teams collaboration', 'SharePoint document management', 'OneDrive file sharing', 'Organisational structure in Microsoft 365', 'Permissions and access control'],
  },
  {
    n: '03',
    title: 'IT Asset Management',
    icon: '🗂',
    summary:
      'Keep an organised record of every IT asset: who has it, what condition it is in and when it was last serviced.',
    covers: ['Computers and laptops', 'Printers and scanners', 'Network equipment', 'Serial numbers', 'Assignment to staff', 'Maintenance records', 'Equipment condition', 'Handover documentation'],
  },
  {
    n: '04',
    title: 'IT Helpdesk & Technical Support',
    icon: '🎧',
    summary:
      'Handle support requests from report to resolution, so issues are fixed, tracked and learned from.',
    covers: ['Incident reporting', 'Ticket creation', 'Issue categorisation', 'Ticket assignment', 'Troubleshooting', 'Resolution tracking', 'Support reporting'],
    flow: ['Report', 'Ticket', 'Categorise', 'Assign', 'Fix', 'Close', 'Report back'],
  },
  {
    n: '05',
    title: 'Data Collection & Reporting',
    icon: '📊',
    summary:
      'Collect information digitally, check and clean it, and turn it into clear reports for management.',
    covers: ['KoboToolbox', 'Microsoft Excel', 'Digital data collection', 'Data validation', 'Data cleaning', 'Reporting dashboards', 'Information management'],
  },
]

export const ictExperience = [
  {
    date: 'Apr 2025 – Present',
    title: 'IT Manager',
    org: 'Sokrab Group · Kigali, Rwanda · Remote',
    points: [
      "Run the group's IT environment end to end: support, networks, Microsoft 365, systems administration, IT security and asset management.",
      'Support staff with hardware, software, printer and network problems, and keep a record of every incident.',
      'Manage user accounts, permissions and security settings.',
      'Install, configure and maintain desktops, laptops and printers.',
      'Monitor the network and diagnose connectivity problems.',
      'Manage hosting, DNS, SSL and backups for the group’s online services.',
      'Document IT procedures and train staff on the tools they use.',
    ],
  },
  {
    date: 'Jun 2025 – Present',
    title: 'IT Specialist',
    org: 'Friendship-CO · Bukavu, DRC · Remote',
    points: [
      'Provide technical support for users, computers, printers, software and network connectivity.',
      'Manage user accounts, equipment and basic IT security procedures.',
      'Support data backup, troubleshooting and day-to-day IT operations.',
      'Document technical issues and their solutions.',
    ],
  },
  {
    date: 'Jan 2023 – Mar 2025',
    title: 'IT & Communications Support',
    org: 'AHEF ASBL · South Kivu, DRC · national NGO working on gender-based violence prevention and response',
    points: [
      'Administered systems, networks and data with attention to security, and supported staff.',
      'Deployed and managed collaboration tools: SharePoint, Teams and Google Workspace.',
      'Trained staff on digital tools and advised management on technology choices.',
      'Collected and organised project information and records, and supported activity reporting.',
    ],
  },
]

export const ictCerts = [
  { status: 'Completed', title: 'Full Stack Developer Certificate', org: 'kLab Rwanda', date: '2022' },
  {
    status: 'Completed',
    title: 'Digitalizing National Supply Chains: Supply Chain Digitalization and Traceability',
    org: 'UNICEF · Agora',
    date: 'Oct 2026',
  },
  { status: 'Completed', title: "Bachelor's Degree in Software Engineering", org: 'Adventist University of Central Africa (AUCA)', date: '2023' },
  { status: 'Planned', title: 'Cisco CCNA', org: 'Cisco' },
  { status: 'Planned', title: 'CompTIA A+', org: 'CompTIA' },
  { status: 'Planned', title: 'Microsoft Azure Fundamentals (AZ-900)', org: 'Microsoft' },
  { status: 'Planned', title: 'Microsoft 365 administration', org: 'Microsoft' },
  { status: 'Planned', title: 'Windows Server & Active Directory', org: 'Microsoft' },
]
