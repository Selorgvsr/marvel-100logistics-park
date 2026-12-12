import { iconImages } from '@/assets/icons';
import { images } from '@/assets/images';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IconTileRow } from '@/components/common/IconTile';
import { IntroText } from '@/components/common/IntroText';
import { StepTabs } from '@/components/common/StepTabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { IconTileItem, StepTabItem } from '@/types';

const APPROACH: StepTabItem[] = [
  {
    label: 'Location & design implementation',
    title: 'Location & design implementation',
    image: images.siteAerial,
    alt: 'Aerial view of a prepared site next to a warehouse',
    text: 'Strategically positioned warehouses enhance accessibility, reducing transportation costs and emissions. Thoughtful design integrates natural lighting and ventilation, improving energy efficiency while minimizing environmental impact.',
  },
  {
    label: 'Material used',
    title: 'Material used',
    image: images.warehouseRoofs,
    alt: 'Warehouse roofs with metal cladding',
    text: 'We use green building materials for lasting durability and a reduced environmental footprint, enhancing the life of every structure we build.',
  },
  {
    label: 'Renewable energy',
    title: 'Renewable energy',
    image: images.solarRooftop,
    alt: 'Rooftop solar panels at sunrise',
    text: 'Solar power integration supplies clean energy to our warehouses, lowering emissions and operating costs.',
  },
  {
    label: 'Water conservation & waste water management',
    title: 'Water conservation & waste water management',
    image: images.waterChannelRoad,
    alt: 'Road beside a water channel near a warehousing site',
    text: 'Advanced water conservation systems and waste water management reduce consumption and keep our parks efficient and responsible.',
  },
  {
    label: 'Green warehousing',
    title: 'Green warehousing',
    image: images.warehouseAGrade,
    alt: 'A-grade warehouse with loading bays',
    text: 'Combining strategic location, green materials, renewable energy and smart automation, our warehouses are built to be both sustainable and cost-effective.',
  },
];

const PILLARS: IconTileItem[] = [
  { icon: iconImages.strategicLocation, label: <>Strategic<br />Location</> },
  { icon: iconImages.renewableEnergy, label: <>Renewable<br />Energy</> },
  { icon: iconImages.greenBuilding, label: <>Green<br />Building</> },
  { icon: iconImages.smartAutomation, label: <>Smart<br />Automation</> },
  { icon: iconImages.wasteManagement, iconHeight: 56, label: <>Waste<br />Management</> },
];

export default function Sustainability() {
  useDocumentTitle('Sustainability');

  return (
    <>
      <HeroBanner
        image={images.heroSustainability}
        title={
          <>
            Smart Leasing - Strategic Management
            <br />
            Sustainable Growth.
          </>
        }
        contentPadding="24px 10%"
      />

      <IntroText paddingTop={42} maxWidth={1252}>
        As businesses shift toward sustainability, we lead with strategic location planning to cut transportation
        emissions and boost efficiency. We use green building materials for lasting durability and a reduced
        environmental footprint. With solar power integration, smart automation, and advanced water conservation
        systems, our warehouses are built to be both sustainable and cost-effective.
      </IntroText>

      <StepTabs
        title="Our Approach to Sustainable Warehousing"
        items={APPROACH}
        ariaLabel="Sustainability approach"
        marginTop={52}
        padding="44px 24px 40px"
        maxWidth={1264}
        listOffset={6}
        panelMaxWidth={700}
        imageAspect="700 / 278"
      />

      <IconTileRow items={PILLARS} ariaLabel="Sustainability pillars" paddingTop={72} />
    </>
  );
}
