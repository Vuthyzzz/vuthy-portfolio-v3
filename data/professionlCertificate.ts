// ============================================================
// Certificates & training gallery (shown on /certifications).
//
// The image files live in `public/assets/images/` - include the file
// name only, never the `public/` folder: `public/assets/images/x.png`
// is served as `/assets/images/x.png`. Build the URL with
// `publicImage()` (imported from `~/data/findings`) so spaces and other
// special characters are percent-encoded automatically.
//
// Field guide (every value below was taken from the certificate itself):
//   title       course / credential name as printed on the document
//   vendor      issuing organisation - drives the filter bar
//   about       one-line "what this certificate is about" (card + viewer)
//   code        course or exam code as printed (RH124, LFS101, CC0201EN ...)
//   date        completion / issue date as printed
//   verify      badge link printed on the certificate (reference only, not rendered)
//   credential  credential ID, when the issuer prints one instead of a link
// ============================================================
import { publicImage } from '~/data/findings'

export type CertificateVendor =
  | 'Red Hat'
  | 'Broadcom (VMware)'
  | 'Oracle'
  | 'Linux'
  | 'Jenkins'
  | 'AWS'
  | 'Kubernetes'
  | 'Docker'
  | 'DevOps'
  | 'GitHub'
  | 'RMO Certificate'
  | 'Java'
  

export interface Certificate {
  /** Certificate / course name, exactly as printed on the document. */
  title: string
  /** Issuing organisation - drives the filter bar. */
  vendor: CertificateVendor
  /** Image inside `public/assets/images/`, built with `publicImage()`. */
  img: string
  /** One-line "what this certificate is about", shown on the card and in the viewer. */
  about: string
  /** Course / credential code printed on the certificate (RH124, LFS101, CC0201EN ...). */
  code?: string
  /** Completion or issue date printed on the certificate. */
  date?: string
  /** Badge link printed on the certificate (Credly, issuer portal) - reference only, not rendered. */
  verify?: string
  /** Credential / certificate ID printed on the certificate. */
  credential?: string
}

