import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Clock3, House, Warehouse } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle.js';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';

const CARGO_COUNTRIES = [
  {
    code: 'usa',
    flag: '🇺🇸',
    country: 'USA Cargo Shipping',
    options: [
      {
        icon: House,
        title: 'Doorstep Delivery',
        price: '₦16,500',
        destination: 'United States',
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
        destination: 'United States',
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
        destination: 'United Kingdom',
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
        destination: 'Canada',
        details: [
          'Shipping to our Ontario or Calgary warehouse.',
          'Customs clearance: CAD $2 per kg, payable during pickup in Canada.',
        ],
      },
      {
        icon: House,
        title: 'Doorstep Delivery',
        price: '₦9,500',
        destination: 'Canada',
        details: [
          'Customs clearance: CAD $2 per kg.',
          'Additional doorstep delivery: CAD $2 per kg.',
          'Both additional charges are payable in Canadian Dollars (CAD).',
        ],
      },
    ],
  },
];

function quoteHref(destination, title, price) {
  const params = new URLSearchParams({
    service: 'Air Cargo',
    destination,
    notes: `Preferred delivery option: ${title}. Published cargo rate: ${price} per kg.`,
  });
  return `/get-a-quote?${params.toString()}`;
}

function RateOption({ icon: Icon, title, price, destination, details }) {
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
      <div className="mt-5 border-t border-ink/10 pt-4">
        <Button
          to={quoteHref(destination, title, price)}
          size="sm"
          arrow
          className="w-full sm:w-auto"
        >
          Request a Quote
        </Button>
      </div>
    </div>
  );
}

export default function CargoRates() {
  usePageTitle('International Cargo Shipping Rates');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Cargo Rates"
        title="International Cargo Shipping Rates"
        ghost="Cargo Rates"
        lead="Explore our international shipping rates and choose the delivery option that works best for you."
      />
      <Section className="bg-mist">
        <div className="shell">
          <div
            id="all"
            className="grid scroll-mt-24 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {CARGO_COUNTRIES.map(({ code, flag, country, options }, index) => (
              <Reveal key={code} delay={index * 0.06} className="h-full">
                <article
                  id={code}
                  className="card flex h-full scroll-mt-24 flex-col p-5 sm:p-6"
                  aria-labelledby={`cargo-rate-${code}`}
                >
                  <div className="mb-5 flex items-center gap-3 border-b border-ink/10 pb-4">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-2xl"
                      aria-hidden="true"
                    >
                      {flag}
                    </span>
                    <h2 id={`cargo-rate-${code}`} className="text-[18px] font-bold leading-snug">
                      {country}
                    </h2>
                  </div>
                  <div className="grid flex-1 content-start gap-4">
                    {options.map((option) => (
                      <RateOption key={option.title} {...option} />
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <section
              id="sea-cargo"
              className="mt-10 scroll-mt-28 overflow-hidden rounded-2xl bg-ink text-white shadow-xl"
              aria-labelledby="sea-cargo-title"
            >
              <div className="p-6 sm:p-9 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand-light">Nigeria to United Kingdom</p>
                    <h2 id="sea-cargo-title" className="mt-3 text-2xl font-bold sm:text-3xl">
                      UK Sea Cargo
                    </h2>
                  </div>
                  <span className="rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand-light">
                    Sea freight
                  </span>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/55">Shipping rate</p>
                    <p className="mt-2 text-3xl font-bold text-brand-light">£2.50/kg</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/55">Minimum weight</p>
                    <p className="mt-2 text-2xl font-bold">100kg</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/55">Estimated delivery</p>
                    <p className="mt-2 text-2xl font-bold">6–8 weeks</p>
                  </div>
                  <div className="rounded-xl border border-brand/30 bg-brand/10 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-light">Included</p>
                    <p className="mt-2 text-base font-bold">Shipping + customs clearance</p>
                  </div>
                </div>

                <p className="mt-6 max-w-4xl rounded-xl border border-brand/30 bg-brand/10 px-5 py-4 text-sm leading-relaxed text-white/85">
                  Your shipping rate includes both shipping and customs clearance fees. No separate customs clearance payment is required for this advertised rate.
                </p>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-brand-light">Accepted items</h3>
                    <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/75">
                      {['Foodstuff', 'Clothing', 'Cosmetics', 'Other personal items'].map((item) => (
                        <li key={item} className="rounded-lg border border-white/10 px-3 py-2">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-brand-light">Shipping restriction</h3>
                    <p className="mt-3 rounded-lg border border-white/10 px-4 py-3 text-sm leading-relaxed text-white/80">
                      All items are accepted except perishable goods.
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <Button to={`/get-a-quote?service=${encodeURIComponent('Sea Cargo')}`} arrow>
                    Request a Quote
                  </Button>
                </div>
              </div>
            </section>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border border-ink/10 bg-mist px-5 py-7 text-center sm:flex-row sm:gap-6 sm:px-8">
              <h2 className="text-[18px] font-bold">Ready to Ship?</h2>
              <Button to="/book-shipment" arrow>
                Book Your Shipment Today.
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
