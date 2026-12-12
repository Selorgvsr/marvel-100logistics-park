import type { ReactNode } from 'react';
import {
  CarIcon,
  DocumentIcon,
  GridIcon,
  HomeIcon,
  RecycleIcon,
  ShieldIcon,
  SunIcon,
  TrendUpIcon,
  BoltIcon,
} from '@/assets/icons';
import { images } from '@/assets/images';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IntroText } from '@/components/common/IntroText';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SplitFeatureList } from '@/components/common/SplitFeature';
import { StageCardGrid } from '@/components/common/StageCard';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FaqItem, SplitFeatureItem, StageItem, StepTabItem } from '@/types';

const STAGES: StageItem[] = [
  { range: 'Ready', percent: 100, title: 'Ready to Occupy', text: 'Completed warehouses with all amenities.', cta: 'Buy Now' },
  { range: '85–95%', percent: 90, title: 'Nearing Completion', text: 'Finishing work in progress.', cta: 'Schedule Site Visit' },
  { range: '40–70%', percent: 60, title: 'Under Construction', text: 'Structural work ongoing.', cta: 'Request Project Brief' },
  {
    range: 'Early stage',
    percent: 25,
    title: 'Pre-Launch',
    text: 'Planning stage with early-bird pricing available.',
    cta: 'Register Interest',
  },
];

const CATEGORIES: StepTabItem[] = [
  {
    label: 'Grade A Warehouses',
    title: 'Step into the future of warehousing',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse with loading bays',
    text: 'Our Grade A warehouses are built for performance, reliability and presence — modern infrastructure, high-speed connectivity, green energy systems and customizable fit-outs.',
    more: "We offer spaces from compact storage units to multi-acre facilities, with docking bays, fire safety systems, security surveillance and energy-efficient lighting. Invest in warehouses that don't just store goods — they power supply chains.",
  },
  {
    label: 'Industrial & Logistics Parks',
    title: 'The evolution of enterprise',
    image: images.highwayLand,
    alt: 'Logistics park beside a highway',
    text: 'Our industrial and logistics parks are integrated environments built for growth — multiple sheds, shared amenities, landscaped open zones, EV parking and digital infrastructure.',
    more: 'They support e-commerce, third-party logistics, manufacturing and distribution with scalable, plug-and-play setups. With renewable energy, smart surveillance and sustainable construction, these parks are future-ready spaces built to global standards.',
  },
  {
    label: 'Built-to-Suit Facilities',
    title: 'Designed around your operations',
    image: images.warehouseInterior,
    alt: 'Warehouse interior with racking',
    text: 'Built-to-suit facilities are designed for versatility — from cold storage and fulfilment centres to light manufacturing and spare-parts hubs.',
    more: 'Wide circulation, ample parking, safety systems and efficient layouts invite growth, connection and constant movement. These are more than buildings; they are operating ecosystems tailored to each occupier.',
  },
  {
    label: 'Highway-Front Units',
    title: 'The pulse of logistics',
    image: images.highway,
    alt: 'Highway near a warehousing park',
    text: 'Located on national highways and the Chennai–Bengaluru corridor, these units offer unmatched visibility and accessibility for brands that move fast.',
    more: 'Infrastructure includes ample parking, power backup and modern sheds. For investors, these are income-generating assets with strong resale and rental potential.',
  },
  {
    label: 'Sustainable Warehousing',
    title: 'Where efficiency meets sustainability',
    image: images.solarRooftop,
    alt: 'Rooftop solar panels',
    text: 'Smart layouts, natural lighting and ventilation, solar rooftops and water conservation systems make these assets sustainable and cost-effective.',
    more: 'These are not just industrial properties — they are long-term assets engineered for operational efficiency, tenant demand and long-term revenue.',
  },
];

const ESG_FEATURES: Array<{ label: string; icon: ReactNode }> = [
  { label: 'Solar-powered infrastructure', icon: <SunIcon size={40} /> },
  { label: 'Carbon credit eligibility', icon: <RecycleIcon size={40} /> },
  { label: 'EV-ready parking', icon: <CarIcon size={40} /> },
  { label: 'Redundant power connections', icon: <BoltIcon size={40} /> },
  { label: 'REIT-grade documentation', icon: <DocumentIcon size={40} /> },
  { label: 'Unit-wise ownership', icon: <GridIcon size={40} /> },
];

const ESG_HIGHLIGHTS = [
  { title: 'Solar Infrastructure', text: 'Generate 30–40% energy savings', image: images.solarRooftop },
  { title: 'Carbon Monetization', text: 'Earn 5–8% additional returns', image: images.siteAerial },
];

