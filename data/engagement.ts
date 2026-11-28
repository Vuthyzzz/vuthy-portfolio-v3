// ============================================================
// Engagement-level data: executive summary, scope, methodology,
// classification, limitations (from the INTERNAL assessment).
// ============================================================

export interface HostScope {
  host: string
  number: string | number
  type: string
}

export interface AssessmentDetail {
  label: string
  value: string
}

export interface MethodStep {
  title: string
  desc: string
}

export interface ClassificationRow {
  level: string
  range: string
  desc: string
}

export interface TargetSummary {
  target: string
  to:number
  year: number
  
}

export const scope: HostScope[] = [
  { host: 'Oracle Certificate', number: '2', type: 'Professional Certification' },
  { host: 'Linux Foundation', number: '2', type: 'Professional Certification' },
  { host: 'Docker Foundation', number: '1', type: 'Professional Certification' },
  { host: 'Java Spring Boot', number: '1', type: 'Professional Certification' },
  { host: 'DevOps ', number: '1', type: 'Professional Certification' },
  { host: 'RedHat', number: '5', type: 'Professional Certification' },
  { host: 'VMware vSphere Kubernetes Service', number: '4', type: 'Professional Certification' },
  { host: 'Kubernetes', number: '2', type: 'Professional Certification' },
  { host: 'Jenkins', number: '1', type: 'Professional Certification' },
  { host: 'AWS', number: '1', type: 'Professional Certification' },
  { host: 'GitHub', number: '1', type: 'Professional Certification' }

]

export const assessmentDetails: AssessmentDetail[] = [
  { label: 'Assessment Type', value: 'Penetration Testing / Vulnerability Analysis / Exploitation / Post-Exploitation' },
  { label: 'Environment', value: 'Production — Internal Web Application and APIs (via jump server)' },
  { label: 'Total Hosts Tested', value: '3 Hosts (1 web application, 2 API hosts) — same logical hosts as the External assessment' },
  { label: 'Testing Source', value: 'Internal (from jump server on JACCS internal network, via VPN), no client-provided credentials' },
  { label: 'Testing Method', value: 'Black-box web/API application testing (OWASP WSTG + OWASP API Security Top 10), Burp Suite Professional + Nmap' },
  { label: 'Scope Type', value: 'Internal web application and API assessment' },
  { label: 'Testing Status', value: 'Completed' }
]

export const objectives: string[] = [
  'Enumerate the application\u2019s attack surface from an internal vantage point (information gathering, entry points, technology stack).',
  'Assess configuration and deployment security (headers, TLS, HTTP methods, error handling).',
  'Review authentication, session management, and authorization where applicable.',
  'Test for injection and input validation weaknesses across all reachable input points.',
  'Confirm selected findings using safe, manual, non-destructive validation methods.',
  'Cross-reference findings against the External assessment to identify which weaknesses are internet-facing versus internal-only.',
  'Collect evidence to support remediation planning and provide clear, feasibility-checked recommendations.'
]

export const limitations: string[] = [
  'Testing was performed from the internal network via a jump server, with no client-provided credentials or test accounts.',
  'Unlike the External assessment, no CDN/WAF (Cloudflare) sits in front of the hosts when reached internally — traffic reaches the origin application directly.',
  'Both API hosts resolve to the same internal IP address (192.168.70.102); each was addressed individually by hostname (SNI/Host header) to avoid conflating the two APIs.',
  'No denial-of-service, load, or stress testing was performed.',
  'No malware, weaponized payloads, credential dumping, or persistence techniques were used.',
  'No customer business data was accessed, modified, or deleted.',
  'Full BOLA (API1), function-level authorization (API5) and business-flow-abuse (API6) testing could not be completed — the client confirmed no test credential would be issued.',
  'DOM data manipulation findings flagged by the automated scanner require manual client-side review; recorded as an open item rather than confirmed or dismissed.',
  'One automated scanner finding category ("SQL injection", 20 instances, initially scored High) was manually investigated and assessed as a false positive — see Appendix C.'
]

