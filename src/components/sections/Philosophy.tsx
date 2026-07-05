import { Card } from "@/components/ui/card";
import { Compass, Zap, Users } from "lucide-react";

export default function Philosophy() {
  const principles = [
    {
      icon: <Compass className="w-5 h-5 text-cyan-400" />,
      title: "Architectural Integrity",
      desc: "Building with long-term maintenance in mind. Every module is a brick in a scalable, resilient foundation."
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: "Performance First",
      desc: "Latency is a feature. My goal is to minimize time-to-interact through rigorous optimization and efficient code."
    },
    {
      icon: <Users className="w-5 h-5 text-cyan-400" />,
      title: "Human Centric",
      desc: "Technology serves humans. I bridge the gap between complex logic and intuitive, joyful user experiences."
    }
  ];

  return (
    <section id="philosophy" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="mono-tag mb-4">01 // PHILOSOPHY</p>
        <h2 className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
          Code is communication.<br />
          Design is detail.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {principles.map((item, i) => (
          <Card key={i} className="bg-[#12141d] border-white/5 p-8 rounded-none flex flex-col gap-4">
            {item.icon}
            <h3 className="text-lg font-bold mt-2">{item.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}