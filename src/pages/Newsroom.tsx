import { asset as A } from '../lib/asset'
import Container from '../components/Container'
import Button from '../components/Button'
import { usePageTitle } from '../lib/usePageTitle'
import { CONTACT_MAILTO } from '../lib/contact'
import { NEXT_EVENT_UNTIL, isUpcoming } from '../lib/nextEvent'

// Events render as compact cards in a grid so several fit side by side.
// The visual is the organiser's logo on white (team feedback), not a photo.
// Events appear on the page only once they are confirmed.
// 12 Nov 2026: the Trading & Derivatives department supplied its first event with
// its own infographic (`poster`: shown whole, never cropped, a click opens the full
// file). Names stay out of the title and text at the department's request; the
// infographic carries them. Members only, so no Contact button (`contact: false`).
// 22 Nov 2026: the Aalto University visit (14 to 18 Apr 2027) is organised by FS Economy & Politics and the
// FS Student Hedge Fund and open to every member of the initiative, so the card never
// says it is for one department, and it carries no travel details. Poster made in the house
// style. `link` adds a button to an external page.
// 30 Nov 2026: past events stay on the page. From `until`
// on, a card moves from Upcoming to Past events (newest first) instead of leaving the page. Past cards
// drop their buttons and use `pastTitle` and `pastDetails` where the upcoming wording no longer fits.
// `linkUntil`: the link button disappears from that moment on (a sign-up form that closes before the event).
// The Business Forum recap poster is the team's own design, resized to the
// poster format of the other cards and otherwise unchanged.
// 4 Dec 2026: TEDxFS and the FS Student Hedge Fund co-host a fireside chat on 9 Dec. The organisers' poster is
// padded at the bottom with its own background colour to the proportions of the other cards, otherwise
// unchanged. The sign-up button goes when the talk starts.
type NewsEvent = {
  title: string
  pastTitle?: string
  logo?: string
  poster?: string
  posterAlt?: string
  date: { month: string; day: string }
  details: [string, string][]
  pastDetails?: [string, string][]
  until?: string
  contact?: boolean
  link?: { href: string; label: string }
  linkUntil?: string
  // Details shown while the event is still upcoming but its link has closed (a sign-up that ended).
  closedDetails?: [string, string][]
  // Events without a poster or logo get a plain text poster in the same proportions, so cards in a row line
  // up: the navy logo, this line (date and place) and the title.
  posterLine?: string
}

