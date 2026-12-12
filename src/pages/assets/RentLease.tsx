import { useState } from 'react';
import { iconImages, MinusIcon, PlusIcon } from '@/assets/icons';
import { images } from '@/assets/images';
import { FeatureCardGrid } from '@/components/common/FeatureCard';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IntroText } from '@/components/common/IntroText';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FeatureCardItem, StepTabItem } from '@/types';
import { cn } from '@/utils/helpers';

const REASONS: FeatureCardItem[] = [
  {
    icon: iconImages.landLocation,
    title: 'Land Location',
    text: 'We strategically assess and select prime land locations for warehouse leasing, ensuring accessibility, market advantage, and logistics efficiency.',
  },
  {
    icon: iconImages.construction,
    title: 'Construction',
    text: 'Our warehouse construction solutions focus on durability, functionality, and modern infrastructure to support seamless operations and scalability.',
  },
  {
    icon: iconImages.maintenance,
    title: 'Maintenance',
    text: 'We provide comprehensive warehouse maintenance services to uphold structural integrity, optimize performance, and ensure long-term operational efficiency.',
  },
];

const STEPS: StepTabItem[] = [
  {
    label: 'Identifying right clients',
    title: 'Identifying right clients',
    image: images.partnerSelection,
    alt: 'Magnifying glass highlighting one figure among many',
    text: 'We identify the right clients for warehouse solutions by analyzing market demand, industry requirements, and logistical needs. Our approach ensures targeted outreach, maximizing efficiency in sales and client acquisition.',
  },
  {
    label: 'Long term leasing',
    title: 'Long term leasing',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse with loading bays',
    text: 'We structure long-term lease agreements with flexible terms, giving occupiers stable, scalable space in prime locations and owners sustained rental yield.',
  },
];

const REQUIREMENTS = [
  {
    number: '01.',
    title: 'Standard Facilities',
    text: 'Designed for durability and efficiency with fixed specifications, ensuring consistent operational performance.',
    points: [
      'Ready-to-use A-grade warehouse spaces',
      'Fixed specifications for consistent performance',
      'Prime locations connected to national highways',
    ],
  },
  {
    number: '02.',
    title: 'Flexible Facilities',
    text: 'Customizable infrastructure allowing adaptability for evolving business needs and scalable operations.',
    points: ['Customizable layouts and fit-outs', 'Scalable space as your operations grow', 'Flexible lease agreements'],
  },
];

export default function RentLease() {
  useDocumentTitle('Rent & Lease asset');
  // Each requirement row expands independently, as in the design.
  const [openRows, setOpenRows] = useState<boolean[]>(() => REQUIREMENTS.map(() => false));

  const toggleRow = (index: number) =>
    setOpenRows((rows) => rows.map((open, i) => (i === index ? !open : open)));

  return (
    <>
      <HeroBanner
        image={images.warehouseRoofs}
        title={
          <>
            Driving Sustainable Growth Through Smart Asset
            <br />
            Leasing &amp; Management
          </>
        }
        contentPadding="24px 8%"
      />

      <IntroText paddingTop={42} maxWidth={1248} lineHeight={1.6}>
        We deliver end-to-end solutions for renting, leasing, and managing warehouse assets with unmatched efficiency
        and reliability. Our approach ensures smooth operations, maximized space utilization, and sustained long-term
        value.
      </IntroText>

      <section className="rent-why">
        <div className="rent-why__header">
          <h2 className="rent-why__title">
            Why lease
            <br />
            with us?
          </h2>
          <p className="rent-why__text">
            We provide reliable warehouse leasing solutions in India, ensuring prime locations, flexible agreements,
            and seamless management. Our expertise helps businesses optimize storage, logistics, and long-term
            scalability.
          </p>
        </div>
        <FeatureCardGrid items={REASONS} size="lg" marginTop={62} />
      </section>

      <StepTabs
        title="Marketing & Sales"
        items={STEPS}
        ariaLabel="Marketing and sales steps"
        marginTop={102}
        padding="40px 24px 50px"
        panelMaxWidth={700}
        imageAspect="700 / 277"
      />

      <section className="tenant">
        <div className="tenant__inner">
          <div className="tenant__header">
            <h2 className="tenant__title">
              Tenant
              <br />
              Requirements
            </h2>
            <p className="tenant__intro">
              We assess tenant requirements for Indian warehouses by analyzing storage needs, accessibility, and
              compliance with industry standards. Our approach ensures flexible leasing options, secure facilities,
              and optimized logistics support.
            </p>
          </div>

          <div className="tenant__list">
            {REQUIREMENTS.map((row, index) => {
              const open = openRows[index] ?? false;
              const detailsId = `tenant-details-${index}`;
              return (
                <div className={cn('tenant__row', index === 0 ? 'tenant__row--first' : 'tenant__row--last')} key={row.number}>
                  <div className="tenant__number">{row.number}</div>
                  <div className="tenant__content">
                    <h3 className="tenant__row-title">{row.title}</h3>
                    <p className="tenant__row-text">{row.text}</p>
                    {open && (
                      <ul className="tenant__points" id={detailsId}>
                        {row.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <button
                    type="button"
                    className="tenant__toggle"
                    aria-expanded={open}
                    aria-controls={open ? detailsId : undefined}
                    aria-label={`Show more about ${row.title}`}
                    onClick={() => toggleRow(index)}
                  >
                    {open ? <MinusIcon /> : <PlusIcon />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rent-maintenance">
        <div className="rent-maintenance__inner">
          <div className="rent-maintenance__text">
            <h2 className="rent-maintenance__title">Maintenance</h2>
            <p className="rent-maintenance__body">
              We ensure warehouse maintenance by focusing on safety across roofing, flooring, and electrical systems.
              Our services include structural inspections, fire-resistant flooring, and compliance with electrical
              safety standards. This guarantees a secure and reliable operational environment for businesses.
            </p>
          </div>
          <img
            className="rent-maintenance__image"
            src={images.warehouseAisle}
            alt="Warehouse aisle lined with stocked racking"
          />
        </div>
      </section>
    </>
  );
}