export const certificates: Certificate[] = [  // ---- Red Hat - Certificate of attendance (40 credit hours each) ----
  {
    vendor: 'Red Hat',
    title: 'Red Hat System Administration I (RH124) - Ver. 10.0',
    code: 'RH124',
    date: 'February 19, 2026',
    about: 'Red Hat Enterprise Linux 10 fundamentals: the command line and file system, users, groups and permissions, software and network configuration, and local storage.',
    img: publicImage('1. Red Hat System Administration I.png'),
    verify: 'https://www.credly.com/badges/740f5eef-4083-425e-a834-256085c05577'
  },
  {
    vendor: 'Red Hat',
    title: 'Red Hat System Administration II (RH134) - Ver. 10',
    code: 'RH134',
    date: 'February 20, 2026',
    about: 'Advanced RHEL 10 administration: task scheduling and performance tuning, SELinux and SSH hardening, LVM and Stratis storage, boot-process recovery and container basics.',
    img: publicImage('2. Red Hat System Administration II.png'),
    verify: 'https://www.credly.com/badges/9538fcf4-f049-4b80-b723-b21b3de28d5f'
  },
  // NOTE: the old `3. Red Hat OpenShift Administration I ... DO180).png` file was a byte-identical copy of
  // the RH134 certificate above (same MD5) and has been removed from `public/assets/images/`, so the DO180
  // card stays hidden until the real certificate is exported. Uncomment the entry below, point `img` at the
  // real DO180 image and fill in date/about once it is available.
  // {
  //   vendor: 'Red Hat',
  //   title: 'Red Hat OpenShift Administration I: Operating a Production Cluster (DO180)',
  //   code: 'DO180',
  //   date: 'TODO',
  //   about: 'TODO',
  //   img: publicImage('<DO180-certificate>.png'),
  //   verify: 'https://www.credly.com/badges/...'
  // },
  {
    vendor: 'Red Hat',
    title: 'Red Hat OpenShift Administration II: Configuring a Production Cluster (DO280) - Ver. 4.18',
    code: 'DO280',
    date: 'March 02, 2026',
    about: 'Operating an OpenShift cluster: control-plane configuration, authentication and RBAC, workload and network administration, health checks, quotas and cluster updates.',
    img: publicImage('4. Red Hat OpenShift Administration II Configuring a Production Cluster.png'),
    verify: 'https://www.credly.com/badges/9911df7c-adb5-4b7a-92bc-01d099668a6d'
  },
  {
    vendor: 'Red Hat',
    title: 'Red Hat OpenShift Administration III: Scaling Deployments in the Enterprise (DO380) - Ver. 4.18',
    code: 'DO380',
    date: 'March 23, 2026',
    about: 'Scaling OpenShift in the enterprise: operators and the Operator Lifecycle Manager, GitOps delivery with Argo CD, machine configuration, monitoring and alerting, storage and multi-tenant isolation.',
    img: publicImage('5. RHOA III Scaling Deployments in the Enterprise.png'),
    verify: 'https://www.credly.com/badges/3fc8d00a-cf44-4c07-ac48-b9a3db5a7b8a'
  },
  {
    vendor: 'Red Hat',
    title: 'Managing Virtual Machines with Red Hat OpenShift Virtualization (DO316) - Ver. 4.18',
    code: 'DO316',
    date: 'February 19, 2026',
    about: 'Running virtual machines on OpenShift: VM templates and images, network and storage binding, live migration, snapshots and VM lifecycle management.',
    img: publicImage('6. Managing Virtual Machines with Red Hat OpenShift Virtualization.png'),
    verify: 'https://www.credly.com/badges/4f132fab-3f35-49d2-a632-4bcef7c4cf18'
  },
  {
    vendor: 'Linux',
    title: 'New Features in Red Hat Enterprise Linux (RH304) - Ver. 10',
    code: 'RH304',
    date: 'February 27, 2026',
    about: 'What changed in Red Hat Enterprise Linux 10: refreshed administration tooling, image mode and container-native workflows, and the security and packaging changes that affect migration.',
    img: publicImage('15. New Features in Red Hat Enterprise Linux .png'),
    verify: 'https://www.credly.com/badges/d56b1b2c-f56c-4600-afe9-96e0e9859f80'
  },  
  
  // ---- Broadcom (VMware) - Certificate of Completion ----
  {
    vendor: 'Broadcom (VMware)',
    title: 'vSphere Kubernetes Service: Advanced Design [V9.0]',
    code: 'VKSAD9',
    date: 'March 16, 2026',
    about: 'Designing vSphere Kubernetes Service clusters on vSphere 9: supervisor architecture, networking and load balancing, storage and identity design for production workloads.',
    img: publicImage('8. vSphere Kubernetes Service Advanced Design.png')
  },
  {
    vendor: 'Broadcom (VMware)',
    title: 'vSphere Kubernetes Service: Configure and Consume [V9]',
    code: 'VKSCC9',
    date: 'April 01, 2026',
    about: 'Day-2 operations for vSphere Kubernetes Service: supervisor namespaces, deploying and exposing workloads, storage classes and access policies.',
    img: publicImage('9. vSphere Kubernetes Service Configure and Consume.png')
  },
  {
    vendor: 'Broadcom (VMware)',
    title: 'vSphere Kubernetes Service: Advanced Configuration [V9.0]',
    code: 'VKSAC9',
    date: 'March 17, 2026',
    about: 'Advanced vSphere Kubernetes Service configuration: network integration, load-balancer and certificate options, storage policies and the cluster update strategy.',
    img: publicImage('10. vSphere Kubernetes Service Advanced Configuration.png')
  },
  {
    vendor: 'Broadcom (VMware)',
    title: 'vSphere Kubernetes Service: Advanced Troubleshooting [V9.0]',
    date: 'April 01, 2026',
    about: 'Troubleshooting vSphere Kubernetes Service: control-plane and node-level diagnostics, log and support-bundle collection, storage and network faults, and cluster recovery.',
    img: publicImage('11. vSphere Kubernetes Service Advanced Troubleshooting.png')
  },

  // ---- Oracle University - Oracle Certified Professional / Associate ----
  {
    vendor: 'Oracle',
    title: 'Oracle Cloud Infrastructure 2025 Certified Developer Professional',
    date: 'September 02, 2025',
    about: 'Professional-level OCI certification for developers: designing, deploying and securing applications, serverless functions, containers and CI/CD on Oracle Cloud Infrastructure.',
    img: publicImage('12. Oracle Cloud Infrastructure 2025 Certified Developer Professional.png'),
    credential: '102287423OCID25CP'
  },
  {
    vendor: 'Oracle',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    date: 'August 13, 2025',
    about: 'Foundational OCI certification: cloud concepts, core OCI services, identity and access management, security, networking, databases and pricing models.',
    img: publicImage('13. Oracle Cloud Infrastructure 2025 Certified Foundations Associate.png'),
    credential: '102287423OCID25FNDCFA'
  },

  // ---- The Linux Foundation (LFS courses, labelled by topic) ----
  {
    vendor: 'Linux',
    title: 'Introduction to Linux (LFS101)',
    code: 'LFS101',
    date: 'December 02, 2025',
    about: 'Linux foundations across distributions: command-line proficiency, the file system, users and permissions, processes, networking and package management.',
    img: publicImage('14. Introduction to Linux LFS101.png'),
    credential: 'LF-ekqsx1nwk2'
  },
  {
    vendor: 'Jenkins',
    title: 'Introduction to Jenkins (LFS167)',
    code: 'LFS167',
    date: 'October 08, 2025',
    about: 'Jenkins for CI/CD: installing and configuring controllers and agents, pipeline as code, and automating build, test and delivery stages.',
    img: publicImage('16. Introduction to Jenkins LFS167.png'),
    credential: 'LF-x04g07rzf9'
  },


  // ---- AWS Training & Certification ----
  {
    vendor: 'AWS',
    title: 'AWS Technical Essentials',
    date: 'October 30, 2025',
    about: 'AWS foundations: core compute, storage, database and networking services, the shared responsibility model, monitoring, pricing and support plans.',
    img: publicImage('22. AWS Technical Essential.png')
  },
  {
    vendor: 'AWS',
    title: 'Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02 - English)',
    code: 'CLF-C02',
    date: 'October 30, 2025',
    about: 'Official AWS practice question set for the CLF-C02 exam: exam-style questions on cloud concepts, security and compliance, cloud technology and billing. Practice material - not the certification exam itself.',
    img: publicImage('21. AWS.png')
  },

  // ---- IBM / Cognitive Class - containers & Kubernetes ----
  {
    vendor: 'Kubernetes',
    title: 'Containers & Kubernetes Essentials',
    date: 'October 23, 2025',
    about: 'Container and Kubernetes essentials from the IBM Skills Network: containerising applications, pods and deployments, services and configuration, and cluster fundamentals.',
    img: publicImage('23. kubernet essential.png'),
    verify: 'https://www.credly.com/badges/d19c6a5c-879e-45cc-b1c8-489c827874ae'
  },
  {
    vendor: 'Kubernetes',
    title: 'Introduction to Containers, Kubernetes, and OpenShift (CC0201EN)',
    code: 'CC0201EN',
    date: 'October 23, 2025',
    about: 'Containers, Kubernetes and OpenShift fundamentals from the IBM Developer Skills Network: images and registries, pods and deployments, services, and the OpenShift developer workflow.',
    img: publicImage('19. Kubernets.png'),
    verify: 'https://courses.cognitiveclass.ai/certificates/754cf12cff614e41b3362b3d46fe2a11'
  },

  // ---- Other training providers ----
  {
    vendor: 'Docker',
    title: 'Docker Foundations Course',
    date: 'October 22, 2025',
    about: 'Docker foundations: images and Dockerfiles, containers, volumes and networks, and the container workflow used inside CI/CD pipelines.',
    img: publicImage('18. docker foundation.png'),
    credential: 'M2DB221025',
    verify: 'https://www.scholarhat.com/certificate/verify'
  },
  {
    vendor: 'DevOps',
    title: 'DevOps - Skill Up',
    about: 'DevOps fundamentals from the GeeksforGeeks Nation Skill Up track: the DevOps lifecycle, version control and branching workflows, CI/CD concepts and automation practice.',
    img: publicImage('17. DevOps.png')
  },

  {
    // NOTE: the image file is still named `20. GitHub.png` but holds the GitOps (LFS169) certificate.
    vendor: 'GitHub',
    title: 'Introduction to GitOps (LFS169)',
    code: 'LFS169',
    date: 'October 09, 2025',
    about: 'Declarative, Git-driven delivery: repositories as the single source of truth, reconciliation and drift correction, progressive delivery and secret management.',
    img: publicImage('20. GitHub.png'),
    credential: 'LF-md1coox60e'
  },



  {
    vendor: 'RMO Certificate',
    title: 'Annual Employee Security Awareness Training',
    date: 'September 19, 2026',
    about: 'Annual employee security awareness training conducted by RMO Technology Co., Ltd. - the yearly internal security-compliance course run for all staff and issued with a verification code.',
    img: publicImage('24. rmo-technology.png'),
    credential: 'pTANiQw9C0'
  },

   // ---- Soft skills ----
    {
      vendor: 'RMO Certificate',
      title: 'Effective Communication Skills',
      about: 'Soft-skills training on workplace communication: clear speaking, active listening, and professional written and verbal interaction.',
      img: publicImage('30. Effective Communication Skills.jpg')
    },


    // ---- Java (ETEC Computer Center) ----
  {
    vendor: 'Java',
    title: 'Java Project Application',
    about: 'Java programming ',
    img: publicImage('7. java.png')
  },
 


]

/** Vendors in the order they first appear in `certificates`, for the filter bar. */
export const certificateVendors: CertificateVendor[] = [
  ...new Set(certificates.map(c => c.vendor))
]