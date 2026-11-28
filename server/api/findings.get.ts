import { findings } from '~~/data/findings'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const sev = typeof query.severity === 'string' ? query.severity : ''
  const host = typeof query.host === 'string' ? query.host : ''

  let list = findings
  if (sev) list = list.filter(f => f.severity === sev)
  if (host) list = list.filter(f => f.host === host)

  return {
    status: 'success',
    code: 'OK',
    data: list,
    count: list.length,
    total: findings.length,
    query: { severity: sev || undefined, host: host || undefined }
  }

 

})