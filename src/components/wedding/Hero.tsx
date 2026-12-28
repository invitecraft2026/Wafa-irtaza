import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroimage from "@/assets/end_frame.jpg";
import { FloatingPetals } from "./FloatingPetals";
import { Ornament } from "./Ornament";
import { ChevronDown } from "lucide-react";

const IVORY = "#FFF6E9";
const GOLD = "#F1CF85";
const SHADOW = "0 1px 3px rgba(0,0,0,0.9), 0 2px 14px rgba(0,0,0,0.75)";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay },
});

const nameReveal = (delay: number) => ({
  initial: { opacity: 0, letterSpacing: "0.3em", filter: "blur(30px)" },
  animate: { opacity: 1, letterSpacing: "0.01em", filter: "blur(0px)" },
  transition: { duration: 1.8, delay, ease: [0.19, 1, 0.22, 1] as const },
});

const nameClass =
  "font-script text-[clamp(2.6rem,9vw,5.5rem)] leading-[1.05]";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroimage}
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Soft shade only behind the text, so the photo stays clear */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% 48%, rgba(45,4,24,0.72), rgba(45,4,24,0.45) 55%, rgba(45,4,24,0.1) 100%)",
        }}
      />

      <FloatingPetals count={24} />

      <motion.div style={{ opacity }} className="relative z-10 px-6 pt-10 pb-28 text-center">
        <motion.p
          {...fadeUp(0.1)}
          className="font-serif text-lg font-semibold md:text-2xl"
          style={{ color: IVORY, textShadow: SHADOW }}
        >
          Mr. and Mrs. Syed Rafaqat Hussain
        </motion.p>

        <motion.p
          {...fadeUp(0.3)}
          className="mt-3 font-serif text-xs uppercase leading-relaxed tracking-[0.2em] md:text-sm"
          style={{ color: IVORY, textShadow: SHADOW }}
        >
          cordially invite you to the
        </motion.p>

        <motion.p
          {...fadeUp(0.45)}
          className="mt-2 font-serif text-2xl font-semibold uppercase tracking-[0.18em] md:text-4xl"
          style={{ color: GOLD, textShadow: SHADOW }}
        >
          Barat Ceremony
        </motion.p>

        <motion.p
          {...fadeUp(0.6)}
          className="mt-2 font-serif text-base italic md:text-lg"
          style={{ color: IVORY, textShadow: SHADOW }}
        >
          of their beloved daughter
        </motion.p>

        <Ornament className="mx-auto mt-4 h-8 w-64 opacity-80" />

        {/* Bride */}
        <motion.h1 {...nameReveal(0.9)} className={`mt-4 ${nameClass}`} style={{ color: IVORY, textShadow: SHADOW }}>
          Syeda Wafa Zahra
        </motion.h1>

        <motion.p
          {...fadeUp(1.3)}
          className="my-3 font-serif text-2xl italic md:text-3xl"
          style={{ color: GOLD, textShadow: SHADOW }}
        >
          with
        </motion.p>

        {/* Groom */}
        <motion.h1 {...nameReveal(1.5)} className={nameClass} style={{ color: IVORY, textShadow: SHADOW }}>
          Syed Muhammad Irtaza Ammar
        </motion.h1>

        <Ornament className="mx-auto mt-6 h-8 w-64 opacity-80" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
          style={{ color: IVORY }}
        >
          <span
            className="text-sm font-extrabold uppercase tracking-[0.4em]"
            style={{ textShadow: SHADOW }}
          >
            Scroll
          </span>

          <ChevronDown className="h-7 w-7 drop-shadow-xl" strokeWidth={3.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}