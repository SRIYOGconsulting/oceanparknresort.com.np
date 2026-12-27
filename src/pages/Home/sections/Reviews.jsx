import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import { reviews } from "@/data/home";
import "./Reviews.css";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
export default function Reviews() {
  return (
    <section
      className="section"
      aria-labelledby="reviews-title"
      // ref={ref}
    >
      <div className="section__inner">
        <SectionHeader
          id="reviews-title"
          title="What Our Guests Say"
          text="Discover the experiences and memories our guests have made at Ocean Park & Resort."
        ></SectionHeader>
        <ul className="cards cards--reviews">
          {reviews.map(
            ({ id, name, location, image, initials, rating, review }) => (
              <li key={id} className="card card--review">
                <div className="review__header">
                  <span className="review__quote">
                    <FaQuoteLeft />
                  </span>

                  <div className="review__rating">
                    {[...Array(rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>

                <p className="review__text">{review}</p>

                <hr className="review__divider" />

                <div className="review__footer">
                  <div className="review__avatar">
                    {image ? (
                      <SkeletonImage
                        className="review__image"
                        src={image}
                        alt={name}
                        width="64"
                        height="64"
                        loading="lazy"
                      />
                    ) : (
                      <span className="review__initials">{initials}</span>
                    )}
                  </div>

                  <div className="review__guest">
                    <h3 className="review__name">{name}</h3>
                    <span className="review__location">{location}</span>
                  </div>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
