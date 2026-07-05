import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0b10]">
      <Navbar />
      <Hero />
      <Philosophy />
      <Experience />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500 bg-[#0a0b10]">
        <p className="text-white font-bold text-sm tracking-wider">ARCHITECT.IO</p>
        <p>© 2026 Architect.io. Built with Technical Elegance.</p>
        <div className="flex gap-6 uppercase tracking-widest">
          <a href="#" className="hover:text-cyan-400 transition-colors">Github</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
        </div>
      </footer>
    </main>
  );
}