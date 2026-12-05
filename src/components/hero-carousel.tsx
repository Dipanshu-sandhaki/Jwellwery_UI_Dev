"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    eyebrow: "Timeless elegance",
    first: "Small Details",
    second: "Big Emotions",
    description: "Exquisite silver jewellery crafted",
    ending: "for life’s most cherished moments.",
  },
  {
    eyebrow: "A little everyday magic",
    first: "Your Everyday",
    second: "Kind of Radiance",
    description: "Beautifully crafted. Effortlessly you.",
    ending: "Discover silver that tells your story.",
  },
  {
    eyebrow: "Made for your moments",
    first: "Little Treasures",
    second: "Lasting Memories",
    description: "For the ones who mean everything.",
    ending: "Give a little sparkle, with love.",
  },
];

type HeroCarouselProps = {
  paused: boolean;
  requestedSlide?: number | null;
  onSlideChange?: (index: number) => void;
  onShop: (collection: string) => void;
  onLearnMore: () => void;
};

export default function HeroCarousel({
  paused,
  requestedSlide,
  onSlideChange,
  onShop,
  onLearnMore,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updatePreference();
    updateVisibility();
    setReady(true);
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (
      typeof requestedSlide === "number" &&
      requestedSlide >= 0 &&
      requestedSlide < slides.length
    ) {
      setActiveIndex(requestedSlide);
    }
  }, [requestedSlide]);

  const suspended = paused || focused || hovered || hidden || reducedMotion;

  useEffect(() => {
    if (!ready || suspended) return;
    const timer = window.setTimeout(() => {
      const next = (activeIndex + 1) % slides.length;
      setActiveIndex(next);
      onSlideChange?.(next);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, ready, suspended, onSlideChange]);

  function goToSlide(index: number) {
    const normalized = (index + slides.length) % slides.length;
    setActiveIndex(normalized);
    onSlideChange?.(normalized);
  }

  return (
    <section
      className="hero"
      aria-label="DION collections"
      aria-roledescription="carousel"
      data-autoplay={ready ? (suspended ? "paused" : "running") : "waiting"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goToSlide(activeIndex + 1);
        if (event.key === "ArrowLeft") goToSlide(activeIndex - 1);
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta =
          (event.changedTouches[0]?.clientX ?? touchStartX.current) -
          touchStartX.current;
        if (Math.abs(delta) > 40) {
          goToSlide(delta < 0 ? activeIndex + 1 : activeIndex - 1);
        }
        touchStartX.current = null;
      }}
    >
      <div className="hero-slides" aria-live="off">
        {slides.map((slide, index) => (
          <div
            key={slide.eyebrow}
            className={`hero-copy hero-slide ${index === activeIndex ? "is-active" : ""}`}
            inert={index !== activeIndex}
            aria-hidden={index !== activeIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
          >
            <p className="eyebrow">
              {slide.eyebrow}
              <span />
            </p>
            {index === 0 ? (
              <h1>
                {slide.first}
                <br />
                {slide.second}
              </h1>
            ) : (
              <h2 className="hero-headline">
                {slide.first}
                <br />
                {slide.second}
              </h2>
            )}
            <p className="hero-description">
              {slide.description}
              <br />
              {slide.ending}
            </p>
          </div>
        ))}
      </div>
      <div className="hero-buttons">
        <button
          className="button"
          onClick={() => {
            goToSlide(activeIndex + 1);
            onShop(activeIndex === 2 ? "Gifts" : "All Jewellery");
          }}
        >
          Explore collection <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button
          className="text-link"
          onClick={() => {
            goToSlide(activeIndex + 1);
            onLearnMore();
          }}
        >
          Learn more
        </button>
      </div>
      <div className="hero-controls">
        <div
          className="slide-dots"
          role="group"
          aria-label="Select featured collection"
        >
          {slides.map((slide, index) => (
            <button
              key={`${slide.eyebrow}-${activeIndex === index && !suspended ? "run" : "idle"}`}
              aria-label={`Show collection ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => goToSlide(index)}
              className={activeIndex === index ? "active" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
