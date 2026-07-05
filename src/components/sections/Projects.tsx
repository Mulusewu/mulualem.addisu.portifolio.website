
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Alemunai Portal",
      category: "FULL STACK // WEB PLATFORM",
      desc: "A full-stack web portal built with Next.js and React, featuring robust backend API integration and a high-performance user experience.",
      className: "col-span-1 md:col-span-2 row-span-1",
      hasIcon: true,
    },
    {
      title: "Merchant Farmer Link",
      category: "WEB APP // AGRI-TECH",
      desc: "A web platform connecting merchants and farmers, built end-to-end with React and Node.js to bridge the agricultural supply chain.",
      className: "col-span-1 md:col-span-1 row-span-2",
      hasIcon: false,
    },
    {
      title: "AI Automation Tools",
      category: "AGENTIC DEV // AI",
      desc: "Agentic AI automation workflows built during CodeForge internship.",
      className: "col-span-1 md:col-span-1 row-span-1",
      hasIcon: false,
    },
    {
      title: "Portfolio Website",
      category: "FRONTEND // NEXT.JS",
      desc: "This very portfolio — designed and built with Next.js, Tailwind CSS, and Shadcn UI.",
      className: "col-span-1 md:col-span-1 row-span-1",
      hasIcon: false,
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <p className="mono-tag mb-4">04 // SELECTED PROJECTS</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Technical Masterpieces
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {projects.map((project, index) => (
          <Card
            key={index}
            className={`group relative overflow-hidden rounded-none border-white/10 bg-[#12141d] ${project.className}`}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 w-full h-full opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-40">
              <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-black"></div>
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-[#0a0b10] via-transparent to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-mono text-cyan-400 mb-2 uppercase tracking-widest">
                    {project.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                    {project.title}
                  </h3>
                </div>
                {project.hasIcon && (
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-colors group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 cursor-pointer">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}