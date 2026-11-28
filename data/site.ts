// ============================================================
// Site / portfolio meta data
// ============================================================

export interface Stat {
  num: string
  lbl: string
}

export interface Expertise {
  title: string
  desc: string
  items: string[]
}

export interface Skill {
  name: string
  value: number // 0-100
}

export const site = {
  brand: 'DevThyOps',
  brandAlt: 'Security Research',
  name: 'DevThyOps',
  role: 'Offensive Security Engineer',
  tagline:
    'Welcome to my portfolio! i am a IT Developer , DevOps Engineer and Cybersecurity. i hope all of you enjoy my portfolio and i hope you can learn more about Information Technology (IT) from my portfolio. Thank you for visiting my portfolio.',
  email: 'contact@example.com',
  location: 'Phnom Penh, Cambodia',
  socials: {
    linkedin: 'https://www.linkedin.com',
    github: 'https://www.github.com',
    burp: 'https://portswigger.net/burp'
  }
}

export const navLinks: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/aboutme', label: 'About Me' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/project', label: 'Project' },
  { to: '/action-plan', label: 'Action Plan' },
  { to: '/visitors', label: 'Visitors' },
  { to: '/contact', label: 'Contact Me' }
]

export const standards: string[] = [
  'OWASP WSTG',
  'OWASP ASVS v4.0.3',
  'OWASP API Security Top 10',
  'MITRE ATT&CK',
  'CVSS v3.1',
  'CWE'
]

export const stats: Stat[] = [
  { num: '11', lbl: 'Projects Built' },
  { num: '10', lbl: 'Programming Languages' },
  { num: '14', lbl: 'Open Sources' },
  { num: '34', lbl: 'Certificate' },
  { num: '1', lbl: 'Work Experience' }
]

export const services: Expertise[] = [
  {
    title: 'IT Developer',
    desc: 'Building and securing web applications and APIs while applying secure development practices throughout the software development lifecycle.',
    items: [
      'Web application & API development', 
      'REST API design and integration', 
      'Authentication, authorization & session management', 
      'Input validation and secure coding practices',
      'OWASP WSTG & API Security awareness',
      'Database integration and application security'
    ]
  },
  {
    title: 'DevOps Engineer',
    desc: 'Designing and automating reliable application delivery through CI/CD, infrastructure automation, containerization, and system operations.',
    items: [
      'CI/CD pipeline implementation', 
      'Git, Jenkins & automated deployment', 
      'Docker & Kubernetes containerization', 
      'Infrastructure as Code with Terraform & Ansible',
      'Linux server & infrastructure management',
      'Monitoring, scalability & high availability'
    ]
  },
  {
    title: 'Cybersecurity + Ethical Hacking',
    desc: 'Assessing applications, APIs, servers, and infrastructure to identify security weaknesses and provide practical, feasibility-checked remediation.',
    items: ['Vulnerability assessment & security testing', 
      'OWASP WSTG & API Security Top 10', 
      'Authentication & authorization testing', 
      'Security misconfiguration analysis',
      'CVSS v3.1, CWE & MITRE ATT&CK',
      'False-positive validation and risk analysis',
      'Remediation recommendations and target-state planning',
      'Executive security reporting'
    

    ]
  }
]


export const skills: Skill[] = [
  { name: 'Web Developer & Security', value: 85 },
  { name: 'DevOps Engineer', value: 55 },
  { name: 'Network Administration', value: 50},
  { name: 'Windows System Administration', value: 60 },
  { name: 'VMware & Virtualization', value: 50 },
  { name: 'Linux System Administration', value: 50 },
  { name: 'Cybersecurity', value: 25 },
  { name: 'Mobile Developer', value: 50 }
]

export const tools = [
  'React.js', 
  'Nuxt.js',  
  'PHP/Laravel',
  'MySQL/PostgreSQL',
  'Vue', 
  'python',
  'Docker',
  'Kubernetes',
  'Nginx',
  'Jenkins',
  'Linux',
  'Git/GitHub',
  'Ansible',
  'Terraform',
  'Java (Spring Boot)',
  'Oracle Cloud Infrastructure (OCI)',

  'Windows Server',
  'Exchange Server',
  'Active Directory',
  'DNS',
  'DHCP',
  'IIS',


  'Nmap',
  'Nikto',
  'Tenable Nessus',
  
  'VMware Workstation',
  'Virtual Machines (VMs)',
  'Snapshots & Resource Management'
]

export const terminalLines: { text: string; cls: string }[] = [
  { text: '$ sudo hostname DevThyOps ', cls: '' },
  { text: 'Starting Nmap 7.94 …', cls: 'c-dim' },
  { text: 'PORT    STATE SERVICE  VERSION', cls: 'c-mid' },
  { text: '443/tcp open  ssl/http nginx + Nitro', cls: 'c-ok' },
  { text: '…', cls: 'c-dim' },
  { text: '$ burp_pro -scan --project "Security"', cls: '' },
  { text: '[+] 3 hosts in scope · external + internal', cls: 'c-mid' },
  { text: '[+] 20 SQLi scanner hits → manually dismissed (false positive)', cls: 'c-warn' },
  { text: '[+] 9 validated findings → 0 Critical / 0 High / 2 Medium / 7 Low', cls: 'c-ok' },
  { text: '$ remediation_plan --target-state --owasp-asvs', cls: '' },
  { text: '✓ findings mapped · feasibility checked · ready', cls: 'c-ok' }
]
export interface GalleryItem {
  src: string
  alt: string
  title: string
  desc: string
}

export const gallery: GalleryItem[] = [
  {
    src: '/assets/images/vuthy.jpg',
    alt: 'Vuthy working as a DevOps engineer in 2025',
    title: 'DevOps Engineer · 2025',
    desc: 'This picture in 2025 — working as a DevOps Engineer at a company.'
  },
  {
    src: '/assets/images/devops.svg',
    alt: 'DevOps stack banner with CI/CD pipeline text',
    title: 'The DevOps Stack',
    desc: 'Automating CI/CD, Docker, Kubernetes, Jenkins and Linux infrastructure every day.'
  },
  {
    src: '/assets/images/coding.jpg',
    alt: 'Coding at the desk',
    title: 'IT Developer Life',
    desc: 'Building web applications and APIs with secure coding practices.'
  },
  {
    src: '/assets/images/certificates.svg',
    alt: 'Banner with 34 certificates text',
    title: '34 Certificates & Learning',
    desc: 'Always learning Information Technology to improve my skills more and more.'
  }
]