import Navbar from "../../components/navbar.js";
import SkillCard from "../../components/skillcard.js";
import Link from "next/link";
import { PageTransition, ScanLine, CardGrid, AnimatedCard, FadeIn, HeroText } from "../../components/animations.js";

export default function SkillsPage() {
  const skills = [
    { skill: "JavaScript", level: "Advanced" },
    { skill: "React", level: "Advanced" },
    { skill: "Next.js", level: "Intermediate" },
    { skill: "Tailwind CSS", level: "Advanced" },
    { skill: "Node.js", level: "Beginner" },
    { skill: "TypeScript", level: "Intermediate" },
  ];

  return (
    <>
      <ScanLine />
      <PageTransition>
        <div className="flex flex-col min-h-screen bg-[#080B0F] font-sans text-white relative overflow-hidden">
          {/* Background grid texture */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
            linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
          `,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Glow blobs */}
          <div
            className="absolute top-[-100px] right-[-100px] w-[350px] h-[350px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[-80px] left-[-80px] w-[280px] h-[280px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)",
            }}
          />

          {/* ── NAVBAR ── */}
          <Navbar activePage="Skills" />

          {/* ── MAIN CONTENT ── */}
          <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 flex-1">
            {/* Page heading */}
            <p
              className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
              style={{ color: "rgba(0,212,255,0.6)" }}
            >
              What I work with
            </p>
            <HeroText
              className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-4 text-center"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              My Skills
            </HeroText>
            <div
              className="h-px w-16 mb-6"
              style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
            />
            <FadeIn delay={0.3}>
              <p className="text-gray-500 text-sm mb-14 text-center max-w-md">
                A snapshot of the technologies and tools I've been building
                with, and where I currently stand with each one.
              </p>
            </FadeIn>

            {/* ── SKILL LEVEL LEGEND ── */}
            <div className="flex flex-wrap gap-5 justify-center mb-12">
              {[
                { label: "Beginner", dots: 1, color: "#64748b" },
                { label: "Intermediate", dots: 2, color: "#00D4FF" },
                { label: "Advanced", dots: 3, color: "#00D4FF" },
                { label: "Expert", dots: 4, color: "#00D4FF" },
              ].map((lvl) => (
                <div key={lvl.label} className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((d) => (
                      <div
                        key={d}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            d <= lvl.dots
                              ? lvl.color
                              : "rgba(255,255,255,0.08)",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="text-xs uppercase tracking-widest"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  >
                    {lvl.label}
                  </span>
                </div>
              ))}
            </div>

            {/* ── SKILL CARDS GRID ── */}
            <CardGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-4xl">
              {skills.map((skillObj, index) => (
                <SkillCard
                  key={index}
                  skill={skillObj.skill}
                  level={skillObj.level}
                />
              ))}
            </CardGrid>
          </main>

          {/* ── FOOTER ── */}
          <footer className="relative z-10 border-t border-white/5 py-5 text-center text-xs text-gray-600 tracking-widest uppercase">
            © {new Date().getFullYear()} Shalom Daramola — Built with Next.js
          </footer>
        </div>
      </PageTransition>
    </>
  );
}