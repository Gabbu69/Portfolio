"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { GeometricGrid } from "@/components/geometric-grid";
import { useEffectsEnabled } from "@/components/use-effects-enabled";
import profilePortrait from "../../public/images/profile.webp";

type HeroProps = {
  identity: { fullName: string; role: string; email: string; headline: string; intro: string };
  projectCount: number;
};

export function Hero({ identity, projectCount }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const effectsEnabled = useEffectsEnabled();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const sunOffset = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const sunY = useSpring(sunOffset, { stiffness: 100, damping: 28 });

  return (
    <section className="folio-hero" id="top" aria-labelledby="hero-title" ref={heroRef}>
      <GeometricGrid className="folio-hero__grid" textSelector=".folio-hero__copy > :not(h1)" />
      <div className="folio-hero__edition">
        <span>Portfolio / Selected works</span>
        <span className="folio-hero__year">© 2026</span>
      </div>
      <div className="folio-hero__layout">
        <div className="folio-hero__copy">
          <div className="folio-hero__greeting">Hello, I’m</div>
          <h1 id="hero-title" aria-label={identity.fullName}>
            <span className="folio-hero__name" aria-hidden="true">Gabriel</span>
            <span className="folio-hero__name folio-hero__name--accent" aria-hidden="true">Paclibar<span className="folio-hero__period">.</span></span>
          </h1>
          <p className="folio-hero__role"><span className="folio-hero__dash" aria-hidden="true" /> {identity.role}</p>
          <p className="folio-hero__headline" data-virus-reveal="hero-headline">{identity.headline}</p>
          <p className="folio-hero__intro" data-virus-reveal="hero-intro">{identity.intro}</p>
          <div className="folio-hero__actions" data-virus-reveal="hero-actions">
            <a className="button button--primary" href="#work">Explore my work <ArrowDown aria-hidden="true" /></a>
            <a className="button button--quiet" href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="folio-art">
          <m.div className="folio-art__sun" style={{ y: effectsEnabled && !reduceMotion ? sunY : 0 }} aria-hidden="true" />
          <span className="folio-art__vertical" aria-hidden="true">Built with care</span>
          <figure className="folio-art__portrait">
            <div className="folio-art__photo">
              <div className="folio-art__image-wrap">
                <Image src={profilePortrait} alt={`Portrait of ${identity.fullName}`} preload placeholder="blur" sizes="(max-width: 600px) 68vw, (max-width: 1000px) 38vw, 360px" />
                <span className="folio-art__shutter folio-art__shutter--left" aria-hidden="true" />
                <span className="folio-art__shutter folio-art__shutter--right" aria-hidden="true" />
              </div>
              <span className="folio-art__seal" aria-hidden="true"><span>EGP</span><small>CREATE</small></span>
            </div>
            <figcaption><span>Gabriel Paclibar</span><span>Developer</span></figcaption>
          </figure>
          <div className="folio-art__caption"><span>Keep refining.</span><span>Always learning.<br />Always building.</span></div>
        </div>
      </div>
      <div className="folio-hero__footer" data-virus-reveal="hero-footer">
        <a href="#work">{String(projectCount).padStart(2, "0")} projects to explore <ArrowDown aria-hidden="true" /></a>
        <span className="folio-hero__craft">Think. Build. Refine.</span>
      </div>
    </section>
  );
}
