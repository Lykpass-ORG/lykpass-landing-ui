"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import logoCrowd from "../../public/images/logo-crowd.jpg";
import { useI18n } from "@/i18n/I18nProvider";

export function PhotoBreak() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.4], [8, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [36, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={ref} aria-labelledby="break-title" className="on-ink relative bg-paper">
      {/* The night background shows while the photo decodes, so the frame never looks blank.
          The photo carries the Lykpass logo at its centre, so it keeps its own 16:9 shape
          (capped at 80svh) and the headline sits below it instead of on top of the logo. */}
      <motion.div style={reduce ? undefined : { clipPath }} className="relative overflow-hidden bg-night">
        <div className="relative mx-auto aspect-[1080/608] max-h-[80svh] w-full overflow-hidden">
          <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-[6%] inset-x-0 will-change-transform">
            <Image
              src={logoCrowd}
              alt={t.breakSec.imgAlt}
              fill
              sizes="100vw"
              placeholder="blur"
              loading="eager"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent" aria-hidden />
        </div>
        <div className="mx-auto max-w-[78rem] px-5 pb-12 pt-4 sm:px-8 sm:pb-16">
          <h2
            id="break-title"
            className="max-w-[48rem] text-[clamp(2rem,7vw,4.4rem)] font-extrabold leading-[1] text-white"
          >
            {t.breakSec.l1}
            <br />
            {t.breakSec.l2}
          </h2>
        </div>
      </motion.div>
    </section>
  );
}
