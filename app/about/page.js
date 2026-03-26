"use client";

import Navbar from "../../components/navbar.js";
import { useState } from "react";
import Link from "next/link";
import {
  PageTransition,
  ScanLine,
  CardGrid,
  AnimatedCard,
  FadeIn,
  HeroText,
} from "../../components/animations.js";

function AIBioGenerator() {
  const [tone, setTone] = useState("Professional");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const tones = ["Professional", "Creative", "Casual"];

  const generateBio = async () => {
    setLoading(true);
    setBio("");
    try {
      const res = await fetch("/api/generate-bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tone }),
      });
      const data = await res.json();
      setBio(data.bio);
    } catch (err) {
      console.error("Bio generation error:", err);
      setBio("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyBio = () => {
    navigator.clipboard.writeText(bio);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full mt-14 mb-2">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xl" style={{ color: "#00D4FF" }}>
          ◈
        </span>
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
          AI Bio Generator
        </h2>
      </div>
      <p className="text-gray-500 text-sm mb-6 ml-8">
        Generate a personalised bio in different tones using AI.
      </p>

      {/* Tone selector */}
      <div className="flex gap-3 mb-6 ml-8 flex-wrap">
        {tones.map((t) => (
          <button
            key={t}
            onClick={() => setTone(t)}
            className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: tone === t ? "#00D4FF" : "rgba(255,255,255,0.1)",
              color: tone === t ? "#00D4FF" : "rgba(255,255,255,0.35)",
              backgroundColor:
                tone === t ? "rgba(0,212,255,0.08)" : "transparent",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Generate button */}
      <div className="ml-8 mb-6">
        <button
          onClick={generateBio}
          disabled={loading}
          className="w-full md:w-auto px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          style={{
            background: "linear-gradient(135deg, #00D4FF, #0099BB)",
            color: "#080B0F",
            boxShadow: loading ? "none" : "0 0 20px rgba(0,212,255,0.2)",
          }}
        >
          {loading ? "Generating..." : `Generate ${tone} Bio`}
        </button>
      </div>

      {/* Output box */}
      {(bio || loading) && (
        <div
          className="ml-8 rounded-2xl p-6 border"
          style={{
            backgroundColor: "rgba(0,212,255,0.03)",
            borderColor: "rgba(0,212,255,0.15)",
          }}
        >
          {loading ? (
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full animate-bounce"
                    style={{
                      backgroundColor: "#00D4FF",
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 uppercase tracking-widest">
                Claude is writing...
              </span>
            </div>
          ) : (
            <>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {bio}
              </p>
              <button
                onClick={copyBio}
                className="text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all duration-200 hover:scale-105"
                style={{
                  borderColor: copied
                    ? "rgba(0,255,150,0.4)"
                    : "rgba(0,212,255,0.3)",
                  color: copied ? "rgba(0,255,150,0.8)" : "rgba(0,212,255,0.7)",
                }}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
export default function About() {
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
          <Navbar activePage="About" />

          {/* ── MAIN CONTENT ── */}
          <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 max-w-4xl mx-auto w-full">
            {/* Page heading */}
            <FadeIn delay={0.3}>
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
                style={{ color: "rgba(0,212,255,0.6)" }}
              >
                Get to know me
              </p>
            </FadeIn>

            <HeroText
              className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 text-center"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              About Me
            </HeroText>
            <div
              className="h-px w-16 mb-14"
              style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
            />

            {/* ── ABOUT ME SECTION ── */}
            <section
              className="w-full rounded-2xl p-8 mb-8 border"
              style={{
                backgroundColor: "rgba(255,255,255,0.025)",
                borderColor: "rgba(255,255,255,0.07)",
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl" style={{ color: "#00D4FF" }}>
                  ◈
                </span>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                  Who I Am
                </h2>
              </div>
              <p className="text-gray-400 leading-relaxed text-base">
                I am a dedicated{" "}
                <span className="text-white font-medium">
                  Web Developer based in Nigeria
                </span>
                , currently studying Frontend Frameworks at{" "}
                <span className="text-white font-medium">
                  GMT Software Solutions
                </span>
                , where I am building a strong foundation in my field. I have a
                growing passion for creating user-friendly web interfaces and
                applying new tools and frameworks to improve development
                efficiency.
              </p>
              <p className="text-gray-400 leading-relaxed text-base mt-4">
                Through continuous learning, I am developing skills in{" "}
                <span className="text-white font-medium">React</span>,{" "}
                <span className="text-white font-medium">Next.js</span>, and{" "}
                <span className="text-white font-medium">
                  AI implementations
                </span>{" "}
                to enhance my expertise. I am committed to growth and look
                forward to opportunities where I can apply my skills and
                contribute meaningfully.
              </p>

              {/* Quick-facts strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 text-center">
                {[
                  { label: "Based in", value: "Nigeria" },
                  { label: "Focus", value: "Frontend" },
                  { label: "Currently", value: "Learning" },
                  { label: "Status", value: "Open to work" },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl p-3 text-center border"
                    style={{
                      backgroundColor: "rgba(0,212,255,0.04)",
                      borderColor: "rgba(0,212,255,0.12)",
                    }}
                  >
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                      {fact.label}
                    </p>
                    <p className="text-sm font-bold text-white">{fact.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── GOALS & HOBBIES — side by side on md+ ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {/* Goals */}
              <section
                className="rounded-2xl p-8 border"
                style={{
                  backgroundColor: "rgba(255,255,255,0.025)",
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-xl" style={{ color: "#00D4FF" }}>
                    ◈
                  </span>
                  <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                    My Goals
                  </h2>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm mb-5">
                  My goal is to become a highly skilled{" "}
                  <span className="text-white font-medium">
                    Full-Stack Developer
                  </span>
                  , building impactful and scalable digital solutions. I aim to
                  continuously improve my expertise in modern frameworks and the
                  implementation of AI while staying up to date with industry
                  trends.
                </p>
                <ul className="space-y-3">
                  {[
                    "Master Full-Stack development",
                    "Integrate AI into web solutions",
                    "Contribute to innovative projects",
                    "Deliver real-world value in tech",
                  ].map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-3 text-sm text-gray-400"
                    >
                      <span
                        className="mt-0.5 shrink-0 w-4 h-4 rounded-full border flex items-center justify-center"
                        style={{ borderColor: "rgba(0,212,255,0.5)" }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "#00D4FF" }}
                        />
                      </span>
                      {goal}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Hobbies */}
              <section
                className="rounded-2xl p-8 border"
                style={{
                  backgroundColor: "rgba(255,255,255,0.025)",
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-xl" style={{ color: "#00D4FF" }}>
                    ◈
                  </span>
                  <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                    My Hobbies
                  </h2>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm mb-6">
                  Outside of tech, I enjoy{" "}
                  <span className="text-white font-medium">gaming</span> and
                  watching{" "}
                  <span className="text-white font-medium">
                    tech-related content
                  </span>
                  , which help me relax and stay creatively inspired. I also
                  have a keen interest in{" "}
                  <span className="text-white font-medium">
                    problem-solving challenges and puzzles
                  </span>
                  , keeping me well-rounded beyond coding.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: "🎮", label: "Gaming" },
                    { icon: "📺", label: "Tech Content" },
                    { icon: "🧩", label: "Puzzles" },
                    { icon: "💡", label: "Problem Solving" },
                  ].map((hobby) => (
                    <div
                      key={hobby.label}
                      className="flex items-center gap-1 rounded-xl px-3 py-3 border flex-wrap"
                      style={{
                        backgroundColor: "rgba(0,212,255,0.04)",
                        borderColor: "rgba(0,212,255,0.12)",
                      }}
                    >
                      <span className="text-lg">{hobby.icon}</span>
                      <span className="text-sm font-medium text-gray-300">
                        {hobby.label}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <AIBioGenerator />

            {/* ── CLOSING CTA ── */}
            <div className="mt-14 text-center">
              <p className="text-gray-500 text-sm mb-6 italic">
                Curious about what I can build? Let's connect.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #0099BB)",
                    color: "#080B0F",
                    boxShadow: "0 0 20px rgba(0,212,255,0.2)",
                  }}
                >
                  Contact Me
                </Link>
                <Link
                  href="/skills"
                  className="px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: "rgba(0,212,255,0.4)",
                    color: "#00D4FF",
                  }}
                >
                  View My Skills
                </Link>
                <Link
                  href="/portfolio"
                  className="px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: "rgba(0,212,255,0.4)",
                    color: "#00D4FF",
                  }}
                >
                  View My Portfolio
                </Link>
              </div>
            </div>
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