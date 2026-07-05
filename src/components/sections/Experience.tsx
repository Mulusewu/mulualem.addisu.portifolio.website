export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

      {/* Experience Column */}
      <div>
        <p className="mono-tag mb-8">02 // EXPERIENCE</p>
        <div className="space-y-12 border-l border-white/10 pl-6 ml-2 relative">

          <div className="relative">
            <div className="absolute w-2 h-2 bg-cyan-400 rounded-full -left-[29px] top-1.5 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            <p className="text-xs font-mono text-gray-500 mb-2">INTERNSHIP II — PRESENT</p>
            <h3 className="text-xl font-bold">Full Stack Developer Intern</h3>
            <p className="text-cyan-400 text-sm mb-4">CodeForge</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Intensive internship as a Next.js & Full Stack Developer. Built and shipped production-ready web applications using Next.js, React, and Node.js. Gained hands-on experience in agentic development workflows and AI automation integrations.
            </p>
          </div>

          <div className="relative">
            <div className="absolute w-2 h-2 bg-white/20 rounded-full -left-[29px] top-1.5"></div>
            <p className="text-xs font-mono text-gray-500 mb-2">INTERNSHIP I</p>
            <h3 className="text-xl font-bold">Web Developer Intern</h3>
            <p className="text-cyan-400 text-sm mb-4">Ministry of Innovation & Technology</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Developed and maintained government web platforms as part of an official internship at the Ministry of Innovation and Technology. Focused on building responsive, accessible, and performant web interfaces.
            </p>
          </div>

        </div>
      </div>

      {/* Education Column */}
      <div>
        <p className="mono-tag mb-8">03 // EDUCATION</p>
        <div className="space-y-6">

          <div className="bg-[#12141d] border border-white/5 p-8">
            <p className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-widest">ASTU — Adama City</p>
            <h3 className="text-xl font-bold">BSc in Computer Science Engineering</h3>
            <p className="text-cyan-400 text-sm mb-6">Adama Science and Technology University</p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase">Next.js</span>
              <span className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase">React</span>
              <span className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase">Node.js</span>
              <span className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase">Express.js</span>
              <span className="text-[10px] font-mono border border-white/10 px-2 py-1 text-gray-400 uppercase">AI Automation</span>
            </div>
          </div>

          <div className="bg-[#12141d] border border-white/5 p-8">
            <p className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-widest">Core Skills</p>
            <h3 className="text-xl font-bold">Technical Stack</h3>
            <p className="text-cyan-400 text-sm mb-4">Languages & Frameworks</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Proficient in Next.js, React, Express.js, and Node.js. Experienced in agentic development workflows and AI automation systems. Strong computer science fundamentals from ASTU.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}