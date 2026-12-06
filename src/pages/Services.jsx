import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';
import Section, { SectionHeading } from '../components/Section.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import ServiceCardHighlights from '../components/ServiceCardHighlights.jsx';
import { SERVICES } from '../data/services.js';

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
            lead="Reliable international shipping from Nigeria to the UK, USA, Canada and destinations worldwide. Express Shipping reaches over 220 countries, while Air Cargo and Sea Cargo serve the specific routes listed for each service."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SERVICES.map(({ icon: Icon, highlights = [], quoteService, detailHref, ...s }, i) => (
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
                  <p className="mt-3 text-[14px] leading-relaxed text-ink/60">{s.body}</p>
                  <ServiceCardHighlights highlights={highlights} />
                  <div className="flex-1" />
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link to={detailHref} className="btn-outline !px-5 !py-2.5 !text-[13px]">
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
