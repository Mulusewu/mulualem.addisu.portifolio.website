import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-12 border-b border-white/5 bg-[#0a0b10]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 border-2 border-cyan-400 rounded-sm"></div>
        <span className="text-xl font-bold tracking-wider">MULUALEM.DEV</span>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest text-gray-400">
        <Link href="#philosophy" className="hover:text-cyan-400 transition-colors">PHILOSOPHY</Link>
        <Link href="#experience" className="hover:text-cyan-400 transition-colors">EXPERIENCE</Link>
        <Link href="#projects" className="hover:text-cyan-400 transition-colors">PROJECTS</Link>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-none px-6 py-2 h-auto font-mono text-xs border border-blue-500">
          HIRE_ME
        </Button>
      </div>

      {/* Mobile Nav Toggle */}
      <button className="md:hidden text-gray-300">
        <Menu className="w-6 h-6" />
      </button>
    </nav>
  );
}