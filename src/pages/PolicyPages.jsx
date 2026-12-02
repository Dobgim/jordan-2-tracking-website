import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { IMG, company } from '../data/site.jsx';
import { POLICY_UPDATED, policies, policyBySlug } from '../data/policies.jsx';
import { NotFoundPage } from './Pages.jsx';

const setTitle = (title) => {
  document.title = `${title} – TheJordans Logistics & Freight`;
};

function HelpBox() {
  return (
    <div className="rounded-xl bg-navy p-6 text-white/85">
      <p className="font-heading text-[18px] font-semibold text-white">Questions about a charge or refund?</p>
      <p className="mt-2 text-[15px]">Our customer service team is happy to help.</p>
      <a href={company.phoneHref} className="mt-4 flex items-center gap-3 text-white hover:text-brand">
        <Icon name="phone" size={17} /> {company.phone}
      </a>
      <a href={`mailto:${company.email}`} className="mt-2 flex items-center gap-3 text-[14px] text-white [overflow-wrap:anywhere] hover:text-brand">
        <Icon name="mail" size={17} /> {company.email}
      </a>
    </div>
  );
}

function PolicyArticle({ policy }) {
  return (
    <article id={policy.anchor} className="scroll-mt-[120px] border-b border-line py-8 last:border-b-0">
      <p className="text-[14px] font-semibold uppercase tracking-wide text-brand">{policy.notice}</p>
      <h2 className="mt-2 font-heading text-[28px] font-semibold text-navy sm:text-[32px]">{policy.title}</h2>
      <p className="mt-4 text-[16px] leading-relaxed">{policy.intro}</p>

      {policy.sections.map((section) => (
        <section key={section.heading} className="mt-7">
          <h3 className="font-heading text-[19px] font-semibold text-navy">{section.heading}</h3>
          {section.body?.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {section.points && (
            <ul className="mt-3 grid gap-2.5">
              {section.points.map((point) => (
                <li key={typeof point === 'string' ? point : point.label} className="flex gap-3">
                  <Icon name="check" size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-brand" />
                  <span>
                    {typeof point === 'string' ? (
                      point
                    ) : (
                      <>
                        <strong className="font-semibold text-navy">{point.label}</strong>
                        {point.text && <>: {point.text}</>}
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}

function PolicySidebar() {
  return (
    <aside className="order-2 lg:order-1">
      <div className="grid gap-6 lg:sticky lg:top-[120px]">
        <nav aria-label="Policies" className="rounded-xl border border-line p-5">
          <p className="pb-3 font-heading text-[15px] font-semibold tracking-wide text-navy">Policy menu</p>
          <ul className="grid gap-2">
            {policies.map((policy) => (
              <li key={policy.slug}>
                <a href={`/policies#${policy.anchor}`} className="text-[15px] text-body transition-colors hover:text-brand">
                  {policy.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <HelpBox />
      </div>
    </aside>
  );
}

export function PoliciesPage() {
  useEffect(() => setTitle('Policies'), []);
  return (
    <main>
      <PageHero
        title="Our Policies"
        text="Clear terms on shipping fees, refunds and pet transport — so you always know what to expect."
        image={IMG('h4-6-1.webp')}
      />
      <section className="container-x grid gap-10 py-[70px] lg:grid-cols-[300px_1fr] lg:gap-14 lg:py-[100px]">
        <PolicySidebar />
        <div className="order-1 min-w-0 lg:order-2">
          {policies.map((policy) => (
            <PolicyArticle key={policy.slug} policy={policy} />
          ))}
          <p className="mt-7 text-[14px] text-body">
            These policies apply to all shipments handled by TheJordans Logistics. Last updated {POLICY_UPDATED}.
          </p>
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
      <PageHero
        title={policy.title}
        crumb={[{ label: 'Policies', href: '/policies' }, { label: policy.title }]}
        text={policy.short}
        image={IMG('h4-6-1.webp')}
      />
      <section className="container-x grid gap-10 py-[70px] lg:grid-cols-[300px_1fr] lg:gap-14 lg:py-[100px]">
        <PolicySidebar />
        <div className="order-1 min-w-0 lg:order-2">
          <PolicyArticle policy={policy} />
          <p className="mt-7 text-[14px] text-body">
            These policies apply to all shipments handled by TheJordans Logistics. Last updated {POLICY_UPDATED}.
          </p>
        </div>
      </section>
    </main>
  );
}
