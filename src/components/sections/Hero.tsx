import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between py-16 px-6 md:px-12 gap-12 max-w-7xl mx-auto">
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <span className="text-[10px] font-mono tracking-widest text-gray-300 uppercase">Available for Projects</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
          Building the <br />
          <span className="text-cyan-400 italic font-serif">Future</span> with Code.
        </h1>

        <p className="text-gray-400 max-w-lg leading-relaxed">
          I am Mulualem — a Full Stack Developer & Web Developer with a BSc in Computer Science Engineering. I craft high-performance web experiences using Next.js and React, building solutions that matter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-mono text-xs px-8 py-6 rounded-none tracking-widest font-bold">
            VIEW_PROJECTS
          </Button>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 font-mono text-xs px-8 py-6 rounded-none tracking-widest bg-transparent">
            GET_IN_TOUCH
          </Button>
        </div>
      </div>

      <div className="flex-1 relative w-full max-w-md">
        <div className="relative aspect-[4/5] overflow-hidden grayscale border border-white/10">
          <Image
            src="/myNewPortifolio_image.png"
            alt="Alex Carter"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 bg-[#12141d] border border-white/10 p-4 shadow-2xl">
          <p className="text-[10px] text-cyan-400 font-mono mb-1 uppercase tracking-widest">Current_Loc</p>
          <p className="text-sm font-bold tracking-widest uppercase">Addis Ababa, Ethiopia</p>
        </div>
      </div>
    </section>
  );
}