import { motion } from "framer-motion";
import { achievements, personalInfo } from "../data.js";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45 }}
          className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone mb-10"
        >
          Achievements
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="rounded-xl2 border border-bone/[0.11] bg-obsidian p-6"
            >
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-rose shrink-0"
                />
                <div>
                  <h3 className="font-medium text-base text-bone">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-ash leading-relaxed">
                    {a.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-10 rounded-xl2 border border-bone/[0.11] bg-obsidian p-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-ash mb-3.5">
            Certifications
          </h3>
          <ul className="flex flex-wrap gap-2">
            {personalInfo.certifications.map((cert) => (
              <li
                key={cert}
                className="text-xs px-3 py-1 rounded bg-abyss text-bone/85 border border-bone/[0.11]"
              >
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
