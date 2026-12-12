import { images } from '@/assets/images';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

interface Park {
  name: string;
  description: string;
  image: string;
  alt: string;
}

const PARKS: Park[] = [
  {
    name: 'Papparambakkam 1',
    image: images.landParcel,
    alt: 'Site road at Papparambakkam 1',
    description:
      '40-acre A-Grade industrial and warehousing park with 1 million sq.ft of warehousing development. It is strategically located and connected to national highways.',
  },
  {
    name: 'Koppur',
    image: images.waterChannelRoad,
    alt: 'Road leading to the Koppur site',
    description:
      '100-acre A-Grade industrial and warehousing park with 2.5 million sq.ft of warehousing development. Located near the national highway.',
  },
  {
    name: 'Illupur 1',
    image: images.accessRoad,
    alt: 'Approach road at Illupur 1',
    description:
      '35-acre A-Grade industrial and warehousing park with 900,000 sq.ft of warehousing development. It is located near the Chennai–Bengaluru highway.',
  },
  {
    name: 'Papparambakkam 2',
    image: images.constructionSignboard,
    alt: 'Warehouse construction signboard at Papparambakkam 2',
    description:
      '30-acre A-Grade industrial and warehousing park with 750,000 sq.ft of warehousing development. It is located adjacent to multinational industrial and warehousing developments, connected to national highways.',
  },
  {
    name: 'Valapuram',
    image: images.highway,
    alt: 'Divided highway near Valapuram',
    description:
      '50-acre A-Grade industrial and warehousing park with 1.2 million sq.ft of warehousing development. It is located near the Chennai–Bengaluru highway.',
  },
  {
    name: 'Illupur 2',
    image: images.treeLinedRoad,
    alt: 'Tree-lined access road at Illupur 2',
    description:
      '60-acre A-Grade industrial and warehousing park with 1.5 million sq.ft of warehousing development. It is located very close to the Chennai–Bengaluru highway.',
  },
];

export default function Projects() {
  useDocumentTitle('Projects');

  return (
    <>
      <h1 className="visually-hidden">Our projects</h1>

      <section className="projects-hero">
        <img
          className="projects-hero__image"
          src={images.landAerial}
          alt="Aerial view of land prepared for a warehousing park"
        />
      </section>

      <section className="parks" aria-label="Warehousing parks">
        <div className="parks__list">
          {PARKS.map((park) => (
            <article className="park" key={park.name}>
              <img className="park__image" src={park.image} alt={park.alt} />
              <div className="park__body">
                <h2 className="park__name">{park.name}</h2>
                <h3 className="park__subtitle">About the Park</h3>
                <p className="park__text">{park.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="parks__spacer" />
    </>
  );
}