const INVESTORS: SplitFeatureItem[] = [
  {
    tag: 'Institutional Investors',
    title: 'Scale, stability and long-term yield',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse',
    paragraphs: [
      'We offer A-grade warehouses and logistics parks with predictable income streams and low vacancy risk.',
      'Each project is backed by professional management, compliance transparency and sustainable design that attracts top corporate tenants.',
    ],
    closing: 'Partner with us to access large-scale, REIT-ready warehousing investments.',
  },
  {
    tag: 'Corporate Occupiers',
    title: 'More than space — an ecosystem',
    image: images.warehouseAisle,
    alt: 'Warehouse aisle with racking',
    paragraphs: [
      'We design tailor-made warehousing for established brands and emerging enterprises alike, with room to expand, smart energy systems and world-class maintenance.',
      'From leasing a single unit to owning an entire facility, we provide strategic solutions that improve efficiency.',
    ],
    closing: 'Run your operations from a location built for growth, innovation and sustainability.',
  },
  {
    tag: 'HNIs / Family Offices',
    title: 'Secure, appreciating assets',
    image: images.landAerial,
    alt: 'Land prepared for a warehousing park',
    paragraphs: [
      'Invest in premium warehouse units or long-term leasing ventures that generate stable rental yields.',
      'We curate investment plans — from single-unit ownership to multi-asset portfolios — designed for legacy creation.',
    ],
    closing: 'Turn your investment into a legacy of growth, purpose and prestige.',
  },
  {
    tag: 'REITs & Funds',
    title: 'Scalable, income-generating assets',
    image: images.partnerSelection,
    alt: 'Selecting the right partner',
    paragraphs: [
      'Our developments meet investment-grade benchmarks — audited, compliant and built for long-term rental yields.',
      'With transparent financial structures, asset management systems and energy-efficient operations, our projects deliver sustainable returns and carbon credits.',
    ],
    closing: 'The future of warehouse investing is collaborative, clean and data-driven.',
  },
];

const HIGHLIGHTS: Array<{ value: string; label: string; caption: string; icon: ReactNode }> = [
  { value: '8–12%', label: 'Rental Yield Potential', caption: 'Annual rental returns', icon: <TrendUpIcon size={40} /> },
  { value: '85%', label: 'Lease-Ready Units', caption: 'Pre-leased occupancy', icon: <HomeIcon size={40} /> },
  { value: '30%', label: 'ESG Impact', caption: 'Carbon footprint reduction', icon: <SunIcon size={40} /> },
  { value: '15–25%', label: 'Asset Appreciation', caption: 'Expected IRR over 5 years', icon: <ShieldIcon size={40} /> },
];

const FAQS: FaqItem[] = [
  {
    question: 'Can I buy individual warehouse units or an entire park?',
    answer:
      'Both. You can buy a single warehouse unit, a full building or a complete park, depending on your investment goals and budget. Our team will share the units available in each project.',
  },
  {
    question: 'What ESG features do the warehouses offer?',
    answer:
      'Our warehouses include solar-powered infrastructure, EV-ready parking, energy-efficient lighting and water conservation systems, and are eligible for carbon credits. Ask us for the details of each project.',
  },
  {
    question: "What's the process for site visits and due diligence?",
    answer:
      'Book a site visit through the contact form. We then share the project documents — title, approvals and specifications — so you can complete your due diligence before committing.',
  },
  {
    question: 'What financing options are available?',
    answer:
      'Speak to our team about payment plans and financing options for each project. We will guide you through the options that suit your investment.',
  },
];

export default function Buy() {
  useDocumentTitle('Buy');

  return (
    <>
      <HeroBanner
        variant="overlay"
        image={images.warehouseAGrade}
        background="plum"
        minHeight={340}
        titleSize={44}
        titleLineHeight={1.25}
        title={
          <>
            Buy High-Value Warehousing Assets
            <br />
            Directly from Us
          </>
        }
      />

      <IntroText>
        Own premium, A-grade warehousing assets in Chennai&apos;s key logistics hubs — built for secure asset
        appreciation and steady rental income. Choose from ready-to-occupy warehouses to pre-launch projects, each
        backed by full regulatory compliance and sustainable design.
      </IntroText>

      <section className="page-section">
        <SectionHeading
          title="Development Stages"
          text="Choose properties based on completion status and investment timeline"
        />
        <StageCardGrid items={STAGES} />
      </section>

      <StepTabs
        title="Asset Categories"
        subtitle="Discover premium warehousing assets across diverse categories."
        items={CATEGORIES}
        ariaLabel="Asset categories"
      />

      <section className="page-section">
        <SectionHeading
          title="ESG Value Additions"
          text="Sustainable features that enhance property value and generate additional revenue streams"
        />
        <div className="esg-grid">
          {ESG_FEATURES.map((feature) => (
            <div className="esg-tile" key={feature.label}>
              {feature.icon}
              <div className="esg-tile__label">{feature.label}</div>
            </div>
          ))}
        </div>
        <div className="image-cards">
          {ESG_HIGHLIGHTS.map((card) => (
            <div className="image-card" key={card.title}>
              <img className="image-card__image" src={card.image} alt="" />
              <div className="image-card__overlay">
                <h3 className="image-card__title">{card.title}</h3>
                <p className="image-card__text">{card.text}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionHeading
          title="Tailored for Every Investor"
          text="Customized investment opportunities designed to match diverse investor goals — from institutional stability to corporate expansion and family wealth creation."
        />
        <SplitFeatureList items={INVESTORS} />

        <SectionHeading
          title="Investment Highlights"
          text="Key metrics that demonstrate the value of our warehousing assets"
        />
        <div className="stat-grid">
          {HIGHLIGHTS.map((stat) => (
            <div className="stat-card" key={stat.label}>
              {stat.icon}
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__label">{stat.label}</div>
              <div className="stat-card__caption">{stat.caption}</div>
            </div>
          ))}
        </div>

        <SectionHeading
          title="Frequently Asked Questions"
          text="Common questions from buyers about our warehousing investments"
        />
      </section>

      <FaqAccordion items={FAQS} />
    </>
  );
}
