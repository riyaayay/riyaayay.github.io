import { motion } from "framer-motion";
import { experience } from "../data.js";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-5 sm:px-8 border-y border-bone/[0.11]"
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45 }}
          className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone mb-12"
        >
          Experience
        </motion.h2>

        <ol className="relative border-l border-bone/[0.11] pl-7 sm:pl-10 space-y-10">
          {experience.map((job, i) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative rounded-xl2 border border-bone/[0.11] bg-obsidian p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[2.1rem] sm:-left-[2.85rem] top-7 w-2.5 h-2.5 rounded-full bg-rose ring-4 ring-abyss"
              />

              <p className="font-mono text-xs text-rose">
                {job.period}
              </p>
              <h3 className="mt-1.5 font-medium text-xl text-bone">
                {job.role}
              </h3>
              <p className="text-sm text-ash">
                {job.org} — {job.location}
              </p>

              <ul className="mt-4 space-y-2.5 max-w-3xl">
                {job.bullets.map((b, idx) => (
                  <li
                    key={idx}
                    className="text-sm sm:text-base text-bone/85 leading-relaxed pl-4 relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.65em] w-1 h-1 rounded-full bg-ash"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
