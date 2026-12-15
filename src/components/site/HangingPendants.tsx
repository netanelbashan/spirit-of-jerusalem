import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties } from "react";
import { useI18n } from "@/i18n";
import { productText, type Product } from "@/lib/catalog";
import {
  botanicalDiamondCutout,
  botanicalTeardropCutout,
  goldenSandCutout,
  goldLeafCutout,
  seaShoreCutout,
  stoneTeardropCutout,
} from "@/lib/images";

interface Pendant {
  image: { url: string; width: number; height: number };
  /** Where the cord meets the piece, as a fraction of the cutout. */
  hole: [number, number];
  /** Placement: [horizontal centre %, cord length %, width] for wide screens, then phones (null hides it). */
  wide: [number, number, number];
  narrow: [number, number, number] | null;
  slug?: string;
  look?: "botanicalTeardrop" | "botanicalDiamond" | "goldLeaf" | "stoneTeardrop";
}

const goldLeaf = {
  image: goldLeafCutout,
  hole: [0.589, 0.01] as [number, number],
  look: "goldLeaf" as const,
};
const stones = {
  image: stoneTeardropCutout,
  hole: [0.535, 0.139] as [number, number],
  look: "stoneTeardrop" as const,
};
const seaShore = {
  image: seaShoreCutout,
  hole: [0.466, 0.01] as [number, number],
  slug: "sea-and-shore-oval-pendant",
};
const goldenSand = {
  image: goldenSandCutout,
  hole: [0.432, 0.01] as [number, number],
  slug: "golden-sand-round-pendant",
};
const teardrop = {
  image: botanicalTeardropCutout,
  hole: [0.505, 0.06] as [number, number],
  look: "botanicalTeardrop" as const,
};
const diamond = {
  image: botanicalDiamondCutout,
  hole: [0.453, 0.072] as [number, number],
  look: "botanicalDiamond" as const,
};

// Back to front: later pieces overlap the cords of earlier ones.
const SETS = {
  home: [
    { ...goldLeaf, wide: [11, 62, 16], narrow: null },
    { ...stones, wide: [88, 55, 20], narrow: null },
    { ...seaShore, wide: [20, 15, 24], narrow: [16, 34, 25] },
    { ...goldenSand, wide: [80, 13, 24], narrow: [84, 20, 25] },
    { ...teardrop, wide: [50, 33, 40], narrow: [50, 12, 39] },
  ],
  shop: [
    { ...stones, wide: [20, 34, 44], narrow: null },
    { ...goldenSand, wide: [85, 22, 44], narrow: null },
    { ...seaShore, wide: [52, 13, 54], narrow: [50, 12, 84] },
  ],
  about: [
    { ...goldLeaf, wide: [30, 38, 36], narrow: null },
    { ...teardrop, wide: [70, 12, 62], narrow: [50, 12, 88] },
  ],
  faq: [
    { ...goldenSand, wide: [28, 36, 42], narrow: null },
    { ...diamond, wide: [70, 10, 60], narrow: [50, 10, 84] },
  ],
  contact: [
    { ...seaShore, wide: [28, 14, 46], narrow: null },
    { ...goldLeaf, wide: [70, 26, 44], narrow: [50, 14, 72] },
  ],
  family: [
    { ...seaShore, wide: [28, 34, 42], narrow: null },
    { ...teardrop, wide: [70, 10, 60], narrow: [50, 12, 88] },
  ],
  shipping: [
    { ...diamond, wide: [28, 30, 44], narrow: null },
    { ...stones, wide: [70, 12, 54], narrow: [50, 10, 80] },
  ],
} satisfies Record<string, Pendant[]>;

export type PendantSet = keyof typeof SETS;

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
    const swings: Swing[] = nodes.map((_, index) => ({
      angle: 0,
      velocity: index % 2 === 0 ? 16 : -16,
    }));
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
          event.clientX > rect.left - 12 &&
          event.clientX < rect.right + 12 &&
          event.clientY > rect.top - 12 &&
          event.clientY < rect.bottom + 12;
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

interface HangingPendantsProps {
  set: PendantSet;
  /** With products, each piece links to its page or to the lookbook. Without, the display is decorative. */
  products?: Product[];
  className?: string;
}

export function HangingPendants({ set, products, className }: HangingPendantsProps) {
  const { t, locale, price } = useI18n();
  const stageRef = usePendulums();

  return (
    <div
      ref={stageRef}
      className={`pendant-stage ${className ?? ""}`}
      aria-hidden={products ? undefined : true}
    >
      {(SETS[set] as Pendant[]).map((pendant, index) => {
        const product = products?.find((item) => item.slug === pendant.slug);
        const name = product
          ? productText(product, "name", locale)
          : pendant.look
            ? t.shop.look[pendant.look]
            : t.categories.jewelry.name;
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
              <svg
                className="pendant-cord"
                viewBox="0 0 20 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 0 10 100 16 0" />
              </svg>
              <img
                src={pendant.image.url}
                alt={products ? name : ""}
                width={pendant.image.width}
                height={pendant.image.height}
                fetchPriority={pendant.look === "botanicalTeardrop" ? "high" : "auto"}
                draggable={false}
              />
              {products && (
                <span className="pendant-label" aria-hidden="true">
                  {name}
                  {product && <span dir="ltr"> {price(product.price_ils)}</span>}
                </span>
              )}
            </span>
          </span>
        );
        const linkClass = `pendant ${pendant.narrow ? "" : "pendant-wide"}`;
        if (!products) {
          return (
            <span key={pendant.image.url} className={linkClass} style={style}>
              {body}
            </span>
          );
        }
        return product ? (
          <Link
            key={pendant.image.url}
            to="/shop/$slug"
            params={{ slug: product.slug }}
            className={linkClass}
            style={style}
          >
            {body}
          </Link>
        ) : (
          <Link
            key={pendant.image.url}
            to="/shop"
            hash="more-pieces"
            className={linkClass}
            style={style}
          >
            {body}
          </Link>
        );
      })}
    </div>
  );
}
