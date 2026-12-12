/**
 * The fake world behind the screenshots: one fictional organizer (Sunbird Live, Lagos), its events
 * in Nigeria, Germany and Ghana, a few other fictional organizers, and the people around them.
 * Nobody and nothing here is real. Every date is worked out from the moment the mock starts, so
 * the events are always "in the coming weeks".
 *
 * Texts a reader sees are written by hand in en/fr/de/es with `T(en, fr, de, es)`; `localize`
 * picks the language of the request (`?lang=`), the way the real API does.
 */
import { createHash } from 'node:crypto'

/* ── helpers ─────────────────────────────────────────────────────────────────────────────── */
class Text { constructor(en, fr, de, es) { Object.assign(this, { en, fr, de, es }) } }
export const T = (en, fr = en, de = en, es = en) => new Text(en, fr, de, es)
export const LANGS = ['en', 'fr', 'de', 'es']
/** A deep copy of `value` with every `T(...)` replaced by its text in `lang`. */
export function localize(value, lang) {
  if (value instanceof Text) return value[lang] ?? value.en
  if (Array.isArray(value)) return value.map((v) => localize(v, lang))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)]))
  return value
}

/** A stable UUID for a name, so addresses and links stay the same from run to run. */
export const uuid = (seed) => {
  const h = createHash('sha1').update(`lykpass-shots:${seed}`).digest('hex')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`
}
const pick = (seed, alphabet, n) => {
  const h = createHash('sha256').update(`lykpass-shots:${seed}`).digest()
  let out = ''
  for (let i = 0; i < n; i++) out += alphabet[h[i % h.length] % alphabet.length]
  return out
}
/** A ticket's code: 20 characters, no 0/O/1/I. */
const ticketCode = (seed) => pick(`code:${seed}`, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 20)
/** A Booking ID: six characters, no vowels and no 0/O/1/I. */
const bookingId = (seed) => pick(`ref:${seed}`, 'BCDFGHJKLMNPQRSTVWXZ23456789', 6)

const NOW = Date.now()
const MIN = 60_000
const DAY = 86_400_000
const iso = (ms) => new Date(ms).toISOString()
const ago = (days, minutes = 0) => iso(NOW - days * DAY - minutes * MIN)
const offsetAt = (ms, tz) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]))
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000
}
/** The instant it is `hhmm` on the clocks of `tz`, `days` days from today. */
const zoned = (days, hhmm, tz) => {
  const d = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(NOW + days * DAY))
  const guess = Date.parse(`${d}T${hhmm}:00Z`)
  return guess - offsetAt(guess, tz)
}
/** How many days until the first `weekday` (0 = Sunday) that is at least `min` days away. */
const next = (min, weekday) => { let d = min; while (new Date(NOW + d * DAY).getUTCDay() !== weekday) d++; return d }
const SAT = 6, SUN = 0, FRI = 5, THU = 4

const MEDIA = (base) => (file) => `${base}/media/${file}`

/* ── countries (a few of those LykPass is open in) ───────────────────────────────────────── */
const fee = { type: 'PERCENT', percent: 5, flat_amount: null }
export const COUNTRIES = [
  { code: 'NG', name: 'Nigeria', continent: 'AF', currency: 'NGN', tax_percent: 7.5, platform_fee: fee, payout_provider: 'PAYSTACK' },
  { code: 'GH', name: 'Ghana', continent: 'AF', currency: 'GHS', tax_percent: 15, platform_fee: fee, payout_provider: 'PAYSTACK' },
  { code: 'DE', name: 'Germany', continent: 'EU', currency: 'EUR', tax_percent: 19, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'FR', name: 'France', continent: 'EU', currency: 'EUR', tax_percent: 20, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'ES', name: 'Spain', continent: 'EU', currency: 'EUR', tax_percent: 21, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'NL', name: 'Netherlands', continent: 'EU', currency: 'EUR', tax_percent: 21, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'IT', name: 'Italy', continent: 'EU', currency: 'EUR', tax_percent: 22, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'GB', name: 'United Kingdom', continent: 'EU', currency: 'GBP', tax_percent: 20, platform_fee: fee, payout_provider: 'STRIPE' },
  { code: 'MY', name: 'Malaysia', continent: 'AS', currency: 'MYR', tax_percent: 8, platform_fee: fee, payout_provider: 'XENDIT' },
  { code: 'CA', name: 'Canada', continent: 'NA', currency: 'CAD', tax_percent: 5, platform_fee: fee, payout_provider: 'STRIPE' },
]
const country = (code) => COUNTRIES.find((c) => c.code === code)
const feeOf = (price) => Math.round(price * 0.05)
const taxInside = (amount, percent) => Math.round((amount * percent) / (100 + percent))

/* ── people ──────────────────────────────────────────────────────────────────────────────── */
export const ORG_ID = uuid('org:sunbird-live')
export const OWNER = {
  id: uuid('user:owner'), email: 'amara@sunbirdlive.example', full_name: 'Amara Okafor', avatar_url: null, avatar: 'f3',
  roles: ['CUSTOMER', 'ORGANIZER'], email_verified: true, has_password: true, created_at: ago(412),
}
export const BUYER = {
  id: uuid('user:buyer'), email: 'tobi.adewale@example.com', full_name: 'Tobi Adewale', avatar_url: null, avatar: 'm2',
  roles: ['CUSTOMER'], email_verified: true, has_password: true, created_at: ago(96),
}
/** The session each persona's browser holds. The mock tells them apart by the access token. */
export const TOKENS = {
  owner: { access_token: 'shots-owner', refresh_token: 'shots-owner-refresh' },
  buyer: { access_token: 'shots-buyer', refresh_token: 'shots-buyer-refresh' },
}
export const tokenPair = (who) => ({ ...TOKENS[who], access_token_expires_at: iso(NOW + 30 * DAY), refresh_token_expires_at: iso(NOW + 60 * DAY) })

export function build(base) {
  const media = MEDIA(base)
  const LOGO = media('sunbird-live.svg')

  /* ── organizers ──────────────────────────────────────────────────────────────────────── */
  const SUNBIRD = { id: ORG_ID, name: 'Sunbird Live', verified: true, events: 7, logo_url: LOGO }
  const KORA = { id: uuid('org:kora-house'), name: 'Kora House', verified: true, events: 6, logo_url: null }
  const BAOBAB = { id: uuid('org:baobab-labs'), name: 'Baobab Labs', verified: true, events: 4, logo_url: null }
  const SPREE = { id: uuid('org:spreelicht'), name: 'Spreelicht Studio', verified: false, events: 3, logo_url: null }

  const profile = {
    id: ORG_ID, account_type: 'CORPORATE', display_name: 'Sunbird Live', country: 'NG', phone: '+234 801 555 0142', phone_verified: true,
    legal_name: 'Sunbird Live Entertainment Ltd', registration_number: 'RC 1845520', website: 'https://sunbirdlive.example', logo_url: LOGO,
    notifications: { sales: true, refunds: true, low_stock: true, stream: true, marketing: false }, created_at: ago(410), updated_at: ago(12),
  }
  const workspace = {
    organizer_id: ORG_ID, organizer_name: 'Sunbird Live', role: 'OWNER', is_account_owner: true, joined_at: ago(410), country: 'NG', logo_url: LOGO,
    website: profile.website, legal_name: profile.legal_name,
    permissions: ['events.manage', 'attendees.check_in', 'orders.refund', 'marketing.manage', 'payouts.manage', 'team.manage', 'audit.view', 'organizer.manage'],
  }

  /* ── events ──────────────────────────────────────────────────────────────────────────── */
  const refund = T(
    'Full refund up to 7 days before the event. After that, tickets can be passed on to a friend.',
    'Remboursement intégral jusqu’à 7 jours avant l’événement. Ensuite, les billets peuvent être cédés à un proche.',
    'Volle Erstattung bis 7 Tage vor der Veranstaltung. Danach kannst du dein Ticket an Freunde weitergeben.',
    'Reembolso completo hasta 7 días antes del evento. Después puedes ceder tu entrada a un amigo.',
  )
  const tier = (eventSlug, cur, o) => {
    const sold = o.sold ?? 0
    const remaining = o.capacity - sold
    return {
      id: uuid(`tier:${eventSlug}:${o.key}`), name: o.name, preset: o.preset ?? 'individual', group_size: o.group ?? 1, capacity: o.capacity, remaining,
      description: o.description ?? '', price: o.price, max_per_order: o.max ?? 8, min_per_order: 1, sales_starts_at: null, sales_ends_at: null,
      sale_status: remaining <= 0 ? 'SOLD_OUT' : 'ON_SALE', hidden: false, sold, perks: o.perks ?? [], fee: feeOf(o.price),
    }
  }
  const event = (o) => {
    const c = country(o.country)
    const tiers = o.tiers.map((t) => tier(o.slug, c.currency, t))
    return {
      id: uuid(`event:${o.slug}`), slug: o.slug, status: o.status ?? 'PUBLISHED', visibility: 'PUBLIC', published_at: o.status === 'DRAFT' ? null : ago(o.publishedDaysAgo ?? 30),
      cancelled_at: null, title: o.title, summary: o.summary, description: o.description, category: o.category, tags: o.tags ?? [], format: o.format ?? 'IN_PERSON',
      country: o.country, currency: c.currency, city: o.city ?? '', venue: o.venue ?? '', address: o.address ?? '', starts_at: iso(o.starts), ends_at: iso(o.ends),
      latitude: o.lat ?? null, longitude: o.lng ?? null, place_id: null, timezone: o.tz, image_url: media(o.image), has_uploaded_cover: true,
      age_guidance: o.age ?? '', refund_policy: o.refund ?? refund, parking: !!o.parking, stream: o.stream ?? null, sales_paused: false, popularity: o.popularity ?? 60,
      faqs: o.faqs ?? [], agenda: o.agenda ?? [], lineup: o.lineup ?? [], organizer: o.organizer ?? SUNBIRD, tiers, language: 'en', translated: false,
      online_url: o.onlineUrl ?? null, tickets_sold: tiers.reduce((s, t) => s + t.sold, 0), tickets_total: tiers.reduce((s, t) => s + t.capacity, 0),
      has_bookings: tiers.some((t) => t.sold > 0), publish_blockers: o.blockers ?? [], created_at: ago((o.publishedDaysAgo ?? 30) + 3), updated_at: ago(1, 140),
      _mine: (o.organizer ?? SUNBIRD).id === ORG_ID, _listed: o.listed !== false && o.status !== 'DRAFT',
    }
  }

  const lagoonDay = next(13, SAT)
  const lagoon = event({
    slug: 'afrobeats-on-the-lagoon', country: 'NG', tz: 'Africa/Lagos', category: 'MUSIC', image: 'crowd-golden.jpg', popularity: 96, publishedDaysAgo: 41,
    title: T('Afrobeats on the Lagoon', 'Afrobeats sur la lagune', 'Afrobeats an der Lagune', 'Afrobeats en la laguna'),
    summary: T(
      'One night, three stages and the biggest Afrobeats line-up on the Lagos waterfront.',
      'Une nuit, trois scènes et la plus belle affiche afrobeats du front de mer de Lagos.',
      'Eine Nacht, drei Bühnen und das größte Afrobeats-Line-up an der Uferpromenade von Lagos.',
      'Una noche, tres escenarios y el mayor cartel de afrobeats frente al mar de Lagos.',
    ),
    description: T(
      'Sunbird Live brings its open-air night back to the water. Doors open at sunset, the first band plays at seven and the DJs carry the lagoon until late.\n\nExpect live horns, a full dance floor, food from twelve Lagos kitchens and a view of the skyline from every stage. Come early: the sunset set is the one people talk about all year.',
      'Sunbird Live ramène sa grande nuit en plein air au bord de l’eau. Ouverture des portes au coucher du soleil, premier concert à 19 h, puis les DJ font danser la lagune jusqu’au bout de la nuit.\n\nAu programme : cuivres en live, piste de danse comble, douze cuisines de Lagos et vue sur la skyline depuis chaque scène. Venez tôt : le set du coucher de soleil est celui dont tout le monde reparle.',
      'Sunbird Live bringt seine Open-Air-Nacht zurück ans Wasser. Einlass ist bei Sonnenuntergang, die erste Band spielt um sieben und die DJs tragen die Lagune bis spät in die Nacht.\n\nFreu dich auf Live-Bläser, eine volle Tanzfläche, Essen aus zwölf Küchen von Lagos und Skyline-Blick von jeder Bühne. Komm früh: Über das Sonnenuntergangs-Set spricht man das ganze Jahr.',
      'Sunbird Live devuelve su noche al aire libre a la orilla del agua. Las puertas abren al atardecer, la primera banda toca a las siete y los DJ llevan la laguna hasta tarde.\n\nMetales en directo, pista llena, comida de doce cocinas de Lagos y vistas al skyline desde cada escenario. Ven pronto: del set del atardecer se habla todo el año.',
    ),
    tags: ['afrobeats', 'live music', 'open air', 'lagos'],
    city: 'Lagos', venue: 'The Lagoon Pavilion', address: '14 Waterside Drive, Victoria Island', lat: 6.4281, lng: 3.4219, parking: true,
    starts: zoned(lagoonDay, '18:00', 'Africa/Lagos'), ends: zoned(lagoonDay + 1, '02:00', 'Africa/Lagos'),
    age: T('18+ · ID checked at the gate', '18+ · pièce d’identité vérifiée à l’entrée', '18+ · Ausweiskontrolle am Einlass', '18+ · se pide documento en la entrada'),
    tiers: [
      { key: 'early', name: T('Early Bird', 'Prévente', 'Early Bird', 'Preventa'), price: 1_200_000, capacity: 300, sold: 300,
        description: T('First release. Same entry as Regular.', 'Première mise en vente. Même accès que Standard.', 'Erstes Kontingent. Gleicher Einlass wie Standard.', 'Primera tanda. El mismo acceso que General.') },
      { key: 'regular', name: T('Regular', 'Standard', 'Standard', 'General'), price: 2_000_000, capacity: 1200, sold: 874,
        description: T('Entry to all three stages.', 'Accès aux trois scènes.', 'Zutritt zu allen drei Bühnen.', 'Acceso a los tres escenarios.'),
        perks: [T('All three stages', 'Les trois scènes', 'Alle drei Bühnen', 'Los tres escenarios'), T('Food court', 'Espace restauration', 'Food Court', 'Zona de comida')] },
      { key: 'vip', name: 'VIP', preset: 'vip', price: 5_000_000, capacity: 200, sold: 152,
        description: T('Raised deck by the main stage, private bar and fast-lane entry.', 'Terrasse surélevée près de la grande scène, bar privé et entrée prioritaire.', 'Erhöhtes Deck an der Hauptbühne, eigene Bar und Fast-Lane-Einlass.', 'Terraza elevada junto al escenario principal, barra privada y acceso rápido.'),
        perks: [T('Fast-lane entry', 'Entrée prioritaire', 'Fast-Lane-Einlass', 'Acceso rápido'), T('Private bar', 'Bar privé', 'Eigene Bar', 'Barra privada'), T('Welcome drink', 'Boisson de bienvenue', 'Begrüßungsdrink', 'Bebida de bienvenida')] },
      { key: 'table', name: T('Table for 5', 'Table pour 5', 'Tisch für 5', 'Mesa para 5'), preset: 'table', group: 5, price: 22_000_000, capacity: 30, sold: 21, max: 2,
        description: T('A reserved table on the VIP deck for five, with a bottle and a host.', 'Une table réservée pour cinq sur la terrasse VIP, avec une bouteille et un hôte.', 'Ein reservierter Tisch für fünf auf dem VIP-Deck, mit Flasche und Host.', 'Una mesa reservada para cinco en la terraza VIP, con botella y anfitrión.'),
        perks: [T('Reserved table', 'Table réservée', 'Reservierter Tisch', 'Mesa reservada'), T('One bottle included', 'Une bouteille incluse', 'Eine Flasche inklusive', 'Una botella incluida')] },
    ],
    lineup: [
      { name: 'Teni Bright', role: T('Headliner', 'Tête d’affiche', 'Headliner', 'Cabeza de cartel'), photo_key: null, photo_url: media('live-singer.jpg') },
      { name: 'The Marina Horns', role: T('Live band', 'Groupe live', 'Live-Band', 'Banda en directo'), photo_key: null, photo_url: media('waxprint-dancers.jpg') },
      { name: 'DJ Kolade', role: T('Closing set', 'Set de clôture', 'Closing-Set', 'Set de cierre'), photo_key: null, photo_url: media('dance-floor.jpg') },
    ],
    agenda: [
      { time: '18:00', title: T('Doors and sunset set', 'Ouverture et set du coucher de soleil', 'Einlass und Sonnenuntergangs-Set', 'Puertas y set del atardecer'), description: '' },
      { time: '19:00', title: 'The Marina Horns', description: '' },
      { time: '21:30', title: 'Teni Bright', description: '' },
      { time: '23:30', title: 'DJ Kolade', description: '' },
    ],
    faqs: [
      { question: T('Can I pay at the gate?', 'Peut-on payer à l’entrée ?', 'Kann ich am Einlass bezahlen?', '¿Puedo pagar en la entrada?'),
        answer: T('No. Tickets are sold on Lykpass only and usually sell out before the day.', 'Non. Les billets sont vendus uniquement sur Lykpass et partent en général avant le jour J.', 'Nein. Tickets gibt es nur auf Lykpass, meist sind sie vor dem Tag ausverkauft.', 'No. Las entradas solo se venden en Lykpass y suelen agotarse antes del día.') },
      { question: T('Is there parking?', 'Y a-t-il un parking ?', 'Gibt es Parkplätze?', '¿Hay aparcamiento?'),
        answer: T('Yes, 400 guarded spaces next to the pavilion.', 'Oui, 400 places surveillées à côté du pavillon.', 'Ja, 400 bewachte Plätze direkt am Pavillon.', 'Sí, 400 plazas vigiladas junto al pabellón.') },
    ],
  })

  const berlinDay = next(6, FRI)
  const berlin = event({
    slug: 'sunbird-sessions-berlin', country: 'DE', tz: 'Europe/Berlin', category: 'NIGHTLIFE', image: 'dance-floor.jpg', popularity: 88, publishedDaysAgo: 28,
    title: T('Sunbird Sessions: Berlin', 'Sunbird Sessions : Berlin', 'Sunbird Sessions: Berlin', 'Sunbird Sessions: Berlín'),
    summary: T('Amapiano, afro house and highlife edits by the Spree, all night long.', 'Amapiano, afro house et edits highlife au bord de la Spree, toute la nuit.', 'Amapiano, Afro House und Highlife-Edits an der Spree, die ganze Nacht.', 'Amapiano, afro house y edits de highlife junto al Spree, toda la noche.'),
    description: T(
      'The Lagos night that travels. Two rooms, four DJs and a sound system tuned for dancing, in a former turbine hall on the river.',
      'La nuit de Lagos qui voyage. Deux salles, quatre DJ et un sound system réglé pour danser, dans une ancienne halle des turbines au bord du fleuve.',
      'Die Lagos-Nacht, die auf Reisen geht. Zwei Floors, vier DJs und eine Anlage, die zum Tanzen gebaut ist, in einer alten Turbinenhalle am Fluss.',
      'La noche de Lagos que viaja. Dos salas, cuatro DJ y un equipo de sonido hecho para bailar, en una antigua nave de turbinas junto al río.',
    ),
    tags: ['amapiano', 'afro house', 'club'], city: 'Berlin', venue: 'Halle am Ufer', address: 'Uferweg 21, 10245 Berlin', lat: 52.5009, lng: 13.4534,
    starts: zoned(berlinDay, '22:00', 'Europe/Berlin'), ends: zoned(berlinDay + 1, '05:00', 'Europe/Berlin'), age: T('18+', '18+', 'Ab 18', '18+'),
    tiers: [
      { key: 'standard', name: T('Standard', 'Standard', 'Standard', 'General'), price: 2800, capacity: 400, sold: 268 },
      { key: 'supporter', name: T('Supporter', 'Soutien', 'Supporter', 'Apoyo'), price: 4500, capacity: 80, sold: 51, preset: 'vip',
        perks: [T('Skip the queue', 'Coupe-file', 'Ohne Anstehen', 'Sin cola'), T('Cloakroom included', 'Vestiaire inclus', 'Garderobe inklusive', 'Guardarropa incluido')] },
    ],
  })

  const laugh = event({
    slug: 'lagos-laugh-night', country: 'NG', tz: 'Africa/Lagos', category: 'COMEDY', image: 'party-crowd.jpg', popularity: 74, publishedDaysAgo: 35, listed: false,
    title: T('Lagos Laugh Night', 'Lagos Laugh Night', 'Lagos Laugh Night', 'Lagos Laugh Night'),
    summary: T('Five comics, one host and a room that never stays quiet.', 'Cinq humoristes, un maître de cérémonie et une salle qui ne reste jamais calme.', 'Fünf Comedians, ein Host und ein Saal, der nie still bleibt.', 'Cinco cómicos, un presentador y una sala que nunca se calla.'),
    description: T('Stand-up from the best of the Lagos circuit.', 'Le meilleur du stand-up de Lagos.', 'Stand-up vom Besten, was Lagos zu bieten hat.', 'Lo mejor del stand-up de Lagos.'),
    tags: ['comedy', 'stand-up'], city: 'Lagos', venue: 'Palm Court Theatre', address: '8 Adeyemi Close, Ikeja', parking: true,
    // On right now: the doors opened under an hour ago, which is what the guest list shot shows.
    starts: Math.floor((NOW - 50 * MIN) / (30 * MIN)) * 30 * MIN, ends: Math.floor((NOW + 4 * 60 * MIN) / (30 * MIN)) * 30 * MIN,
    tiers: [
      { key: 'general', name: T('General', 'Standard', 'Standard', 'General'), price: 1_000_000, capacity: 350, sold: 318 },
      { key: 'front', name: T('Front Row', 'Premier rang', 'Erste Reihe', 'Primera fila'), preset: 'vip', price: 2_500_000, capacity: 60, sold: 60 },
    ],
  })

  const abujaDay = next(26, SAT)
  const abuja = event({
    slug: 'abuja-food-and-palm-wine-festival', country: 'NG', tz: 'Africa/Lagos', category: 'FOOD_DRINK', image: 'festival-stage.jpg', popularity: 81, publishedDaysAgo: 19,
    title: T('Abuja Food & Palm Wine Festival', 'Festival de la cuisine et du vin de palme d’Abuja', 'Abuja Food & Palmwein Festival', 'Festival de comida y vino de palma de Abuya'),
    summary: T('Forty kitchens, fresh palm wine and live highlife in the park.', 'Quarante cuisines, du vin de palme frais et du highlife en live dans le parc.', 'Vierzig Küchen, frischer Palmwein und Live-Highlife im Park.', 'Cuarenta cocinas, vino de palma fresco y highlife en directo en el parque.'),
    description: T('A full day of eating your way across Nigeria, with cooking demos, a kids’ corner and a band at sunset.', 'Une journée entière pour goûter tout le Nigeria, avec démonstrations de cuisine, coin enfants et concert au coucher du soleil.', 'Ein ganzer Tag, an dem du dich quer durch Nigeria isst, mit Kochshows, Kinderecke und einer Band zum Sonnenuntergang.', 'Un día entero para comerte Nigeria de punta a punta, con demostraciones de cocina, rincón infantil y una banda al atardecer.'),
    tags: ['food', 'palm wine', 'family'], city: 'Abuja', venue: 'Jabi Lakeside Park', address: 'Lakeside Road, Jabi', parking: true,
    starts: zoned(abujaDay, '12:00', 'Africa/Lagos'), ends: zoned(abujaDay, '21:00', 'Africa/Lagos'),
    tiers: [
      { key: 'day', name: T('Day Pass', 'Pass journée', 'Tagespass', 'Pase de día'), price: 800_000, capacity: 1500, sold: 412 },
      { key: 'family', name: T('Family of 4', 'Famille de 4', 'Familie (4 Personen)', 'Familia de 4'), preset: 'custom', group: 4, price: 2_800_000, capacity: 150, sold: 38 },
    ],
  })

  const accraDay = next(20, SUN)
  const highlife = event({
    slug: 'highlife-sundays-accra', country: 'GH', tz: 'Africa/Accra', category: 'MUSIC', image: 'live-singer.jpg', popularity: 77, publishedDaysAgo: 14,
    title: T('Highlife Sundays', 'Highlife Sundays', 'Highlife Sundays', 'Highlife Sundays'),
    summary: T('A slow Sunday of live highlife and palm trees in Osu.', 'Un dimanche tranquille de highlife en live sous les palmiers d’Osu.', 'Ein entspannter Sonntag mit Live-Highlife unter Palmen in Osu.', 'Un domingo tranquilo de highlife en directo bajo las palmeras de Osu.'),
    description: T('A seven-piece band, a garden and the long afternoon to enjoy them.', 'Un groupe de sept musiciens, un jardin et tout l’après-midi pour en profiter.', 'Eine siebenköpfige Band, ein Garten und ein langer Nachmittag dafür.', 'Una banda de siete músicos, un jardín y toda la tarde para disfrutarlos.'),
    tags: ['highlife', 'live band', 'garden'], city: 'Accra', venue: 'The Garden at Osu', address: '5 Nima Lane, Osu',
    starts: zoned(accraDay, '15:00', 'Africa/Accra'), ends: zoned(accraDay, '21:00', 'Africa/Accra'),
    tiers: [
      { key: 'standard', name: T('Standard', 'Standard', 'Standard', 'General'), price: 12_000, capacity: 300, sold: 96 },
      { key: 'duo', name: T('Duo', 'Duo', 'Duo', 'Dúo'), preset: 'duo', group: 2, price: 20_000, capacity: 60, sold: 22 },
    ],
  })

  const nye = event({
    slug: 'new-year-rooftop-countdown', country: 'NG', tz: 'Africa/Lagos', category: 'NIGHTLIFE', image: 'organizer-orange.jpg', status: 'DRAFT', blockers: ['tiers'],
    title: T('New Year Rooftop Countdown', 'Compte à rebours du Nouvel An sur le toit', 'Silvester-Countdown auf dem Rooftop', 'Cuenta atrás de Año Nuevo en la azotea'),
    summary: T('See the year out above the city.', 'Finir l’année au-dessus de la ville.', 'Das Jahr über den Dächern verabschieden.', 'Despide el año sobre la ciudad.'),
    description: '', city: 'Lagos', venue: 'Skyline 27', address: '27 Marina Road',
    starts: zoned(next(18, THU), '21:00', 'Africa/Lagos'), ends: zoned(next(18, THU) + 1, '03:00', 'Africa/Lagos'), tiers: [],
  })

  /* Other organizers, so the catalogue reads like a catalogue. */
  const yogaDay = next(8, SUN)
  const yoga = event({
    slug: 'sunrise-yoga-on-the-roof', country: 'DE', tz: 'Europe/Berlin', category: 'WELLNESS', image: 'portrait-orange-blazer.jpg', popularity: 58, organizer: SPREE,
    title: T('Sunrise Yoga on the Roof', 'Yoga au lever du soleil sur le toit', 'Sonnenaufgangs-Yoga auf dem Dach', 'Yoga al amanecer en la azotea'),
    summary: T('Seventy-five minutes of slow flow above Kreuzberg, then coffee.', 'Soixante-quinze minutes de flow lent au-dessus de Kreuzberg, puis un café.', 'Fünfundsiebzig Minuten Slow Flow über Kreuzberg, danach Kaffee.', 'Setenta y cinco minutos de flow suave sobre Kreuzberg y después café.'),
    description: T('Bring a mat and a jumper.', 'Apportez un tapis et un pull.', 'Bring Matte und Pulli mit.', 'Trae esterilla y un jersey.'),
    tags: ['yoga', 'rooftop'], city: 'Berlin', venue: 'Dachgarten Ost', address: 'Lindenhof 3, 10999 Berlin',
    starts: zoned(yogaDay, '07:30', 'Europe/Berlin'), ends: zoned(yogaDay, '09:00', 'Europe/Berlin'),
    tiers: [{ key: 'mat', name: T('One mat', 'Un tapis', 'Eine Matte', 'Una esterilla'), price: 1800, capacity: 40, sold: 29 }],
  })
  const summitDay = next(16, THU)
  const summit = event({
    slug: 'build-in-africa-product-summit', country: 'NG', tz: 'Africa/Lagos', category: 'TECH', format: 'ONLINE', image: 'organizer-orange.jpg', popularity: 69, organizer: BAOBAB,
    title: T('Build in Africa: Product Summit', 'Build in Africa : le sommet produit', 'Build in Africa: Product Summit', 'Build in Africa: cumbre de producto'),
    summary: T('Twelve product leaders on shipping for the next hundred million users. Live online.', 'Douze responsables produit racontent comment livrer pour les cent prochains millions d’utilisateurs. En direct, en ligne.', 'Zwölf Product Leads darüber, wie man für die nächsten hundert Millionen Nutzer baut. Live und online.', 'Doce líderes de producto sobre cómo lanzar para los próximos cien millones de usuarios. En directo, online.'),
    description: T('One day, one track, no fluff.', 'Une journée, un seul programme, sans blabla.', 'Ein Tag, ein Track, kein Geschwafel.', 'Un día, un solo programa, sin relleno.'),
    tags: ['product', 'startups', 'online'], stream: { source: 'lykluk', join_opens_minutes_before: 15, replay_days: 7 },
    starts: zoned(summitDay, '10:00', 'Africa/Lagos'), ends: zoned(summitDay, '17:00', 'Africa/Lagos'),
    tiers: [
      { key: 'live', name: T('Live pass', 'Pass direct', 'Live-Pass', 'Pase en directo'), price: 500_000, capacity: 2000, sold: 1184 },
      { key: 'replay', name: T('Live + replay', 'Direct + replay', 'Live + Replay', 'Directo + repetición'), price: 900_000, capacity: 500, sold: 203 },
    ],
  })
  const designDay = next(30, FRI)
  const design = event({
    slug: 'accra-design-week-opening-night', country: 'GH', tz: 'Africa/Accra', category: 'ARTS_CULTURE', image: 'waxprint-dancers.jpg', popularity: 72, organizer: KORA,
    title: T('Accra Design Week: Opening Night', 'Accra Design Week : soirée d’ouverture', 'Accra Design Week: Eröffnungsabend', 'Accra Design Week: noche inaugural'),
    summary: T('Textiles, furniture and a runway show to open the week.', 'Textiles, mobilier et défilé pour ouvrir la semaine.', 'Textilien, Möbel und eine Runway-Show zum Auftakt der Woche.', 'Tejidos, mobiliario y un desfile para abrir la semana.'),
    description: T('Forty studios from across West Africa under one roof.', 'Quarante studios de toute l’Afrique de l’Ouest sous un même toit.', 'Vierzig Studios aus ganz Westafrika unter einem Dach.', 'Cuarenta estudios de toda África Occidental bajo un mismo techo.'),
    tags: ['design', 'fashion', 'exhibition'], city: 'Accra', venue: 'Kora House Gallery', address: '11 Ridge Crescent',
    starts: zoned(designDay, '18:30', 'Africa/Accra'), ends: zoned(designDay, '23:00', 'Africa/Accra'),
    tiers: [
      { key: 'entry', name: T('Entry', 'Entrée', 'Eintritt', 'Entrada'), price: 8000, capacity: 500, sold: 147 },
      { key: 'patron', name: T('Patron', 'Mécène', 'Förderticket', 'Mecenas'), preset: 'vip', price: 30_000, capacity: 60, sold: 18 },
    ],
  })
  const runDay = next(4, FRI)
  const run = event({
    slug: 'yaba-open-mic-night', country: 'NG', tz: 'Africa/Lagos', category: 'COMEDY', image: 'party-crowd.jpg', popularity: 63, organizer: BAOBAB,
    title: T('Yaba Open Mic Night', 'Scène ouverte de Yaba', 'Open-Mic-Abend in Yaba', 'Noche de micro abierto en Yaba'),
    summary: T('Five minutes each for comics, poets and singers. Free entry, come early.', 'Cinq minutes chacun pour humoristes, poètes et chanteurs. Entrée libre, venez tôt.', 'Je fünf Minuten für Comedians, Poet:innen und Sänger:innen. Eintritt frei, früh kommen lohnt sich.', 'Cinco minutos para cada cómico, poeta y cantante. Entrada libre, ven pronto.'),
    description: T('Sign up at the door to perform.', 'Inscrivez-vous à l’entrée pour monter sur scène.', 'Wer auftreten möchte, trägt sich am Einlass ein.', 'Apúntate en la puerta para actuar.'),
    tags: ['open mic', 'free'], city: 'Lagos', venue: 'The Brick Room', address: '9 Herbert Lane, Yaba',
    starts: zoned(runDay, '19:30', 'Africa/Lagos'), ends: zoned(runDay, '22:30', 'Africa/Lagos'),
    tiers: [{ key: 'entry', name: T('Free entry', 'Entrée libre', 'Freier Eintritt', 'Entrada libre'), price: 0, capacity: 180, sold: 121 }],
  })

  /** A finished Sunbird night, so "past" isn't empty and the payouts have something behind them. */
  const past = event({
    slug: 'sunbird-live-harmattan-opening', country: 'NG', tz: 'Africa/Lagos', category: 'MUSIC', image: 'waxprint-dancers.jpg', publishedDaysAgo: 80, listed: false,
    title: T('Harmattan Opening Party', 'Soirée d’ouverture de l’harmattan', 'Harmattan Opening Party', 'Fiesta de apertura del harmatán'),
    summary: '', description: '', city: 'Lagos', venue: 'The Lagoon Pavilion', address: '14 Waterside Drive, Victoria Island',
    starts: zoned(-23, '19:00', 'Africa/Lagos'), ends: zoned(-22, '01:00', 'Africa/Lagos'),
    tiers: [{ key: 'regular', name: T('Regular', 'Standard', 'Standard', 'General'), price: 1_500_000, capacity: 900, sold: 846 }, { key: 'vip', name: 'VIP', preset: 'vip', price: 4_000_000, capacity: 120, sold: 120 }],
  })
  const pastBerlin = event({
    slug: 'sunbird-sessions-berlin-autumn', country: 'DE', tz: 'Europe/Berlin', category: 'NIGHTLIFE', image: 'dance-floor.jpg', publishedDaysAgo: 75, listed: false,
    title: T('Sunbird Sessions: Berlin (Autumn)', 'Sunbird Sessions : Berlin (automne)', 'Sunbird Sessions: Berlin (Herbst)', 'Sunbird Sessions: Berlín (otoño)'),
    summary: '', description: '', city: 'Berlin', venue: 'Halle am Ufer', address: 'Uferweg 21, 10245 Berlin',
    starts: zoned(-36, '22:00', 'Europe/Berlin'), ends: zoned(-35, '05:00', 'Europe/Berlin'),
    tiers: [{ key: 'standard', name: T('Standard', 'Standard', 'Standard', 'General'), price: 2600, capacity: 400, sold: 388 }],
  })

  const all = [run, laugh, berlin, yoga, lagoon, summit, highlife, abuja, design, past, pastBerlin]
  const bySlug = Object.fromEntries(all.map((e) => [e.slug, e]))
  const catalogue = all.filter((e) => e._listed).sort((a, b) => a.starts_at.localeCompare(b.starts_at))
  const mine = all.filter((e) => e._mine)
  const gross = (e) => e.tiers.reduce((s, t) => s + t.sold * t.price, 0)

  /* ── the buyer's booking (2 × Regular for Afrobeats on the Lagoon) ─────────────────────── */
  const regular = lagoon.tiers[1]
  const orderEvent = (e) => ({
    id: e.id, slug: e.slug, title: e.title, status: e.status, format: e.format, starts_at: e.starts_at, ends_at: e.ends_at, timezone: e.timezone, cancelled_at: null,
    venue: e.venue, city: e.city, address: e.address, country: e.country, image_url: e.image_url, organizer_id: e.organizer.id, organizer_name: e.organizer.name,
    refund_policy: e.refund_policy, age_guidance: e.age_guidance,
  })
  const line = (t, quantity) => ({ tier_id: t.id, name: t.name, group_size: t.group_size, quantity, unit_price: t.price, unit_fee: t.fee, discount: 0, fee: t.fee * quantity, amount: (t.price + t.fee) * quantity })
  const quoteFor = (e, items, coupon) => {
    const lines = items.map((i) => line(e.tiers.find((t) => t.id === i.tier_id) ?? e.tiers[0], i.quantity))
    const subtotal = lines.reduce((s, l) => s + l.unit_price * l.quantity, 0)
    const fees = lines.reduce((s, l) => s + l.fee, 0)
    const tax = country(e.country).tax_percent
    return {
      event_id: e.id, currency: e.currency, lines, quantity: lines.reduce((s, l) => s + l.quantity, 0), admits: lines.reduce((s, l) => s + l.quantity * l.group_size, 0),
      subtotal, fee: fees, fee_tax: taxInside(fees, tax), tax_percent: tax, total: subtotal + fees, coupon: coupon ? { code: coupon, applied: false, deal: null, reason: 'NOT_FOUND', message: T('This code isn’t valid.', 'Ce code n’est pas valable.', 'Dieser Code ist nicht gültig.', 'Este código no es válido.'), ends_at: null } : null,
      discount: 0, payment_required: subtotal > 0, payments_available: true, hold_minutes: 30,
    }
  }
  const ORDER_ID = uuid('order:buyer:lagoon')
  const q = quoteFor(lagoon, [{ tier_id: regular.id, quantity: 2 }])
  const order = {
    id: ORDER_ID, reference: '7Q4MX2', status: 'PAID', event: orderEvent(lagoon), lines: q.lines, currency: q.currency, quantity: 2, admits: 2,
    subtotal: q.subtotal, fee: q.fee, fee_tax: q.fee_tax, tax_percent: q.tax_percent, total: q.total, buyer_name: BUYER.full_name, buyer_email: BUYER.email,
    coupon_code: null, discount: 0, payment: null, receipt_number: `LP-${new Date(NOW).getUTCFullYear()}-004182`,
    tickets: [
      { id: uuid('ticket:buyer:1'), number: 1, tier_name: regular.name, admits: 1, holder_name: 'Tobi Adewale', status: 'VALID', code: ticketCode('buyer:1'), checked_in_at: null },
      { id: uuid('ticket:buyer:2'), number: 2, tier_name: regular.name, admits: 1, holder_name: 'Simi Adewale', status: 'VALID', code: ticketCode('buyer:2'), checked_in_at: null },
    ],
    refund_reason: null, created_at: ago(3, 95), paid_at: ago(3, 93), refunded_at: null, refund_requested_at: null,
  }
  /** A second booking, so "My tickets" has more than one. */
  const hq = quoteFor(highlife, [{ tier_id: highlife.tiers[1].id, quantity: 1 }])
  const order2 = {
    ...order, id: uuid('order:buyer:highlife'), reference: 'K8WTR4', event: orderEvent(highlife), lines: hq.lines, currency: hq.currency, quantity: 1, admits: 2,
    subtotal: hq.subtotal, fee: hq.fee, fee_tax: hq.fee_tax, tax_percent: hq.tax_percent, total: hq.total, receipt_number: `LP-${new Date(NOW).getUTCFullYear()}-004377`,
    tickets: [{ id: uuid('ticket:buyer:3'), number: 1, tier_name: highlife.tiers[1].name, admits: 2, holder_name: 'Tobi Adewale', status: 'VALID', code: ticketCode('buyer:3'), checked_in_at: null }],
    created_at: ago(1, 310), paid_at: ago(1, 308),
  }
  const orders = [order, order2]

  /* ── the door: tonight's guest list (Lagos Laugh Night) ────────────────────────────────── */
  const guests = [
    ['Chidinma Eze', 'chidinma.eze@example.com', 1, 38], ['Babatunde Lawal', 'b.lawal@example.org', 0, 36], ['Ngozi Anyanwu', 'ngozi.anyanwu@example.com', 1, 33],
    ['Emeka Nwosu', 'emeka.nwosu@example.net', 0, 31], ['Folasade Akinola', 'folasade.a@example.com', 0, null], ['Yusuf Danjuma', 'yusuf.danjuma@example.org', 0, 27],
    ['Ifeoma Chukwu', 'ifeoma.chukwu@example.com', 1, 24], ['Segun Oladipo', 'segun.oladipo@example.net', 0, null], ['Halima Bello', 'halima.bello@example.com', 0, 19],
    ['Kofi Mensah', 'kofi.mensah@example.org', 0, 14], ['Lena Hartmann', 'lena.hartmann@example.com', 1, null], ['Daniel Etim', 'daniel.etim@example.net', 0, 9],
    ['Zainab Musa', 'zainab.musa@example.com', 0, 6], ['Uche Obi', 'uche.obi@example.org', 0, null],
  ]
  const attendees = guests.map(([name, email, front, mins], i) => ({
    ticket_id: uuid(`att:${i}`), order_id: uuid(`att-order:${i}`), reference: bookingId(`att:${i}`), number: 1, holder_name: name, buyer_name: name, buyer_email: email,
    tier_name: laugh.tiers[front].name, admits: 1, status: 'VALID', checked_in_at: mins == null ? null : iso(NOW - mins * MIN), created_at: ago(4 + (i % 9), i * 37),
  }))
  const salesOf = (e, checked = 0) => ({
    event_id: e.id, currency: e.currency, tickets: e.tickets_sold, admits: e.tiers.reduce((s, t) => s + t.sold * t.group_size, 0), checked_in: checked, checked_in_admits: checked,
    orders: Math.round(e.tickets_sold / 1.7), revenue: gross(e), refunded: 0,
    tiers: e.tiers.map((t, i) => ({ tier_id: t.id, name: t.name, capacity: t.capacity, sold: t.sold, held: i === 0 && t.remaining > 4 ? 3 : 0, checked_in: checked ? Math.round(checked * (t.sold / Math.max(1, e.tickets_sold))) : 0 })),
  })
  const sales = Object.fromEntries(mine.map((e) => [e.id, salesOf(e, e === laugh ? 187 : 0)]))
  const eventOrders = guests.slice(0, 10).map(([name, email, front], i) => {
    const t = laugh.tiers[front]
    const n = 1 + (i % 3 === 0 ? 1 : 0)
    return {
      id: uuid(`att-order:${i}`), reference: bookingId(`att:${i}`), status: 'PAID', buyer_name: name, buyer_email: email, currency: laugh.currency, quantity: n, admits: n,
      subtotal: t.price * n, fee: t.fee * n, total: (t.price + t.fee) * n, lines: [line(t, n)], coupon_code: null, discount: 0, refund_reason: null,
      created_at: ago(4 + (i % 9), i * 37), paid_at: ago(4 + (i % 9), i * 37 - 2), refunded_at: null,
    }
  })

  /* ── the dashboard's totals ────────────────────────────────────────────────────────────── */
  const visible = mine.filter((e) => e.status !== 'DRAFT')
  const byCurrency = ['NGN', 'EUR', 'GHS'].map((currency) => {
    const es = visible.filter((e) => e.currency === currency)
    return {
      currency, tickets: es.reduce((s, e) => s + e.tickets_sold, 0), gross: es.reduce((s, e) => s + gross(e), 0), events: es.length, sellers: es.filter((e) => e.tickets_sold).length,
      top_events: [...es].sort((a, b) => gross(b) - gross(a)).slice(0, 3).map((e) => ({ id: e.id, slug: e.slug, title: e.title, sold: e.tickets_sold, gross: gross(e) })),
    }
  })
  const stock = (e, t) => ({ event_id: e.id, slug: e.slug, title: e.title, tier_id: t.id, tier: t.name, sold: t.sold, remaining: t.remaining })
  const upcomingMine = visible.filter((e) => Date.parse(e.ends_at) > NOW)
  const counts = { all: mine.length, drafts: mine.filter((e) => e.status === 'DRAFT').length, upcoming: upcomingMine.length, past: visible.length - upcomingMine.length, cancelled: 0 }
  const summary = {
    counts, tickets_sold: visible.reduce((s, e) => s + e.tickets_sold, 0), group_tickets: visible.reduce((s, e) => s + e.tiers.filter((t) => t.group_size > 1).reduce((x, t) => x + t.sold, 0), 0),
    sellers: visible.filter((e) => e.tickets_sold).length,
    best_sellers: [...visible].sort((a, b) => b.tickets_sold - a.tickets_sold).slice(0, 5).map((e) => ({ id: e.id, slug: e.slug, title: e.title, sold: e.tickets_sold })),
    best_tier: stock(lagoon, lagoon.tiers[1]), low_stock: [stock(lagoon, lagoon.tiers[3]), stock(laugh, laugh.tiers[0])], sold_out: [stock(lagoon, lagoon.tiers[0]), stock(laugh, laugh.tiers[1])],
    next_online: null, sales: byCurrency,
  }

  /* ── coupons ───────────────────────────────────────────────────────────────────────────── */
  const couponEvent = (e) => ({ id: e.id, slug: e.slug, title: e.title, currency: e.currency, timezone: e.timezone })
  const coupon = (o) => ({
    id: uuid(`coupon:${o.code}`), note: '', percent_off: null, max_discount: null, amount_off: null, amount_per: null, buy_quantity: null, get_quantity: null, currency: null,
    event: null, tiers: [], min_tickets: 1, min_amount: null, starts_at: null, ends_at: null, max_uses: null, max_per_buyer: null, uses: 0, active: true, locked: (o.uses ?? 0) > 0, totals: [], created_at: ago(20), ...o,
  })
  const coupons = [
    coupon({ code: 'LAGOON20', kind: 'PERCENT', percent_off: 20, state: 'LIVE', deal: T('20% off', '20 % de réduction', '20 % Rabatt', '20 % de descuento'),
      note: T('Instagram launch week', 'Semaine de lancement Instagram', 'Instagram-Launchwoche', 'Semana de lanzamiento en Instagram'),
      event: couponEvent(lagoon), ends_at: iso(Date.parse(lagoon.starts_at) - 5 * DAY), max_uses: 300, max_per_buyer: 1, uses: 142,
      totals: [{ currency: 'NGN', orders: 142, tickets: 261, discount: 104_400_000, sales: 417_600_000 }], created_at: ago(38) }),
    coupon({ code: 'SUNBIRD5K', kind: 'AMOUNT', amount_off: 500_000, amount_per: 'ORDER', currency: 'NGN', state: 'LIVE', deal: T('₦5,000 off each order', '5 000 ₦ de réduction par commande', '5.000 ₦ Rabatt pro Bestellung', '5.000 ₦ de descuento por pedido'),
      note: T('Newsletter subscribers', 'Abonnés à la newsletter', 'Newsletter-Abonnent:innen', 'Suscriptores del boletín'), min_amount: 3_000_000, uses: 61,
      totals: [{ currency: 'NGN', orders: 61, tickets: 148, discount: 30_500_000, sales: 265_500_000 }], created_at: ago(26) }),
    coupon({ code: 'BERLIN4FOR3', kind: 'FREE_TICKETS', buy_quantity: 3, get_quantity: 1, state: 'SCHEDULED', deal: T('Buy 3, get 1 free', '3 achetés, 1 offert', '3 kaufen, 1 gratis', 'Compra 3 y llévate 1 gratis'),
      note: T('Group offer for the last week', 'Offre de groupe pour la dernière semaine', 'Gruppenangebot für die letzte Woche', 'Oferta de grupo para la última semana'),
      event: couponEvent(berlin), tiers: [{ id: berlin.tiers[0].id, name: berlin.tiers[0].name }], starts_at: iso(NOW + 2 * DAY), ends_at: berlin.starts_at, min_tickets: 4, created_at: ago(2) }),
    coupon({ code: 'FIRST50', kind: 'PERCENT', percent_off: 50, max_discount: 1_000_000, currency: 'NGN', state: 'USED_UP', deal: T('50% off, up to ₦10,000', '50 % de réduction, jusqu’à 10 000 ₦', '50 % Rabatt, bis zu 10.000 ₦', '50 % de descuento, hasta 10.000 ₦'),
      note: T('First 50 buyers', 'Les 50 premiers acheteurs', 'Die ersten 50 Käufer:innen', 'Los primeros 50 compradores'), event: couponEvent(laugh), max_uses: 50, max_per_buyer: 1, uses: 50,
      totals: [{ currency: 'NGN', orders: 50, tickets: 74, discount: 37_000_000, sales: 37_000_000 }], created_at: ago(34) }),
  ]

  /* ── payouts ───────────────────────────────────────────────────────────────────────────── */
  const terms = { version: '2026-10-01', accepted: true, accepted_at: ago(300), platform_terms_url: '#', provider_agreement_url: null, provider_privacy_url: null }
  const setup = (o) => ({
    home: false, available: true, status: 'ACTIVE', can_receive_payouts: true, collects_bank_details: false, payout_methods: [], bank_account: null,
    establishment_confirmation_required: false, status_reason: null, requirements_deadline: null, terms, synced_at: ago(0, 42), ...o,
  })
  const payoutAccounts = [
    setup({ country: 'NG', home: true, provider: 'PAYSTACK', collects_bank_details: true, payout_methods: ['BANK'], bank_account: { method: 'BANK', bank_name: 'Lagoon Trust Bank', last4: '4821' } }),
    setup({ country: 'DE', provider: 'STRIPE' }),
    setup({ country: 'GH', provider: 'PAYSTACK', collects_bank_details: true, payout_methods: ['BANK', 'MOBILE_MONEY'], bank_account: { method: 'MOBILE_MONEY', bank_name: 'Volta Mobile Money', last4: '7306' } }),
  ]
  const earning = (e) => ({ event_id: e.id, title: e.title, ends_at: e.ends_at, release_at: iso(Date.parse(e.ends_at) + 7 * DAY), cancelled: false, amount: gross(e), orders: Math.round(e.tickets_sold / 1.7) })
  const balance = (code, o) => {
    const up = upcomingMine.filter((e) => e.country === code)
    return {
      country: code, currency: country(code).currency, available: 0, upcoming: up.reduce((s, e) => s + gross(e), 0), on_hold: 0, in_transit: 0, paid_out: 0,
      next_release_at: up.length ? iso(Math.min(...up.map((e) => Date.parse(e.ends_at))) + 7 * DAY) : null, account_status: 'ACTIVE', upcoming_events: up.map(earning), ...o,
    }
  }
  const payoutsOverview = {
    hold_days: 7, minimum: { NGN: 100_000, EUR: 500, GHS: 2000 },
    balances: [
      balance('NG', { available: 184_500_000, in_transit: 1_269_000_000, paid_out: 6_482_000_000 }),
      balance('DE', { available: 231_000, paid_out: 1_008_800 }),
      balance('GH', { paid_out: 2_164_000 }),
    ],
  }
  const payout = (o) => ({ id: uuid(`payout:${o.n}`), status: 'PAID', failed_at: null, created_at: ago(o.days, 20), sent_at: ago(o.days, 15), paid_at: o.status && o.status !== 'PAID' ? null : ago(o.days - 0.6), ...o, n: undefined, days: undefined })
  const ngBank = { provider: 'PAYSTACK', bank_name: 'Lagoon Trust Bank', bank_account_last4: '4821' }
  const stripe = { provider: 'STRIPE', bank_name: null, bank_account_last4: null }
  const ghWallet = { provider: 'PAYSTACK', bank_name: 'Volta Mobile Money', bank_account_last4: '7306' }
  const payouts = [
    payout({ n: 1, days: 0.4, country: 'NG', currency: 'NGN', amount: 1_269_000_000, status: 'PROCESSING', destination: ngBank }),
    payout({ n: 2, days: 15, country: 'NG', currency: 'NGN', amount: 480_000_000, destination: ngBank }),
    payout({ n: 3, days: 27, country: 'DE', currency: 'EUR', amount: 1_008_800, destination: stripe }),
    payout({ n: 7, days: 36, country: 'GH', currency: 'GHS', amount: 2_164_000, destination: ghWallet }),
    payout({ n: 4, days: 44, country: 'NG', currency: 'NGN', amount: 2_317_500_000, destination: ngBank }),
    payout({ n: 5, days: 61, country: 'NG', currency: 'NGN', amount: 1_840_000_000, destination: ngBank }),
    payout({ n: 6, days: 83, country: 'NG', currency: 'NGN', amount: 1_844_500_000, destination: ngBank }),
  ]
  const payoutLines = [{ event_id: past.id, title: past.title, sales: 1_269_000_000, refunds: 0, returned: 0, amount: 1_269_000_000 }]
  const banks = [{ code: '058', name: 'Guaranty Trust Bank' }, { code: '044', name: 'Access Bank' }, { code: '057', name: 'Zenith Bank' }, { code: '011', name: 'First Bank of Nigeria' }, { code: '033', name: 'United Bank for Africa' }]
  const verification = {
    kind: 'BUSINESS', status: 'APPROVED', verified: true, available: true, can_start: false, waiting_for: null, account_owner_name: OWNER.full_name, restart_reason: null,
    verified_name: profile.legal_name, verified_at: ago(402), phone: profile.phone, decline_reason: null,
    consent: { version: '2026-09-01', provider: 'Didit', provider_privacy_url: '#', provider_terms_url: '#' },
  }

  /* ── marketing ─────────────────────────────────────────────────────────────────────────── */
  const sender = { from_name: 'Sunbird Live', from_email: 'news@mail.lykpass.com', legal_name: profile.legal_name, reply_to: 'hello@sunbirdlive.example', postal_address: '14 Waterside Drive, Victoria Island, Lagos, Nigeria', complete: true }
  const marketing = {
    subscribers: { subscribed: 3482, opted_out: 96, pending: 41, new_30_days: 412, opted_out_30_days: 12 },
    reasons: [{ reason: 'TOO_MANY', count: 38 }, { reason: 'MOVED_AWAY', count: 27 }, { reason: 'NOT_RELEVANT', count: 19 }, { reason: 'OTHER', count: 12 }],
    sending: { per_day: 2000, left_today: 1450, waiting: 0, resets_at: iso(NOW + 9 * 60 * MIN) }, sender, campaigns_limit: 3, campaigns_left: 1, next_campaign_at: null,
  }
  const campaignEvent = (e) => ({ id: e.id, slug: e.slug, title: e.title, image_url: e.image_url })
  const campaign = (o) => ({
    id: uuid(`campaign:${o.n}`), status: 'SENT', stop_reason: null, audience: 'ALL', category: '', exclude_ticket_holders: true, locale: 'en', waiting: 0, skipped: 0, failed: 0, complaints: 0, opt_outs: 0,
    created_at: ago(o.days, 30), finished_at: ago(o.days, 4), ...o, n: undefined, days: undefined,
  })
  const campaigns = [
    campaign({ n: 1, days: 2, event: campaignEvent(lagoon), recipients: 3105, sent: 3098, skipped: 7, opt_outs: 4,
      subject: T('The lagoon is almost full: last Regular tickets', 'La lagune est presque complète : derniers billets Standard', 'Die Lagune ist fast voll: letzte Standard-Tickets', 'La laguna está casi llena: últimas entradas General'),
      body: T('Two weeks to go and fewer than 350 Regular tickets left. Doors open at sunset.', 'Plus que deux semaines et moins de 350 billets Standard. Ouverture des portes au coucher du soleil.', 'Noch zwei Wochen und weniger als 350 Standard-Tickets. Einlass bei Sonnenuntergang.', 'Faltan dos semanas y quedan menos de 350 entradas General. Puertas al atardecer.') }),
    campaign({ n: 2, days: 6, event: campaignEvent(berlin), audience: 'PAST_BUYERS', recipients: 742, sent: 740, skipped: 2, opt_outs: 1,
      subject: T('Berlin, we’re back by the Spree', 'Berlin, nous revoilà au bord de la Spree', 'Berlin, wir sind zurück an der Spree', 'Berlín, volvemos junto al Spree'),
      body: T('Sunbird Sessions returns to Halle am Ufer. You danced with us in autumn: your tickets are waiting.', 'Sunbird Sessions revient à la Halle am Ufer. Vous avez dansé avec nous cet automne : vos billets vous attendent.', 'Sunbird Sessions kommt zurück in die Halle am Ufer. Du hast im Herbst mit uns getanzt: Deine Tickets warten.', 'Sunbird Sessions vuelve a Halle am Ufer. Bailaste con nosotros en otoño: tus entradas te esperan.') }),
    campaign({ n: 3, days: 11, event: campaignEvent(abuja), recipients: 2960, sent: 2951, skipped: 9, opt_outs: 6,
      subject: T('Abuja, bring your appetite', 'Abuja, venez avec votre appétit', 'Abuja, bring Hunger mit', 'Abuya, ven con hambre'),
      body: T('Forty kitchens and fresh palm wine by the lake. Family tickets are open.', 'Quarante cuisines et du vin de palme frais au bord du lac. Les billets famille sont ouverts.', 'Vierzig Küchen und frischer Palmwein am See. Familientickets sind jetzt erhältlich.', 'Cuarenta cocinas y vino de palma fresco junto al lago. Ya hay entradas familiares.') }),
  ]
  const subs = [
    ['Chidinma Eze', 'chidinma.eze@example.com', 'CHECKOUT', 2], ['Kofi Mensah', 'kofi.mensah@example.org', 'ORGANIZER_PAGE', 3], ['Lena Hartmann', 'lena.hartmann@example.com', 'CHECKOUT', 4],
    ['Halima Bello', 'halima.bello@example.com', 'ACCOUNT', 6], ['Emeka Nwosu', 'emeka.nwosu@example.net', 'CHECKOUT', 7], ['Ifeoma Chukwu', 'ifeoma.chukwu@example.com', 'CHECKOUT', 9],
    ['Jonas Keller', 'jonas.keller@example.org', 'ORGANIZER_PAGE', 11], ['Zainab Musa', 'zainab.musa@example.com', 'CHECKOUT', 12], ['Daniel Etim', 'daniel.etim@example.net', 'ACCOUNT', 15], ['Uche Obi', 'uche.obi@example.org', 'CHECKOUT', 18],
  ]
  const subscribers = subs.map(([name, email, source, days], i) => ({ id: uuid(`sub:${i}`), email, name, status: 'SUBSCRIBED', since: ago(days, i * 51), source, unsubscribe_source: null, unsubscribe_reason: null }))
  const audiences = [{ audience: 'ALL', total: 3482, without_ticket_holders: 2731 }, { audience: 'PAST_BUYERS', total: 1904, without_ticket_holders: 1153 }, { audience: 'CATEGORY', total: 2210, without_ticket_holders: 1487 }]

  /* ── team ──────────────────────────────────────────────────────────────────────────────── */
  const member = (o) => ({ id: uuid(`member:${o.email}`), status: 'ACTIVE', is_account_owner: false, is_you: false, avatar: null, invited_at: null, invite_expires_at: null, joined_at: null, ...o })
  const team = {
    max_members: 10,
    members: [
      member({ name: OWNER.full_name, email: OWNER.email, role: 'OWNER', is_account_owner: true, is_you: true, avatar: OWNER.avatar, joined_at: ago(410) }),
      member({ name: 'Dapo Akindele', email: 'dapo@sunbirdlive.example', role: 'MANAGER', avatar: 'm4', invited_at: ago(302), joined_at: ago(301) }),
      member({ name: 'Blessing Udo', email: 'blessing@sunbirdlive.example', role: 'DOOR', avatar: 'f1', invited_at: ago(120), joined_at: ago(119) }),
      member({ name: 'Musa Ibrahim', email: 'musa.ibrahim@example.com', role: 'DOOR', avatar: 'm1', invited_at: ago(47), joined_at: ago(46) }),
      member({ name: 'Jonas Keller', email: 'jonas.keller@example.org', role: 'MANAGER', status: 'INVITED', invited_at: ago(1, 200), invite_expires_at: iso(NOW + 6 * DAY) }),
    ],
  }

  /* ── notifications ─────────────────────────────────────────────────────────────────────── */
  const note = (o) => ({ id: uuid(`note:${o.n}`), data: {}, is_read: false, read_at: null, organizer_id: ORG_ID, ...o, n: undefined, created_at: ago(0, o.mins), mins: undefined })
  const ownerNotifications = [
    note({ n: 1, mins: 12, type: 'orders.sold', category: 'orders',
      title: T('3 tickets sold', '3 billets vendus', '3 Tickets verkauft', '3 entradas vendidas'),
      body: T('Chidinma Eze bought 3 × Regular for Afrobeats on the Lagoon.', 'Chidinma Eze a acheté 3 × Standard pour Afrobeats sur la lagune.', 'Chidinma Eze hat 3 × Standard für Afrobeats an der Lagune gekauft.', 'Chidinma Eze compró 3 × General para Afrobeats en la laguna.') }),
    note({ n: 2, mins: 95, type: 'payouts.sent', category: 'payouts',
      title: T('Payout on its way', 'Versement en route', 'Auszahlung unterwegs', 'Pago en camino'),
      body: T('₦12,690,000.00 is on its way to Lagoon Trust Bank ••4821.', '12 690 000,00 ₦ sont en route vers Lagoon Trust Bank ••4821.', '12.690.000,00 ₦ sind unterwegs zu Lagoon Trust Bank ••4821.', '12.690.000,00 ₦ van de camino a Lagoon Trust Bank ••4821.') }),
    note({ n: 3, mins: 260, type: 'marketing.campaign_sent', category: 'marketing', is_read: true,
      title: T('Your email went out', 'Votre e-mail est parti', 'Deine E-Mail ist raus', 'Tu correo ha salido'),
      body: T('3,098 people received “The lagoon is almost full”.', '3 098 personnes ont reçu « La lagune est presque complète ».', '3.098 Personen haben „Die Lagune ist fast voll“ erhalten.', '3.098 personas recibieron «La laguna está casi llena».') }),
    note({ n: 4, mins: 1500, type: 'team.invitation_accepted', category: 'team', is_read: true,
      title: T('Musa Ibrahim joined the team', 'Musa Ibrahim a rejoint l’équipe', 'Musa Ibrahim ist dem Team beigetreten', 'Musa Ibrahim se unió al equipo'),
      body: T('They can now check people in at the door.', 'Il peut désormais valider les entrées.', 'Er kann jetzt am Einlass einchecken.', 'Ya puede registrar entradas en la puerta.') }),
  ]
  const buyerNotifications = [
    note({ n: 11, mins: 4400, organizer_id: null, type: 'orders.confirmed', category: 'orders', is_read: true,
      title: T('Your tickets are ready', 'Vos billets sont prêts', 'Deine Tickets sind da', 'Tus entradas están listas'),
      body: T('2 tickets for Afrobeats on the Lagoon. Booking ID 7Q4MX2.', '2 billets pour Afrobeats sur la lagune. Numéro de réservation 7Q4MX2.', '2 Tickets für Afrobeats an der Lagune. Buchungsnummer 7Q4MX2.', '2 entradas para Afrobeats en la laguna. ID de reserva 7Q4MX2.') }),
  ]

  const cities = [{ city: 'Lagos', country: 'NG', events: 14 }, { city: 'Abuja', country: 'NG', events: 6 }, { city: 'Accra', country: 'GH', events: 5 }, { city: 'Berlin', country: 'DE', events: 4 }]
  const publicOrganizers = Object.fromEntries([SUNBIRD, KORA, BAOBAB, SPREE].map((o) => [o.id, { id: o.id, name: o.name, verified: o.verified, logo_url: o.logo_url, country: o === SPREE ? 'DE' : o === KORA ? 'GH' : 'NG', website: null, events: o.events, since: ago(400) }]))

  return {
    profile, workspace, all, bySlug, catalogue, mine, counts, summary, sales, attendees, eventOrders, orders, quoteFor, coupons, payoutAccounts, payoutsOverview, payouts, payoutLines, banks,
    verification, marketing, campaigns, subscribers, audiences, sender, team, ownerNotifications, buyerNotifications, cities, publicOrganizers,
    ids: { org: ORG_ID, order: ORDER_ID, hero: lagoon.slug, heroId: lagoon.id, heroTier: regular.id, door: laugh.slug, doorId: laugh.id },
  }
}
