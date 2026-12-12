/**
 * Screenshots of the Lykpass web app for the landing page: `npm run screenshots`.
 *
 * Every shot is taken in light and dark and in en, fr, de and es, from the real app (lykpass-client)
 * talking to a stand-in API (mock-api.mjs) that serves a fake world (fixtures.mjs). They land in
 * public/shots/<name>-<theme>-<lang>.webp: phones at 780×1688, desktops at 2160×1350.
 *
 * The script starts what isn't running yet (the mock on :8787, the app's dev server on :3100) and
 * stops what it started. One browser, one page at a time: this is meant for a small machine.
 *
 *   npm run screenshots                               the shots the website shows (src/lib/shots.ts)
 *   npm run screenshots -- --all                      the spare ones too (m-home, m-receipt, ...)
 *   npm run screenshots -- --only m-event,d-payouts   some shots
 *   npm run screenshots -- --lang de --theme dark     some languages / one theme
 *
 * LYKPASS_CLIENT_DIR points at the app (default: ../lykpass-client); BROWSER_PATH at Edge or Chrome.
 */
import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import { BUYER, OWNER, T, build, localize, tokenPair } from './fixtures.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '../..')
const CLIENT = path.resolve(process.env.LYKPASS_CLIENT_DIR || path.join(ROOT, '../lykpass-client'))
const MOCK = 'http://127.0.0.1:8787'
const APP = 'http://localhost:3100'
const LANGS = ['en', 'fr', 'de', 'es']
const THEMES = ['light', 'dark']

const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? null : (process.argv[i + 1] ?? '').split(',').filter(Boolean) }
const only = arg('only')
// The website shows these (src/lib/shots.ts). The others in SHOTS are spares: taken with --all or --only.
const SHOWN = ['m-discover', 'm-event', 'm-checkout', 'm-ticket', 'd-discover', 'd-event', 'd-dashboard', 'd-create', 'd-attendees', 'd-coupons', 'd-payouts', 'd-marketing', 'd-team']
const all = process.argv.includes('--all')
const langs = arg('lang') ?? LANGS
const themes = arg('theme') ?? THEMES
const OUT = path.resolve(arg('out')?.[0] ?? path.join(ROOT, 'public/shots'))

const world = build(MOCK)
const { ids } = world
const org = `/organizer/${ids.org}`

const DEVICES = {
  mobile: {
    viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  },
  desktop: {
    viewport: { width: 1440, height: 900, deviceScaleFactor: 1.5 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
  },
}

/** What a signed-in browser keeps (app/composables/useAuth.ts, key `lyk-auth`). */
const session = (who, lang) => ({
  tokens: tokenPair(who), user: { ...(who === 'owner' ? OWNER : BUYER), locale: lang },
  organizer: who === 'owner' ? world.profile : null, workspaces: who === 'owner' ? [world.workspace] : [], workspaceId: null,
})

/* Helpers the shots use inside the page. */
/** Scrolls `selector` to `offset` px under the top of the window, or with `middle` to its middle. */
const scrollTo = (page, selector, { offset = 0, middle = false } = {}) => page.evaluate(({ selector, offset, middle }) => {
  const el = document.querySelector(selector)
  if (!el) return false
  const scroller = (function up(n) { for (let p = n.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 4) return p } return null })(el)
  const r = el.getBoundingClientRect()
  const by = middle ? r.top + r.height / 2 - innerHeight / 2 : r.top - offset
  if (scroller && scroller !== document.documentElement && scroller !== document.body) scroller.scrollBy(0, by); else window.scrollBy(0, by)
  return true
}, { selector, offset, middle })
const click = async (page, selector) => { await page.waitForSelector(selector, { visible: true, timeout: 20_000 }); await page.evaluate((selector) => document.querySelector(selector).click(), selector) }

