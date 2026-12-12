import { iconImages } from '@/assets/icons';
import { images } from '@/assets/images';
import { FeatureCardGrid } from '@/components/common/FeatureCard';
import { HeroBanner } from '@/components/common/HeroBanner';
import { IntroText } from '@/components/common/IntroText';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FeatureCardItem } from '@/types';

const OFFERS: FeatureCardItem[] = [
  {
    icon: iconImages.offerLand,
    title: <>Comprehensive Land &amp;<br />Development Solutions</>,
    text: 'From strategic land acquisition to expert warehouse construction, we deliver future-ready infrastructure tailored to business needs.',
  },
  {
    icon: iconImages.offerLeasing,
    title: <>Flexible Leasing &amp; Asset<br />Management</>,
    text: 'We provide scalable leasing options and efficient asset management to optimize operational costs while ensuring long-term value.',
  },
  {
    icon: iconImages.offerGreen,
    title: <>Sustainable &amp; Automated<br />Warehousing</>,
    text: 'Our warehouses integrate green practices and automation for seamless functionality, sustainability, and compliance with industry standards.',
  },
];

export default function About() {
  useDocumentTitle('About Us');

  return (
    <>
      <HeroBanner
        image={images.heroAbout}
        title="Who We Are"
        paddingTop={60}
        maxWidth={1348}
        radius={44}
        aspectRatio="1348 / 615"
        titleSize={44}
        titleLineHeight={1.2}
        titleWeight={500}
        shadow="none"
        contentPadding="24px"
      />

      <IntroText paddingTop={46} maxWidth={1288}>
        With over two decades of experience in the construction industry, we lead the way in land acquisition,
        development, leasing, and asset management. Our tailored solutions are built for efficiency, sustainability,
        and full compliance—designed to meet the evolving needs of modern businesses. From concept to completion, we
        craft seamless, scalable spaces that fuel growth and spark innovation.
      </IntroText>

      <section className="about-row about-row--vision">
        <div className="about-row__inner">
          <div className="about-row__text">
            <h2 className="about-row__title">Our Vision</h2>
            <p className="about-row__body">
              To deliver sustainable, scalable, and compliant warehouse solutions through expertise in land
              acquisition, development, leasing, and asset management. We strive to enhance operational efficiency and
              foster business growth with innovative, tailored infrastructure.
            </p>
          </div>
          <img
            className="about-row__image"
            src={images.vision}
            alt="Hand touching a Vision icon on a digital interface"
          />
        </div>
      </section>

      <section className="about-row about-row--mission">
        <div className="about-row__inner">
          <img
            className="about-row__image"
            src={images.mission}
            alt="Businessman touching a Mission icon surrounded by business symbols"
          />
          <div className="about-row__text">
            <h2 className="about-row__title">Our Mission</h2>
            <p className="about-row__body">
              To be the leading provider of future-ready warehouse solutions, integrating green practices and
              automation to create seamless, flexible spaces that drive industry evolution and long-term success.
            </p>
          </div>
        </div>
      </section>

      <section className="about-offer">
        <SectionHeading title="What We Offer" paddingTop={0} />
        <FeatureCardGrid items={OFFERS} />
      </section>

      <section className="about-why">
        <div className="about-why__frame">
          <img className="about-why__image" src={images.warehouseAGrade} alt="" />
          <div className="about-why__overlay">
            <h2 className="about-why__title">Why Choose Us?</h2>
            <p className="about-why__text">
              With decades of expertise, we craft strategic solutions in land development, leasing, and asset
              optimization. Our A-grade warehouses, positioned in prime locations, ensure seamless logistics,
              sustainability, and long-term business efficiency.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
