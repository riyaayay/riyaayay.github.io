import { personalInfo } from "../data.js";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-bone/[0.08] px-5 sm:px-8 py-8 text-center text-xs font-mono text-ash">
      © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
    </footer>
  );
}