/** An event half-made on this device (app/pages/organizer/[org]/new.vue keeps it under `org:draft`), at the tickets step. */
const day = (inDays) => new Date(Date.now() + inDays * 86_400_000).toISOString().slice(0, 10)
const tier = (uid, preset, name, price, capacity, description, perks = [], more = {}) => ({
  uid, name, preset, groupSize: 1, price, capacity, minPerOrder: 1, maxPerOrder: 6, description, perks, hidden: false,
  salesStartDate: '', salesStartTime: '09:00', salesEndDate: '', salesEndTime: '18:00', sold: 0, ...more,
})
const draft = () => ({
  v: 2, brief: '', aiDrafted: false, ticketMode: 'paid', step: 4, reached: 4, venueCap: 650, autoZone: 'Africa/Lagos', orgId: ids.org, at: Date.now() - 4 * 60_000,
  f: {
    title: T('Rooftop Jazz & Suya Night', 'Nuit jazz et suya sur le toit', 'Rooftop Jazz & Suya Night', 'Noche de jazz y suya en la azotea'),
    summary: T('Live jazz, a charcoal grill and the Lagos skyline after dark.', 'Du jazz en live, un gril au charbon et la skyline de Lagos à la nuit tombée.', 'Live-Jazz, Holzkohlegrill und die Skyline von Lagos bei Nacht.', 'Jazz en directo, parrilla de carbón y el skyline de Lagos al caer la noche.'),
    description: T('Two sets from a six-piece band, with suya fresh off the grill between them.', 'Deux sets d’un sextet, et du suya tout juste sorti du gril entre les deux.', 'Zwei Sets einer sechsköpfigen Band, dazwischen Suya frisch vom Grill.', 'Dos pases de un sexteto y, entre ellos, suya recién salido de la parrilla.'),
    category: 'Music', tags: ['jazz', 'rooftop', 'suya'], ageGuidance: '18+', refund: '', parking: true,
    format: 'in-person', city: 'Lagos', venue: 'The Lagoon Pavilion', address: '14 Waterside Drive, Victoria Island', country: 'NG', latitude: null, longitude: null, placeId: '',
    date: day(41), endDate: day(42), start: '19:00', end: '00:30', timezone: 'Africa/Lagos', visibility: 'public', slug: '', image: '/images/party-crowd.jpg',
    streamSource: 'lykluk', onlineUrl: '', replayDays: 0, joinOpens: 30, faqs: [], agenda: [], lineup: [],
  },
  tiers: [
    tier('shots-t1', 'individual', T('Early Bird', 'Prévente', 'Early Bird', 'Preventa'), 8000, 150, T('The first 150 tickets, at a friendlier price.', 'Les 150 premiers billets, à prix doux.', 'Die ersten 150 Tickets zum Freundschaftspreis.', 'Las primeras 150 entradas, a mejor precio.')),
    tier('shots-t2', 'individual', T('Regular', 'Standard', 'Standard', 'General'), 12000, 400, T('Entry to the rooftop and both sets.', 'Accès au toit et aux deux sets.', 'Zutritt zur Dachterrasse und zu beiden Sets.', 'Acceso a la azotea y a los dos pases.')),
    tier('shots-t3', 'vip', 'VIP', 30000, 60, T('Front tables, a welcome drink and a suya platter.', 'Tables au premier rang, un verre de bienvenue et un plateau de suya.', 'Tische ganz vorn, ein Begrüßungsgetränk und eine Suya-Platte.', 'Mesas en primera fila, una copa de bienvenida y una tabla de suya.'), [T('Welcome drink', 'Verre de bienvenue', 'Begrüßungsgetränk', 'Copa de bienvenida'), T('Reserved table', 'Table réservée', 'Reservierter Tisch', 'Mesa reservada')]),
  ],
})

/**
 * The shots. `who` signs someone in; `local`/`session` put more in the browser's storage before the
 * app starts; `after` runs once the page has settled (scroll to the telling part, press a button).
 */
