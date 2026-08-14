import { gsap } from "@/lib/gsap";

/**
 * Wires a cursor-tracked radial-gradient spotlight onto a card. Expects the
 * card to contain a `.card-spotlight` element (absolute inset-0, negative
 * z-index) whose position is driven by the --spotlight-x/--spotlight-y
 * custom properties. Call from inside a gsap.matchMedia("no-preference")
 * branch; returns a cleanup function.
 */
export function attachCardSpotlight(card: HTMLElement): () => void {
  const spotlight = card.querySelector<HTMLElement>(".card-spotlight");
  if (!spotlight) return () => {};

  const xTo = gsap.quickTo(card, "--spotlight-x", { duration: 0.3, ease: "power3", unit: "px" });
  const yTo = gsap.quickTo(card, "--spotlight-y", { duration: 0.3, ease: "power3", unit: "px" });

  const handleMove = (e: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    xTo(e.clientX - rect.left);
    yTo(e.clientY - rect.top);
    spotlight.style.opacity = "1";
  };
  const handleLeave = () => {
    spotlight.style.opacity = "0";
  };

  card.addEventListener("mousemove", handleMove);
  card.addEventListener("mouseleave", handleLeave);

  return () => {
    card.removeEventListener("mousemove", handleMove);
    card.removeEventListener("mouseleave", handleLeave);
  };
}
