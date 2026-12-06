"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type IntroPhase = "loading" | "leaving" | "done";

export default function PageIntro() {
  const [phase, setPhase] = useState<IntroPhase>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let finished = false;
    let cancelled = false;
    let minimumTimer: ReturnType<typeof setTimeout> | undefined;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let deadline: ReturnType<typeof setTimeout> | undefined;

    function finish(immediate = false) {
      if (finished || cancelled) return;
      finished = true;
      controller.abort();
      clearTimeout(minimumTimer);
      clearTimeout(deadline);
      document.documentElement.dataset.pageReady = "true";
      const intro = document.querySelector<HTMLElement>(".page-intro");
      const appearance = intro ? getComputedStyle(intro) : null;
      const expired =
        !appearance ||
        appearance.visibility === "hidden" ||
        Number(appearance.opacity) < 0.99;
      if (immediate || motion.matches || expired) {
        setPhase("done");
        return;
      }
      setPhase("leaving");
      exitTimer = setTimeout(() => setPhase("done"), 660);
    }

    async function waitForHero() {
      if (document.readyState === "loading") {
        await new Promise<void>((resolve) =>
          document.addEventListener("DOMContentLoaded", () => resolve(), {
            once: true,
            signal: controller.signal,
          }),
        );
      }
      if (cancelled || finished) return;
      const image = document.querySelector<HTMLImageElement>(".hero-art");
      if (!image) return;
      if (!image.complete) {
        await new Promise<void>((resolve) => {
          const loaded = () => resolve();
          image.addEventListener("load", loaded, {
            once: true,
            signal: controller.signal,
          });
          image.addEventListener("error", loaded, {
            once: true,
            signal: controller.signal,
          });
        });
      }
      if (image.naturalWidth > 0 && !cancelled && !finished) {
        await image.decode().catch(() => undefined);
      }
    }

    if (motion.matches) {
      finish(true);
      return () => {
        cancelled = true;
        controller.abort();
      };
    }

    const dismiss = () => finish(true);
    window.addEventListener("pointerdown", dismiss, {
      capture: true,
      passive: true,
      signal: controller.signal,
    });
    window.addEventListener("keydown", dismiss, {
      capture: true,
      signal: controller.signal,
    });
    window.addEventListener(
      "pageshow",
      (event) => {
        if (event.persisted) finish(true);
      },
      { signal: controller.signal },
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) finish(true);
      },
      { signal: controller.signal },
    );
    motion.addEventListener(
      "change",
      () => {
        if (motion.matches) finish(true);
      },
      { signal: controller.signal },
    );
    deadline = setTimeout(() => finish(), 1600);

    Promise.all([waitForHero(), document.fonts.ready]).then(() => {
      if (cancelled || finished) return;
      minimumTimer = setTimeout(
        () => finish(),
        Math.max(0, 420 - performance.now()),
      );
    });

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(minimumTimer);
      clearTimeout(deadline);
      clearTimeout(exitTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`page-intro${phase === "leaving" ? " is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="intro-backdrop" />
      <div className="intro-content">
        <div className="intro-brand">
          <Image
            src="/images/dion-logo.png"
            alt=""
            width={280}
            height={112}
            sizes="240px"
            loading="eager"
          />
        </div>
        <div className="intro-line">
          <span />
        </div>
        <p>Made for your moments</p>
      </div>
    </div>
  );
}
