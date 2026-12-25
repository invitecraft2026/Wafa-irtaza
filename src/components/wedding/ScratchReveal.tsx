// src/components/wedding/ScratchReveal.tsx
import { motion } from "framer-motion";
import { Ornament } from "./Ornament";
import coupleSecondary from "@/assets/image4.jpg";

const MAROON = "#5A131B";
const GOLD = "#C9A25D";

export function ScratchReveal() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Soft couple photo backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={coupleSecondary}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-[0.32]"
          style={{ objectPosition: "50% 10%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--cream) 0%, color-mix(in oklab, var(--cream) 25%, transparent) 22%, color-mix(in oklab, var(--cream) 25%, transparent) 78%, var(--cream) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 text-center">
        <Ornament className="mx-auto h-6 w-48" />

        {/* Oval date */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="mt-8 flex h-[320px] w-[250px] items-center justify-center p-2"
          style={{
            borderRadius: "50%",
            border: `2px solid ${GOLD}`,
            boxShadow: "0 16px 40px rgba(90,19,27,0.3)",
          }}
        >
          <div
            className="flex h-full w-full flex-col items-center justify-center"
            style={{
              borderRadius: "50%",
              background: MAROON,
              border: `1px solid ${GOLD}`,
              color: "#FFF6E9",
            }}
          >
            <span className="font-serif text-sm uppercase tracking-[0.35em]" style={{ color: GOLD }}>
              Saturday
            </span>
            <span className="mt-2 font-serif text-7xl font-bold leading-none">9</span>
            <span className="mt-3 font-serif text-3xl italic">January</span>
            <span className="mt-1 font-serif text-xl tracking-[0.3em]" style={{ color: GOLD }}>
              2027
            </span>
          </div>
        </motion.div>

        <Ornament className="mx-auto mt-8 h-6 w-48" />
      </div>
    </section>
  );
}