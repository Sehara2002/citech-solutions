"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type {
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
  const groupRefs = useRef<Array<HTMLDivElement | null>>([]);
  const slideRefs = useRef<Array<Array<HTMLDivElement | null>>>([]);
  const activeIndexRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [groupCount, setGroupCount] = useState(2);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const isPaused = isInteracting || prefersReducedMotion;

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

    slideRefs.current.forEach((group) => {
      group.forEach((slide, index) => {
        if (!slide) return;
        const slideCenter =
          slide.getBoundingClientRect().left + slide.clientWidth / 2;
        const distance = Math.abs(viewportCenter - slideCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
    });

    return nearestIndex;
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      const viewport = viewportRef.current;
      if (!viewport || projects.length === 0) return;

      const nextIndex = ((index % projects.length) + projects.length) % projects.length;
      const viewportRect = viewport.getBoundingClientRect();
      const currentScrollLeft = viewport.scrollLeft;
      let targetLeft: number | null = null;

      slideRefs.current.forEach((group) => {
        const slide = group[nextIndex];
        if (!slide) return;
        const slideRect = slide.getBoundingClientRect();
        const left =
          currentScrollLeft +
          slideRect.left -
          viewportRect.left -
          (viewport.clientWidth - slide.clientWidth) / 2;
        if (
          targetLeft === null ||
          Math.abs(left - currentScrollLeft) <
            Math.abs(targetLeft - currentScrollLeft)
        ) {
          targetLeft = left;
        }
      });
      if (targetLeft === null) return;

      updateActiveIndex(nextIndex);
      viewport.scrollTo({
        left: targetLeft,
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
    const viewport = viewportRef.current;
    const group = groupRefs.current[0];
    if (!viewport || !group || projects.length < 2) return;

    const updateGroupCount = () => {
      const groupWidth = group.getBoundingClientRect().width;
      if (groupWidth === 0) return;
      const nextCount = Math.max(
        2,
        Math.ceil(viewport.clientWidth / groupWidth) + 1,
      );
      setGroupCount((current) => current === nextCount ? current : nextCount);
    };

    updateGroupCount();
    const observer = new ResizeObserver(updateGroupCount);
    observer.observe(viewport);
    observer.observe(group);
    return () => observer.disconnect();
  }, [projects.length]);

  useEffect(() => {
    if (isPaused || projects.length < 2) return;

    let frame = 0;
    let previousTime = 0;
    const advance = (time: number) => {
      const viewport = viewportRef.current;
      const group = groupRefs.current[0];
      const loopWidth = group?.getBoundingClientRect().width ?? 0;
      if (viewport && loopWidth > 0 && previousTime > 0) {
        const elapsed = Math.min(time - previousTime, 32);
        viewport.scrollLeft += (elapsed * loopWidth) / 42000;
        if (viewport.scrollLeft >= loopWidth) {
          viewport.scrollLeft -= loopWidth;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(advance);
    };

    frame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frame);
  }, [isPaused, projects.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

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
    const drag = dragRef.current;
    dragRef.current = null;
    setIsDragging(false);
    if (drag?.didMove) goToIndex(getNearestSlideIndex());
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  return (
    <div
      className="selected-projects-carousel mt-12"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected project cards"
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerCancel={() => setIsInteracting(false)}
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
          {Array.from({ length: groupCount }, (_, groupIndex) => {
            const decorative = groupIndex > 0;
            return (
              <div
                className="selected-projects-group"
                key={decorative ? `duplicate-${groupIndex}` : "projects"}
                aria-hidden={decorative || undefined}
                ref={(element) => {
                  groupRefs.current[groupIndex] = element;
                }}
              >
                {projects.map((project, index) => (
                  <div
                    className="selected-projects-slide"
                    key={project.slug}
                    ref={(element) => {
                      slideRefs.current[groupIndex] ??= [];
                      slideRefs.current[groupIndex][index] = element;
                    }}
                    role={decorative ? undefined : "group"}
                    aria-roledescription={decorative ? undefined : "slide"}
                    aria-label={
                      decorative
                        ? undefined
                        : `${index + 1} of ${projects.length}: ${project.title}`
                    }
                  >
                    <FeaturedProjectCard
                      study={project}
                      index={index}
                      decorative={decorative}
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {projects.length > 1 && (
        <div className="selected-projects-controls">
          <div className="selected-projects-dots" role="group" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                type="button"
                className={`selected-projects-dot${activeIndex === index ? " is-active" : ""}`}
                key={project.slug}
                aria-label={`Go to project ${index + 1}: ${project.title}`}
                aria-current={activeIndex === index}
                aria-controls={carouselId}
                onClick={() => goToIndex(index)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
