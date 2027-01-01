"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type {
  FocusEvent as ReactFocusEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { FeaturedProjectCard } from "@/components/cards/featured-project-card";
import type { FeaturedProject } from "@/components/cards/featured-project-card";

type Props = {
  projects: FeaturedProject[];
};

type DragState = {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  didMove: boolean;
};

export function FeaturedProjectCarousel({ projects }: Props) {
  const carouselId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activeIndexRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasManualControl, setHasManualControl] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const isPaused = isHovered || hasFocus;

  const updateActiveIndex = useCallback(
    (index: number) => {
      if (projects.length === 0) return;
      const nextIndex = ((index % projects.length) + projects.length) % projects.length;
      activeIndexRef.current = nextIndex;
      setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    },
    [projects.length],
  );

  const getNearestSlideIndex = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return activeIndexRef.current;

    const viewportCenter =
      viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideCenter =
        slide.getBoundingClientRect().left + slide.clientWidth / 2;
      const distance = Math.abs(viewportCenter - slideCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    return nearestIndex;
  }, []);

  const goToIndex = useCallback(
    (index: number, manual = false) => {
      const viewport = viewportRef.current;
      if (!viewport || projects.length === 0) return;

      const nextIndex = ((index % projects.length) + projects.length) % projects.length;
      const slide = slideRefs.current[nextIndex];
      if (!slide) return;

      const viewportRect = viewport.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const left =
        viewport.scrollLeft +
        slideRect.left -
        viewportRect.left -
        (viewport.clientWidth - slide.clientWidth) / 2;

      updateActiveIndex(nextIndex);
      if (manual) setHasManualControl(true);
      viewport.scrollTo({
        left,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion, projects.length, updateActiveIndex],
  );

  const handleScroll = useCallback(() => {
    updateActiveIndex(getNearestSlideIndex());
  }, [getNearestSlideIndex, updateActiveIndex]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(handleScroll);
    return () => window.cancelAnimationFrame(frame);
  }, [handleScroll]);

  useEffect(() => {
    if (
      isPaused ||
      hasManualControl ||
      prefersReducedMotion ||
      projects.length < 2
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      goToIndex(activeIndexRef.current + 1);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [goToIndex, hasManualControl, isPaused, prefersReducedMotion, projects.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      setHasManualControl(true);
      return;
    }

    const viewport = viewportRef.current;
    if (!viewport) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
      didMove: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (!drag.didMove && Math.abs(delta) > 6) {
      drag.didMove = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      setHasManualControl(true);
    }

    if (drag.didMove) {
      event.preventDefault();
      viewport.scrollLeft = drag.startScrollLeft - delta;
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag?.pointerId === event.pointerId) {
      dragRef.current = null;
      if (drag.didMove) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
        goToIndex(getNearestSlideIndex());
      }
    }
    setIsDragging(false);
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handleBlurCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setHasFocus(false);
    }
  };

  return (
    <div
      className="selected-projects-carousel mt-12"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected project cards"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={handleBlurCapture}
    >
      <div
        id={carouselId}
        ref={viewportRef}
        className={`selected-projects-viewport${isDragging ? " is-dragging" : ""}`}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleClickCapture}
      >
        <div className="selected-projects-track">
          {projects.map((project, index) => (
            <div
              className="selected-projects-slide"
              key={project.slug}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
            >
              <FeaturedProjectCard study={project} index={index} />
            </div>
          ))}
        </div>
      </div>

      {projects.length > 1 && (
        <div className="selected-projects-controls">
          <button
            type="button"
            className="selected-projects-arrow"
            aria-label="Previous project"
            aria-controls={carouselId}
            onClick={() => goToIndex(activeIndexRef.current - 1, true)}
          >
            <span aria-hidden="true">&larr;</span>
          </button>

          <div className="selected-projects-dots" role="group" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                type="button"
                className={`selected-projects-dot${activeIndex === index ? " is-active" : ""}`}
                key={project.slug}
                aria-label={`Go to project ${index + 1}: ${project.title}`}
                aria-current={activeIndex === index}
                aria-controls={carouselId}
                onClick={() => goToIndex(index, true)}
              />
            ))}
          </div>

          <button
            type="button"
            className="selected-projects-arrow"
            aria-label="Next project"
            aria-controls={carouselId}
            onClick={() => goToIndex(activeIndexRef.current + 1, true)}
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      )}
    </div>
  );
}
