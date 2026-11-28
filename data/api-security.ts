// ============================================================
// API Security showcase data — OWASP API Security Top 10 (2023)
// coverage and target-state payloads from the engagement.
// ============================================================

export interface ApiTech {
  label: string
  value: string
}

export interface ApiHost {
  host: string
  ip: string
  role: string
}

export interface OwaspApiItem {
  rank: string
  name: string
  status: 'Tested' | 'Covered' | 'Not Testable' | 'Not Tested' | 'Limited' | 'N/A'
  notes: string
}

export interface TargetPayload {
  label: string
  note: string
  json: string
  accent: string
}

// In-scope API hosts (Internal assessment): both virtual hosts resolve to the
// same internal IP and were addressed individually by hostname (SNI/Host header).
export const apiHosts: ApiHost[] = [
  {
    host: 'prd-collection-api.jaccs.com.kh',
    ip: '192.168.70.102',
    role: 'Collection Backend Middleware — NestJS + Express, global JWT middleware'
  },
  {
    host: 'prd-api-dx.jaccs.com.kh',
    ip: '192.168.70.102',
    role: 'Digital Experience Gateway — Nitro/Nuxt API layer'
  }
]

export const apiTechStack: ApiTech[] = [
  { label: 'Framework', value: 'NestJS + Express (JWT middleware) — Collection Backend Middleware' },
  { label: 'Framework', value: 'Nitro/Nuxt API layer — Digital Experience Gateway' },
  { label: 'AuthN', value: 'JWT (Bearer) via global middleware' },
  { label: 'Routing', value: '/v1/api/* — versioned REST prefixes' },
  { label: 'Error convention', value: '{ "status": "fail", "code": ..., "data": ..., "message": ... }' }
]

export const owaspApiTop10: OwaspApiItem[] = [
  { rank: 'API1', name: 'Broken Object Level Authorization', status: 'Not Testable', notes: 'No client-provided credentials — BOLA requires multiple user accounts to validate object-level access.' },
  { rank: 'API2', name: 'Broken Authentication', status: 'Tested', notes: 'JWT gates probed — identified trailing-slash middleware bypass (8.2) and 500-instead-of-401 handling (8.7).' },
  { rank: 'API3', name: 'Broken Object Property Level Authorization', status: 'Not Testable', notes: 'Mass-assignment / property-level checks could not be validated without an authenticated session.' },
  { rank: 'API4', name: 'Unrestricted Resource Consumption', status: 'Not Tested', notes: 'Rate-limit / DoS testing was out of scope (no load testing per Rules of Engagement).' },
  { rank: 'API5', name: 'Broken Function Level Authorization', status: 'Not Testable', notes: 'Admin/function-level endpoints could not be enumerated without credentials.' },
  { rank: 'API6', name: 'Unrestricted Business Flow', status: 'Limited', notes: 'Business-flow abuse could only be partially assessed from an unauthenticated vantage point.' },
  { rank: 'API7', name: 'Server Side Request Forgery', status: 'Tested', notes: 'No unauthenticated input points were found that reached the origin during the test window.' },
  { rank: 'API8', name: 'Security Misconfiguration', status: 'Tested', notes: 'Headers, HTTP methods, error handling, TLS/HSTS and diagnostic exposure reviewed across both API hosts.' },
  { rank: 'API9', name: 'Improper Inventory Management', status: 'Tested', notes: 'Root path, /robots.txt and versioned prefixes enumerated — found unauthenticated diagnostics on "/" (8.1).' },
  { rank: 'API10', name: 'Unsafe Consumption of APIs', status: 'N/A', notes: 'Server-side integration endpoints were not reachable unauthenticated during the assessment.' }
]

export const targetPayloads: TargetPayload[] = [
  {
    label: '401 — Missing authentication (target state)',
    note: 'Finding 8.2 / 8.7: missing or invalid JWT should return 401 with the app\u2019s existing fail convention, instead of the current 500 / INTERNAL_ERROR fallthrough.',
    accent: 'ok',
    json: `{
  "status": "fail",
  "code": "UNAUTHORIZED",
  "data": null,
  "message": "Authentication required."
}`
  },
  {
    label: '404 — Unknown endpoint (confirmed working convention)',
    note: 'The same API family already returns proper fail responses for unknown endpoints — the JWT check should be routed through this handler.',
    accent: 'mid',
    json: `{
  "status": "fail",
  "code": "UNKNOWN_ENDPOINT",
  "data": null,
  "message": "Route not found."
}`
  },
  {
    label: '200 — Public liveness check (recommended only payload)',
    note: 'Finding 8.1: if "/" is intended as a health check, it should return a minimal, non-identifying payload — no serverName / serverIp / appName.',
    accent: 'ok',
    json: `{ "status": "ok" }`
  }
]