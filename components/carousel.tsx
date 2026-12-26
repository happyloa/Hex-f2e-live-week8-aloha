"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Icon } from "./icon";

type Direction = -1 | 1;

export function useSlides(count: number) {
  const [slide, setSlide] = useState({ index: 0, direction: 0 });
  const advance = useCallback(
    (direction: Direction) => {
      setSlide(({ index }) => ({
        index: (index + direction + count) % count,
        direction,
      }));
    },
    [count],
  );
  const goTo = (index: number) => setSlide({ index, direction: 0 });
  const motionClass =
    slide.direction === 0
      ? ""
      : slide.direction === 1
        ? " slide-forward"
        : " slide-backward";
  return { ...slide, advance, goTo, motionClass };
}

/** Drops the click that ends a drag, so that it opens nothing */
function dropDragClick(dragged: RefObject<boolean>, event: MouseEvent) {
  // A click by keyboard has no detail and never ends a drag
  if (!dragged.current || event.detail === 0) return;
  dragged.current = false;
  event.preventDefault();
  event.stopPropagation();
}

/** Horizontal swipes by touch, pen or mouse drag */
export function useSwipe(advance: (direction: Direction) => void) {
  const press = useRef<AbortController>(null);
  const swiped = useRef(false);

  return {
    onPointerDown(event: PointerEvent) {
      swiped.current = false;
      press.current?.abort();
      if (!event.isPrimary || event.button !== 0) return;
      const { clientX, clientY } = event;
      const ended = new AbortController();
      const { signal } = ended;
      press.current = ended;
      // On the window, because a drag may end outside the slides
      window.addEventListener(
        "pointerup",
        (end) => {
          ended.abort();
          const x = end.clientX - clientX;
          const y = end.clientY - clientY;
          if (Math.abs(x) < 48 || Math.abs(x) <= Math.abs(y)) return;
          swiped.current = true;
          advance(x < 0 ? 1 : -1);
        },
        { signal },
      );
      window.addEventListener("pointercancel", () => ended.abort(), { signal });
    },
    onDragStart(event: DragEvent) {
      event.preventDefault();
    },
    onClickCapture(event: MouseEvent) {
      dropDragClick(swiped, event);
    },
  };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const setting = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(setting.matches);
    apply();
    setting.addEventListener("change", apply);
    return () => setting.removeEventListener("change", apply);
  }, []);
  return reduced;
}

export function CardCarousel({
  variant,
  label,
  children,
}: {
  variant: "top" | "story";
  label: string;
  children: ReactNode;
}) {
  const strip = useRef<HTMLDivElement>(null);
  // `moved` is kept here too, since a flick can end before the state updates
  const drag = useRef<{ x: number; left: number; moved: boolean }>(null);
  const dragged = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: true });
  const reduced = useReducedMotion();
  const checkEdges = useCallback(() => {
    const track = strip.current;
    if (!track) return;
    const start = track.scrollLeft < 3;
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 3;
    setEdges((previous) =>
      previous.start === start && previous.end === end
        ? previous
        : { start, end },
    );
  }, []);

  useEffect(() => {
    if (!strip.current) return;
    const observer = new ResizeObserver(checkEdges);
    observer.observe(strip.current);
    checkEdges();
    return () => observer.disconnect();
  }, [checkEdges]);

  /** Scrolls to the card nearest to the current position, or `offset` cards on */
  function scrollToCard(track: HTMLDivElement, offset: number) {
    const gap = Number.parseFloat(getComputedStyle(track).columnGap);
    const step = track.firstElementChild!.getBoundingClientRect().width + gap;
    track.scrollTo({
      left: (Math.round(track.scrollLeft / step) + offset) * step,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  function scroll(direction: Direction) {
    if (strip.current) scrollToCard(strip.current, direction);
  }

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    if (!drag.current) return;
    const distance = event.clientX - drag.current.x;
    if (!drag.current.moved) {
      if (Math.abs(distance) < 6) return;
      drag.current.moved = true;
      dragged.current = true;
      track.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    track.scrollLeft = drag.current.left - distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const moved = drag.current?.moved;
    drag.current = null;
    if (!moved) return;
    setDragging(false);
    scrollToCard(event.currentTarget, 0);
  }

  const overflowing = !(edges.start && edges.end);
  return (
    <div className="card-carousel">
      <div
        ref={strip}
        className={variant + "-strip strip" + (dragging ? " is-dragging" : "")}
        tabIndex={overflowing ? 0 : undefined}
        role="region"
        aria-label={label}
        onScroll={checkEdges}
        onPointerDown={(event) => {
          dragged.current = false;
          if (event.pointerType === "mouse" && event.button === 0)
            drag.current = {
              x: event.clientX,
              left: event.currentTarget.scrollLeft,
              moved: false,
            };
        }}
        onPointerMove={(event) => {
          // Without a button it was released out of reach
          if (event.buttons === 0) endDrag(event);
          else followPointer(event);
        }}
        onPointerUp={(event) => {
          // A quick flick can end before any move arrives
          followPointer(event);
          endDrag(event);
        }}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => dropDragClick(dragged, event)}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !overflowing) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            scroll(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {children}
      </div>
      {overflowing && (
        <>
          <button
            type="button"
            className="icon-button card-carousel-control card-carousel-prev"
            disabled={edges.start}
            aria-label={"Previous " + label}
            onClick={() => scroll(-1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className="icon-button card-carousel-control card-carousel-next"
            disabled={edges.end}
            aria-label={"Next " + label}
            onClick={() => scroll(1)}
          >
            <Icon name="right" />
          </button>
        </>
      )}
    </div>
  );
}
