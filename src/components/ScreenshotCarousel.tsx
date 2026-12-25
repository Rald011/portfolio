"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProjectImage } from "@/data/projects";
import { getCarouselScrollStep } from "@/components/screenshotCarousel";

type ScreenshotCarouselProps = {
  images: ProjectImage[];
  projectTitle: string;
};

export default function ScreenshotCarousel({
  images,
  projectTitle,
}: ScreenshotCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [activeImage, setActiveImage] = useState<ProjectImage | null>(null);

  useEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
        requestAnimationFrame(() => triggerRef.current?.focus());
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = document.querySelector<HTMLElement>(
        '[role="dialog"][aria-modal="true"]',
      );
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || !dialog.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  const openLightbox = (image: ProjectImage, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveImage(image);
  };

  const closeLightbox = () => {
    setActiveImage(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const scrollByItem = (direction: -1 | 1) => {
    const track = trackRef.current;
    const item = track?.querySelector<HTMLElement>("[data-carousel-item]");
    if (!track || !item) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollBy({
      left:
        direction *
        getCarouselScrollStep(item.getBoundingClientRect().width, gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  if (images.length === 0) return null;

  return (
    <>
      <section
        className={`screenshot-carousel${
          images.length > 1 ? " has-multiple" : " has-single"
        }`}
        aria-label={`${projectTitle} screenshots`}
      >
        {images.length > 1 && (
          <div className="screenshot-carousel-controls">
            <button
              type="button"
              className="screenshot-carousel-control"
              onClick={() => scrollByItem(-1)}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="screenshot-carousel-control"
              onClick={() => scrollByItem(1)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}

        <div ref={trackRef} className="screenshot-carousel-track">
          {images.map((image, index) => (
            <figure
              key={image.src}
              className="screenshot-carousel-item"
              data-carousel-item
              aria-label={`${index + 1} of ${images.length}`}
            >
              <button
                type="button"
                className="screenshot-carousel-button"
                onClick={(event) => openLightbox(image, event.currentTarget)}
                aria-label={`Open ${
                  image.caption ? image.caption.toLowerCase() : "screenshot"
                } full size`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 160px, 120px"
                  loading="lazy"
                  className="screenshot-carousel-image"
                />
              </button>
              {image.caption && (
                <figcaption>{image.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {activeImage &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Full-size screenshot from ${projectTitle}`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close full-size screenshot"
              autoFocus
            >
              <X size={24} aria-hidden="true" />
            </button>
            <div className="lightbox-content">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                sizes="100vw"
                className="lightbox-image"
              />
              {activeImage.caption && (
                <p className="lightbox-caption">{activeImage.caption}</p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
