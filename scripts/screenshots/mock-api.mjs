/**
 * A stand-in for lykpass-api, for screenshots only: `node scripts/screenshots/mock-api.mjs`.
 *
 * A plain Node http server on 127.0.0.1:8787 that answers every /api/v1 call the web app makes
 * with the fake world in fixtures.mjs, in the API's envelope and in the language asked for
 * (`?lang=`). It has to be a real server: the app's public pages are rendered by Nuxt's server,
 * which reads the API itself. A call nobody wrote an answer for is logged (`[mock] MISSING ...`)
 * and answered with an empty success, so a new page shows what it still needs.
 *
 * Who is asking is read from the access token: `shots-owner` (the organizer's owner) or
 * `shots-buyer` (someone who bought tickets). Nothing is stored; every write answers politely.
 */
import { createHash, randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BUYER, COUNTRIES, LANGS, OWNER, TOKENS, build, localize, tokenPair } from './fixtures.mjs'

export const PORT = Number(process.env.MOCK_PORT || 8787)
const HOST = '127.0.0.1'
const BASE = `http://${HOST}:${PORT}`
const IMAGES = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/images')
const world = build(BASE)

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#17130f"/><circle cx="48" cy="52" r="20" fill="#ff5709"/><path d="M14 60c12-4 22-4 34 0s22 4 34 0v22H14z" fill="#17130f"/><path d="M20 70c10-3 18-3 28 0s18 3 28 0" stroke="#ffd9c2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M30 34l8 6M66 34l-8 6M48 22v9" stroke="#ff5709" stroke-width="4" stroke-linecap="round"/></svg>`

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': '*',
  'Access-Control-Expose-Headers': 'X-Request-ID',
  'Access-Control-Max-Age': '86400',
}

const page = (data, pagination = { limit: 100, has_more: false, next_cursor: null }) => ({ data, pagination })
const isPage = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'pagination' in v && 'data' in v
const strip = (e) => { const { _mine, _listed, ...rest } = e; return rest }
/** What everyone sees: no hidden tiers, none of the organizer's own numbers. */
const publicEvent = (e) => ({
  ...strip(e), online_url: null, tickets_sold: null, tickets_total: null, has_bookings: null, publish_blockers: null,
  tiers: e.tiers.filter((t) => !t.hidden).map((t) => ({ ...t, sold: null })),
})
const fold = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const has = (q, ...texts) => { const hay = fold(texts.join(' ')); return fold(q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w)) }

/** Every answer the app needs: [method, pattern, handler]. The first match wins. */
const routes = []
const on = (method, pattern, handler) => {
  const keys = []
  const re = new RegExp(`^${pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)' })}$`)
  routes.push({ method, re, keys, handler })
}

/* ── the account ───────────────────────────────────────────────────────────────────────── */
const person = (c) => ({ ...(c.who === 'buyer' ? BUYER : OWNER), locale: c.lang })
on('GET', '/users/me', (c) => person(c))
on('PATCH', '/users/me', (c) => ({ ...person(c), ...(c.body ?? {}) }))
on('GET', '/users/me/notifications', () => ({ reminders: true, live: true, news: false }))
on('POST', '/auth/refresh', (c) => tokenPair(c.body?.refresh_token === TOKENS.buyer.refresh_token ? 'buyer' : 'owner'))
on('POST', '/auth/logout', () => null)
on('GET', '/auth/sessions', () => page([]))
on('GET', '/organizers/me', (c) => (c.who === 'owner' ? world.profile : null))
on('GET', '/organizers/workspaces', (c) => (c.who === 'owner' ? [world.workspace] : []))
on('GET', '/organizers/me/verification', () => world.verification)
on('GET', '/organizers/:id/public', (c) => world.publicOrganizers[c.params.id] ?? Object.values(world.publicOrganizers)[0])
on('GET', '/countries', (c) => COUNTRIES.filter((x) => !c.query.q || has(c.query.q, x.name, x.code)))
on('GET', '/legal', () => [])
on('GET', '/help', () => ({ topics: [], articles: [], reasons: ['CONFUSING', 'INCORRECT', 'MISSING_INFO', 'NOT_RELEVANT', 'OTHER'] }))