const EVENTS: NewsEvent[] = [
  {
    title: 'Beyond Long-Only',
    poster: 'tedxfs-beyond-long-only.jpg',
    posterAlt: 'Poster for Beyond Long-Only, a conversation on markets and hedge funds by TEDxFS and FS Student Hedge Fund, 9 December 2026',
    date: { month: 'Dec', day: '9' },
    details: [
      ['When', 'Wednesday 9 December 2026, 18:30 to 20:00'],
      ['Where', 'Room S 3.02, Frankfurt School'],
      ['Organised by', 'TEDxFS and FS Student Hedge Fund'],
      ['Format', 'A fireside chat on markets and hedge funds, followed by a social gathering to network'],
      ['Speaker', 'Robin Ravel, Director at Prime Capital AG, with nearly a decade of experience across Frankfurt, Paris and Chicago, including AXA Investment Managers and Typhon Capital Management'],
    ],
    until: '2026-12-10T00:00:00+01:00',
    contact: false,
    link: { href: 'https://forms.cloud.microsoft/e/RBmcnwX0ze', label: 'Sign up' },
    linkUntil: '2026-12-09T18:30:00+01:00',
  },
  {
    title: 'Charity Photo Day',
    date: { month: 'Dec', day: '4' },
    details: [
      ['When', 'Friday 4 December 2026, 10:00 to 18:00'],
      ['Where', 'FS Lobby, Frankfurt School'],
      ['What', 'A new professional photo for your LinkedIn profile'],
      ['Donation', 'About 8 euros recommended. All proceeds go to Tafel Offenbach and the Heusenstammer Geschenkbaum'],
      ['Booking', 'Reserve a time slot online. Walk-ins are possible, subject to availability'],
    ],
    pastDetails: [
      ['When', 'Friday 4 December 2026'],
      ['Where', 'FS Lobby, Frankfurt School'],
      ['What', 'Professional photos for LinkedIn profiles'],
      ['Donations for', 'Tafel Offenbach and the Heusenstammer Geschenkbaum'],
    ],
    until: '2026-12-05T00:00:00+01:00',
    contact: false,
    link: { href: 'https://www.signupgenius.com/go/20F0D44ACA923A2F5CF8-66624647-linkedin', label: 'Book a slot' },
    linkUntil: '2026-12-04T18:00:00+01:00',
    posterLine: 'Friday 4 December 2026, FS Lobby',
  },
  {
    title: 'Visit to Aalto University',
    poster: 'aalto-visit.jpg',
    posterAlt: 'Poster for the visit to Aalto University, Finland, 14 to 18 April 2027',
    date: { month: 'Apr', day: '14' },
    details: [
      ['When', '14 to 18 April 2027'],
      ['Where', 'Aalto University, Finland'],
      ['Organised by', 'FS Economy & Politics and FS Student Hedge Fund'],
      ['Who can apply', 'All FS Student Hedge Fund members. Places are limited, so participants will be selected'],
      ['Sign-up deadline', '30 November 2026, 23:59, through a form that asks for a Microsoft login'],
    ],
    until: '2027-04-19T00:00:00+02:00',
    contact: false,
    link: { href: 'https://forms.cloud.microsoft/e/d2FezpKEmj', label: 'Sign up' },
    linkUntil: '2026-12-01T00:00:00+01:00',
    closedDetails: [
      ['When', '14 to 18 April 2027'],
      ['Where', 'Aalto University, Finland'],
      ['Organised by', 'FS Economy & Politics and FS Student Hedge Fund'],
      ['Sign-up', 'Closed on 30 November 2026. Places are limited, so participants are selected from the members who signed up'],
    ],
  },
  {
    title: 'Next Initiative Event',
    pastTitle: 'Member-exclusive Q&A session',
    poster: 'nextevent.jpg',
    posterAlt: 'Infographic for the Trading & Derivatives event of 26 November 2026',
    date: { month: 'Nov', day: '26' },
    details: [
      ['Host', 'Trading & Derivatives department'],
      ['Where', 'Frankfurt School'],
      ['Access', 'Exclusive to FS Student Hedge Fund members'],
      ['Speaker', 'A Vice President of Equity Sales'],
      ['Programme', 'An introduction to the bank and to what the role on its equity sales desk really looks like, followed by an open Q&A session'],
      ['Why attend', 'A chance to learn directly from someone working at the heart of the markets and to get your questions answered'],
    ],
    pastDetails: [
      ['Host', 'Trading & Derivatives department'],
      ['Where', 'Frankfurt School'],
      ['Access', 'Exclusive to FS Student Hedge Fund members'],
      ['Speaker', 'A Vice President of Equity Sales'],
      ['Programme', 'An introduction to the bank and to the role on its equity sales desk, followed by an open Q&A session'],
    ],
    until: NEXT_EVENT_UNTIL,
    contact: false,
  },
  {
    title: 'FS Business Forum 2026',
    poster: 'business-forum-2026.jpg',
    posterAlt: 'Event recap poster for the FS Business Forum 2026, Edge of Equilibrium',
    date: { month: 'Nov', day: '13' },
    details: [
      ['When', '13 and 14 November 2026'],
      ['Where', 'Frankfurt School'],
      ['Organised by', 'FS Business Forum, a student initiative of Frankfurt School'],
      ['Theme', 'Edge of Equilibrium'],
      ['Programme', 'Speeches, workshops, panels, coffee chats, an alumni roundtable, wine tasting and a pitch battle'],
      ['In numbers', 'The seventh edition, with more than 700 participants over two days on campus'],
    ],
    until: '2026-11-15T00:00:00+01:00',
    contact: false,
  },
  {
    title: 'Internal Kick-Off',
    date: { month: 'Sep', day: '23' },
    details: [
      ['When', '23 September 2026, 20:00'],
      ['Where', 'Frankfurt School'],
      ['For', 'FS Student Hedge Fund members'],
      ['Programme', 'A presentation of the FS Student Hedge Fund and of each department, with its roles, responsibilities and projects for the semester, followed by an informal get-together'],
    ],
    until: '2026-09-24T00:00:00+02:00',
    contact: false,
    posterLine: '23 September 2026, Frankfurt School',
  },
]

