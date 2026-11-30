function publicImage(fileName) {
  const baseURL = "/";
  return `${baseURL.replace(/\/$/, "")}/assets/images/` + fileName.split("/").map(encodeURIComponent).join("/");
}
const findings = [
  // Oracle 
  {
    img: publicImage("13. Oracle Cloud Infrastructure 2025 Certified Foundations Associate.png"),
    severity: "Oracle",
    cvss: "CVSS 3.1: 5.3",
    title: "Oracle Certified Foundations Associate",
    cwe: "CWE-200",
    mitre: "T1592 \u2014 Gather Victim Host Information",
    host: "prd-collection-api.jaccs.com.kh",
    description: 'The root path ("/") of the Collection API returns internal application/environment diagnostic information with no authentication required, while every other tested path on this host correctly enforces a JWT authentication gate.',
    risk: "Discloses internal infrastructure details (internal container hostname, an internal RFC1918 IP address 10.0.2.94, and confirmation that this API handles loan-collection/repayment data) that are useful reconnaissance for an attacker planning further attacks.",
    evidence: "GET https://prd-collection-api.jaccs.com.kh/ returns HTTP 200 with body \u2014 no Authorization header supplied.",
    recommendation: [
      "Remove the serverName, serverIp, and appName fields from any unauthenticated response, or gate this path behind the same JWT authentication middleware applied elsewhere on this host.",
      'If the endpoint is intended as a public liveness/health check, it should return only a minimal, non-identifying payload: { "status": "ok" }.',
      "Aligns with OWASP ASVS v4.0.3 \xA77.4.1 (verify that error/diagnostic responses do not expose sensitive information such as internal hostnames, IP addresses, or stack traces to unauthenticated users)."
    ]
  },
  {
    img: publicImage("12. Oracle Cloud Infrastructure 2025 Certified Developer Professional.png"),
    title: "Oracle Certified Professional",
    severity: "Oracle",
    cvss: "CVSS 3.1: 5.3",
    cwe: "CWE-863",
    mitre: "T1190 \u2014 Exploit Public-Facing Application",
    host: "prd-collection-api.jaccs.com.kh",
    description: "GET /v1/api (no trailing slash) is correctly caught by the global JWT-requirement middleware. GET /v1/api/ (with a trailing slash) bypasses that middleware entirely and reaches the application\u2019s real router.",
    risk: "Demonstrates the authentication control itself has path-matching gaps, not just one leaky endpoint. Scope was tested and confirmed narrow (does not generalize to nested/fake paths based on the route names known at the time of testing).",
    evidence: "GET https://prd-collection-api.jaccs.com.kh/v1/api (blocked) vs GET https://prd-collection-api.jaccs.com.kh/v1/api/ (bypasses middleware, reaches router).",
    recommendation: [
      'Target state: a missing or invalid JWT should return 401 Unauthorized using the same convention the app already applies elsewhere, e.g. { "status": "fail", "code": "UNAUTHORIZED", "data": null, "message": "Authentication required." }.',
      "Rather than the current 500 / INTERNAL_ERROR fallthrough \u2014 the app already returns proper fail responses for other errors (UNKNOWN_ENDPOINT), so this is likely an uncaught exception in the JWT check.",
      "Reference: CWE-703 (Improper Check or Handling of Exceptional Conditions) \u2014 the underlying cause is an unhandled exception, not a missing feature."
    ]
  },
  // Red Hat
  {
    // No evidence screenshot yet — add one with a `public/assets/images/...`
    // path (e.g. img: '/assets/images/findings/api-gateway-manager.png').
    title: "API Gateway and Manager",
    severity: "Red Hat",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  // Axway
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "API Gateway and Manager",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "Amplify Fusion - API Management",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "Amplify API Management Components",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "Policy Studio Basics",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "Amplify Operational Insights",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    // TODO img: publicImage('<axway-certificate>.png') — no Axway image in public/assets/images/ yet
    title: "Deploy APIM in COntainers",
    severity: "Axway",
    cvss: "CVSS 3.1: 3.7",
    cwe: "CWE-319",
    mitre: "T1557 \u2014 Adversary-in-the-Middle",
    host: "jaccs.com.kh",
    description: "The application returns a Strict-Transport-Security response header, confirmed on the real application response (not the Cloudflare challenge page), but with a max-age of 0. This directive instructs browsers to immediately expire any cached HSTS policy for the domain and resume allowing plain-HTTP connections, effectively disabling HSTS enforcement rather than the header being absent.",
    risk: "Because the current directive expires the policy immediately, a network-position attacker could attempt SSL-stripping / downgrade attacks against a victim\u2019s first visit or after browser data is cleared \u2014 the same exposure window as if the header were absent entirely.",
    evidence: "Full response header capture of GET https://jaccs.com.kh/ (post-Cloudflare-challenge session): Strict-Transport-Security: max-age=0; includeSubDomains; preload",
    recommendation: [
      "Update Strict-Transport-Security: max-age=0; includeSubDomains; preload to max-age=31536000; includeSubDomains; preload.",
      "This value may be set at the Cloudflare edge (SSL/TLS \u2192 Edge Certificates \u2192 HSTS) or by the origin application/web server directly \u2014 check the Cloudflare HSTS setting first, as that is the simpler fix if enabled there.",
      "Why 31536000 (1 year): the minimum max-age required for inclusion on the HSTS preload list, which the site is already signaling intent to join via the preload directive.",
      "Why this matters in practice: HSTS doesn\u2019t affect a browser\u2019s ongoing HTTPS connections \u2014 it protects the first connection (or any connection after browser data/cache is cleared, or on a new device). Without a working max-age, that narrow window is always open."
    ]
  },
  {
    img: publicImage("16. Introduction to Jenkins LFS167.png"),
    title: "HTTP Method Over-Acceptance (PUT/DELETE)",
    severity: "Jenkins",
    cvss: "CVSS 3.1: 0.0 (informational baseline, reported for hardening value)",
    cwe: "CWE-749 (Exposed Dangerous Method)",
    mitre: "T1190 \u2014 Exploit Public-Facing Application",
    host: "jaccs.com.kh",
    description: 'The origin server (Nitro/Nuxt) does not restrict HTTP methods per route. PUT and DELETE requests to "/" return HTTP 200 with the exact same rendered homepage content as a normal GET, instead of 405 Method Not Allowed.',
    risk: "No confirmed direct compromise (the homepage is static/SSR content, no state was modified). However, missing method enforcement can matter in combination with other issues.",
    evidence: "fetch('/', { method: 'PUT' }) and fetch('/', { method: 'DELETE' }) both return HTTP 200 homepage content.",
    recommendation: [
      "Target state: non-GET/HEAD requests to read-only routes should return 405 Method Not Allowed with Allow: GET, HEAD.",
      "Application-level (preferred, fixes root cause): Add Nitro route rules or middleware that explicitly allowlists GET/HEAD on read-only routes and rejects everything else with 405.",
      "Edge-level (fast to deploy, no code change): A Cloudflare WAF custom rule blocking PUT/DELETE/TRACE/TRACK/CONNECT zone-wide as an immediate mitigation while the application-level fix is scheduled."
    ]
  },
  {
    img: publicImage("14. Introduction to Linux LFS101.png"),
    title: "HTTP Method Over-Acceptance (PUT/DELETE)",
    severity: "Linux",
    cvss: "CVSS 3.1: 0.0 (informational baseline, reported for hardening value)",
    cwe: "CWE-749 (Exposed Dangerous Method)",
    mitre: "T1190 \u2014 Exploit Public-Facing Application",
    host: "jaccs.com.kh",
    description: 'The origin server (Nitro/Nuxt) does not restrict HTTP methods per route. PUT and DELETE requests to "/" return HTTP 200 with the exact same rendered homepage content as a normal GET, instead of 405 Method Not Allowed.',
    risk: "No confirmed direct compromise (the homepage is static/SSR content, no state was modified). However, missing method enforcement can matter in combination with other issues.",
    evidence: "fetch('/', { method: 'PUT' }) and fetch('/', { method: 'DELETE' }) both return HTTP 200 homepage content.",
    recommendation: [
      "Target state: non-GET/HEAD requests to read-only routes should return 405 Method Not Allowed with Allow: GET, HEAD.",
      "Application-level (preferred, fixes root cause): Add Nitro route rules or middleware that explicitly allowlists GET/HEAD on read-only routes and rejects everything else with 405.",
      "Edge-level (fast to deploy, no code change): A Cloudflare WAF custom rule blocking PUT/DELETE/TRACE/TRACK/CONNECT zone-wide as an immediate mitigation while the application-level fix is scheduled."
    ]
  }
];
function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function findingSlug(finding) {
  var _a;
  return (_a = finding.slug) != null ? _a : slugify(finding.title);
}
function findFindingBySlug(slug) {
  return findings.find((f) => findingSlug(f) === slug);
}
const severityOrder = ["VMware vSphere Kubernetes Service", "Oracle", "Red Hat", "Axway", "Jenkins", "Linux", "Informational", "Android"];

export { findingSlug as a, findFindingBySlug as b, findings as f, publicImage as p, severityOrder as s };
//# sourceMappingURL=findings-DmHS2FR5.mjs.map
