"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-[#12141d] border border-white/5 p-8 md:p-16 relative overflow-hidden">

        {/* Background Icon Watermark */}
        <Mail className="absolute -top-10 -right-10 w-64 h-64 text-white/5 pointer-events-none" />

        <div>
          <p className="mono-tag mb-6">05 // CONTACT</p>
          <h2 className="text-4xl md:text-5xl font-bold max-w-md leading-tight mb-12">
            Ready to start your next mission-critical project?
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Mail className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Email</p>
                <p className="font-bold tracking-wide">mulualemaddisu1719@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Office</p>
                <p className="font-bold tracking-wide">Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Name_Input</label>
              <Input className="bg-black/50 border-white/10 rounded-none h-12 focus-visible:ring-cyan-400 font-mono text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Email_Input</label>
              <Input type="email" className="bg-black/50 border-white/10 rounded-none h-12 focus-visible:ring-cyan-400 font-mono text-sm" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Project_Brief</label>
            <Textarea className="bg-black/50 border-white/10 rounded-none min-h-[150px] focus-visible:ring-cyan-400 font-mono text-sm" />
          </div>

          <Button className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-mono text-xs py-6 rounded-none tracking-widest font-bold">
            INITIALIZE_HANDSHAKE
          </Button>
        </form>
      </div>
    </section>
  );
}