/** Names the organizer put on the guest list on this device (app/plugins/persist.client.ts, `lyk-org`). */
const guestList = () => ({
  guests: [
    ['lagos-laugh-night', 'Kemi Balogun', 'Press'], ['lagos-laugh-night', 'Seun Adebayo', 'Sponsor'], ['lagos-laugh-night', 'Halima Sule', 'Family'],
    ['afrobeats-on-the-lagoon', 'Obinna Chukwu', 'Artist guest'], ['afrobeats-on-the-lagoon', 'Zainab Bello', 'Press'], ['afrobeats-on-the-lagoon', 'Femi Ogunleye', 'Sponsor'],
    ['afrobeats-on-the-lagoon', 'Adaeze Nnamdi', 'Artist guest'], ['sunbird-sessions-berlin', 'Lena Vogt', 'Press'], ['sunbird-sessions-berlin', 'Kwame Asante', 'DJ guest'],
    ['highlife-sundays-accra', 'Efua Mensah', 'Band'], ['highlife-sundays-accra', 'Kojo Boateng', 'Band'], ['abuja-food-and-palm-wine-festival', 'Hauwa Garba', 'Vendor'],
  ].map(([slug, name, note], i) => ({ id: `g${i + 1}`, slug, name, email: `${name.toLowerCase().replace(' ', '.')}@example.com`, note, code: `GL${String(4071 + i * 37)}`, addedAt: new Date(Date.now() - (i + 2) * 86_400_000).toISOString() })),
})

const QR = '#tickets .h-56'
const under = { mobile: 84, desktop: 112 } // a little air under the app's fixed header
const SHOTS = [
  { name: 'm-home', device: 'mobile', who: 'buyer', path: '/' },
  { name: 'm-discover', device: 'mobile', who: 'buyer', path: '/events' },
  { name: 'm-event', device: 'mobile', who: 'buyer', path: `/events/${ids.hero}` },
  { name: 'm-event-tickets', device: 'mobile', who: 'buyer', path: `/events/${ids.hero}`, after: (page) => scrollTo(page, '#tix-h', { offset: under.mobile }) },
  {
    name: 'm-checkout', device: 'mobile', who: 'buyer', path: '/checkout',
    session: () => ({ 'lyk-cart': { slug: ids.hero, lines: [{ tierId: ids.heroTier, qty: 2 }] } }),
  },
  { name: 'm-confirm', device: 'mobile', who: 'buyer', path: `/orders/${ids.order}` },
  // The ticket itself: the stub under the perforation, its code in the middle of the screen.
  { name: 'm-ticket', device: 'mobile', who: 'buyer', path: `/orders/${ids.order}`, after: (page) => scrollTo(page, QR, { middle: true }) },
  // "Show full screen", as held up at the door. It is white in both themes on purpose (scanners).
  {
    name: 'm-ticket-door', device: 'mobile', who: 'buyer', path: `/orders/${ids.order}`,
    after: async (page) => { await click(page, '#tickets > :last-child > button'); await page.waitForSelector('[role="dialog"] .door-code', { visible: true }); await new Promise((r) => setTimeout(r, 700)); await page.evaluate(() => document.activeElement?.blur()) },
  },
  { name: 'm-receipt', device: 'mobile', who: 'buyer', path: `/orders/${ids.order}`, after: (page) => scrollTo(page, 'section[aria-labelledby="rc-h"]', { offset: under.mobile }) },
  { name: 'd-discover', device: 'desktop', who: 'buyer', path: '/events' },
  // Far enough down that the date, the venue and the ticket types with their all-in prices are in the picture.
  { name: 'd-event', device: 'desktop', who: 'buyer', path: `/events/${ids.hero}`, after: (page) => scrollTo(page, '#tix-h', { offset: 600 }) },
  { name: 'd-dashboard', device: 'desktop', who: 'owner', path: org },
  { name: 'd-dashboard-events', device: 'desktop', who: 'owner', path: org, after: (page) => scrollTo(page, 'section[aria-labelledby="ev-h"]', { offset: under.desktop }) },
  { name: 'd-events', device: 'desktop', who: 'owner', path: `${org}/events` },
  {
    name: 'd-create', device: 'desktop', who: 'owner', path: `${org}/new`, local: () => ({ 'org:draft': draft() }),
    // The draft is offered back, never opened unasked: press "carry on".
    after: (page) => click(page, '[role="status"].bg-grp button'),
  },
  { name: 'd-attendees', device: 'desktop', who: 'owner', path: `${org}/attendees?event=${ids.door}` },
  { name: 'd-coupons', device: 'desktop', who: 'owner', path: `${org}/coupons` },
  { name: 'd-payouts', device: 'desktop', who: 'owner', path: `${org}/payouts` },
  { name: 'd-payouts-history', device: 'desktop', who: 'owner', path: `${org}/payouts`, after: (page) => scrollTo(page, 'section[aria-labelledby="hist-h"]', { offset: 420 }) },
  { name: 'd-marketing', device: 'desktop', who: 'owner', path: `${org}/marketing?tab=sent` },
  { name: 'd-team', device: 'desktop', who: 'owner', path: `${org}/team` },
]