/* ── notifications ─────────────────────────────────────────────────────────────────────── */
const notes = (c) => (c.who === 'buyer' ? world.buyerNotifications : world.ownerNotifications)
on('GET', '/notifications', (c) => page(notes(c).filter((n) => c.query.unread !== 'true' || !n.is_read), { limit: 20, has_more: false, next_cursor: null }))
on('GET', '/notifications/unread-count', (c) => ({ count: notes(c).filter((n) => !n.is_read).length, capped: false }))
on('GET', '/notifications/unread-counts', (c) => (c.who === 'owner' ? [{ organizer_id: world.ids.org, count: 2, capped: false }] : []))
on('POST', '/notifications/read-all', () => null)
on('POST', '/notifications/:id/read', () => null)

/* ── the public catalogue ──────────────────────────────────────────────────────────────── */
on('GET', '/events', (c) => {
  let list = world.catalogue
  const { q, city, category, format, free } = c.query
  if (q) list = list.filter((e) => has(q, localize(e.title, c.lang), e.city, e.tags.join(' ')))
  if (city) list = list.filter((e) => fold(e.city) === fold(city))
  if (category) list = list.filter((e) => e.category === category)
  if (format) list = list.filter((e) => e.format === format)
  if (free === 'true') list = list.filter((e) => e.tiers.some((t) => t.price === 0))
  return page(list.map(publicEvent), { limit: Number(c.query.limit) || 24, has_more: false, next_cursor: null })
})
on('GET', '/events/cities', () => world.cities)
on('GET', '/events/saved', () => page([]))
on('PUT', '/events/:id/save', () => null)
on('DELETE', '/events/:id/save', () => null)
on('GET', '/events/:slug', (c) => {
  const e = world.bySlug[c.params.slug] ?? world.all.find((x) => x.id === c.params.slug)
  return e && e.status !== 'DRAFT' ? publicEvent(e) : fail(404, 'EVENT_NOT_FOUND')
})
on('GET', '/marketing/consent', (c) => {
  const o = world.publicOrganizers[c.query.organizer_id] ?? world.publicOrganizers[world.ids.org]
  return {
    organizer: { id: o.id, name: o.name, logo_url: o.logo_url }, subscribed: false,
    text: { en: `Email me news and offers from ${o.name}. I can unsubscribe at any time.`, fr: `Envoyez-moi par e-mail les actualités et les offres de ${o.name}. Je peux me désabonner à tout moment.`, de: `Schickt mir Neuigkeiten und Angebote von ${o.name} per E-Mail. Ich kann mich jederzeit abmelden.`, es: `Envíame por correo las novedades y ofertas de ${o.name}. Puedo darme de baja cuando quiera.` }[c.lang],
  }
})
on('GET', '/marketing/me', () => [])

/* ── buying and tickets ────────────────────────────────────────────────────────────────── */
on('POST', '/orders/quote', (c) => {
  const e = world.all.find((x) => x.id === c.body?.event_id) ?? world.bySlug[world.ids.hero]
  return world.quoteFor(e, c.body?.items ?? [], c.body?.coupon)
})
const myOrders = (c) => (c.who === 'buyer' ? world.orders : [])
on('GET', '/orders', (c) => page(c.query.when === 'PAST' ? [] : myOrders(c), { limit: Number(c.query.limit) || 20, has_more: false, next_cursor: null }))
on('GET', '/orders/overview', (c) => ({ upcoming: myOrders(c), upcoming_count: myOrders(c).length, attention: [], has_past: false }))
on('GET', '/orders/:id/receipt', () => ({ url: '#', filename: 'receipt.pdf', expires_at: new Date(Date.now() + 600_000).toISOString() }))
on('GET', '/orders/:id', (c) => world.orders.find((o) => o.id === c.params.id) ?? fail(404, 'ORDER_NOT_FOUND'))
on('POST', '/orders/:id/refresh', (c) => world.orders.find((o) => o.id === c.params.id) ?? fail(404, 'ORDER_NOT_FOUND'))

