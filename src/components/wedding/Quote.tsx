import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import mandala from "@/assets/mandala-bg.jpg";
import { FloatingPetals } from "./FloatingPetals";

export function Quote() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section ref={ref} className="relative flex min-h-[90vh] items-center justify-center overflow-hidden py-32 px-6">
      {/* Arabic font for the Quran verse */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');`}</style>

      <motion.div
        style={{ y, rotate, backgroundImage: `url(${mandala})` }}
        className="absolute inset-0 bg-cover bg-center opacity-25"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent, color-mix(in oklab, var(--cream) 90%, transparent))",
        }}
      />
      <FloatingPetals count={14} />

      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
        className="relative z-10 max-w-3xl text-center"
      >
        <p
          lang="ar"
          dir="rtl"
          className="text-4xl leading-[2] text-deep-brown md:text-6xl"
          style={{ fontFamily: "'Amiri', serif" }}
        >
          وَخَلَقْنَاكُمْ أَزْوَاجًا
        </p>

        <p className="mt-6 font-serif text-2xl italic leading-snug text-deep-brown md:text-4xl">
          &ldquo;And We created you <span className="text-gradient-gold">in pairs</span>&rdquo;
        </p>

        <p className="mt-6 font-serif text-sm uppercase tracking-[0.3em] text-deep-brown/80 md:text-base">
          Surah An-Naba, 78:8
        </p>
      </motion.div>
    </section>
  );
}