/* ── servers: start what isn't running, and remember it to stop it again ─────────────────── */
const started = []
const up = async (url) => { try { return (await fetch(url, { signal: AbortSignal.timeout(4000) })).status < 500 } catch { return false } }
const waitFor = async (url, what, seconds) => {
  for (let i = 0; i < seconds; i++) { if (await up(url)) return; await new Promise((r) => setTimeout(r, 1000)) }
  throw new Error(`${what} did not answer on ${url} within ${seconds}s`)
}
const stop = (child) => {
  if (!child.pid || child.exitCode !== null) return
  // The dev server is a tree of processes: on Windows only taskkill /T takes all of it.
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
  else try { process.kill(-child.pid, 'SIGTERM') } catch { child.kill('SIGTERM') }
}
const stopAll = () => { for (const c of started.splice(0)) stop(c) }
async function servers() {
  if (!(await up(`${MOCK}/health`))) {
    console.log('starting the mock API on :8787')
    started.push(spawn(process.execPath, [path.join(HERE, 'mock-api.mjs')], { stdio: 'inherit', detached: process.platform !== 'win32' }))
    await waitFor(`${MOCK}/health`, 'the mock API', 20)
  }
  if (!(await up(`${APP}/icon.svg`))) {
    if (!existsSync(path.join(CLIENT, 'nuxt.config.ts'))) throw new Error(`the app was not found at ${CLIENT} (set LYKPASS_CLIENT_DIR)`)
    console.log(`starting the app's dev server on :3100 (${CLIENT}); the first start takes a while`)
    started.push(spawn('npx nuxt dev --port 3100', {
      cwd: CLIENT, shell: true, stdio: 'ignore', detached: process.platform !== 'win32',
      // On the command line, so the app's own .env is neither read for these nor changed.
      env: { ...process.env, NUXT_PUBLIC_API_BASE: `${MOCK}/api/v1`, NUXT_PUBLIC_GOOGLE_CLIENT_ID: '', NUXT_PUBLIC_GOOGLE_MAPS_KEY: '', NUXT_TELEMETRY_DISABLED: '1' },
    }))
    await waitFor(`${APP}/icon.svg`, "the app's dev server", 240)
  }
}

const findBrowser = () => {
  const candidates = [
    process.env.BROWSER_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ]
  const found = candidates.find((p) => p && existsSync(p))
  if (!found) throw new Error('no Edge or Chrome found: set BROWSER_PATH')
  return found
}

/* ── one capture ─────────────────────────────────────────────────────────────────────────── */
/** Nothing loading, nothing moving: fonts in, pictures decoded, no skeletons, no requests for a moment. */
async function settle(page) {
  await page.waitForNetworkIdle({ idleTime: 700, timeout: 60_000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => {
    const seen = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight }
    const loading = (el) => seen(el) && (el.matches('.skel') || el.getBoundingClientRect().height >= 10)
    if ([...document.querySelectorAll('.skel, .animate-pulse, .animate-spin')].some(loading)) return false
    return [...document.images].filter(seen).every((img) => img.complete && img.naturalWidth > 0)
  }, { timeout: 45_000 }).catch(() => console.warn('   still loading something after 45s'))
  await page.waitForNetworkIdle({ idleTime: 500, timeout: 30_000 }).catch(() => {})
  await new Promise((r) => setTimeout(r, 600))
}

