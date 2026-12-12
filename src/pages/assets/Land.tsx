import { iconImages } from '@/assets/icons';
import { images } from '@/assets/images';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IconTileRow } from '@/components/common/IconTile';
import { IntroText } from '@/components/common/IntroText';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { IconTileItem, StepTabItem } from '@/types';

const CRITERIA: IconTileItem[] = [
  { icon: iconImages.siteSelection, iconHeight: 50, label: <>Site<br />Selection</> },
  { icon: iconImages.legalNorms, label: <>Legal<br />norms</> },
  { icon: iconImages.transportNetwork, label: <>Transport<br />Network</> },
  { icon: iconImages.marketInsights, label: <>Market<br />Insights</> },
  { icon: iconImages.developmentPotential, label: <>Development<br />potential</> },
];

const STEPS: StepTabItem[] = [
  {
    label: 'Site location',
    title: 'Site location',
    image: images.highwayLand,
    alt: 'Aerial view of a highway beside cleared warehouse land',
    text: "The first step in land acquisition for a warehouse is site location. We focus on identifying strategic locations near transportation hubs, suppliers, and consumer bases to optimize supply chain efficiency. By assessing the site's terrain, infrastructure, and scalability, we ensure it meets unique business needs.",
  },
  {
    label: 'Industrial approval (legal and statutory obligations)',
    title: 'Industrial approval',
    image: images.landParcel,
    alt: 'Open land parcel cleared for development',
    text: 'Every parcel we acquire is cleared for industrial use. We secure the zoning, land-use and statutory approvals that warehousing needs, and verify title and documentation, so each site is fully compliant before development begins.',
  },
  {
    label: 'Acquisition in time frame',
    title: 'Acquisition in time frame',
    image: images.accessRoad,
    alt: 'Access road to a land parcel',
    text: 'We plan and close acquisitions on a defined schedule, coordinating due diligence, negotiation and registration so the land is ready for construction when our clients need it.',
  },
  {
    label: 'Marketability',
    title: 'Marketability',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse with loading bays',
    text: "We evaluate each site's market potential — demand from logistics, manufacturing and e-commerce occupiers, access to labour and connectivity — so the land holds long-term value.",
  },
  {
    label: 'Scalability',
    title: 'Scalability',
    image: images.highway,
    alt: 'Highway leading to a warehousing park',
    text: 'We secure large, contiguous land parcels of 20 to 100 acres that allow phased expansion, so a park can grow with its occupiers.',
  },
];

export default function Land() {
  useDocumentTitle('Land asset');

  return (
    <>
      <HeroBanner
        image={images.landAerial}
        title={
          <>
            Our Experience, Our Expertise, Our Efficiency —<br />
            Driving Excellence in Land Acquisition.
          </>
        }
        titleSize={36}
        shadow="soft"
        contentPadding="24px 8%"
      />

      <IntroText>
        In our warehousing development process, we carefully acquire land by prioritizing accessibility to key
        transportation hubs, infrastructure readiness, and full regulatory compliance. We ensure each location
        supports scalability and keeps us close to both our suppliers and consumers — laying the foundation for
        seamless, future-ready operations.
      </IntroText>

      <IconTileRow
        items={CRITERIA}
        ariaLabel="What we look for"
        paddingTop={132}
        gapX={50}
        labelColor="var(--color-primary-750)"
      />

      <StepTabs
        title="Land Asset"
        items={STEPS}
        ariaLabel="Land acquisition steps"
        marginTop={82}
        padding="46px 24px 42px"
        listOffset={10}
      />
    </>
  );
}
