import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Globe,
  House,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  PackageSearch,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Warehouse,
} from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle.js';
import Section, { SectionHeading } from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import Button from '../components/Button.jsx';
import Photo from '../components/Photo.jsx';
import Gallery from '../components/Gallery.jsx';
import ServiceCardHighlights from '../components/ServiceCardHighlights.jsx';
import { BUSINESS, mapsUrl } from '../data/media.js';
import { SERVICES } from '../data/services.js';
import { REVIEWS, REVIEWS_SUMMARY, GOOGLE_LISTING_URL } from '../data/reviews.js';

/* ------------------------------------------------------------------ data */

const STEPS = [
  {
    n: '01',
    title: 'Book Your Shipment',
    body: 'Submit your shipment information through the booking form.',
  },
  {
    n: '02',
    title: 'Shipment Confirmation',
    body: 'Our team reviews your request and confirms the shipping arrangements.',
  },
  {
    n: '03',
    title: 'Delivery Processing',
    body: 'Your shipment is coordinated and handled through the appropriate logistics partners.',
  },
  {
    n: '04',
    title: 'Track Your Shipment',
    body: "Use your tracking reference to monitor your shipment's progress.",
  },
];

const FEATURED_DESTINATIONS = [
  'United States',
  'Canada',
  'United Kingdom',
  'Other European Countries',
];

const WHY = [
  { icon: Globe, title: 'Global Shipping Network', body: 'Connecting Nigeria to the world through reliable international shipping routes' },
  { icon: ShieldCheck, title: 'Reliable Handling', body: 'Professional, secure handling with careful documentation from drop-off to delivery.' },
  { icon: PackageSearch, title: 'Shipment Tracking', body: 'Track your package with a unique tracking number and stay updated on its delivery progress' },
  { icon: SlidersHorizontal, title: 'Flexible Shipping Options', body: 'Air or Sea Freight, Door to door or warehouse pick up. Options shaped around your convenience' },
  { icon: MessageCircle, title: 'Customer Support', body: 'Real people on WhatsApp, phone and email when you need answers about your shipment.' },
];

const GALLERY_PHOTOS = [
  { src: '/images/boxes-wide-truck.jpg', alt: 'About forty taped shipping boxes lined up beside a blue truck', width: 1280, height: 591 },
  { src: '/images/cargo-pallet-top.jpg', alt: 'Taped cardboard boxes stacked on a pallet jack', width: 591, height: 1156 },
  { src: '/images/packing-staff-dbz-sign.jpg', alt: 'Staff member packing a customer box at the DBZ office', width: 591, height: 1052 },
  { src: '/images/dbz-counter-scale.jpg', alt: 'Open cartons of customer goods at the DBZ counter with the weighing scale', width: 591, height: 1044 },
  { src: '/images/fragile-bale-trolley.jpg', alt: 'Boxes and fragile items wrapped and secured for shipping on a trolley', width: 952, height: 1269 },
  { src: '/images/uk-cargo-boxes.jpg', alt: 'Cartons of customer goods packed for shipment to the UK, USA and Canada', width: 720, height: 1280 },
  { src: '/images/gallery-01.jpg', alt: 'Consolidated cargo shipment ready to depart for Canada', width: 720, height: 1280 },
  { src: '/images/gallery-02.jpg', alt: 'Fragile boxed cargo secured on a warehouse trolley', width: 592, height: 1121 },
];

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-ink text-white"
      aria-label="Delivered by Zay (DBZ) international shipping introduction"
    >
      <div className="shell relative z-10 grid items-center gap-10 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_0.9fr] lg:gap-14">
        {/* Copy — left column */}
        <div>
          <Reveal>
            <span className="eyebrow eyebrow--light flex-wrap">
              <strong className="font-bold text-brand-light">Delivered by Zay (DBZ)</strong>
              <span aria-hidden="true">|</span>
              <span>International Logistics</span>
            </span>
            <h1 className="h-display mt-5 text-4xl sm:text-7xl lg:text-[60px] lg:leading-[1.1]">
              Connecting Worlds. Delivery{' '}
              <span className="text-gold-gradient">Trust.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70 md:text-[16px]">
              Delivered by Zay (DBZ) is an international logistics and shipping company helping individuals and businesses ship from Nigeria to destinations around the world.
            </p>

            <div className="mt-8 flex max-w-sm flex-col gap-3.5 sm:max-w-none sm:flex-row sm:flex-wrap">
              <Button to="/book-shipment" arrow className="sm:min-w-[220px]">
                Book a Shipment
              </Button>
              <Button to="/track" variant="white" className="sm:min-w-[220px]">
                <PackageSearch className="h-4 w-4" strokeWidth={2} />
                Track Shipment
              </Button>
              <Button to="/get-a-quote" variant="gold-outline" className="sm:min-w-[220px]">
                Get a Quote
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Visual — DBZ warehouse, staff and prepared shipments */}
        <Reveal delay={0.12} className="relative">
          <Photo
            src="/images/hero-warehouse.png?v=1"
            alt="DBZ warehouse staff in branded uniforms preparing packages for international shipment"
            width={1536}
            height={864}
            eager
            imgClassName="object-center"
            className="aspect-[16/9] w-full rounded-2xl shadow-lift"
            fallback={
              <div
                className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-2xl shadow-lift"
                style={{ background: 'radial-gradient(120% 120% at 80% 10%, #2c2c2c 0%, #171717 55%, #0b0b0b 100%)' }}
              >
                <span className="ghost-word bottom-2 right-2 text-[9rem] text-white" aria-hidden="true">DBZ</span>
                <p className="relative z-10 text-[13px] font-medium text-white/60">Express courier and cargo service options</p>
              </div>
            }
          />
        </Reveal>
      </div>

      {/* Gold wave dividing into the cream section below */}
      <svg
        className="relative z-10 block h-[60px] w-full md:h-[90px]"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,64 C240,20 480,18 720,46 C960,74 1200,74 1440,38 L1440,100 L0,100 Z" fill="#F7F5F0" />
      </svg>
    </section>
  );
}

