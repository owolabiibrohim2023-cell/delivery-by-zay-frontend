import { Link } from 'react-router-dom';
import { Globe, Plane, ShieldCheck, Zap } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle.js';
import Section, { SectionHeading } from '../components/Section.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';

/* The four DBZ services — icon-led presentation (photos removed per client feedback).
   Icons mirror the homepage Our Services cards for brand consistency. */
const SERVICES = [
  {
    id: 'international-shipping',
    title: 'International Shipping',
    body: 'Door-to-door delivery and warehouse pickup options for parcels and packages from Nigeria to destinations worldwide.',
    icon: Globe,
  },
  {
    id: 'express-shipping',
    title: 'Express Shipping',
    body: 'Fast-priority international delivery for customers who need their packages shipped urgently.',
    icon: Zap,
  },
  {
    id: 'air-sea-cargo',
    title: 'Air & Sea Cargo',
    body: 'International cargo solutions for larger shipments, bulk goods and consolidated consignments.',
    icon: Plane,
  },
  {
    id: 'secure-handling',
    title: 'Secure Package Handling',
    body: 'Careful, professional handling with proper documentation at every stage of the journey.',
    icon: ShieldCheck,
  },
];

export default function Services() {
  usePageTitle('Services');

  return (
    <>
      <PageHero eyebrow="Our Services" title="Shipping Services" ghost="Services" />

      <Section className="bg-mist">
        <div className="shell">
          <SectionHeading
            eyebrow="What We Do"
            title="International Shipping Made Easy"
            lead="Reliable international shipping from Nigeria to the UK, USA, Canada and over 220 countries worldwide. From personal parcels to commercial cargo, we make shipping easy, secure and reliable."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SERVICES.map(({ icon: Icon, ...s }, i) => (
              <Reveal key={s.id} delay={i * 0.06} className="h-full">
                <article id={s.id} className="card card-hover group flex h-full flex-col scroll-mt-28 p-7 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-brand transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.22em] text-ink/35">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="mt-6 text-[21px] font-bold leading-snug">{s.title}</h2>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-ink/60">{s.body}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link to={`/services/${s.id}`} className="btn-outline !px-5 !py-2.5 !text-[13px]">
                      Learn More
                    </Link>
                    <Link to={`/get-a-quote?service=${encodeURIComponent(s.title)}`} className="text-[13.5px] font-semibold text-brand-deep">
                      Request a Quote →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* quick jump strip */}
          <div className="no-scrollbar mt-12 flex gap-2.5 overflow-x-auto pb-1">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="chip whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
