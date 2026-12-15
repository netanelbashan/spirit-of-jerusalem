import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties } from "react";
import { useI18n } from "@/i18n";
import { productText, type Product } from "@/lib/catalog";
import { botanicalTeardropCutout, goldenSandCutout, goldLeafCutout, seaShoreCutout, stoneTeardropCutout } from "@/lib/images";

interface Pendant {
  image: { url: string; width: number; height: number };
  /** Where the cord meets the piece, as a fraction of the cutout. */
  hole: [number, number];
  /** Placement: [horizontal centre %, cord length %, width] for wide screens, then phones (null hides it). */
  wide: [number, number, number];
  narrow: [number, number, number] | null;
  slug?: string;
  look?: "botanicalTeardrop" | "goldLeaf" | "stoneTeardrop";
}

// Back to front: later pieces overlap the cords of earlier ones.
const PENDANTS: Pendant[] = [
  { image: goldLeafCutout, hole: [0.587, 0.01], wide: [11, 62, 16], narrow: null, look: "goldLeaf" },
  { image: stoneTeardropCutout, hole: [0.534, 0.14], wide: [88, 55, 20], narrow: null, look: "stoneTeardrop" },
  { image: seaShoreCutout, hole: [0.466, 0.01], wide: [20, 15, 24], narrow: [16, 34, 25], slug: "sea-and-shore-oval-pendant" },
  { image: goldenSandCutout, hole: [0.432, 0.01], wide: [80, 13, 24], narrow: [84, 20, 25], slug: "golden-sand-round-pendant" },
  { image: botanicalTeardropCutout, hole: [0.497, 0.061], wide: [50, 33, 40], narrow: [50, 12, 39], look: "botanicalTeardrop" },
];

interface Swing {
  angle: number;
  velocity: number;
}

/** Runs the pendants as damped pendulums: a faint breeze, plus a push whenever the pointer brushes past. */
function usePendulums() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [...stage.querySelectorAll<HTMLElement>("[data-swing]")];
    const swings: Swing[] = nodes.map((_, index) => ({ angle: 0, velocity: index % 2 === 0 ? 16 : -16 }));
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      swings.forEach((swing, index) => {
        const node = nodes[index];
        if (!node) return;
        const stiffness = 5 + index;
        const breeze = Math.sin(now / 1900 + index * 1.7) * 3.2;
        swing.velocity += (breeze - stiffness * swing.angle - 0.75 * swing.velocity) * dt;
        swing.angle = Math.max(-11, Math.min(11, swing.angle + swing.velocity * dt));
        node.style.transform = `rotate(${swing.angle.toFixed(3)}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      nodes.forEach((node, index) => {
        const swing = swings[index];
        const rect = node.querySelector("img")?.getBoundingClientRect();
        if (!swing || !rect || rect.width === 0) return;
        const near =
          event.clientX > rect.left - 12 && event.clientX < rect.right + 12 && event.clientY > rect.top - 12 && event.clientY < rect.bottom + 12;
        // The piece hangs below its pivot, so moving it right is a negative rotation.
        if (near) swing.velocity -= Math.max(-9, Math.min(9, event.movementX * 0.55));
      });
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry?.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visibility.observe(stage);
    stage.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      stage.removeEventListener("pointermove", onMove);
    };
  }, []);

  return stageRef;
}

export function HangingPendants({ products, className }: { products: Product[]; className?: string }) {
  const { t, locale, price } = useI18n();
  const stageRef = usePendulums();

  return (
    <div ref={stageRef} className={`pendant-stage ${className ?? ""}`}>
      {PENDANTS.map((pendant, index) => {
        const product = products.find((item) => item.slug === pendant.slug);
        const name = product ? productText(product, "name", locale) : pendant.look ? t.shop.look[pendant.look] : t.categories.jewelry.name;
        const [x, cord, width] = pendant.wide;
        const [nx, ncord, nwidth] = pendant.narrow ?? pendant.wide;
        const style = {
          "--x": `${x}%`,
          "--cord": `${cord}cqh`,
          "--w": `${width}cqmin`,
          "--nx": `${nx}%`,
          "--ncord": `${ncord}cqh`,
          "--nw": `min(${nwidth}cqw, ${nwidth * 1.6}cqh)`,
          "--hole-x": `${(0.5 - pendant.hole[0]) * 100}%`,
          "--hole-y": pendant.hole[1] * (pendant.image.height / pendant.image.width),
          "--delay": `${150 + index * 110}ms`,
        } as CSSProperties;
        const body = (
          <span className="pendant-drop">
            <span data-swing className="pendant-swing">
              <svg className="pendant-cord" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 0 10 100 16 0" />
              </svg>
              <img
                src={pendant.image.url}
                alt={name}
                width={pendant.image.width}
                height={pendant.image.height}
                fetchPriority={pendant.look === "botanicalTeardrop" ? "high" : "auto"}
                draggable={false}
              />
              <span className="pendant-label" aria-hidden="true">
                {name}
                {product && <span dir="ltr"> {price(product.price_ils)}</span>}
              </span>
            </span>
          </span>
        );
        const linkClass = `pendant ${pendant.narrow ? "" : "pendant-wide"}`;
        return product ? (
          <Link key={pendant.image.url} to="/shop/$slug" params={{ slug: product.slug }} className={linkClass} style={style}>
            {body}
          </Link>
        ) : (
          <Link key={pendant.image.url} to="/shop" hash="more-pieces" className={linkClass} style={style}>
            {body}
          </Link>
        );
      })}
    </div>
  );
}
