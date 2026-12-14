import { motion } from "framer-motion";
import { liveDemos, mergedPR, personalInfo } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-5 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="max-w-5xl mx-auto rounded-xl2 border border-bone/[0.11] bg-obsidian px-6 sm:px-10 py-12"
      >
        <div className="max-w-2xl">
          <h2 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone">
            Contact
          </h2>
          <p className="mt-3 text-base text-ash">
            {personalInfo.location} — open to software engineering and AI engineering opportunities and technical collaborations.
          </p>
          <p className="mt-2 font-mono text-sm text-rose">
            {personalInfo.email}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="px-5 py-2.5 rounded-full bg-[#F2EFE9] text-[#050507] text-sm font-medium hover:bg-[#F2EFE9]/90 transition-colors"
          >
            Email
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full border border-bone/[0.18] text-sm font-medium text-bone hover:border-rose/60 transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full border border-bone/[0.18] text-sm font-medium text-bone hover:border-rose/60 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.resumeUrl}
            download="Riya_Rathod_Resume.pdf"
            type="application/pdf"
            className="px-5 py-2.5 rounded-full border border-bone/[0.18] text-sm font-medium text-bone hover:border-rose/60 transition-colors"
          >
            Download resume
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-bone/[0.11] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="font-mono text-xs uppercase tracking-wider text-ash">
            Live demos &amp; open source:
          </span>
          {liveDemos.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="text-bone underline underline-offset-4 decoration-rose/60 hover:text-rose transition-colors"
            >
              {demo.label}
            </a>
          ))}
          <a
            href={mergedPR.url}
            target="_blank"
            rel="noreferrer"
            className="text-bone underline underline-offset-4 decoration-rose/60 hover:text-rose transition-colors"
          >
            {mergedPR.label}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
