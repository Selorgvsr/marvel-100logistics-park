import { images } from '@/assets/images';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IntroText } from '@/components/common/IntroText';
import { SectionHeading } from '@/components/common/SectionHeading';
import { StageCardGrid } from '@/components/common/StageCard';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FaqItem, StageItem, StepTabItem } from '@/types';

const STAGES: StageItem[] = [
  {
    range: '0–20%',
    percent: 15,
    title: 'Started Projects',
    text: 'Land acquired, foundation work begun.',
    cta: 'Submit Site Details',
  },
  {
    range: '20–50%',
    percent: 40,
    title: 'Semi-Completed Projects',
    text: 'Structural work and construction in progress.',
    cta: 'Upload Progress Report',
  },
  {
    range: '50–70%',
    percent: 65,
    title: 'Halfway Through',
    text: 'Roofing, cladding and finishing underway.',
    cta: 'Schedule Site Visit',
  },
  {
    range: '90–100%',
    percent: 95,
    title: 'Completed Projects',
    text: 'Ready for occupancy with active tenants.',
    cta: 'Share Asset Valuation',
  },
];

const ASSET_TYPES: StepTabItem[] = [
  {
    label: 'Warehouses & Industrial Sheds',
    title: 'Warehouses & Industrial Sheds',
    image: images.warehouseAGrade,
    alt: 'Warehouse with loading bays',
    text: 'We acquire warehouses and industrial sheds from third-party owners and reposition them into high-performing logistics assets.',
    more: 'Our team evaluates properties with strong infrastructure but underused potential, then upgrades them for modern occupiers — from fire safety compliance to smart automation. Every acquisition goes through full due diligence: zoning, valuation and legal verification.',
  },
  {
    label: 'Logistics Parks',
    title: 'Logistics Parks',
    image: images.highwayLand,
    alt: 'Logistics park beside a highway',
    text: 'We identify logistics parks with a location advantage that need modern repositioning.',
    more: 'We revitalize infrastructure, improve circulation and curate a stronger tenant mix, turning underperforming parks into thriving logistics hubs. Each acquisition is backed by market intelligence and ROI projection.',
  },
  {
    label: 'Highway-Front Units',
    title: 'Highway-Front Units',
    image: images.highway,
    alt: 'Divided highway',
    text: 'We acquire units on national highways and key corridors and raise their value through design and functionality upgrades.',
    more: "Many such properties have excellent access but lack modern specifications — that's where our expertise steps in. Through targeted marketing, we ensure rapid re-leasing or resale.",
  },
  {
    label: 'Industrial Land Parcels',
    title: 'Industrial Land Parcels',
    image: images.landAerial,
    alt: 'Cleared land parcel',
    text: 'We buy land parcels of 20 to 100 acres with good connectivity and clear title, ready for warehousing development.',
    more: 'Our process covers industrial approvals, legal and statutory obligations and planning, so every parcel becomes a scalable, future-ready park.',
  },
  {
    label: 'Mixed-Use Industrial Blocks',
    title: 'Mixed-Use Industrial Blocks',
    image: images.sitePrepared,
    alt: 'Prepared site next to a warehouse',
    text: 'We acquire blocks with multi-segment potential — storage, light manufacturing and distribution — and reposition them with modern design and technology.',
    more: 'We work with fund managers, developers and institutional partners to execute sales, leases or REIT integrations, turning ageing structures into high-value assets.',
  },
];

const FAQS: FaqItem[] = [
  {
    question: 'What documents are needed for property evaluation?',
    answer:
      'Title documents, approvals, site plans and, for completed assets, current lease details. Share what you have through the contact form and our team will tell you what else is needed.',
  },
  {
    question: 'How long does the evaluation process take?',
    answer:
      'It depends on the asset and the documents available. We will give you a timeline once we have reviewed your property details.',
  },
  {
    question: 'What types of properties are preferred?',
    answer:
      "Warehouses, industrial sheds, logistics parks, highway-front units and industrial land parcels in and around Chennai's logistics hubs.",
  },
  {
    question: 'How do you determine the property valuation?',
    answer:
      'We look at location, connectivity, construction stage, specifications, approvals, existing tenancy and market demand.',
  },
  {
    question: 'What deal structures do you offer?',
    answer:
      'Outright purchase, joint development and other structures, depending on the asset. We will discuss the best option with you.',
  },
];

export default function Sell() {
  useDocumentTitle('Sell');

  return (
    <>
      <HeroBanner
        variant="overlay"
        image={images.landAerial}
        background="plum"
        minHeight={340}
        titleSize={44}
        titleLineHeight={1.25}
        title={
          <>
            Unlock Value from Your Warehouse Asset
            <br />
            Direct Acquisition
          </>
        }
      />

      <IntroText>
        Sell your warehouse, industrial shed, logistics park or land parcel directly to us. We purchase assets at
        every stage of development, with a transparent evaluation process, competitive pricing and expert guidance
        throughout the selling process.
      </IntroText>

      <section className="page-section">
        <SectionHeading
          title="Project Stage Segmentation"
          text="We purchase properties at every stage of development with a tailored evaluation process and competitive pricing"
        />
        <StageCardGrid items={STAGES} />
      </section>

      <StepTabs
        title="Asset Type Categories"
        subtitle="We acquire and enhance diverse warehousing assets — transforming existing properties into high-performance investment opportunities."
        items={ASSET_TYPES}
        ariaLabel="Asset types we acquire"
      />

      <section className="page-section">
        <SectionHeading
          title="Frequently Asked Questions"
          text="Answers to common questions about our property acquisition process"
        />
      </section>

      <FaqAccordion items={FAQS} />
    </>
  );
}