/* ── the organizer's own events ────────────────────────────────────────────────────────── */
const ME = '/organizers/me'
const mineFiltered = (c) => {
  const now = Date.now()
  const statuses = c.queryAll.status ?? []
  let list = world.mine
  if (statuses.length) list = list.filter((e) => statuses.includes(e.status))
  if (c.query.when === 'UPCOMING') list = list.filter((e) => Date.parse(e.ends_at) > now)
  if (c.query.when === 'PAST') list = list.filter((e) => e.status !== 'DRAFT' && Date.parse(e.ends_at) <= now)
  if (c.query.online === 'true') list = list.filter((e) => e.format !== 'IN_PERSON')
  if (c.query.slug) list = list.filter((e) => e.slug === c.query.slug)
  if (c.query.q) list = list.filter((e) => has(c.query.q, localize(e.title, c.lang), e.city, e.venue))
  // As the API does: soonest first when asked for what is coming up, latest first otherwise.
  const sorted = [...list].sort((a, b) => (c.query.when === 'UPCOMING' ? a.starts_at.localeCompare(b.starts_at) : b.starts_at.localeCompare(a.starts_at)))
  // Drafts have no date worth sorting by: they go last.
  return [...sorted.filter((e) => e.status !== 'DRAFT'), ...sorted.filter((e) => e.status === 'DRAFT')]
}
on('GET', `${ME}/events`, (c) => { const limit = Number(c.query.limit) || 20; return page(mineFiltered(c).slice(0, limit).map(strip), { limit, has_more: false, next_cursor: null }) })
on('GET', `${ME}/events/counts`, () => world.counts)
on('GET', `${ME}/events/summary`, () => world.summary)
on('GET', `${ME}/events/:id/sales`, (c) => world.sales[c.params.id] ?? world.sales[world.ids.doorId])
on('GET', `${ME}/events/:id/attendees`, (c) => {
  let list = c.params.id === world.ids.doorId ? world.attendees : []
  if (c.query.cursor) return page([], { limit: Number(c.query.limit) || 50, has_more: false, next_cursor: null })
  if (c.query.q) list = list.filter((a) => has(c.query.q, a.holder_name, a.buyer_email, a.reference))
  if (c.query.checked_in === 'true') list = list.filter((a) => a.checked_in_at)
  if (c.query.checked_in === 'false') list = list.filter((a) => !a.checked_in_at)
  return page(list, { limit: Number(c.query.limit) || 50, has_more: c.params.id === world.ids.doorId && !c.query.q, next_cursor: c.params.id === world.ids.doorId && !c.query.q ? 'more' : null })
})
on('GET', `${ME}/events/:id/orders`, (c) => page(c.params.id === world.ids.doorId ? world.eventOrders : [], { limit: 30, has_more: false, next_cursor: null }))
on('GET', `${ME}/events/:id`, (c) => { const e = world.mine.find((x) => x.id === c.params.id); return e ? strip(e) : fail(404, 'EVENT_NOT_FOUND') })
on('POST', `${ME}/events`, () => strip(world.bySlug[world.ids.hero]))

/* ── coupons, payouts, marketing, team, activity ───────────────────────────────────────── */
on('GET', `${ME}/coupons`, (c) => page(world.coupons.filter((x) => (!c.query.state || x.state === c.query.state) && (!c.query.q || has(c.query.q, x.code))), { limit: 10, has_more: false, next_cursor: null }))
on('GET', `${ME}/coupons/:id/uses`, () => page([]))
on('GET', `${ME}/payouts/accounts`, () => world.payoutAccounts)
on('GET', `${ME}/payouts/balance`, () => world.payoutsOverview)
on('GET', `${ME}/payouts/history`, () => page(world.payouts, { limit: 20, has_more: false, next_cursor: null }))
on('GET', `${ME}/payouts/history/:id`, (c) => ({ ...(world.payouts.find((p) => p.id === c.params.id) ?? world.payouts[0]), lines: world.payoutLines }))
on('GET', `${ME}/payouts/banks`, () => world.banks)
on('GET', `${ME}/payouts`, (c) => world.payoutAccounts.find((a) => a.country === c.query.country) ?? world.payoutAccounts[0])
on('POST', `${ME}/payouts/refresh`, (c) => world.payoutAccounts.find((a) => a.country === c.query.country) ?? world.payoutAccounts[0])
on('GET', `${ME}/marketing`, () => world.marketing)
on('GET', `${ME}/marketing/subscribers`, (c) => page(c.query.status === 'SUBSCRIBED' ? world.subscribers.slice(0, Number(c.query.limit) || 10) : [], { limit: Number(c.query.limit) || 10, has_more: c.query.status === 'SUBSCRIBED', next_cursor: c.query.status === 'SUBSCRIBED' && !c.query.cursor ? 'more' : null }))
on('GET', `${ME}/marketing/campaigns`, (c) => page(world.campaigns, { limit: Number(c.query.limit) || 10, has_more: false, next_cursor: null }))
on('GET', `${ME}/marketing/audiences`, () => world.audiences)
on('GET', `${ME}/marketing/drafts`, () => [])
on('POST', `${ME}/marketing/preview`, (c) => ({ from_name: world.sender.from_name, from_email: world.sender.from_email, reply_to: world.sender.reply_to, subject: c.body?.subject ?? '', html: `<p style="font:16px/1.5 system-ui">${String(c.body?.body ?? '').replace(/[<>&]/g, '')}</p>` }))
on('GET', `${ME}/team`, () => world.team)
on('GET', `${ME}/audit-logs`, () => page([]))
on('GET', '/users/me/audit-logs', () => page([]))