export const classification: ClassificationRow[] = [
  { level: 'Critical', range: '9.0–10.0', desc: 'Should be addressed immediately. May allow system compromise, remote code execution, major data exposure, or significant business impact.' },
  { level: 'High', range: '7.0–8.9', desc: 'Should be addressed with high priority. May allow privilege abuse, unauthorized access, exploitation of known vulnerabilities, or significant control bypass.' },
  { level: 'Medium', range: '4.0–6.9', desc: 'Should be addressed as part of business-as-usual remediation. May increase attack surface or support further exploitation when combined with other weaknesses.' },
  { level: 'Low', range: '0.1–3.9', desc: 'Should be addressed as part of planned improvements and security hardening.' },
  { level: 'Informational', range: 'N/A', desc: 'Does not directly represent a vulnerability but should be considered for awareness, monitoring, and future planning.' }
]

export const methodology: MethodStep[] = [
  { title: 'Information Gathering', desc: 'Passive and active reconnaissance from the internal network to enumerate the application\u2019s attack surface, technology stack, and entry points.' },
  { title: 'Threat Modeling', desc: 'Mapping applicable attack classes per asset and technology stack, defining relevant adversary profiles (internal attacker perspective), and prioritizing attack vectors by potential impact and likelihood.' },
  { title: 'Vulnerability Assessment', desc: 'Systematic testing across authentication, authorization, session management, input validation, error handling, cryptography, and business logic, following the OWASP WSTG checklist and OWASP API Security Top 10.' },
  { title: 'Exploitation', desc: 'Ranking confirmed vulnerabilities by potential impact and exploiting each with the minimum action necessary to prove real-world impact.' },
  { title: 'Post-Exploitation', desc: 'Assessing the full scope of access gained, identifying sensitive data exposure, and documenting the maximum realistic impact scenario for each finding.' },
  { title: 'Reporting', desc: 'Documenting findings, categorizing vulnerabilities by severity, and providing clear, feasibility-checked recommendations, including cross-reference to the External assessment where a finding reproduces in both environments.' }
]

export const execSummary: string[] = [
  '2017-2023 : I am a student of Saint Francis High School. I come from Takeo province in Cambodia.I have completed exam bacc II in 2023',
  '2023-2025 : I am a student of Industrial Technical Institute (ITI). i have scholarship 100% for 2 years. I am very interested in the subject that i learn Information Technology (IT). My life in University i meet new friends they are friendly the last i have completed Graduation Thesis with exam final in 2025 ',
  'In 2024 : I have one course about Java Spring Boot and i learned at ETEC Computer Center. In this course i have experience in University since i am in year 1 at ITI, i have experience from basice to advance and i continue to learn more with JAVA Spring Boot and i have completed this course in 2025',
  'In 2025 : I have apply CV to work in RMO Technology Co., Ltd. and i have passed the interview and i have work in this company as a IT Developer for 3 months and than my position is changed to DevOps Engineer and i have work in this position for 1 year and 3 months. Nowaday i still work in this company.',
  'In 2026 : I am a student of National Technical Training Institute (NTTI) and i have scholarship 100% for full year. So i am very happy to learn more about Information Technology (IT) and i will continue to learn more in the future.'
]

export const topofmyskills: string[] = [
  'Full Stack Web Application ',
  'DevOps Engineer ',
  'Cybersecurity ',
  'Windows System Administration ',
  'Linux System Administration ',
  'vCenter, VMware & Virtualization ',
  'Mobile Application Development '
]

export const targetSummary: TargetSummary[] = [
  { target: 'Saint Francois High School', year: 2017, to: 2023 },
  { target: 'Industrial Technical Institute (ITI)', year: 2023, to: 2025 },
  { target: 'ETEC Computer Center', year: 2024, to: 2025 },
  { target: 'National Technical Training Institute (NTTI)', year: 2026, to: 2026 }
 
]

