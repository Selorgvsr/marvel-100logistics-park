import type { CSSProperties, ReactNode } from 'react';

/* ================================================================== */
/* Raster icons used inside lavender tiles and cards — the design's    */
/* own uploads, exported from the design project. The design asset id */
/* of each file is noted on the right.                                 */
/* ================================================================== */

import offerLand from './offer-land.png'; //                    cff40f5d5b39776372987b81d9cd82f8
import offerLeasing from './offer-leasing.png'; //              9cb292362647a771c91c6b1804437bf1
import offerGreen from './offer-green.png'; //                  9df10855ef1c1920fbff8a0532c2c6ed
import designFitout from './design-fitout.png'; //              be7b90d6669a3df55fc97c5bebab383b
import ecoMaterials from './eco-materials.png'; //              01eef1fb36d437953772b98dac6d3a32
import gradeABuilding from './grade-a-building.png'; //         72d8fc3013af2d305428191bbed8ee28
import roofingCladding from './roofing-cladding.png'; //        830b324272175a291e28b95da39e401d
import builtOnTime from './built-on-time.png'; //               0ccca95a5dd9f50e7d702f8f6effbeb2
import siteSelection from './site-selection.png'; //            bd60d317cf93250ece1b2f01ec9a89e6
import legalNorms from './legal-norms.png'; //                  6db92fbc5fb0bfa682d1588272862215
import transportNetwork from './transport-network.png'; //      8883d2b039e2dbce46e2fd97e851938d
import marketInsights from './market-insights.png'; //          3f520595716c25d824daf0cd53676070
import developmentPotential from './development-potential.png'; // 6a501fa005edd1f246ec3cd514cd2a88
import investmentExpansion from './investment-expansion.png'; // 1be1536dae82729745c9a5ffac08b607
import infrastructurePolicy from './infrastructure-policy.png'; // 9f5e9adf90e16643f98ee94afc450eac
import supplyChainGrowth from './supply-chain-growth.png'; //   261143108ca2e0afb532fb2fef8ba9c9
import aGradeWarehousing from './a-grade-warehousing.png'; //   114b185c20fcd196c5180ad5601e08eb
import ecommerceDemand from './ecommerce-demand.png'; //        3246bd60865126c85de3667a030fbe72
import rentalYield from './rental-yield.png'; //                9466589897598708f3f874b9fce40994
import landLocation from './land-location.png'; //              fcbb9e37d301b055b873f245b36dca57
import construction from './construction.png'; //              94c7ef13af7fdd18c18e27caaefcea5e
import maintenance from './maintenance.png'; //                9ec830718fa2985a25e737c748697828
import strategicLocation from './strategic-location.png'; //    de1fdcc01da1d3cd6c6f148d8ecfedd6
import renewableEnergy from './renewable-energy.png'; //        324b481b9f7519bb37c830412503a030
import greenBuilding from './green-building.png'; //            e3a0495657181be9700c95b9acb6c11a
import smartAutomation from './smart-automation.png'; //        5200616b6042151ca1d2ca0d4255ecbb
import wasteManagement from './waste-management.png'; //        5372b489160df7acc4e5b0306ef3a4ab

export const iconImages = {
  offerLand,
  offerLeasing,
  offerGreen,
  designFitout,
  ecoMaterials,
  gradeABuilding,
  roofingCladding,
  builtOnTime,
  siteSelection,
  legalNorms,
  transportNetwork,
  marketInsights,
  developmentPotential,
  investmentExpansion,
  infrastructurePolicy,
  supplyChainGrowth,
  aGradeWarehousing,
  ecommerceDemand,
  rentalYield,
  landLocation,
  construction,
  maintenance,
  strategicLocation,
  renewableEnergy,
  greenBuilding,
  smartAutomation,
  wasteManagement,
} as const;

/* ================================================================== */
/* Inline SVG icons, copied path-for-path from the design.             */
/* ================================================================== */

interface IconProps {
  size?: number;
  /** Stroke/fill colour; defaults to the brand accent. */
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

function StrokeIcon({
  size = 24,
  color = 'var(--color-accent)',
  strokeWidth = 1.6,
  className,
  style,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{ color, ...style }}
    >
      {children}
    </svg>
  );
}

export const SunIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </StrokeIcon>
);

export const RecycleIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L7.5 9" />
    <path d="M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7L19 13" />
    <path d="M14 16l-3 3 3 3" />
    <path d="M8.3 13.6L7.5 9 3 10.2" />
    <path d="M9.3 5.9L11 3a1.8 1.8 0 0 1 3 0l3.5 6" />
    <path d="M13.4 9.3L17.5 9l1.2-4.4" />
  </StrokeIcon>
);

export const CarIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M5 17h14M3 13l2-6h14l2 6v4H3z" />
    <circle cx="7.5" cy="17" r="1.8" />
    <circle cx="16.5" cy="17" r="1.8" />
  </StrokeIcon>
);

export const BoltIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
  </StrokeIcon>
);

export const DocumentIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h8" />
  </StrokeIcon>
);

export const GridIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </StrokeIcon>
);

export const TrendUpIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </StrokeIcon>
);

export const HomeIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
  </StrokeIcon>
);

export const ShieldIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
  </StrokeIcon>
);

export const BuildingIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect x="5" y="3" width="14" height="18" rx="1" />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
  </StrokeIcon>
);

export const ChipIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </StrokeIcon>
);

export const PieChartIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M21 12A9 9 0 1 1 12 3v9z" />
    <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
  </StrokeIcon>
);

export const HandshakeIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M2 12l4-4 4 2 3-2 3 1 4-2 2 5-4 4-3-1-3 3-3-2-3 1z" />
  </StrokeIcon>
);

/** Flow arrow used between the solar "where the power goes" cards. */
export const ArrowRightIcon = ({ size = 28, color = 'currentColor', className }: IconProps) => (
  <StrokeIcon size={size} color={color} strokeWidth={2} className={className}>
    <path d="M4 12h15M14 6l6 6-6 6" />
  </StrokeIcon>
);

/** Long thin arrow used in the home "View More" buttons. */
export const ArrowLongIcon = ({ className }: Pick<IconProps, 'className'>) => (
  <svg
    width="20"
    height="10"
    viewBox="0 0 20 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    aria-hidden="true"
    className={className}
  >
    <path d="M0 5h18M14 1l4 4-4 4" />
  </svg>
);

export const MailIcon = ({
  size = 26,
  withFolds = false,
  className,
  style,
}: Pick<IconProps, 'size' | 'className' | 'style'> & { withFolds?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
    className={className}
    style={style}
  >
    <rect x="2.5" y="5" width="19" height="14" rx="1" />
    <path d={withFolds ? 'M3 6l9 7 9-7M3 18l6.5-6M21 18l-6.5-6' : 'M3 6l9 7 9-7'} />
  </svg>
);

export const PhoneIcon = ({ size = 24, className, style }: Pick<IconProps, 'size' | 'className' | 'style'>) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
    style={style}
  >
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);

export const CopyrightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="var(--color-text)" strokeWidth="1.5" aria-hidden="true">
    <circle cx="10" cy="10" r="8.5" />
    <path d="M12.8 7.6a3.6 3.6 0 1 0 0 4.8" />
  </svg>
);

export const PlusIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M4 11h14M11 4v14" />
  </svg>
);

export const MinusIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M4 11h14" />
  </svg>
);
