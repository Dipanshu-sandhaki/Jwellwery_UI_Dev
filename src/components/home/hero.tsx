import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/layout/site-header";

export default function Hero() {
  return (
    <section className="hero-shell" aria-labelledby="hero-title">
      <SiteHeader />
      <div className="hero-body">
        <div className="hero-content">
          <p className="eyebrow">
            Timeless elegance
            <span aria-hidden="true" />
          </p>
          <h1 id="hero-title">
            Small Details
            <br />
            Big Emotions
          </h1>
          <p className="hero-description">
            Exquisite silver jewellery crafted
            <br />
            for life&apos;s most cherished moments.
          </p>
          <div className="hero-actions">
            <a className="button" href="#collections">
              Explore collection <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#dion-promise">
              Learn more
            </a>
          </div>
          <div className="hero-dots" aria-hidden="true">
            <span className="is-active" />
            <span />
            <span />
          </div>
        </div>
        <div className="hero-visual">
          <picture>
            <source
              media="(max-width: 1100px)"
              srcSet="/images/hero-detail-640.webp 640w, /images/hero-detail-1040.webp 1040w"
              sizes="(max-width: 700px) 100vw, 54vw"
            />
            <Image
              src="/images/hero.jpg"
              alt="A rose silver hummingbird carrying a jewel, beside a solitaire ring on pink silk"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="hero-art"
            />
          </picture>
          <div className="hero-sparkles" aria-hidden="true">
            <span className="hero-sparkle hero-sparkle--crown">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="14" fill="url(#dion-sparkle-glow)" />
                <path
                  d="M32 2L35.4 28.6L62 32L35.4 35.4L32 62L28.6 35.4L2 32L28.6 28.6L32 2Z"
                  fill="url(#dion-sparkle-ray)"
                />
                <circle cx="32" cy="32" r="3" fill="#ffffff" />
                <defs>
                  <radialGradient
                    id="dion-sparkle-glow"
                    cx="0.5"
                    cy="0.5"
                    r="0.5"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                    <stop offset="45%" stopColor="#ffeaf2" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient
                    id="dion-sparkle-ray"
                    x1="2"
                    y1="2"
                    x2="62"
                    y2="62"
                  >
                    <stop offset="0%" stopColor="#fff8fb" />
                    <stop offset="50%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#ffe3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="hero-sparkle hero-sparkle--facet">
              <svg viewBox="0 0 40 40" fill="none">
                <path
                  d="M20 2L22.2 17.8L38 20L22.2 22.2L20 38L17.8 22.2L2 20L17.8 17.8L20 2Z"
                  fill="#ffffff"
                />
              </svg>
            </span>
            <span className="hero-sparkle hero-sparkle--rim">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 2L17.6 14.4L30 16L17.6 17.6L16 30L14.4 17.6L2 16L14.4 14.4L16 2Z"
                  fill="#fff7fa"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
