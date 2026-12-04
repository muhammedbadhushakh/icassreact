"use client";

/*
 * Ilahia College — animated hero card slider (React port).
 * Adapted from an "Animated Card Opening" GSAP template. React renders the markup;
 * GSAP drives the animation imperatively inside a gsap.context scoped to the
 * section, so selectors are scoped and everything is cleaned up on unmount.
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroSlides as data } from "@/lib/hero-slides";

function Details({ id }: { id: string }) {
  const first = data[0];
  return (
    <div className="ic-hs-details" id={id}>
      <div className="ic-hs-place-box">
        <div className="ic-hs-text">Est. 1995</div>
      </div>
      <div className="ic-hs-title-box-1">
        <div className="ic-hs-title-1">{first.title}</div>
      </div>
      <div className="ic-hs-title-box-2">
        <div className="ic-hs-title-2">{first.title2}</div>
      </div>
      <div className="ic-hs-desc">{first.description}</div>
      <div className="ic-hs-cta">
        <Link href={first.ctaHref} className="ic-hs-btn-primary">
          {first.ctaText}
        </Link>
      </div>
    </div>
  );
}

export default function HeroSlider() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    // Explicit non-null type so the function declarations below keep it.
    const container: HTMLElement = element;

    let disposed = false;
    let autoplayTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const ctx = gsap.context(() => {
      const q = <T extends Element = HTMLElement>(sel: string) => container.querySelector<T>(sel);

      let order = data.map((_i, index) => index);
      let detailsEven = true;
      let offsetTop = 0;
      let offsetLeft = 0;
      let cardWidth = 160;
      let cardHeight = 220;
      let gap = 24;
      let contentInset = 70;
      const numberSize = 42;
      const ease = "sine.inOut";
      let stepping = false;

      const getCard = (i: number) => `#ic-hs-card${i}`;
      const getCardContent = (i: number) => `#ic-hs-card-content-${i}`;
      const getSliderItem = (i: number) => `#ic-hs-slide-item-${i}`;
      const containerSize = () => ({ width: container.clientWidth, height: container.clientHeight });

      /* Scale the thumbnail strip to the viewport so it never overlaps the CTA on phones. */
      function getMetrics(width: number, height: number) {
        if (width <= 340) return { cardWidth: 62, cardHeight: 88, gap: 6, marginRight: 12, marginBottom: 16 };
        if (width <= 480) return { cardWidth: 78, cardHeight: 104, gap: 8, marginRight: 16, marginBottom: 18 };
        if (width <= 560) return { cardWidth: 96, cardHeight: 128, gap: 10, marginRight: 20, marginBottom: 20 };
        if (width <= 900) return { cardWidth: 128, cardHeight: 172, gap: 16, marginRight: 28, marginBottom: 26 };
        const cardHeight = Math.max(150, Math.min(220, Math.round(height * 0.36)));
        return { cardWidth: Math.round(cardHeight * 0.727), cardHeight, gap: 24, marginRight: 40, marginBottom: 30 };
      }

      function applyMetrics() {
        const { width, height } = containerSize();
        const m = getMetrics(width, height);
        cardWidth = m.cardWidth;
        cardHeight = m.cardHeight;
        gap = m.gap;
        contentInset = Math.round(cardHeight * 0.38);
        container.style.setProperty("--hs-card-w", cardWidth + "px");
        container.style.setProperty("--hs-inset", contentInset + "px");
        const restCount = data.length - 1;
        const thumbStripWidth = restCount * cardWidth + (restCount - 1) * gap;
        offsetLeft = Math.max(16, width - thumbStripWidth - m.marginRight);
        offsetTop = height - cardHeight - m.marginBottom;
        return { width, height };
      }

      function setFront(activeIndex: number) {
        container.querySelectorAll<HTMLElement>(".ic-hs-card").forEach((c) => c.classList.toggle("ic-hs-front", c.id === `ic-hs-card${activeIndex}`));
      }

      function setActiveDetails(activeIndex: number, selector: string) {
        const d = data[activeIndex];
        const set = (sel: string, text: string) => {
          const el = q(`${selector} ${sel}`);
          if (el) el.textContent = text;
        };
        set(".ic-hs-place-box .ic-hs-text", d.place);
        set(".ic-hs-title-1", d.title);
        set(".ic-hs-title-2", d.title2);
        set(".ic-hs-desc", d.description);
        const cta = q<HTMLAnchorElement>(`${selector} .ic-hs-btn-primary`);
        if (cta) {
          cta.textContent = d.ctaText;
          cta.setAttribute("href", d.ctaHref);
        }
      }

      function init() {
        const [active, ...rest] = order;
        const detailsActive = detailsEven ? "#ic-hs-details-even" : "#ic-hs-details-odd";
        const detailsInactive = detailsEven ? "#ic-hs-details-odd" : "#ic-hs-details-even";
        const { width, height } = applyMetrics();
        setFront(active);

        gsap.set("#ic-hs-pagination", { top: offsetTop + cardHeight + 30, left: offsetLeft, y: 40, opacity: 0, zIndex: 60 });
        gsap.set(getCard(active), { x: 0, y: 0, width, height });
        gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });
        gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -80 });
        gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });
        gsap.set(`${detailsInactive} .ic-hs-text`, { y: 60 });
        gsap.set(`${detailsInactive} .ic-hs-title-1`, { y: 60 });
        gsap.set(`${detailsInactive} .ic-hs-title-2`, { y: 60 });
        gsap.set(`${detailsInactive} .ic-hs-desc`, { y: 30 });
        gsap.set(`${detailsInactive} .ic-hs-cta`, { y: 40 });
        gsap.set(".ic-hs-progress-sub-foreground", { width: 100 * (1 / order.length) * (active + 1) + "%" });

        rest.forEach((i, index) => {
          gsap.set(getCard(i), {
            x: offsetLeft + 200 + index * (cardWidth + gap),
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            zIndex: 30,
            borderRadius: 10,
          });
          gsap.set(getCardContent(i), {
            x: offsetLeft + 200 + index * (cardWidth + gap),
            zIndex: 40,
            y: offsetTop + cardHeight - contentInset,
          });
          gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
        });

        gsap.set(".ic-hs-indicator", { x: -width });
        setActiveDetails(active, detailsActive);

        const startDelay = 0.5;
        gsap.to(".ic-hs-cover", {
          x: width + 200,
          delay: 0.3,
          ease,
          onComplete: () => {
            autoplayTimer = setTimeout(() => scheduleAutoplay(), 400);
          },
        });
        rest.forEach((i, index) => {
          gsap.to(getCard(i), { x: offsetLeft + index * (cardWidth + gap), zIndex: 30, ease, delay: startDelay });
          gsap.to(getCardContent(i), { x: offsetLeft + index * (cardWidth + gap), zIndex: 40, ease, delay: startDelay });
        });
        gsap.to("#ic-hs-pagination", { y: 0, opacity: 1, ease, delay: startDelay });
        gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });
      }

      function step(): Promise<void> {
        if (stepping) return Promise.resolve();
        stepping = true;
        return new Promise((resolve) => {
          applyMetrics();
          order.push(order.shift() as number);
          detailsEven = !detailsEven;

          const detailsActive = detailsEven ? "#ic-hs-details-even" : "#ic-hs-details-odd";
          const detailsInactive = detailsEven ? "#ic-hs-details-odd" : "#ic-hs-details-even";

          setActiveDetails(order[0], detailsActive);

          gsap.set(detailsActive, { zIndex: 22 });
          gsap.to(detailsActive, { opacity: 1, delay: 0.3, ease });
          gsap.to(`${detailsActive} .ic-hs-text`, { y: 0, delay: 0.05, duration: 0.6, ease });
          gsap.to(`${detailsActive} .ic-hs-title-1`, { y: 0, delay: 0.1, duration: 0.6, ease });
          gsap.to(`${detailsActive} .ic-hs-title-2`, { y: 0, delay: 0.1, duration: 0.6, ease });
          gsap.to(`${detailsActive} .ic-hs-desc`, { y: 0, delay: 0.2, duration: 0.4, ease });
          gsap.to(`${detailsActive} .ic-hs-cta`, { y: 0, delay: 0.25, duration: 0.4, onComplete: () => resolve(), ease });
          gsap.set(detailsInactive, { zIndex: 12 });

          const [active, ...rest] = order;
          const prv = rest[rest.length - 1];
          setFront(active);

          gsap.set(getCard(prv), { zIndex: 10 });
          gsap.set(getCard(active), { zIndex: 20 });
          gsap.to(getCard(prv), { scale: 1.5, ease });

          gsap.to(getCardContent(active), { y: offsetTop + cardHeight - Math.round(contentInset * 0.14), opacity: 0, duration: 0.3, ease });
          gsap.to(getSliderItem(active), { x: 0, ease });
          gsap.to(getSliderItem(prv), { x: -numberSize, ease });
          gsap.to(".ic-hs-progress-sub-foreground", { width: 100 * (1 / order.length) * (active + 1) + "%", ease });

          const { width, height } = containerSize();

          gsap.to(getCard(active), {
            x: 0,
            y: 0,
            ease,
            width,
            height,
            borderRadius: 0,
            onComplete: () => {
              const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
              gsap.set(getCard(prv), { x: xNew, y: offsetTop, width: cardWidth, height: cardHeight, zIndex: 30, borderRadius: 10, scale: 1 });
              gsap.set(getCardContent(prv), { x: xNew, y: offsetTop + cardHeight - contentInset, opacity: 1, zIndex: 40 });
              gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

              gsap.set(detailsInactive, { opacity: 0 });
              gsap.set(`${detailsInactive} .ic-hs-text`, { y: 60 });
              gsap.set(`${detailsInactive} .ic-hs-title-1`, { y: 60 });
              gsap.set(`${detailsInactive} .ic-hs-title-2`, { y: 60 });
              gsap.set(`${detailsInactive} .ic-hs-desc`, { y: 30 });
              gsap.set(`${detailsInactive} .ic-hs-cta`, { y: 40 });
              stepping = false;
            },
          });

          rest.forEach((i, index) => {
            if (i !== prv) {
              const xNew = offsetLeft + index * (cardWidth + gap);
              gsap.set(getCard(i), { zIndex: 30 });
              gsap.to(getCard(i), { x: xNew, y: offsetTop, width: cardWidth, height: cardHeight, ease, delay: 0.08 * (index + 1) });
              gsap.to(getCardContent(i), {
                x: xNew,
                y: offsetTop + cardHeight - contentInset,
                opacity: 1,
                zIndex: 40,
                ease,
                delay: 0.08 * (index + 1),
              });
              gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
            }
          });
        });
      }

      /* Autoplay uses plain timers (not a promise chain) so a manual click can never strand it. */
      const AUTOPLAY_HOLD_MS = 3000;
      const AUTOPLAY_EXIT_MS = 800;

      function clearAutoplayTimers() {
        if (autoplayTimer) {
          clearTimeout(autoplayTimer);
          autoplayTimer = null;
        }
        gsap.killTweensOf(".ic-hs-indicator");
      }

      function scheduleAutoplay() {
        clearAutoplayTimers();
        if (disposed) return;
        gsap.set(".ic-hs-indicator", { x: -containerSize().width });
        gsap.to(".ic-hs-indicator", { x: 0, duration: AUTOPLAY_HOLD_MS / 1000, ease, delay: 0.3 });
        autoplayTimer = setTimeout(() => {
          gsap.to(".ic-hs-indicator", { x: containerSize().width, duration: AUTOPLAY_EXIT_MS / 1000, ease });
          autoplayTimer = setTimeout(async () => {
            await step();
            scheduleAutoplay();
          }, AUTOPLAY_EXIT_MS);
        }, AUTOPLAY_HOLD_MS);
      }

      async function goToSlide(dataIndex: number) {
        const pos = order.indexOf(dataIndex);
        if (pos <= 0 || stepping) return;
        clearAutoplayTimers();
        for (let n = 0; n < pos; n++) await step();
        scheduleAutoplay();
      }

      async function nextSlide() {
        if (stepping) return;
        clearAutoplayTimers();
        await step();
        scheduleAutoplay();
      }

      function prevSlide() {
        if (stepping) return;
        goToSlide(order[order.length - 1]);
      }

      const onClick = (e: MouseEvent) => {
        const target = e.target as Element;
        const thumb = target.closest<HTMLElement>("[data-slide]");
        if (thumb) {
          goToSlide(Number(thumb.dataset.slide));
          return;
        }
        if (target.closest(".ic-hs-arrow-right")) nextSlide();
        if (target.closest(".ic-hs-arrow-left")) prevSlide();
      };
      container.addEventListener("click", onClick);

      const onResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (stepping) return;
          applyMetrics();
          const [active, ...rest] = order;
          gsap.set(getCard(active), { x: 0, y: 0, width: container.clientWidth, height: container.clientHeight });
          gsap.set("#ic-hs-pagination", { top: offsetTop + cardHeight + 30, left: offsetLeft });
          rest.forEach((i, index) => {
            const xNew = offsetLeft + index * (cardWidth + gap);
            gsap.set(getCard(i), { x: xNew, y: offsetTop, width: cardWidth, height: cardHeight });
            gsap.set(getCardContent(i), { x: xNew, y: offsetTop + cardHeight - contentInset });
          });
        }, 200);
      };
      window.addEventListener("resize", onResize);

      // Preload every slide image first so the opening animation never reveals blank cards.
      Promise.all(
        data.map(
          ({ image }) =>
            new Promise<void>((resolve, reject) => {
              const img = new Image();
              img.onload = () => resolve();
              img.onerror = reject;
              img.src = image;
            })
        )
      )
        .then(() => {
          if (!disposed) init();
        })
        .catch((error) => console.error("Hero slider: one or more images failed to load", error));

      return () => {
        container.removeEventListener("click", onClick);
        window.removeEventListener("resize", onResize);
      };
    }, container);

    return () => {
      disposed = true;
      if (autoplayTimer) clearTimeout(autoplayTimer);
      if (resizeTimer) clearTimeout(resizeTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section className="ic-hero-slider" id="ic-hero-slider" ref={containerRef}>
      <div className="ic-hs-indicator" />
      <div id="ic-hs-demo">
        {data.map((slide, index) => (
          <div key={`card-${index}`} className={`ic-hs-card${slide.people ? " ic-hs-people" : ""}`} id={`ic-hs-card${index}`} data-slide={index} style={{ backgroundImage: `url(${slide.image})`, backgroundPosition: slide.focus ?? "center" }} />
        ))}
        {data.map((slide, index) => (
          <div key={`content-${index}`} className="ic-hs-card-content" id={`ic-hs-card-content-${index}`} data-slide={index}>
            <div className="ic-hs-content-start" />
            <div className="ic-hs-content-place">{slide.place}</div>
            <div className="ic-hs-content-title-1">{slide.title}</div>
            <div className="ic-hs-content-title-2">{slide.title2}</div>
          </div>
        ))}
      </div>
      <Details id="ic-hs-details-even" />
      <Details id="ic-hs-details-odd" />
      <div className="ic-hs-pagination" id="ic-hs-pagination">
        <div className="ic-hs-arrow ic-hs-arrow-left" aria-label="Previous slide">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </div>
        <div className="ic-hs-arrow ic-hs-arrow-right" aria-label="Next slide">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </div>
        <div className="ic-hs-progress-sub-container">
          <div className="ic-hs-progress-sub-background">
            <div className="ic-hs-progress-sub-foreground" />
          </div>
        </div>
        <div className="ic-hs-slide-numbers" id="ic-hs-slide-numbers">
          {data.map((_s, index) => (
            <div key={index} className="ic-hs-item" id={`ic-hs-slide-item-${index}`} data-slide={index}>
              {index + 1}
            </div>
          ))}
        </div>
      </div>
      <div className="ic-hs-cover" />
    </section>
  );
}
