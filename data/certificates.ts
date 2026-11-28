// ============================================================
// Certificates & training gallery - SCHOOLING, LANGUAGE & OTHER
// (the first section rendered on /certifications, above the
// professional IT certifications in `professionlCertificate.ts`).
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
  | 'High School'
  | 'ITI Certificate'
  | 'Java'
  | 'Headway'
  | 'Chinese'
  | 'Soft Skills'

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

export const certificates: Certificate[] = [
  // ---- High School ----
  {
    vendor: 'High School',
    title: 'High School Certificate (Grade 12)',
    date: '2023',
    about: 'Grade 12 certificate from Saint Francois High School (Academic Year 2022-2023) - computer skills in MS Office (Word, Excel, PowerPoint), Internet and email.',
    img: publicImage('31. high school certificate.jpg')
  },
  {
    vendor: 'High School',
    title: 'Baccalaureate II (Bacc II) - Certificate of Upper Secondary Education',
    date: 'November 06, 2023',
    about: 'National Baccalaureate II (Bacc II) examination certificate issued by the Ministry of Education, Youth and Sport of Cambodia on 06 November 2023.',
    img: publicImage('35. Baccll.jpg')
  },

  // ---- Industrial Technical Institute (ITI) ----
  {
    vendor: 'ITI Certificate',
    title: 'Industrial Technical Institute (ITI) - Certificate',
    date: '2025',
    about: 'Certificate from the Industrial Technical Institute (ITI), where I studied Information Technology from 2023 to 2025 on a full two-year scholarship.',
    img: publicImage('32. ITI certificate.jpg')
  },
  {
    // NOTE: second ITI document (`33. ITI certificate.jpg`) - confirm the exact title/date once checked.
    vendor: 'ITI Certificate',
    title: 'Industrial Technical Institute (ITI) - Graduation Certificate',
    date: '2025',
    about: 'ITI graduation document confirming completion of the Information Technology programme and the final-year graduation thesis examination in 2025.',
    img: publicImage('33. ITI certificate.jpg')
  },

  

  // ---- English (Oxford Headway) ----
  {
    vendor: 'Headway',
    title: 'Headway - Elementary English',
    about: 'General English course at Elementary level (Oxford Headway): everyday vocabulary, core grammar and basic spoken and written communication.',
    img: publicImage('27. Headway Elementary.jpg')
  },
  {
    vendor: 'Headway',
    title: 'Headway - Pre-Intermediate English',
    about: 'General English course at Pre-Intermediate level (Oxford Headway): building fluency, tense usage and practical conversation.',
    img: publicImage('25. Headway Pre-Intermediate.jpg')
  },
  {
    vendor: 'Headway',
    title: 'Headway - Intermediate English',
    about: 'General English course at Intermediate level (Oxford Headway): developing reading, writing, listening and speaking skills.',
    img: publicImage('26. Headway Intermediate.jpg')
  },

  // ---- Chinese ----
  {
    vendor: 'Chinese',
    title: 'Chinese Language - Level 1A',
    about: 'Introductory Mandarin Chinese course (1A): pinyin, tones, basic characters and everyday phrases.',
    img: publicImage('28. Chinese 1A.jpg')
  },
  {
    vendor: 'Chinese',
    title: 'Chinese Language - Level 1B',
    about: 'Continuing Mandarin Chinese course (1B): expanded vocabulary, grammar patterns and short conversations.',
    img: publicImage('29. Chinese 1B.jpg')
  },

   {
    vendor: 'Java',
    title: 'Java Spring Boot - ETEC Computer Center',
    date: '2025',
    about: 'Java Spring Boot course at ETEC Computer Center: REST API development, dependency injection, Spring Data persistence and layered application structure.',
    img: publicImage('34. java spring boot.jpg')
  }

 
]

/** Vendors in the order they first appear in `certificates`, for the filter bar. */
export const certificateVendors: CertificateVendor[] = [
  ...new Set(certificates.map(c => c.vendor))
]
