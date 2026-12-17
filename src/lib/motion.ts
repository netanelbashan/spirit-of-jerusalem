/**
 * One shared animation loop for every piece that moves: hanging pieces are damped pendulums, the rest
 * float or rock. A faint breeze keeps them alive; scrolling and the pointer push them.
 */
const STORAGE_KEY = "soj-motion";
const MAX_ANGLE = 9;

interface Mover {
  node: HTMLElement;
  kind: "swing" | "float" | "stand";
  angle: number;
  velocity: number;
  stiffness: number;
  phase: number;
}

const stages = new Map<Element, Mover[]>();
const visible = new Set<Element>();
const listeners = new Set<() => void>();
let observer: IntersectionObserver | undefined;
let frame = 0;
let last = 0;
let lastScroll = 0;
let count = 0;

export const isStill = () => document.documentElement.dataset["still"] === "true";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function place({ node, kind, angle, phase }: Mover, now: number) {
  if (kind === "swing") {
    node.style.transform = `rotate(${angle.toFixed(3)}deg)`;
  } else if (kind === "stand") {
    node.style.transform = `rotate(${(angle * 0.22).toFixed(3)}deg)`;
  } else {
    const bob = Math.sin(now / 1500 + phase) * 1.8;
    node.style.transform = `translateY(${bob.toFixed(3)}%) rotate(${(angle * 0.55).toFixed(3)}deg)`;
  }
}

function tick(now: number) {
  const dt = Math.min((now - last) / 1000, 0.04);
  last = now;
  for (const stage of visible) {
    for (const mover of stages.get(stage) ?? []) {
      const breeze = Math.sin(now / 1900 + mover.phase) * 8;
      mover.velocity += (breeze - mover.stiffness * mover.angle - 0.75 * mover.velocity) * dt;
      mover.angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, mover.angle + mover.velocity * dt));
      place(mover, now);
    }
  }
  frame = requestAnimationFrame(tick);
}

function update() {
  const run = visible.size > 0 && !isStill() && !reduced();
  if (run && !frame) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  } else if (!run && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

function onScroll() {
  const push = Math.max(-0.8, Math.min(0.8, (window.scrollY - lastScroll) * 0.015));
  lastScroll = window.scrollY;
  for (const stage of visible) {
    for (const mover of stages.get(stage) ?? []) {
      // Neighbours swing out of step, so a row never moves as one block.
      mover.velocity += push * (0.6 + 0.4 * Math.cos(mover.phase));
    }
  }
}

function brush(stage: Element, event: PointerEvent) {
  for (const mover of stages.get(stage) ?? []) {
    const rect = (mover.node.querySelector("img") ?? mover.node).getBoundingClientRect();
    const near =
      rect.width > 0 &&
      event.clientX > rect.left - 12 &&
      event.clientX < rect.right + 12 &&
      event.clientY > rect.top - 12 &&
      event.clientY < rect.bottom + 12;
    // A hanging piece is below its pivot, so moving it right is a negative rotation.
    const side = mover.kind === "swing" ? -1 : 1;
    if (near) mover.velocity += side * Math.max(-9, Math.min(9, event.movementX * 0.55));
  }
}

/** Moves every [data-move] element inside the stage while it is on screen. Returns the cleanup. */
export function animateStage(stage: HTMLElement): () => void {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && stages.has(target)) visible.add(target);
        else visible.delete(target);
      }
      update();
    });
    lastScroll = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  const movers = [...stage.querySelectorAll<HTMLElement>("[data-move]")].map((node): Mover => {
    const index = count++;
    const kind = node.dataset["move"];
    return {
      node,
      kind: kind === "float" || kind === "stand" ? kind : "swing",
      angle: 0,
      velocity: index % 2 === 0 ? 15 : -15,
      stiffness: 5 + (index % 5) * 0.9,
      phase: index * 1.7,
    };
  });
  const onMove = (event: PointerEvent) => brush(stage, event);
  stages.set(stage, movers);
  observer.observe(stage);
  stage.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    stage.removeEventListener("pointermove", onMove);
    observer?.unobserve(stage);
    visible.delete(stage);
    stages.delete(stage);
    update();
  };
}

/** Pauses or resumes all decorative motion and remembers the choice. */
export function setStill(still: boolean) {
  if (still) document.documentElement.dataset["still"] = "true";
  else delete document.documentElement.dataset["still"];
  try {
    localStorage.setItem(STORAGE_KEY, still ? "still" : "moving");
  } catch {
    // storage unavailable
  }
  update();
  for (const listener of listeners) listener();
}

export function restoreMotionChoice() {
  try {
    if (localStorage.getItem(STORAGE_KEY) === "still") setStill(true);
  } catch {
    // storage unavailable
  }
}

export function onStillChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
