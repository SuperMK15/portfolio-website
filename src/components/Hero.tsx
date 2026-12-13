"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const full = "Manasva Katyal";

  // Typewriter effect for name
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(full.slice(0, i + 1));
      i++;
      if (i >= full.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      {/* Circuit-board grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,65,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-3xl w-full">
        {/* Terminal window */}
        <div className="border border-border rounded-lg overflow-hidden">
          {/* Window controls */}
          <div className="bg-surface-light px-4 py-2 flex items-center gap-2 border-b border-border">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-muted text-xs">
              profile_init.sh — bash
            </span>
          </div>

          <div className="bg-surface p-5 font-mono text-sm leading-normal">
            <div className="text-muted mb-1">
              $ cat /sys/developer/identity
            </div>

            <div className="flex items-center justify-between gap-3 sm:gap-5 mb-3">
              <div className="min-w-0">
                <span className="text-terminal-green text-xl sm:text-4xl font-bold">
                  {typed}
                </span>
                <span className="text-terminal-green animate-blink text-xl sm:text-4xl">
                  _
                </span>
              </div>
              <Image
                src="/warg-flight-test.jpg"
                alt="Manasva standing beside a WARG UAV on an airfield"
                width={1152}
                height={768}
                sizes="(max-width: 639px) 112px, (max-width: 1023px) 224px, 352px"
                className="aspect-[8/5] w-28 shrink-0 rounded-md border border-terminal-dark/40 object-cover sm:w-56 lg:w-[22rem]"
                preload
              />
            </div>

            <div className="text-muted mb-1">$ cat /proc/status</div>
            <div className="text-foreground mb-3">
              3rd Year Computer Science @ University of Waterloo
              <br />
              <span className="text-terminal-dim">
                Digital Hardware Specialization
              </span>
            </div>

            <div className="text-muted mb-1">$ cat /proc/interests</div>
            <div className="flex flex-wrap gap-2 mb-3">
              {[
                "embedded-systems",
                "distributed-systems",
                "AI/ML",
                "robotics",
                "control-systems",
                "aviation",
              ].map((t) => (
                <span
                  key={t}
                  className="text-terminal-dark border border-terminal-dark/30 px-2 py-0.5 rounded text-xs"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="text-muted mb-1">$ cat /proc/awards</div>
            <div className="text-foreground mb-3">
              🏆 Schulich Leader Scholarship — Most prestigious STEM scholarship
              for Canadian undergraduates
            </div>

            <div className="text-muted mb-1">$ cat /proc/resume</div>
            <div className="text-foreground">
              <a
                href="https://drive.google.com/file/d/1h6b5aXJrZPdmlCJf2oF9NuVBUucAVotR/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-terminal-green text-terminal-green px-4 py-2 rounded text-xs hover:bg-terminal-green/10 transition-colors inline-block"
              >
                $ cat resume.pdf
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
