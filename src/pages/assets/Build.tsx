import { iconImages } from '@/assets/icons';
import { images } from '@/assets/images';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IconTileRow } from '@/components/common/IconTile';
import { IntroText } from '@/components/common/IntroText';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { IconTileItem, StepTabItem } from '@/types';

const PILLARS: IconTileItem[] = [
  { icon: iconImages.designFitout, iconHeight: 56, label: 'Design Fit out' },
  { icon: iconImages.ecoMaterials, label: <>Eco-friendly<br />materials</> },
  { icon: iconImages.gradeABuilding, label: <>Grade A<br />Building</> },
  { icon: iconImages.roofingCladding, label: <>Roofing &amp;<br />Cladding</> },
  { icon: iconImages.builtOnTime, label: <>Built on<br />Time</> },
];

const STEPS: StepTabItem[] = [
  {
    label: 'Site location',
    title: 'Site location',
    image: images.sitePrepared,
    alt: 'Aerial view of a prepared site next to a warehouse',
    text: 'We evaluate site suitability for warehouse construction by analyzing terrain stability, infrastructure readiness, and compliance with environmental standards. Our process ensures the location supports efficient operations and future scalability. This guarantees a strong foundation for warehouse development.',
  },
  {
    label: 'Design fitout',
    title: 'Design fitout',
    image: images.warehouseInterior,
    alt: 'Warehouse interior with racking and stacked goods',
    text: "We design every layout around how the warehouse will run — docks, racking, circulation and natural lighting — and fit out each space to the occupier's operational needs.",
  },
  {
    label: 'Materials',
    title: 'Materials',
    image: images.warehouseRoofs,
    alt: 'Warehouse roofs with metal cladding',
    text: 'We build with premium, eco-friendly materials chosen for durability and a reduced environmental footprint, from the structure through to roofing and cladding.',
  },
  {
    label: 'A grade',
    title: 'A grade',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse with loading bays',
    text: 'Every facility is built to A-grade standards, with modern infrastructure and full compliance with industry and safety norms.',
  },
  {
    label: 'Timing completion',
    title: 'Timing completion',
    image: images.warehouseAisle,
    alt: 'Completed warehouse aisle with racking',
    text: 'Construction is planned and managed to deliver every project on time, so occupiers can begin operations as scheduled.',
  },
  {
    label: 'Green warehousing',
    title: 'Green warehousing',
    image: images.solarRooftop,
    alt: 'Rooftop solar panels at sunrise',
    text: 'Solar power integration, smart automation, and advanced water conservation systems make our warehouses both sustainable and cost-effective.',
  },
];

export default function Build() {
  useDocumentTitle('Build asset');

  return (
    <>
      <HeroBanner
        image={images.warehouseInterior}
        title="Shaping the Future: Next-Gen Warehouse Construction."
        shadow="soft"
        contentPadding="24px 6%"
      />

      <IntroText maxWidth={1280}>
        We specialize in building efficient warehouses through modern design, premium materials, and cutting-edge
        automation. Our process covers everything—from site preparation and sustainable practices to full industry
        compliance. This approach ensures we deliver durable, optimized spaces that enable smooth, efficient
        operations.
      </IntroText>

      <IconTileRow items={PILLARS} ariaLabel="How we build" paddingTop={140} />

      <StepTabs
        title="Build Asset"
        items={STEPS}
        ariaLabel="Warehouse build steps"
        marginTop={122}
        padding="46px 24px 30px"
        maxWidth={1248}
        gapX={90}
        panelMaxWidth={700}
        imageAspect="700 / 277"
      />
    </>
  );
}