/** What must never be in a shot. Returns what it found, in words. */
const problems = (page) => page.evaluate(() => {
  const out = []
  const seen = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight }
  const toast = [...document.querySelectorAll('[aria-live="polite"] [role="status"]')].filter(seen).map((el) => el.textContent.trim())
  if (toast.length) out.push(`toast: ${toast.join(' | ')}`)
  if ([...document.querySelectorAll('.skel, .animate-pulse')].some((el) => seen(el) && (el.matches('.skel') || el.getBoundingClientRect().height >= 10))) out.push('a skeleton is still showing')
  if (document.querySelector('nuxt-error-overlay, #nuxt-error-overlay, vite-error-overlay')) out.push('a dev error overlay')
  const broken = [...document.images].filter((i) => seen(i) && i.complete && !i.naturalWidth).map((i) => i.src)
  if (broken.length) out.push(`broken images: ${broken.join(', ')}`)
  return out
})

async function capture(browser, shot, theme, lang, { dry = false } = {}) {
  const context = await browser.createBrowserContext()
  const page = await context.newPage()
  const device = DEVICES[shot.device]
  try {
    await page.setViewport(device.viewport)
    await page.setUserAgent(device.userAgent)
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.setExtraHTTPHeaders({ 'Accept-Language': lang })
    const local = {
      theme, 'lyk-device': '5d0c7a5e-shots-device', ...(shot.who ? { 'lyk-auth': session(shot.who, lang) } : {}), ...(shot.who === 'owner' ? { 'lyk-org': guestList() } : {}),
      ...localize(shot.local?.(lang) ?? {}, lang),
    }
    const kept = { local, session: localize(shot.session?.(lang) ?? {}, lang) }
    await page.evaluateOnNewDocument((kept) => {
      const put = (store, values) => { for (const [k, v] of Object.entries(values)) store.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)) }
      try { if (!sessionStorage.getItem('shots-seeded')) { put(localStorage, kept.local); put(sessionStorage, kept.session); sessionStorage.setItem('shots-seeded', '1') } } catch { /* about:blank */ }
    }, kept)
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e.message).split('\n')[0]))
    await page.goto(`${APP}/${lang}${shot.path}`, { waitUntil: 'load', timeout: 180_000 })
    // No scrollbars, carets or half-finished transitions in a picture.
    await page.addStyleTag({ content: '::-webkit-scrollbar{display:none!important} *{caret-color:transparent!important; scroll-behavior:auto!important}' })
    await settle(page)
    if (shot.after) { await shot.after(page, { lang, theme }); await settle(page) }
    if (dry) return
    const found = [...(await problems(page)), ...errors.map((e) => `page error: ${e}`)]
    const file = path.join(OUT, `${shot.name}-${theme}-${lang}.webp`)
    await page.screenshot({ path: file, type: 'webp', quality: 88 })
    console.log(`${found.length ? '!' : '✓'} ${path.basename(file)}${found.length ? `\n   ${found.join('\n   ')}` : ''}`)
    return found.length
  } finally {
    await context.close()
  }
}

async function main() {
  const shots = SHOTS.filter((s) => (only ? only.includes(s.name) : all || SHOWN.includes(s.name)))
  if (!shots.length) throw new Error(`no such shot: ${only?.join(', ')} (there are: ${SHOTS.map((s) => s.name).join(', ')})`)
  await mkdir(OUT, { recursive: true })
  await servers()
  const browser = await puppeteer.launch({ executablePath: findBrowser(), headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb', '--disable-features=Translate'] })
  let flagged = 0
  try {
    // The dev server builds a page the first time it is asked for: ask once before the pictures.
    for (const shot of shots) { process.stdout.write(`warming ${shot.name}\n`); await capture(browser, shot, themes[0], langs[0], { dry: true }).catch((e) => console.warn(`   ${e.message}`)) }
    for (const shot of shots) for (const lang of langs) for (const theme of themes) {
      try { flagged += (await capture(browser, shot, theme, lang)) ? 1 : 0 } catch (e) { flagged++; console.error(`✗ ${shot.name}-${theme}-${lang}: ${e.message}`) }
    }
  } finally {
    await browser.close()
    stopAll()
  }
  console.log(flagged ? `\n${flagged} shot(s) need a look (marked ! or ✗ above).` : '\nAll shots are clean.')
  process.exitCode = flagged ? 1 : 0
}

for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { stopAll(); process.exit(130) })
main().catch((e) => { console.error(e); stopAll(); process.exit(1) })
