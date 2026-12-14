import { motion } from "framer-motion";
import { skillGroups } from "../data.js";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-5 sm:px-8 border-y border-bone/[0.11]"
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45 }}
          className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone mb-10"
        >
          Skills
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="rounded-xl2 border border-bone/[0.11] bg-obsidian p-5 sm:p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-rose mb-3.5">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded bg-abyss text-bone/85 border border-bone/[0.11]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
