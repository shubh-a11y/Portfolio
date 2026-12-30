import Hero from "@/components/Hero/Hero";
import About from "@/components/Sections/About";
import Certifications from "@/components/Sections/Certifications";
import CodingProfiles from "@/components/Sections/CodingProfiles";
import Projects from "@/components/Sections/Projects";
import TechStack from "@/components/Sections/TechStack";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Hero />
      <div className="relative z-20 bg-black">
        <About />
        <TechStack />
        <CodingProfiles />
        <Certifications />
        <Projects />

        <footer className="py-12 bg-black border-t border-zinc-800 text-center text-zinc-500 text-sm">
          <nav
            aria-label="Verified profile links"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-6 font-mono text-xs text-zinc-400"
          >
            <a
              href="https://github.com/shubh-a11y"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shubhang-singh-28663b317/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/shubh65432/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LeetCode
            </a>
            <a
              href="https://www.geeksforgeeks.org/profile/singhshubh7qz4?tab=activity"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GeeksforGeeks
            </a>
            <a
              href="https://codeforces.com/profile/singhshubhang"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Codeforces
            </a>
            <a
              href="https://codolio.com/profile/Shubh_10/problemSolving"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Codolio
            </a>
          </nav>
          <p>© {new Date().getFullYear()} Shubhang Singh. All rights reserved.</p>
          <p className="mt-2">Crafting Logic, Coding Reality.</p>
        </footer>
      </div>
    </main>
  );
}