/* --------------------------------------------------- explore destinations */

function Explore() {
  return (
    <Section className="bg-mist">
      <div className="shell">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink">
            <Globe className="h-7 w-7 text-brand" strokeWidth={1.5} />
          </span>
          <h2 className="h-display mt-6 text-3xl md:text-[44px]">Where would you like to ship?</h2>
          <p className="mt-3 text-[15px] text-ink/60">Explore our International Shipping Destinations</p>
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-xl">
            <Link
              to="/destinations"
              className="card card-hover group flex items-center gap-5 p-6"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink">
                <Globe className="h-8 w-8 text-brand" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[22px] font-bold leading-tight">Express: 220+ Countries</span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-deep">
                  Express Destinations
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Text-focused destination highlights — no photography in this section */}
        <Reveal delay={0.15}>
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
            Popular destinations
          </p>
          <div className="mx-auto mt-4 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
            {FEATURED_DESTINATIONS.map((d) => (
              <Link
                key={d}
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[13px] font-semibold text-ink/70 transition-colors hover:border-brand hover:text-ink"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-deep" strokeWidth={1.75} />
                {d}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------- cargo rates */

function RateOption({ icon: Icon, title, price, details }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-mist p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-brand">
          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h4 className="text-[14px] font-bold leading-snug">{title}</h4>
      </div>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-2xl font-bold leading-none text-brand-deep">{price}</span>
        <span className="text-[12px] font-medium text-ink/55">per kg</span>
      </p>
      <ul className="mt-4 space-y-2.5 border-t border-ink/10 pt-4 text-[12.5px] leading-relaxed text-ink/65">
        {details.map((detail) => (
          <li key={detail} className="flex gap-2">
            {detail.startsWith('Estimated delivery:') ? (
              <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-deep" aria-hidden="true" />
            ) : (
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            )}
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CargoRates() {
  const countries = [
    {
      code: 'usa',
      flag: '🇺🇸',
      country: 'USA Cargo Shipping',
      options: [
        {
          icon: House,
          title: 'Doorstep Delivery',
          price: '₦16,500',
          details: [
            'Delivery to all states in the USA.',
            'Estimated delivery: 10–15 business days.',
            'No extra charges.',
          ],
        },
        {
          icon: Warehouse,
          title: 'Houston Warehouse Pickup',
          price: '₦13,000',
          details: [
            'Pickup from our Houston warehouse.',
            'Estimated delivery: 10–15 business days.',
            'No extra charges.',
          ],
        },
      ],
    },
    {
      code: 'uk',
      flag: '🇬🇧',
      country: 'UK Cargo Shipping',
      options: [
        {
          icon: House,
          title: 'Doorstep Delivery Only',
          price: '₦10,000',
          details: [
            "Delivery directly to customers' doorsteps anywhere in the UK.",
            'Estimated delivery: 7–10 business days.',
          ],
        },
      ],
    },
    {
      code: 'canada',
      flag: '🇨🇦',
      country: 'Canada Cargo Shipping',
      options: [
        {
          icon: Warehouse,
          title: 'Warehouse Pickup',
          price: '₦9,500',
          details: [
            'Shipping to our Ontario or Calgary warehouse.',
            'Additional customs clearance: $2 per kg, payable in USD during pickup in Canada.',
          ],
        },
        {
          icon: House,
          title: 'Doorstep Delivery',
          price: '₦9,500',
          details: [
            'Shipping fee; customs clearance: $2 per kg.',
            'Additional doorstep delivery: $2 per kg.',
            'Both additional charges are payable in USD.',
          ],
        },
      ],
    },
  ];

  return (
    <Section>
      <div className="shell">
        <SectionHeading
          eyebrow="Transparent cargo pricing"
          title="International Cargo Shipping Rates"
          lead="Ship internationally with reliable delivery, transparent pricing and convenient collection options."
          align="center"
        />
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {countries.map(({ code, flag, country, options }, index) => (
            <Reveal key={code} delay={index * 0.06} className="h-full">
              <article
                className="card flex h-full flex-col p-5 sm:p-6"
                aria-labelledby={`cargo-rate-${code}`}
              >
                <div className="mb-5 flex items-center gap-3 border-b border-ink/10 pb-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-2xl" aria-hidden="true">
                    {flag}
                  </span>
                  <h3 id={`cargo-rate-${code}`} className="text-[18px] font-bold leading-snug">
                    {country}
                  </h3>
                </div>
                <div className="grid flex-1 content-start gap-4">
                  {options.map((option) => (
                    <RateOption key={option.title} {...option} />
                  ))}
                </div>
                {code === 'canada' && (
                  <p className="mt-4 rounded-lg border border-brand/30 bg-brand/10 px-4 py-3 text-[12px] font-semibold leading-relaxed text-ink">
                    Canadian customs and doorstep fees are additional charges payable in USD.
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border border-ink/10 bg-mist px-5 py-7 text-center sm:flex-row sm:gap-6 sm:px-8">
            <h3 className="text-[18px] font-bold">Ready to Ship?</h3>
            <Button to="/book-shipment" arrow>
              Book Your Shipment Today.
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- services */

function ServicesSection() {
  return (
    <>
      {/* What We Do */}
      <Section>
        <div className="shell">
          <SectionHeading
            eyebrow="What We Do"
            title="International Shipping Made Easy"
            lead="Reliable international shipping from Nigeria to selected cargo routes and destinations worldwide. Express Shipping reaches over 220 countries and territories."
          />
        </div>
      </Section>

      {/* Our Services */}
      <Section className="bg-mist pt-0">
        <div className="shell">
          <SectionHeading eyebrow="Our Services" title="Shipping services shaped around you" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, highlights = [], quoteService, detailHref, ...s }, i) => (
              <Reveal key={s.id} delay={i * 0.06} className="h-full">
                <article className="card card-hover group flex h-full flex-col p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-brand transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-[19px] font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/60">{s.body}</p>
                  <ServiceCardHighlights highlights={highlights} />
                  <div className="flex-1" />
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link to={`/services#${s.id}`} className="text-[13.5px] font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
                        Learn More
                      </Link>
                      <Link to={`/get-a-quote?service=${encodeURIComponent(quoteService || s.title)}`} className="text-[13.5px] font-semibold text-brand-deep">
                        Request a Quote →
                      </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

/* ---------------------------------------------------------- how it works */

function HowItWorks() {
  return (
    <Section>
      <div className="shell">
        <SectionHeading
          eyebrow="How It Works"
          title="From Booking to Delivery."
          lead="How your shipping works."
        />
        <div className="relative mt-14">
          {/* Connecting lines — vertical on mobile, horizontal on desktop */}
          <span className="absolute bottom-8 left-8 top-8 w-px bg-ink/10 lg:hidden" aria-hidden="true" />
          <span
            className="absolute left-8 right-[calc(25%-32px)] top-8 hidden h-px bg-ink/10 lg:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08} className="h-full">
                <li className="group flex h-full gap-5 lg:flex-col lg:gap-0">
                  <span
                    className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-[20px] font-bold text-brand shadow-lift transition-transform duration-300 group-hover:-translate-y-1"
                    aria-label={`Step ${step.n}`}
                  >
                    {step.n}
                  </span>
                  <div className="lg:mt-6">
                    <p className="font-mono text-[10.5px] uppercase tracking-wide text-ink/45">
                      Step {step.n} of 04
                    </p>
                    <h3 className="mt-2 text-[18px] font-bold leading-snug">{step.title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/55">{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ why */

function WhySection() {
  return (
    <Section className="bg-mist">
      <div className="shell">
        <SectionHeading eyebrow="Why DBZ" title="Why Customers Ship With Us" />
        <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-[17px] font-bold">{title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink/55">{body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- reviews */

function Stars({ count = 5 }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-brand text-brand" />
      ))}
    </span>
  );
}

function Reviews() {
  return (
    <Section>
      <div className="shell">
        <SectionHeading eyebrow="Testimonials" title="What Customers Say" lead={REVIEWS_SUMMARY} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.07} className="h-full">
              <figure className="card flex h-full flex-col p-7">
                <div className="flex items-center justify-between gap-3">
                  <Stars count={r.stars} />
                  <span className="rounded border border-ink/10 px-2 py-0.5 font-mono text-[10.5px] text-ink/45">Google</span>
                </div>
                <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink/70">{r.text}</blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <p className="text-[14px] font-semibold">{r.name}</p>
                  <p className="mt-0.5 text-[12px] text-ink/45">{r.when}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        {GOOGLE_LISTING_URL ? (
          <Reveal delay={0.15}>
            <div className="mt-10 text-center">
              <a href={GOOGLE_LISTING_URL} target="_blank" rel="noreferrer" className="btn-outline">
                See all reviews on Google <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- locations */

function LocationsSection() {
  return (
    <Section className="bg-mist">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Drop-off locations"
            title="Find Our Locations"
            lead="Visit our Abuja or Lagos office to drop off your shipment, or arrange a collection at your convenience."
          />
          <Reveal delay={0.12}>
            <div className="mt-8 space-y-4">
              {BUSINESS.locations.map((loc) => (
                <div key={loc.id} className="card p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-brand">
                      <MapPin className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <p className="text-[16px] font-bold">{loc.city}</p>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink/60">{loc.address}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                    <a href={mapsUrl(loc.mapsQuery)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-brand-deep">
                      <Navigation className="h-3.5 w-3.5" /> Get Directions
                    </a>
                    <a href={`tel:${BUSINESS.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-ink">
                      <Phone className="h-3.5 w-3.5 text-brand-deep" /> {BUSINESS.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        {/* Contact-first column — replaces the old warehouse photograph */}
        <Reveal delay={0.15} className="h-full">
          <div className="card flex h-full flex-col justify-center gap-7 p-8 md:p-10">
            <p className="text-[15px] leading-relaxed text-ink/60">
              Prefer to talk before you ship? Real people are available on WhatsApp, phone and
              email for bookings, quotations and shipment updates.
            </p>
            <div className="space-y-4">
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-ink/10 p-4 transition-colors hover:border-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[14px] font-bold">WhatsApp</span>
                  <span className="block text-[13px] text-ink/55">{BUSINESS.whatsapp}</span>
                </span>
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-4 rounded-xl border border-ink/10 p-4 transition-colors hover:border-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand">
                  <Phone className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[14px] font-bold">Phone</span>
                  <span className="block text-[13px] text-ink/55">{BUSINESS.phoneIntl}</span>
                </span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-4 rounded-xl border border-ink/10 p-4 transition-colors hover:border-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-brand">
                  <Mail className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-bold">Email</span>
                  <span className="block truncate text-[13px] text-ink/55">{BUSINESS.email}</span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ page */

export default function Home() {
  usePageTitle(null);

  return (
    <>
      {/* 1 — Hero */}
      <Hero />

      {/* 2 — Explore destinations */}
      <Explore />

      {/* 3 — International cargo rates */}
      <CargoRates />

      {/* 4 + 5 — What we do & Our services */}
      <ServicesSection />

      {/* 6 — How it works */}
      <HowItWorks />

      {/* 7 — Why customers ship with us */}
      <WhySection />

      {/* 7b — Behind the Scenes gallery */}
      <Section className="pt-0">
        <div className="shell">
          <Reveal>
            <Gallery
              photos={GALLERY_PHOTOS}
              title="Behind the Scenes"
              subtitle="A look inside our handling offices — parcels weighed, packed, secured and prepared for departure."
            />
          </Reveal>
        </div>
      </Section>

      {/* 8 — Find our locations */}
      <LocationsSection />

      {/* 9 — What customers say */}
      <Reviews />

      {/* 10 — Closing banner */}
      <section className="relative overflow-hidden bg-coal text-white">
        <div className="shell relative z-10 py-20 text-center md:py-28">
          <Reveal>
            <span className="eyebrow eyebrow--light">Ready when you are</span>
            <h2 className="h-display mx-auto mt-6 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
              Ready to Ship <span className="text-gold-gradient">Beyond Borders?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/60">
              Book your shipment or request a quote. Our team is here to make international
              shipping simple and stress-free.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button to="/book-shipment">Book a Shipment</Button>
              <Button to="/track" variant="ghost-light">
                Track Your Package <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
