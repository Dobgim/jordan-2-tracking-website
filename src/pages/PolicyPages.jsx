import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { CutButton, Reveal } from '../components/ui.jsx';
import { IMG, company } from '../data/site.jsx';
import { NEVER_PAY_NOTICE, POLICY_UPDATED, policies, policyBySlug } from '../data/policies.jsx';
import { NotFoundPage } from './Pages.jsx';

const setTitle = (t) => {
  document.title = `${t} – TheJordans Logistics & Freight`;
};

function NeverPay({ className = '' }) {
  return (
    <div className={`flex gap-4 rounded-xl border border-brand/25 bg-[#fff5f5] p-5 sm:p-6 ${className}`} role="note">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white">
        <Icon name="lock" size={20} strokeWidth={2} />
      </span>
      <div>
        <p className="font-heading text-[17px] font-semibold text-navy">Our promise to every receiver</p>
        <p className="mt-1 text-[15px] leading-relaxed">{NEVER_PAY_NOTICE}</p>
      </div>
    </div>
  );
}

function HelpBox() {
  return (
    <div className="rounded-xl bg-navy p-6 text-white/85">
      <p className="font-heading text-[18px] font-semibold text-white">Questions about a charge?</p>
      <p className="mt-2 text-[15px]">Contact us directly using these official details only.</p>
      <a href={company.phoneHref} className="mt-4 flex items-center gap-3 text-white hover:text-brand">
        <Icon name="phone" size={17} /> {company.phone}
      </a>
      <a href={`mailto:${company.email}`} className="mt-2 flex items-center gap-3 text-[14px] text-white [overflow-wrap:anywhere] hover:text-brand">
        <Icon name="mail" size={17} /> {company.email}
      </a>
    </div>
  );
}

export function PoliciesPage() {
  useEffect(() => setTitle('Policies'), []);
  return (
    <main>
      <PageHero title="Our Policies" text="Clear, fair terms for every shipment — so you always know what to expect." image={IMG('h4-6-1.webp')} />
      <section className="container-x py-[70px] lg:py-[100px]">
        <NeverPay className="mx-auto max-w-[900px]" />
        <div className="mt-12 grid gap-[30px] md:grid-cols-2">
          {policies.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <a
                href={`/policies/${p.slug}`}
                className="group flex h-full gap-5 rounded-xl border border-line bg-white p-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgb(17_25_78/0.08)] sm:p-8"
              >
                <span className="grid size-[60px] shrink-0 place-items-center rounded-lg border border-line text-royal transition-colors duration-500 group-hover:bg-royal group-hover:text-white">
                  <Icon name={p.icon} size={26} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block font-heading text-[22px] text-navy transition-colors group-hover:text-brand">{p.title}</span>
                  <span className="mt-2 block">{p.short}</span>
                  <span className="mt-4 inline-flex items-center gap-2 font-heading text-[15px] font-semibold text-navy">
                    Read policy <Icon name="arrowRight" size={14} strokeWidth={2.2} />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

export function PolicyPage() {
  const { slug } = useParams();
  const policy = policyBySlug(slug);
  useEffect(() => {
    if (policy) setTitle(policy.title);
  }, [policy]);
  if (!policy) return <NotFoundPage />;

  return (
    <main>
      <PageHero title={policy.title} crumb={[{ label: 'Policies', href: '/policies' }, { label: policy.title }]} text={policy.short} image={IMG('h4-6-1.webp')} />
      <section className="container-x grid gap-10 py-[70px] lg:grid-cols-[300px_1fr] lg:gap-14 lg:py-[100px]">
        <aside className="order-2 lg:order-1">
          <div className="grid gap-6 lg:sticky lg:top-[120px]">
            <nav aria-label="Policies" className="rounded-xl border border-line p-3">
              <p className="px-3 pt-2 pb-3 font-heading text-[15px] font-semibold tracking-wide text-navy uppercase">All policies</p>
              <ul>
                {policies.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`/policies/${p.slug}`}
                      aria-current={p.slug === slug ? 'page' : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                        p.slug === slug ? 'bg-navy text-white' : 'text-navy hover:bg-mist'
                      }`}
                    >
                      <Icon name={p.icon} size={17} />
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <HelpBox />
          </div>
        </aside>

        <article className="order-1 min-w-0 lg:order-2">
          <p className="text-[14px] text-body">Last updated: {POLICY_UPDATED}</p>
          <p className="mt-3 text-[18px] leading-relaxed text-navy">{policy.intro}</p>
          <NeverPay className="mt-8" />

          {policy.sections.map((s, i) => (
            <section key={s.heading} className="mt-10">
              <h2 className="flex items-center gap-3 text-[24px] font-semibold sm:text-[26px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-royal font-heading text-[15px] text-white">{i + 1}</span>
                {s.heading}
              </h2>
              {s.body?.map((para) => (
                <p key={para} className="mt-4">
                  {para}
                </p>
              ))}
              {s.points && (
                <ul className="mt-4 grid gap-2.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <Icon name="check" size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-brand" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-12 flex flex-wrap gap-4 border-t border-line pt-8">
            <CutButton href="/track">Track a Shipment</CutButton>
            <CutButton href="/contact" variant="light">
              Contact Support
            </CutButton>
          </div>
        </article>
      </section>
    </main>
  );
}