const fail = (status, code) => ({ __error: { status, code } })

/* ── the server ────────────────────────────────────────────────────────────────────────── */
const envelope = (lang, data, pagination, code = 'OK', status = 'success', message = '') => JSON.stringify({
  status, code, message, data, errors: null,
  meta: { request_id: randomUUID(), locale: lang, timestamp: new Date().toISOString(), pagination: pagination ?? null },
})
const readBody = (req) => new Promise((resolve) => {
  let raw = ''
  req.on('data', (d) => { raw += d })
  req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : undefined) } catch { resolve(undefined) } })
})
const TYPES = { '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' }
const missing = new Set()

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', BASE)
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); res.end(); return }

  // The fake covers are the landing page's own photographs.
  if (url.pathname.startsWith('/media/')) {
    const name = path.basename(url.pathname)
    const headers = { ...CORS, 'Cache-Control': 'public, max-age=3600' }
    if (name === 'sunbird-live.svg') { res.writeHead(200, { ...headers, 'Content-Type': TYPES['.svg'] }); res.end(LOGO); return }
    try {
      const file = await readFile(path.join(IMAGES, name))
      res.writeHead(200, { ...headers, 'Content-Type': TYPES[path.extname(name)] ?? 'application/octet-stream' })
      res.end(file)
    } catch { res.writeHead(404, CORS); res.end() }
    return
  }
  if (url.pathname === '/health') { res.writeHead(200, CORS); res.end('ok'); return }

  const lang = LANGS.includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en'
  const route = url.pathname.replace(/^\/api\/v1/, '').replace(/\/$/, '') || '/'
  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '')
  const ctx = {
    lang, who: token === TOKENS.buyer.access_token ? 'buyer' : token === TOKENS.owner.access_token ? 'owner' : null,
    query: Object.fromEntries(url.searchParams), queryAll: {}, params: {}, body: ['POST', 'PUT', 'PATCH'].includes(req.method) ? await readBody(req) : undefined,
  }
  for (const [k, v] of url.searchParams) (ctx.queryAll[k] ??= []).push(v)

  const json = { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  for (const r of routes) {
    if (r.method !== req.method) continue
    const m = r.re.exec(route)
    if (!m) continue
    r.keys.forEach((k, i) => { ctx.params[k] = decodeURIComponent(m[i + 1]) })
    let out
    try { out = r.handler(ctx) } catch (e) { console.error(`[mock] ERROR ${req.method} ${route}`, e); out = fail(500, 'MOCK_ERROR') }
    if (out?.__error) { res.writeHead(out.__error.status, json); res.end(envelope(lang, null, null, out.__error.code, 'error')); return }
    const paged = isPage(out)
    res.writeHead(200, json)
    res.end(envelope(lang, localize(paged ? out.data : out, lang), paged ? out.pagination : null))
    return
  }
  const key = `${req.method} ${route}`
  if (!missing.has(key)) { missing.add(key); console.log(`[mock] MISSING ${key}${url.search ? ` ${url.search}` : ''}`) }
  res.writeHead(200, json)
  res.end(envelope(lang, null, null))
})

/* The notifications socket: say "ready" and answer pings, so the app sits quietly connected. */
const frame = (text) => { const b = Buffer.from(text); return Buffer.concat([Buffer.from(b.length < 126 ? [0x81, b.length] : [0x81, 126, b.length >> 8, b.length & 255]), b]) }
server.on('upgrade', (req, socket) => {
  const accept = createHash('sha1').update(`${req.headers['sec-websocket-key']}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64')
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`)
  socket.on('error', () => {})
  socket.on('data', (buf) => {
    const op = buf[0] & 0x0f
    if (op === 8) { socket.end(); return }
    let len = buf[1] & 127, at = 2
    if (len === 126) { len = buf.readUInt16BE(2); at = 4 }
    const mask = buf.subarray(at, at + 4)
    const text = Buffer.from(buf.subarray(at + 4, at + 4 + len).map((b, i) => b ^ mask[i % 4])).toString()
    try { socket.write(frame(JSON.stringify({ type: JSON.parse(text).type === 'ping' ? 'pong' : 'ready' }))) } catch { /* not for us */ }
  })
})

server.listen(PORT, HOST, () => console.log(`[mock] lykpass-api stand-in on ${BASE}/api/v1 (pid ${process.pid})`))
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)))

export { world }
