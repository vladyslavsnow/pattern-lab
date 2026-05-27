import { useState } from "react";
import type { JSX } from "react";
import styles from "./Carousel.module.css";

export type CarouselSlide = {
  id: string;
  title: string;
  description: string;
  background: string;
};

export type CarouselProps = {
  slides: CarouselSlide[];
};

export function Carousel({ slides }: CarouselProps): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = slides.length - 1;

  const goToPrevious = (): void => {
    setActiveIndex((current) => (current === 0 ? lastIndex : current - 1));
  };

  const goToNext = (): void => {
    setActiveIndex((current) => (current === lastIndex ? 0 : current + 1));
  };

  return (
    <div className={styles.carousel} aria-roledescription="carousel">
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <article
              key={slide.id}
              className={styles.slide}
              style={{ background: slide.background }}
              aria-hidden={slide.id !== slides[activeIndex]?.id}
            >
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.buttonGroup}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={goToNext}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>

        <div className={styles.dots} aria-label="Choose slide">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={
                index === activeIndex
                  ? `${styles.dot} ${styles.dotActive}`
                  : styles.dot
              }
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
