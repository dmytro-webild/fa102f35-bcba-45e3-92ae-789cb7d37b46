import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import GrainTitle from "@/components/kit/GrainTitle";
import DottedGlobe from "@/components/showcase/DottedGlobe";
import DitherParticles from "@/components/showcase/DitherParticles";
import HeatPixelField from "@/components/showcase/HeatPixelField";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const expoOut = [0.16, 1, 0.3, 1] as const;
const expoInOut = [0.87, 0, 0.13, 1] as const;
const power3InOut = [0.65, 0, 0.35, 1] as const;
const power3Out = [0.215, 0.61, 0.355, 1] as const;

const LIGHT_STEP = 0.17;
const LIGHTS_OUT = 1.0;
const WIPE = 1.08;
const WIPE_DUR = 1.0;
const REVEAL = WIPE + WIPE_DUR * 0.45;
const TEXT_AT = 1.75;
const DONE_AT = 2.2;
const LINE_DELAYS = [0.18, 0.06, 0.3, 0, 0.24, 0.12];

type Button = { text: string; href: string };

type Stat = { value: string; label: string };

type HeroStatsTakeoverProps = {
  title: string;
  description?: string;
  stats?: Stat[];
  imageSrc: string;
  imageAlt?: string;
  highlight?: { label: string; value?: string; date?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  loader?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const HeroStatsTakeover = ({
  title,
  description,
  stats = [],
  imageSrc,
  imageAlt = "",
  highlight,
  primaryButton,
  secondaryButton,
  loader = true,
  ariaLabel,
  className,
}: HeroStatsTakeoverProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduce = Boolean(useReducedMotion());
  const lenis = useLenis();
  const play = loader && !reduce;
  const [loading, setLoading] = useState(play);
  const [left, setLeft] = useState<string | null>(null);
  const count = useMotionValue(0);
  const countText = useTransform(count, (v) => pad(Math.round(v)));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const base = play ? REVEAL : 0;
  const textAt = play ? TEXT_AT : 0.25;

  const locked = loading && play;

  useEffect(() => {
    if (!play) return;
    const controls = animate(count, 100, { duration: LIGHTS_OUT - 0.1, ease: power3InOut, delay: 0.05 });
    const timer = window.setTimeout(() => setLoading(false), DONE_AT * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [play, count]);

  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);

  useEffect(() => {
    const target = highlight?.date ? new Date(highlight.date).getTime() : NaN;
    if (!Number.isFinite(target)) return;
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft(null);
        return false;
      }
      const s = Math.floor(ms / 1000);
      setLeft(`${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
      return true;
    };
    if (!tick()) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [highlight?.date]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 0.7, ease: expoOut, delay },
  });

  const words = title.split(/\s+/).filter(Boolean);
  const hasButtons = Boolean(primaryButton || secondaryButton);
  const shown = stats.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      data-surface="deep"
      aria-label={ariaLabel || "Hero section"}
      className={cn("relative flex min-h-svh flex-col overflow-hidden bg-background text-foreground lg:min-h-[44rem]", className)}
    >
      <HeatPixelField className="absolute inset-0 z-0 pointer-events-none opacity-80" />
      <motion.div aria-hidden="true" style={reduce ? undefined : ({ y: photoY } as unknown as MotionStyle)} className="absolute inset-0 opacity-40">
        <motion.div
          initial={reduce ? false : { scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: expoOut, delay: base }}
          className="relative size-full"
        >
          <DitherParticles
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            dotColor="var(--primary)"
            backgroundColor="transparent"
            radius={0.3}
            wander={true}
            className="size-full"
          />
        </motion.div>
      </motion.div>
      {imageAlt && <p className="sr-only">{imageAlt}</p>}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.75)_0%,rgb(0_0_0/0.3)_50%,rgb(0_0_0/0.75)_100%),linear-gradient(0deg,rgb(0_0_0/0.75)_0%,transparent_50%)]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {LINE_DELAYS.map((delay, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.1, ease: power3InOut, delay: base + 0.05 + delay / 2 }}
            style={{ left: `${((i + 1) * 100) / 7}%` }}
            className={cn("absolute inset-y-0 w-px origin-top bg-white/10", (i === 1 || i === 4) && "hidden md:block")}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-1 flex-col gap-[clamp(1.5rem,4vh,2.5rem)] pb-[clamp(2rem,5vh,3.5rem)] pt-[clamp(5.5rem,12vh,7.5rem)]">
        <div className="flex-1" />

        <div className="relative flex flex-col gap-[2.5rem] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 max-w-[34rem] flex-col gap-[1.5rem] z-10">
            <div className="relative">
              <h1 ref={headingRef} aria-label={title} className="text-balance text-[clamp(3rem,1.8rem+4vw,6.5rem)] font-serif leading-[1] [overflow-wrap:anywhere] relative z-10">
                <div aria-hidden="true">
                  {words.map((word, i) => (
                    <div key={`${i}-${word}`} className="inline-block overflow-hidden align-top">
                      <motion.div {...rise(textAt + 0.2 + i * 0.05)} className="whitespace-pre">
                        {`${word}${i < words.length - 1 ? " " : ""}`}
                      </motion.div>
                    </div>
                  ))}
                </div>
              </h1>
              <GrainTitle titleRef={headingRef} text={title} />
            </div>

            {description && (
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.3)} className="text-pretty text-[length:var(--text-body)] leading-[1.4] text-white/85">
                  {description}
                </motion.p>
              </div>
            )}
            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.4 }}
                className="flex flex-wrap gap-[0.75rem]"
              >
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary group">
                    <NickhoRollLabel text={primaryButton.text} />
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary group">
                    <NickhoRollLabel text={secondaryButton.text} />
                  </a>
                )}
              </motion.div>
            )}
          </div>

          <div className="w-full max-w-[24rem] md:max-w-[28rem] lg:max-w-[30rem] mx-auto lg:mx-0 shrink-0 z-10 flex flex-col items-center justify-center">
            <DottedGlobe
              surfaceColor="var(--card)"
              dotColor="var(--primary)"
              markerColor="var(--accent)"
              className="w-full aspect-square max-w-[340px] md:max-w-[400px]"
              ariaLabel="Globo terráqueo interactivo VIBE GUA"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pt-4 border-t border-white/10 z-10">
          {shown.length > 0 && (
            <ul className="grid flex-1 grid-cols-3 gap-[clamp(1rem,2.5vw,2.5rem)]">
              {shown.map((stat, i) => (
                <li key={`${i}-${stat.label}`} className="flex min-w-0 flex-col">
                  <NickhoOdometer
                    value={stat.value}
                    delay={textAt + i * 0.12}
                    duration={1.2}
                    ease={power3Out}
                    stagger={0.07}
                    className="font-[family-name:var(--font-heading)] text-[clamp(2rem,1.2rem+2.6vw,4rem)] uppercase text-primary"
                  />
                  <div className="overflow-hidden">
                    <motion.p {...rise(textAt + 0.15 + i * 0.12)} className="text-[length:var(--text-small)] leading-[1.4] text-white/80">
                      {stat.label}
                    </motion.p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {highlight && (left || highlight.value) && (
            <div className="flex shrink-0 flex-col lg:items-end lg:text-right">
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.4)} className="text-[length:var(--text-small)] leading-[1.4] text-white/80">
                  {highlight.label}
                </motion.p>
              </div>
              {left ? (
                <NickhoOdometer value={left} delay={0} duration={1} ease={power3Out} stagger={0.02} className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase" />
              ) : (
                <div className="overflow-hidden">
                  <motion.p {...rise(textAt + 0.45)} className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.1]">
                    {highlight.value}
                  </motion.p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {loading && play && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[63] overflow-hidden">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.01, delay: REVEAL }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.5rem,5vh,3rem)] bg-background text-foreground"
          >
            <div className="flex gap-[clamp(0.75rem,2vw,1.25rem)]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative size-[clamp(1.75rem,4vw,3rem)] overflow-hidden rounded-[calc(var(--radius)/2)] bg-border">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] }}
                    transition={{
                      duration: LIGHTS_OUT + 0.05 - (0.05 + i * LIGHT_STEP),
                      times: [0, 0.12 / (LIGHTS_OUT - i * LIGHT_STEP), 0.99, 1],
                      ease: expoOut,
                      delay: 0.05 + i * LIGHT_STEP,
                    }}
                    className="absolute inset-0 bg-accent"
                  />
                </div>
              ))}
            </div>
            <motion.p
              initial={{ y: "0%" }}
              animate={{ y: "-30%" }}
              transition={{ duration: 0.6, ease: expoInOut, delay: WIPE }}
              className="font-[family-name:var(--font-heading)] text-[length:var(--text-display)] uppercase leading-[0.9] tabular-nums"
            >
              {countText}
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ y: "101%" }}
            animate={{ y: ["101%", "0%", "0%", "-101%"] }}
            transition={{ duration: WIPE_DUR, times: [0, 0.42, 0.5, 1], ease: [expoInOut, "linear", expoInOut], delay: WIPE }}
            className="absolute inset-0 bg-accent"
          />
        </div>
      )}
    </section>
  );
};

export default HeroStatsTakeover;
