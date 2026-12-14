import { motion } from "framer-motion";
import { personalInfo } from "../data.js";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-16 px-5 sm:px-8"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto w-full"
      >
        <div className="max-w-xl">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 text-xs font-mono text-ash mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose" aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display font-normal text-5xl sm:text-7xl leading-[1.02] tracking-[-0.025em] text-bone"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-lg sm:text-xl text-bone/90 leading-relaxed"
          >
            {personalInfo.headline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 text-sm sm:text-base text-ash"
          >
            {personalInfo.subline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-full bg-[#F2EFE9] text-[#050507] text-sm font-medium hover:bg-[#F2EFE9]/90 transition-colors"
            >
              View projects
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Riya_Rathod_Resume.pdf"
              type="application/pdf"
              className="px-5 py-2.5 rounded-full border border-bone/[0.18] text-sm font-medium text-bone hover:border-rose/60 transition-colors"
            >
              Download resume
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
