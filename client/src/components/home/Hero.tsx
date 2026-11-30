import { ArrowDown, ArrowRight } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/data/catalog";

const SilkHero = lazy(() =>
  import("@/components/three/SilkHero").then((m) => ({ default: m.SilkHero })),
);

const canUse3d = () => typeof window !== "undefined"
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  && !window.matchMedia("(max-width: 768px)").matches;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [allow3d, setAllow3d] = useState(canUse3d);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 768px)");
    const update = () => setAllow3d(!motion.matches && !mobile.matches);
    motion.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-copy]", {
        autoAlpha: 0,
        y: 28,
        duration: 1,
        stagger: 0.12,
        delay: 0.2,
        ease: "power3.out",
      });
      gsap.from("[data-hero-note]", {
        autoAlpha: 0,
        duration: 0.9,
        delay: 0.8,
        ease: "power2.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero-scene relative isolate min-h-[680px] h-[100svh] max-h-[1080px] overflow-hidden bg-[#16090b] text-ivory">
      <img
        src={IMG.boutique}
        alt="A red silk saree in the warm light of the VASARA salon"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="hero-image-wash absolute inset-0" />
      {allow3d ? (
        <div className="pointer-events-none absolute inset-0 z-[1] opacity-90" aria-hidden="true">
          <Suspense fallback={null}>
            <SilkHero />
          </Suspense>
        </div>
      ) : null}
      <div className="hero-copy relative z-10 mx-auto flex min-h-[680px] h-[100svh] max-h-[1080px] max-w-[1440px] flex-col justify-end px-6 pb-24 pt-36 md:justify-center md:px-12 md:pb-0 lg:px-20">
        <div className="max-w-[690px]">
          <p data-hero-copy className="label text-gold">The VASARA collection · 01</p>
          <h1 data-hero-copy className="font-display mt-5 max-w-[700px] text-[clamp(4rem,8.4vw,8.25rem)] leading-[0.78] tracking-[-0.055em]">
            More Than<br />
            <em className="font-normal text-[#e7c793]">a Saree</em>
          </h1>
          <p data-hero-copy className="mt-8 max-w-[370px] text-[0.83rem] leading-7 text-ivory/85 md:text-[0.92rem]">
            Every weave carries a story. Every drape creates a legacy.
          </p>
          <div data-hero-copy className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/collections">
              <Button>Explore Collections <ArrowRight className="size-3.5" /></Button>
            </Link>
            <Link to="/our-story" className="label border-b border-gold/60 pb-2 text-ivory/90 transition-colors hover:text-gold">
              Discover our story
            </Link>
          </div>
        </div>
        <a data-hero-note href="#collections" className="absolute bottom-8 left-6 flex items-center gap-3 text-[0.57rem] tracking-[0.22em] text-ivory/60 uppercase md:left-12 lg:left-20">
          <span className="grid size-8 place-items-center rounded-full border border-ivory/35"><ArrowDown className="size-3" /></span>
          Enter the world of VASARA
        </a>
        <p data-hero-note className="label absolute right-8 bottom-10 hidden text-ivory/55 [writing-mode:vertical-rl] md:block">
          Woven in India · Made to be kept
        </p>
      </div>
    </section>
  );
}
