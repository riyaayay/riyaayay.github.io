import { motion } from "framer-motion";
import { about, education, personalInfo } from "../data.js";

export default function About() {
  return (
    <section id="about" className="py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-10 md:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone">
              About
            </h2>
            <p className="mt-3 text-xs font-mono text-ash">
              Languages: {personalInfo.languages.join(" · ")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="space-y-4 rounded-xl2 border border-bone/[0.11] bg-obsidian p-6 sm:p-7"
          >
            {about.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg leading-relaxed text-bone/90"
              >
                {p}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Education */}
        <div className="mt-14">
          <h3 className="font-mono text-xs uppercase tracking-wider text-ash mb-5">
            Education
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {education.map((edu, i) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="rounded-xl2 border border-bone/[0.11] bg-obsidian p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-rose-tint text-rose border border-rose/25">
                    CGPA {edu.cgpa}
                  </span>
                  <span className="font-mono text-xs text-ash">
                    {edu.expected}
                  </span>
                </div>
                <h4 className="mt-3 font-medium text-lg text-bone">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm text-ash">
                  {edu.institution}
                </p>

                {edu.coursework.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-bone/[0.11]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ash mb-2">
                      Coursework
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <li
                          key={course}
                          className="text-xs px-2.5 py-0.5 rounded bg-abyss text-bone/85 border border-bone/[0.11]"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
