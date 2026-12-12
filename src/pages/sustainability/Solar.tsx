import { Fragment, type ReactNode } from 'react';
import { ArrowRightIcon, BoltIcon, BuildingIcon, GridIcon, HomeIcon, SunIcon, TrendUpIcon } from '@/assets/icons';
import { images } from '@/assets/images';
import { HeroBanner } from '@/components/common/HeroBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/helpers';

const FACTS = [
  { term: 'Best for', detail: 'Factories, warehouses and logistics parks' },
  { term: 'Site needs', detail: 'A large, shade-free and structurally sound roof' },
  { term: 'Delivers', detail: 'Lower grid demand and lower power costs' },
];

const REASONS: Array<{ title: string; text: string; icon: ReactNode }> = [
  {
    title: 'Large, flat roofs',
    text: 'Warehouses and industrial sheds offer wide, unshaded roof space that is well suited to solar panels.',
    icon: <GridIcon size={44} />,
  },
  {
    title: 'No extra land',
    text: 'The building itself becomes a power plant, so no additional land is needed.',
    icon: <HomeIcon size={44} />,
  },
  {
    title: 'Power when it is needed',
    text: 'Solar generates during the day, when production lines and facilities use the most power.',
    icon: <SunIcon size={44} />,
  },
];

interface FlowStep {
  title: string;
  text: string;
  icon: ReactNode;
  highlight?: boolean;
}

/** Each inner array is one column of the flow; columns are joined by arrows. */
const FLOW: FlowStep[][] = [
  [{ title: 'Rooftop solar', text: 'On the warehouse or factory roof', icon: <BuildingIcon size={26} /> }],
  [
    {
      title: 'Used on site first',
      text: 'Runs production lines and facilities by day',
      icon: <BoltIcon size={26} color="var(--color-white)" />,
      highlight: true,
    },
  ],
  [
    { title: 'Battery storage', text: 'Surplus power is stored', icon: <GridIcon size={26} /> },
    { title: 'Government grid', text: 'Or supplied to the grid', icon: <TrendUpIcon size={26} /> },
  ],
];

function FlowCard({ title, text, icon, highlight = false }: FlowStep) {
  return (
    <div className={cn('flow-card', highlight && 'flow-card--highlight')}>
      <div className="flow-card__icon">{icon}</div>
      <div>
        <div className="flow-card__title">{title}</div>
        <div className="flow-card__text">{text}</div>
      </div>
    </div>
  );
}

export default function Solar() {
  useDocumentTitle('Solar');

  return (
    <>
      <HeroBanner
        variant="overlay"
        overlay="dark"
        image={images.heroSolar}
        background="plum"
        minHeight={340}
        titleSize={44}
        titleLineHeight={1.25}
        eyebrow="Industrial solar"
        title={
          <>
            Solar on warehouses and
            <br />
            industrial buildings
          </>
        }
      />

      <section className="solar-lead">
        <div className="solar-lead__inner">
          <p className="solar-lead__strong">
            Factories, warehouses and industrial sheds have large, flat and unshaded roofs that are well suited to
            solar.
          </p>
          <p className="solar-lead__text">
            We install solar on these buildings so the building itself becomes a power plant, without using any extra
            land.
          </p>
        </div>
      </section>

      <section className="solar-feature">
        <div className="solar-feature__inner">
          <div className="solar-feature__media">
            <img
              className="solar-feature__image"
              src={images.solarAerial}
              alt="Aerial view of warehouses with solar panels covering their roofs"
            />
          </div>
          <div className="solar-feature__text">
            <h2 className="solar-feature__title">The roof becomes a power plant</h2>
            <p className="solar-feature__body">
              Factories, warehouses and industrial sheds have large, flat and unshaded roofs that are well suited to
              solar. We install solar on these buildings so the building itself becomes a power plant, without using
              any extra land.
            </p>
            <p className="solar-feature__body solar-feature__body--next">
              The power is used on site first, running production lines and facilities during the day when demand is
              highest. Surplus power is stored in battery storage or supplied to the grid.
            </p>
            <dl className="solar-facts">
              {FACTS.map((fact) => (
                <div className="solar-facts__row" key={fact.term}>
                  <dt className="solar-facts__term">{fact.term}</dt>
                  <dd className="solar-facts__detail">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="page-section">
        <SectionHeading title="Why industrial roofs suit solar" text="Large roofs, daytime demand and no extra land" />
        <div className="reason-grid">
          {REASONS.map((reason) => (
            <div className="reason-card" key={reason.title}>
              {reason.icon}
              <h3 className="reason-card__title">{reason.title}</h3>
              <p className="reason-card__text">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          title="Where the power goes"
          text="Used on site first; the surplus is stored or sent to the grid"
        />
        <div className="flow">
          {FLOW.map((column, index) => (
            <Fragment key={column[0]?.title ?? index}>
              {index > 0 && (
                <div className="flow__arrow" aria-hidden="true">
                  <ArrowRightIcon />
                </div>
              )}
              <div className={cn('flow__column', column.length > 1 && 'flow__column--stack')}>
                {column.map((step) => (
                  <FlowCard key={step.title} {...step} />
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