function TextPoster({ title, line }: { title: string; line?: string }) {
  return (
    <div className="flex aspect-[1414/2000] w-full flex-col justify-between bg-white p-8">
      <img src={A('logo-nav.png')} alt="FS Student Hedge Fund" className="h-12 w-auto self-start" />
      <div>
        <div className="h-px w-16 bg-navy/30" />
        {line && <p className="mt-5 text-sm font-extrabold text-navy/60">{line}</p>}
        <p className="mt-3 font-display text-4xl font-bold leading-tight text-navy">{title}</p>
      </div>
    </div>
  )
}

function EventCard({ e, past }: { e: NewsEvent; past: boolean }) {
  const title = past ? (e.pastTitle ?? e.title) : e.title
  const linkOpen = isUpcoming(e.linkUntil)
  const details = past ? (e.pastDetails ?? e.details) : linkOpen ? e.details : (e.closedDetails ?? e.details)
  const showLink = !past && e.link && linkOpen
  const showContact = !past && e.contact !== false
  return (
    <article className="flex flex-col overflow-hidden border border-navy/10 bg-white">
      {e.poster ? (
        <a
          href={A(e.poster)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${e.posterAlt ?? title}, full size in a new tab`}
          className="block"
        >
          <img
            src={A(e.poster)}
            alt={e.posterAlt ?? title}
            width={1414}
            height={2000}
            className="h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </a>
      ) : e.logo ? (
        <img src={A(e.logo)} alt={`${title} logo`} className="aspect-[16/9] w-full object-cover" loading="lazy" />
      ) : (
        <TextPoster title={title} line={e.posterLine} />
      )}
      <div className="flex flex-1 flex-col bg-navy p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="shrink-0 text-center leading-none">
            <div className="bg-white/15 px-3 py-1.5 text-xs font-extrabold text-white">{e.date.month}</div>
            <div className="bg-white px-3 py-1.5 font-display text-xl font-bold text-navy">{e.date.day}</div>
          </div>
          <h3 className="font-display text-h3 font-bold">{title}</h3>
        </div>

        <dl className="mt-5 flex-1 space-y-3">
          {details.map(([label, value]) => (
            <div key={label} className="border-t border-white/15 pt-2.5">
              <dt className="text-xs font-extrabold text-white/60">{label}</dt>
              <dd className="mt-0.5 text-sm text-white/90">{value}</dd>
            </div>
          ))}
        </dl>

        {showLink && e.link && (
          <div className="mt-6">
            <Button href={e.link.href} variant="light" className="w-full sm:w-auto">
              {e.link.label}
            </Button>
          </div>
        )}

        {showContact && (
          <div className="mt-6">
            <Button href={CONTACT_MAILTO} variant="light" className="w-full sm:w-auto">
              Contact
            </Button>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Newsroom() {
  usePageTitle('Newsroom')
  // Both lists sort by `until`, which by convention is midnight at the end of the event's last day:
  // upcoming soonest first (no `until` last), past newest first.
  const end = (e: NewsEvent) => (e.until ? Date.parse(e.until) : Number.POSITIVE_INFINITY)
  const upcoming = EVENTS.filter((e) => isUpcoming(e.until)).sort((a, b) => end(a) - end(b))
  const past = EVENTS.filter((e) => !isUpcoming(e.until)).sort((a, b) => end(b) - end(a))
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-12 pb-14 md:pt-16 md:pb-20">
        <h1 className="font-display text-display font-bold text-navy">Newsroom</h1>
        <p className="mt-6 max-w-2xl text-lead text-navy/80">
          Talks, firm visits, trips and everything else at FS Student Hedge Fund, upcoming and past.
        </p>
      </section>

      {/* Upcoming events */}
      <section className="bg-mist py-16 md:py-24">
        <Container>
          <h2 className="font-display text-h1 font-bold text-navy">Upcoming</h2>
          <div className="mt-5 h-px w-full bg-navy/15" />

          {upcoming.length === 0 && (
            <div className="mt-10 max-w-2xl">
              <p className="text-lead text-navy/80">
                The events for the coming semester are being finalized and will be announced here. In the meantime,
                our latest published work is on the Research page.
              </p>
              <div className="mt-8">
                <Button to="/research" className="w-full sm:w-auto">
                  Read our research
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((e) => (
              <EventCard key={e.title} e={e} past={false} />
            ))}
          </div>
        </Container>
      </section>

      {/* Past events */}
      {past.length > 0 && (
        <section className="py-16 md:py-24">
          <Container>
            <h2 className="font-display text-h1 font-bold text-navy">Past events</h2>
            <div className="mt-5 h-px w-full bg-navy/15" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {past.map((e) => (
                <EventCard key={e.title} e={e} past />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
