import type { ReactNode } from 'react';
import {
  BoltIcon,
  BuildingIcon,
  ChipIcon,
  HandshakeIcon,
  PieChartIcon,
  RecycleIcon,
  ShieldIcon,
  SunIcon,
  TrendUpIcon,
} from '@/assets/icons';
import { images } from '@/assets/images';
import { HeroBanner } from '@/components/common/HeroBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SplitFeatureList } from '@/components/common/SplitFeature';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { SplitFeatureItem } from '@/types';

const STREAMS: SplitFeatureItem[] = [
  {
    title: 'Property Sales',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse',
    paragraphs: [
      'Property sales are the cornerstone of our revenue strategy — delivering high-value, turnkey warehousing assets to investors and end users. We acquire, develop and market properties with premium specifications and a superior location advantage.',
      'Every project goes through meticulous planning and compliance verification. Data-driven market analysis ensures competitive pricing, and by selling individual units or complete parks we optimize financial returns. Every transaction is backed by transparency and trust.',
    ],
  },
  {
    title: 'Lease Agreements',
    image: images.warehouseRoofs,
    alt: 'Warehouse roofs',
    paragraphs: [
      'Lease agreements form a stable, recurring revenue source — letting businesses occupy premium warehouse space on flexible terms. Leases are customized to tenant size, duration and operational needs, with legal and financial frameworks that ensure smooth, long-term occupancy.',
      'Leases include high-quality infrastructure — parking, utilities, security and smart building systems. Lease revenue provides predictable cash flow while preserving asset value.',
    ],
  },
  {
    title: 'Rental Income',
    image: images.warehouseAisle,
    alt: 'Warehouse aisle with racking',
    paragraphs: [
      'Our rental income strategy ensures continuous cash flow from high-value warehousing assets rented to e-commerce, logistics and manufacturing occupiers. We maintain and manage every facility for operational excellence and tenant satisfaction.',
      'Smart systems track occupancy, payments and lease terms, and dynamic pricing reflects location and demand. Rental income complements property sales and lease agreements for a balanced, long-term, predictable and scalable revenue model.',
    ],
  },
];

const PLAN: Array<{ number: string; title: string; text: string; outcome: string; icon: ReactNode }> = [
  {
    number: '01',
    title: 'Invest Securely',
    text: 'Start your journey with us. Invest in premium warehousing assets with complete transparency and security.',
    outcome: '→ Secure & Transparent',
    icon: <ShieldIcon size={44} />,
  },
  {
    number: '02',
    title: 'Receive Returns',
    text: 'Get your invested amount plus attractive interest. Guaranteed returns you can count on.',
    outcome: '→ Attractive Returns',
    icon: <TrendUpIcon size={44} />,
  },
  {
    number: '03',
    title: 'Enjoy Benefits',
    text: 'Own freehold property and enjoy steady, long-term rental income. Long-term wealth creation.',
    outcome: '→ Long-Term Wealth',
    icon: <BuildingIcon size={44} />,
  },
];

const SUSTAINABILITY_STREAMS: Array<{ title: string; text: string; icon: ReactNode }> = [
  { title: 'Solar Power Generation', text: 'On-site energy production', icon: <SunIcon size={32} /> },
  {
    title: 'Carbon Credit Monetization',
    text: 'ESG-aligned income from green infrastructure',
    icon: <RecycleIcon size={32} />,
  },
];

const OPPORTUNITIES: Array<{ title: string; text: string; image: string; icon: ReactNode; points: string[] }> = [
  {
    title: 'Smart Warehouse Services',
    text: 'AI, IoT and BMS optimization services',
    image: images.warehouseInterior,
    icon: <ChipIcon size={26} />,
    points: ['Energy optimization', 'Predictive maintenance', 'Tenant analytics'],
  },
  {
    title: 'REIT-Compatible Rental Yield',
    text: 'Institutional-grade investment packaging',
    image: images.warehouseAGrade,
    icon: <PieChartIcon size={26} />,
    points: ['Professional management', 'Quarterly distributions', 'Tax efficiency'],
  },
  {
    title: 'Joint Development Partnerships',
    text: 'Asset enhancement collaborations',
    image: images.sitePrepared,
    icon: <HandshakeIcon size={26} />,
    points: ['Risk sharing', 'Expertise leverage', 'Market expansion'],
  },
];

export default function RevenueModel() {
  useDocumentTitle('Business revenue model');

  return (
    <>
      <HeroBanner
        variant="overlay"
        image={images.heroAbout}
        background="plum"
        minHeight={340}
        titleSize={44}
        titleLineHeight={1.25}
        title="How We Generate Revenue"
        subtitle="Imagine owning a freehold property that appreciates over time, bringing you continuous rental income and growing your wealth effortlessly."
      />

      <section className="page-section">
        <SectionHeading title="Primary Revenue Streams" text="Core income generators driving sustainable business growth" />
        <SplitFeatureList items={STREAMS} />

        <SectionHeading
          title="Our Investment Plan"
          text="Your path to financial peace — follow these 3 simple steps to secure your financial future"
        />
        <div className="plan-grid">
          {PLAN.map((step) => (
            <div className="plan-card" key={step.number}>
              <div className="plan-card__top">
                {step.icon}
                <span className="plan-card__number">{step.number}</span>
              </div>
              <h3 className="plan-card__title">{step.title}</h3>
              <p className="plan-card__text">{step.text}</p>
              <div className="plan-card__outcome">{step.outcome}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="revenue-band">
        <SectionHeading
          tone="dark"
          paddingTop={0}
          title="Sustainability Revenue Streams"
          text="ESG-aligned income from green infrastructure and sustainable practices"
        />
        <div className="green-streams">
          {SUSTAINABILITY_STREAMS.map((stream) => (
            <div className="green-stream" key={stream.title}>
              <div className="green-stream__row">
                <div className="green-stream__icon">{stream.icon}</div>
                <div>
                  <h3 className="green-stream__title">{stream.title}</h3>
                  <p className="green-stream__text">{stream.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SectionHeading
          tone="dark"
          paddingTop={90}
          title="Advanced Revenue Opportunities"
          text="Technology-driven and partnership-based income streams"
        />
        <div className="opportunities">
          {OPPORTUNITIES.map((item) => (
            <div className="opportunity" key={item.title}>
              <img className="opportunity__image" src={item.image} alt="" />
              <div className="opportunity__body">
                <div className="opportunity__heading">
                  {item.icon}
                  <h3 className="opportunity__title">{item.title}</h3>
                </div>
                <p className="opportunity__text">{item.text}</p>
                <ul className="opportunity__points">
                  {item.points.map((point) => (
                    <li key={point}>
                      <BoltIcon size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
