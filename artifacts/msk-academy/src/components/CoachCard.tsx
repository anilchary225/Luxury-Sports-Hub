import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Coach } from "@/data/coaches";

interface CoachCardProps {
  coach: Coach;
  reverse?: boolean;
}

const CoachCard: React.FC<CoachCardProps> = ({ coach, reverse = false }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const isDesktop = typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;
  const portraitFinalPosition = reverse ? 56 : 0;

  return (
    <motion.article
      className="group relative isolate border border-[var(--color-gold-primary)]/35 bg-[var(--bg-secondary)]"
      onViewportEnter={() => setIsRevealed(true)}
      viewport={{ once: true, amount: 0.01 }}
    >
      <div
        className="relative"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 60%, rgba(212, 175, 55, 0.035) 60.2%, transparent 60.6%), linear-gradient(155deg, transparent 73%, rgba(212, 175, 55, 0.05) 73.2%, transparent 73.6%)",
        }}
      >
        <motion.div
          className="absolute -top-10 left-0 z-20 h-[300px] w-full [clip-path:inset(-48px_0_0_0)] md:top-0 md:inset-y-0 md:h-auto md:w-[44%] md:[clip-path:inset(-88px_0_0_0)]"
          initial={{ left: isDesktop ? "28%" : "0%" }}
          animate={{ left: `${isRevealed && isDesktop ? portraitFinalPosition : isDesktop ? 28 : 0}%` }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={coach.image}
            alt={coach.name}
            style={{ objectPosition: coach.imagePosition }}
            className="absolute left-0 top-0 h-[590px] w-full object-contain md:-top-14 md:h-[calc(100%_+_120px)] md:scale-110"
            loading="lazy"
            initial={{ x: isDesktop ? 0 : reverse ? 36 : -36 }}
            animate={{ x: isRevealed && !isDesktop ? 0 : isDesktop ? 0 : reverse ? 36 : -36 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-b from-transparent via-[var(--bg-secondary)]/65 to-[var(--bg-secondary)] md:h-1/3" />
        </motion.div>

        <motion.div
          className={`relative z-30 flex flex-col justify-center px-6 pb-14 pt-[260px] md:z-10 md:px-10 md:py-14 lg:px-14 ${reverse ? "md:mr-[44%] md:items-end md:text-right" : "md:ml-[44%]"}`}
          initial={{ clipPath: reverse ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
          animate={{
            clipPath: isRevealed
              ? "inset(0 0% 0 0)"
              : reverse
                ? "inset(0 0 0 100%)"
                : "inset(0 100% 0 0)",
          }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`mb-3 flex flex-wrap gap-2 ${reverse ? "md:justify-end" : ""}`}>
            {coach.expertise.slice(0, 2).map((exp) => (
              <span key={exp} className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-gold-primary)]/85">
                {exp}
              </span>
            ))}
          </div>
          <h3 className="mb-2 w-full max-w-full break-words text-xl font-black uppercase leading-[1.18] text-white md:text-2xl lg:text-3xl">
            {coach.name}
          </h3>
          <p className={`border-l-4 border-[var(--color-gold-primary)] pl-4 text-xs font-bold uppercase leading-relaxed tracking-[0.2em] text-[var(--color-gold-primary)] ${reverse ? "md:border-l-0 md:border-r-4 md:pl-0 md:pr-4" : ""}`}>
            {coach.role}
          </p>

          <p className="mb-6 mt-8 max-w-3xl text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base">
            {coach.shortSummary}
          </p>

          <div className="mb-7 space-y-3">
            {coach.highlights.slice(0, 2).map((highlight) => (
              <div key={highlight} className={`flex items-start gap-3 ${reverse ? "md:flex-row-reverse" : ""}`}>
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold-primary)]" />
                <span className="text-[10px] font-bold uppercase leading-relaxed tracking-widest text-[var(--text-primary)]/65">
                  {highlight}
                </span>
              </div>
            ))}
          </div>

          <Link
            to={`/coaches/${coach.id}`}
            className={`inline-flex w-fit items-center gap-3 text-xs font-black uppercase tracking-widest text-[var(--color-gold-primary)] group/btn ${reverse ? "md:flex-row-reverse" : ""}`}
          >
            View Full Profile
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
};

export default CoachCard;
