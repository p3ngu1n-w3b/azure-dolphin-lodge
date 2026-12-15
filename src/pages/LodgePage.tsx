import { BookNowButton } from "../components/booking/BookNowButton";
import { LocationDistances } from "../components/LocationDistances";
import { lodgeGallery } from "../data/gallery";
import { lodgeImageProps } from "../lib/images";

export function LodgePage() {
  return (
    <div className="page">
      <header className="page-hero">
        <img
          className="page-hero__image photo-filter--warm"
          {...lodgeImageProps("/images/bedroom-queen.jpg")}
          alt="Bedroom with a double bed at Azur Dolphin Lodge in Klein Brak River"
          fetchPriority="high"
        />
        <div className="page-hero__veil" aria-hidden="true" />
        <div className="page-hero__content">
          <p className="page-header__eyebrow">The lodge</p>
          <h1 className="page-header__title page-header__title--on-dark">
            The Klein Brak River lodge
          </h1>
          <p className="page-header__lead page-header__lead--on-dark">
            Private self-catering with a double bed, a full kitchen, and valley
            quiet — minutes from the beach on the Garden Route.
          </p>
        </div>
      </header>

      <section className="section lodge-overview">
        <div className="section__inner lodge-overview__inner">
          <h2 className="section__title">The space</h2>
          <p className="section__lead section__lead--wide">
            Azur Dolphin Lodge in Klein Brak River has its own private entrance
            and includes everything you need for a relaxing self-catering stay
            on the Garden Route. A digital safe is available for safekeeping
            while you are out.
          </p>
        </div>
      </section>

      <section className="section lodge-moments">
        <div className="section__inner">
          <p className="section__eyebrow">Inside &amp; out</p>
          <h2 className="section__title">What you will find</h2>
          <div className="moments">
            <article className="moment">
              <img
                className="moment__image photo-filter--warm"
                {...lodgeImageProps("/images/bedroom-queen.jpg")}
                alt="Double bed with dolphin bedding"
                loading="lazy"
                decoding="async"
              />
              <h3>Bedroom</h3>
              <p>
                Cozy bedroom furnished with a comfortable double bed.
              </p>
            </article>
            <article className="moment">
              <img
                className="moment__image photo-filter--warm"
                {...lodgeImageProps("/images/bathroom-vanity.jpg")}
                alt="Bathroom vanity and vessel basin"
                loading="lazy"
                decoding="async"
              />
              <h3>Bathroom</h3>
              <p>
                Full, expansive bathroom equipped with a bath, shower, basin,
                and bidet.
              </p>
            </article>
            <article className="moment">
              <img
                className="moment__image photo-filter--bright"
                {...lodgeImageProps("/images/kitchen-dining.jpg")}
                alt="Kitchen dining area with appliances"
                loading="lazy"
                decoding="async"
              />
              <h3>Kitchen &amp; living</h3>
              <p>
                Well-equipped kitchen with modern amenities and a full-size
                fridge, alongside a sleeper couch that converts into a double
                bed.
              </p>
            </article>
            <article className="moment">
              <img
                className="moment__image photo-filter--valley"
                {...lodgeImageProps("/images/valley-view.jpg")}
                alt="Garden Route valley and hills"
                loading="lazy"
                decoding="async"
              />
              <h3>Outdoor area</h3>
              <p>
                A separate garden space featuring a picnic table and chairs,
                ideal for alfresco dining or relaxing with a sundowner.
              </p>
            </article>
            <article className="moment">
              <img
                className="moment__image photo-filter--exterior"
                {...lodgeImageProps("/images/dedicated-parking.jpg")}
                alt="Dedicated parking in front of the lodge garages"
                loading="lazy"
                decoding="async"
              />
              <h3>Parking &amp; storage</h3>
              <p>
                One off-road dedicated parking spot, plus secure lock-up space
                available for standard-sized trailers (up to 2.6 m long × 1.55 m
                wide).
              </p>
            </article>
            <article className="moment">
              <img
                className="moment__image photo-filter--aqua"
                {...lodgeImageProps("/images/dolphin-art.jpg")}
                alt="Dolphin triptych artwork in the lodge"
                loading="lazy"
                decoding="async"
              />
              <h3>Stay times</h3>
              <p>Check-in from 2:00 pm. Check-out by 10:00 am.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section lodge-gallery">
        <div className="section__inner">
          <p className="section__eyebrow">Gallery</p>
          <h2 className="section__title">A look around</h2>
          <div className="lodge-gallery__grid">
            {lodgeGallery.map((image) => (
              <figure
                key={image.src}
                className={image.wide ? "lodge-gallery__wide" : undefined}
              >
                <img
                  className={
                    image.filter ? `photo-filter--${image.filter}` : undefined
                  }
                  style={
                    image.objectPosition
                      ? { objectPosition: image.objectPosition }
                      : undefined
                  }
                  {...lodgeImageProps(image.src)}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section location-section">
        <div className="section__inner">
          <p className="section__eyebrow">Location &amp; convenience</p>
          <h2 className="section__title">How close everything is</h2>
          <LocationDistances />
        </div>
      </section>

      <section className="section lodge-cta">
        <div className="section__inner lodge-cta__inner">
          <h2 className="section__title">Book your stay</h2>
          <p className="section__lead">
            Whether you want Garden Route adventures or simply to unwind in
            nature, Azur Dolphin Lodge is the ideal coastal base.
          </p>
          <BookNowButton variant="primary" />
        </div>
      </section>
    </div>
  );
}
