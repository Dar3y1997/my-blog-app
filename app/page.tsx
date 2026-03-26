"use client";

import { useState } from "react";
import Navbar from "../components/navbar.js";
import Image from "next/image";
import Link from "next/link"
import { PageTransition, ScanLine, CardGrid, AnimatedCard, FadeIn, HeroText } from "../components/animations.js";


export default function Home() {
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
            className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
            }}
          />

          {/* ── NAVBAR ── */}
          <Navbar activePage="Home" />

          {/* ── HERO ── */}
          <main className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 text-center pt-20 pb-16">
            {/* Eyebrow label */}
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{ borderColor: "rgba(0,212,255,0.3)", color: "#00D4FF" }}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: "#00D4FF" }}
              />
              Available for opportunities
            </div>

            {/* Greeting */}
            <p className="text-gray-500 text-sm uppercase tracking-[0.3em] mb-3 font-medium">
              Hi, my name is
            </p>

            {/* Name */}
            <HeroText
              className="text-4xl sm:text-5xl md:text-7xl font-black uppercase leading-none tracking-tight mb-5"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 0%, #00D4FF 60%, #0099BB 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Shalom
              <br />
              Daramola
            </HeroText>

            {/* Title badge */}
            <div className="flex items-center gap-3 mb-8">
              <div
                className="h-px w-12"
                style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
              />
              <span
                className="text-sm font-semibold uppercase tracking-[0.25em]"
                style={{ color: "#00D4FF" }}
              >
                Junior Web Developer
              </span>
              <div
                className="h-px w-12"
                style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
              />
            </div>

            {/* Bio */}
            <FadeIn delay={0.3} className="">
              <p className="max-w-xl text-gray-400 text-base leading-relaxed mb-14">
                I'm passionate about building{" "}
                <span className="text-white font-medium">
                  responsive, user-friendly
                </span>{" "}
                web applications. I specialise in modern technologies like{" "}
                <span className="text-white font-medium">React</span> and{" "}
                <span className="text-white font-medium">Next.js</span>,
                focusing on creating seamless digital experiences — constantly
                learning, constantly shipping.
              </p>
            </FadeIn>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-20">
              <Link
                href="/about"
                className="px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #0099BB)",
                  color: "#080B0F",
                  boxShadow: "0 0 20px rgba(0,212,255,0.25)",
                }}
              >
                About Me
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                style={{
                  borderColor: "rgba(0,212,255,0.4)",
                  color: "#00D4FF",
                }}
              >
                Get In Touch
              </Link>
            </div>

            {/* ── INTERESTS ── */}
            <div className="w-full max-w-3xl">
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em] mb-6"
                style={{ color: "rgba(0,212,255,0.6)" }}
              >
                My Interests
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                {[
                  {
                    icon: "⬡",
                    title: "Frontend Craft",
                    body: "Building responsive, user-friendly interfaces with modern frontend technologies.",
                  },
                  {
                    icon: "⬡",
                    title: "Continuous Learning",
                    body: "Exploring new tools and frameworks to sharpen development efficiency.",
                  },
                  {
                    icon: "⬡",
                    title: "Clean Code",
                    body: "Solving real-world problems through scalable, maintainable solutions.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl p-5 border transition-all duration-200 hover:border-cyan-500/40 hover:-translate-y-1"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.03)",
                      borderColor: "rgba(255,255,255,0.07)",
                    }}
                  >
                    <span
                      className="text-2xl mb-3 block"
                      style={{ color: "#00D4FF" }}
                    >
                      {card.icon}
                    </span>
                    <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── CLOSING LINE ── */}
            <p
              className="mt-16 text-sm italic font-light tracking-wide"
              style={{ color: "rgba(0,212,255,0.55)" }}
            >
              I look forward to connecting, learning, and adding value through
              my work.
            </p>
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
