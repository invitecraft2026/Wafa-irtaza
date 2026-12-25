import { motion } from "framer-motion";
import { Calendar, Crown, MapPin, Users, Utensils } from "lucide-react";

const MAROON = "#53070E";
const GOLD = "#C9A25D";
const IVORY = "#FFF6E9";

const VENUE = "Traditionz Event Complex";
const MAP_LINK = "https://maps.app.goo.gl/5mFDwsQQB9Ab4DiW7?g_st=ii";

const timeline = [
  { title: "Guests Arrival", time: "5:30 PM", icon: Users },
  { title: "Arrival of Barat", time: "6:30 PM", icon: Crown },
  { title: "Dinner", time: "8:30 PM", icon: Utensils },
];

const ease = [0.19, 1, 0.22, 1] as const;

export function Events() {
  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{ backgroundColor: MAROON, color: IVORY }}
    >
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.4em]" style={{ color: GOLD }}>
            Event Timeline
          </p>
          <h2 className="mt-4 font-serif text-4xl italic md:text-6xl">Barat Ceremony</h2>

          <div
            className="mt-7 inline-flex items-center gap-3 rounded-full px-6 py-3"
            style={{ border: `1px solid ${GOLD}` }}
          >
            <Calendar className="h-4 w-4 shrink-0" style={{ color: GOLD }} />
            <span className="font-serif text-base tracking-wide md:text-lg">
              Saturday, 9 January 2027
            </span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Gold line: left on mobile, centre on desktop */}
          <div
            className="absolute bottom-8 left-8 top-8 w-px md:left-1/2"
            style={{ backgroundColor: GOLD, opacity: 0.5 }}
          />

          <ol className="space-y-12">
            {timeline.map((item, i) => {
              const Icon = item.icon;
              const onLeft = i % 2 === 0;

              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1, delay: i * 0.15, ease }}
                  className="relative grid grid-cols-[4rem_1fr] items-center gap-5 md:grid-cols-[1fr_4rem_1fr] md:gap-8"
                >
                  <div
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full md:col-start-2 md:row-start-1"
                    style={{
                      backgroundColor: MAROON,
                      border: `2px solid ${GOLD}`,
                      boxShadow: `0 0 0 6px ${MAROON}, 0 0 24px rgba(201,162,93,0.45)`,
                    }}
                  >
                    <Icon className="h-6 w-6" style={{ color: GOLD }} />
                  </div>

                  <div
                    className={`rounded-2xl p-5 md:row-start-1 ${
                      onLeft ? "md:col-start-1 md:text-right" : "md:col-start-3"
                    }`}
                    style={{
                      backgroundColor: "rgba(255,246,233,0.07)",
                      border: "1px solid rgba(201,162,93,0.4)",
                    }}
                  >
                    <p className="font-serif text-3xl font-semibold" style={{ color: GOLD }}>
                      {item.time}
                    </p>
                    <h3 className="mt-1 font-serif text-xl">{item.title}</h3>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Venue */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mt-16 text-center"
        >
          <MapPin className="mx-auto h-6 w-6" style={{ color: GOLD }} />
          <p className="mt-3 text-xs uppercase tracking-[0.4em]" style={{ color: GOLD }}>
            Venue
          </p>
          <p className="mt-2 font-serif text-2xl md:text-3xl">{VENUE}</p>

          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition-transform hover:scale-105"
            style={{ backgroundColor: GOLD, color: MAROON }}
          >
            View on Map
          </a>

          <p className="mt-10 font-serif italic opacity-80">with your blessings</p>
        </motion.div>
      </div>
    </section>
  );
}