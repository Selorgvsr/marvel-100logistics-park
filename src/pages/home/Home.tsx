import { ArrowLongIcon, iconImages } from '@/assets/icons';
import { images } from '@/assets/images';
import { Button } from '@/components/common/Button';
import { IconTile } from '@/components/common/IconTile';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { IconTileItem } from '@/types';
import { ROUTES } from '@/utils/constants';

const SERVICES = [
  {
    number: '01',
    title: 'Raise capital',
    text: "Invest in Smart, Sustainable Warehousing Built for Tomorrow's Logistics and Supply Chain Needs.",
    to: ROUTES.contact,
  },
  {
    number: '02',
    title: 'Land asset',
    text: 'Prime Land Assets for Scalable, Strategic, and Future-Ready Warehousing Solutions',
    to: ROUTES.land,
  },
  {
    number: '03',
    title: 'Build asset',
    text: 'Build sustainable warehouses to maximize land potential and drive long-term growth.',
    to: ROUTES.build,
  },
  {
    number: '04',
    title: 'Rent asset',
    text: 'Rent Flexible, Scalable Warehouse Spaces with Prime Locations and Modern Infrastructure.',
    to: ROUTES.rentLease,
  },
  {
    number: '05',
    title: 'Manage asset',
    text: 'Rent Scalable, Ready-to-Use Warehouse Spaces in Prime Locations.',
    to: ROUTES.rentLease,
  },
];

const HIGHLIGHTS: IconTileItem[] = [
  { icon: iconImages.investmentExpansion, label: <>Investment &amp;<br />Market<br />Expansion</> },
  { icon: iconImages.infrastructurePolicy, label: <>Infrastructure<br />&amp; Policy<br />Support</> },
  { icon: iconImages.supplyChainGrowth, label: <>Growth in<br />Supply Chain</> },
  { icon: iconImages.aGradeWarehousing, label: <>A Grade<br />warehousing</> },
  { icon: iconImages.ecommerceDemand, label: <>Rising E-<br />Commerce<br />Demand</> },
  { icon: iconImages.rentalYield, label: <>Sustained<br />Rental<br />yielding</> },
];

export default function Home() {
  useDocumentTitle('Home');

  return (
    <>
      <img className="home-hero" src={images.heroHome} alt="Marvel 100 warehouse with loading docks at sunset" />

      <section className="home-services" aria-label="Our services">
        <div className="home-services__grid">
          {SERVICES.map((service) => (
            <div className="home-services__item" key={service.number}>
              <div className="home-services__number">{service.number}</div>
              <h2 className="home-services__title">{service.title}</h2>
              <p className="home-services__text">{service.text}</p>
              <Button
                to={service.to}
                variant="outline"
                className="home-services__link"
                icon={<ArrowLongIcon />}
              >
                View More
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="home-future">
        <div className="home-future__inner">
          <div className="home-future__text">
            <h2 className="home-future__title">
              The Future of Warehousing
              <br />
              and Logistics
            </h2>
            <p className="home-future__body">
              Our warehouses in Chennai are strategically located to ensure seamless logistics and accessibility,
              catering to the growing demands of businesses across industries. We are expanding industrial
              warehousing in Chennai&apos;s key logistics hubs, securing land acquisitions between 20 to 100 acres in
              Oragadam, Periyapalaiyam, and GST clusters. As we expand, our future plan includes establishing a
              pan-India warehousing network, integrating automation, green practices, and smart infrastructure to
              create a scalable, efficient, and future-ready ecosystem for supply chain management.
            </p>
          </div>
          <div className="home-future__tiles">
            {HIGHLIGHTS.map((item, index) => (
              <IconTile key={index} {...item} variant="grid" />
            ))}
          </div>
        </div>
      </section>

      <section className="home-showcase">
        <figure className="home-showcase__figure">
          <img
            className="home-showcase__image"
            src={images.warehouseAGrade}
            alt="A-grade Marvel 100 warehouse with loading bays"
          />
          <figcaption className="home-showcase__caption">
            The above video highlights our strategic locations that enhance operational efficiency. Our A-Grade
            construction and flexible leasing options make warehousing assets highly scalable, ensuring long-term
            sustainability and growth.
          </figcaption>
        </figure>
      </section>

      <section className="home-sustainability">
        <div className="home-sustainability__inner">
          <img
            className="home-sustainability__image"
            src={images.solarRooftop}
            alt="Rooftop solar panels at sunrise"
          />
          <div className="home-sustainability__text">
            <h2 className="home-sustainability__title">Sustainability</h2>
            <p className="home-sustainability__body">
              We are redefining warehousing with a strong focus on sustainability, integrating eco-friendly
              infrastructure, renewable energy, and efficient resource management. Strategic location planning
              minimizes transportation emissions, while green building materials enhance durability and reduce
              environmental impact. Solar power integration, smart automation, and advanced water conservation
              systems optimize operational efficiency, making our warehouses more sustainable and cost-effective. As
              businesses prioritize eco-conscious practices, we ensure that sustainable warehousing shapes the future
              of logistics.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
