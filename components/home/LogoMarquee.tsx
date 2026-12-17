"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { assets } from "@/app/assets";

export type ClientLogo = {
  src: string;
};

export const clientLogos: ClientLogo[] = [
  { 
    src: assets?.images?.sathya },
  { 
    src: assets?.images?.pai },
  { 
    src: assets?.images?.nandilath },
  { 
    src: assets?.images?.digi1 },
  { 
    src: assets?.images?.naiduhall },
  { 
    src: assets?.images?.kitser },
  { 
    src: assets?.images?.malabar },
  { 
    src: assets?.images?.kothari },
  { 
    src: assets?.images?.valli },
  { 
    src: assets?.images?.a1 },
  { 
    src: assets?.images?.angel },
  { 
    src: assets?.images?.krea },
  { 
    src: assets?.images?.imrf },
  { 
    src: assets?.images?.mec },
  { 
    src: assets?.images?.giri },
  { 
    src: assets?.images?.nre },
  { 
    src: assets?.images?.kcpl },
  { 
    src: assets?.images?.vslIndia },
  { 
    src: assets?.images?.within },
];

function LogoPill({ logo, index }: { logo: ClientLogo; index: number }) {
  const isExternal = /^https?:\/\//.test(logo.src);

  return (
    <div
      style={{ animationDelay: `${(index % 5) * -0.7}s` }}
      className="animate-wave group-hover/row:[animation-play-state:paused] shrink-0 transition-all duration-300 group-hover/track:opacity-50 group-hover/track:scale-[0.96] hover:!opacity-100 hover:!scale-110 hover:!-translate-y-1.5 hover:z-20"
    >
      <div className="logo-pill-shimmer flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-br from-white/95 to-slate-50/90 backdrop-blur-md border border-blue-200/80 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-brand-cobalt/70 hover:shadow-[0_16px_32px_-8px_rgba(29,78,216,0.32),0_4px_14px_-2px_rgba(14,165,233,0.22)] transition-all duration-300">
        <div className="relative w-24 h-12 sm:w-32 sm:h-16 shrink-0 rounded-lg bg-white p-1.5 border border-slate-100">
          <Image
            src={logo.src}
            alt={'Client Logo'}
            fill
            sizes="76px"
            quality={100}
            className="object-contain mix-blend-multiply p-1"
            unoptimized={isExternal}
          />
        </div>
        
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  const topRow = clientLogos.slice(0, 10);
  const bottomRow = clientLogos.slice(10);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 260,
  });
  const topDrift = useTransform(smoothVelocity, [-1500, 1500], [-20, 20]);
  const bottomDrift = useTransform(smoothVelocity, [-1500, 1500], [20, -20]);

  return (
    <section
      id="clients"
      className="relative z-10 scroll-mt-20 py-7 sm:py-11 bg-white border-b border-slate-200/80 overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 mb-4 text-center">
        <p className="text-xs sm:text-sm font-semibold text-slate-600">
          Delivering{" "}
          <span className="text-brand-cobalt font-bold">
            Visibility, Productivity &amp; Profitability
          </span>{" "}
          for industry leaders across India
        </p>
      </div>

      {/* 3D PERSPECTIVE & EDGE-FADED STAGE */}
      <div
        className="marquee-edge-fade space-y-1"
        style={{ perspective: 1200 }}
      >
        {/* ROW 1 — SLIGHT COUNTER-TILT + SCROLL VELOCITY GLIDE */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: topDrift }}
          className="relative flex overflow-x-hidden py-3.5 group/row -rotate-[0.55deg]"
        >
          <div className="group/track flex gap-4 sm:gap-5 animate-marquee group-hover/row:[animation-play-state:paused] w-max will-change-transform">
            {[...topRow, ...topRow].map((logo, idx) => (
              <LogoPill key={`r1-${idx}`} logo={logo} index={idx} />
            ))}
          </div>
        </motion.div>

        {/* ROW 2 — OPPOSITE TILT + COUNTER SCROLL VELOCITY GLIDE */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: bottomDrift }}
          className="relative flex overflow-x-hidden py-3.5 group/row rotate-[0.55deg]"
        >
          <div className="group/track flex gap-4 sm:gap-5 animate-marquee-reverse group-hover/row:[animation-play-state:paused] w-max will-change-transform">
            {[...bottomRow, ...bottomRow].map((logo, idx) => (
              <LogoPill key={`r2-${idx}`} logo={logo} index={idx} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
