"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LogoFlicker } from "./animations.js";

const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "About",     href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact",   href: "/contact" },
  { label: "Skills",    href: "/skills" },
  { label: "Blog",      href: "/blog" },
];

export default function Navbar({ activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav
        className="relative flex items-center justify-between px-6 md:px-10 py-6 border-b border-white/5"
        style={{ zIndex: 30 }}
      >
        {/* Logo with flicker */}
        <LogoFlicker
          className="text-lg font-bold"
          style={{ color: "#00D4FF", letterSpacing: "0.05em", fontFamily: "monospace" }}
        >
          &lt;Shalom /&gt;
        </LogoFlicker>

        {/* Desktop nav links */}
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase text-gray-400">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative transition-colors duration-200 hover:text-white group"
            >
              {item.label === activePage ? (
                <span style={{ color: "#00D4FF" }}>{item.label}</span>
              ) : (
                item.label
              )}
              <span
                className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                style={{ backgroundColor: "#00D4FF" }}
              />
            </Link>
          ))}
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ zIndex: 50, position: "relative" }}
        >
          <span className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{ backgroundColor: "#00D4FF", transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none" }} />
          <span className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{ backgroundColor: "#00D4FF", opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 rounded-full transition-all duration-300"
            style={{ backgroundColor: "#00D4FF", transform: menuOpen ? "translateY(-8px) rotate(-45deg)" : "none" }} />
        </button>
      </nav>

      {/* ── BACKDROP ── */}
      <div
        className="fixed inset-0 md:hidden transition-all duration-300"
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
          zIndex: 35,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          visibility: menuOpen ? "visible" : "hidden",
        }}
        onClick={() => setMenuOpen(false)}
      />

      {/* ── SLIDE-IN DRAWER ── */}
      <div
        className="fixed top-0 right-0 h-full w-72 md:hidden flex flex-col"
        style={{
          backgroundColor: "#080B0F",
          borderLeft: "1px solid rgba(0,212,255,0.15)",
          boxShadow: menuOpen ? "-8px 0 40px rgba(0,212,255,0.08)" : "none",
          zIndex: 40,
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow blob */}
        <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)" }}
        />

        {/* Drawer header */}
        <div className="relative flex items-center justify-between px-6 py-6 border-b"
          style={{ borderColor: "rgba(0,212,255,0.1)" }}>
          <span className="text-base font-bold"
            style={{ color: "#00D4FF", fontFamily: "monospace" }}>
            &lt;Shalom /&gt;
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-8 h-8 rounded-full border flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            ✕
          </button>
        </div>

        {/* Drawer links */}
        <div className="relative flex flex-col px-6 py-0.5 gap-0.5 flex-1">
          {NAV_LINKS.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-4 px-4 py-2.5 rounded-xl transition-all duration-200 group"
              style={{
                backgroundColor: item.label === activePage ? "rgba(0,212,255,0.08)" : "transparent",
                border: item.label === activePage ? "1px solid rgba(0,212,255,0.2)" : "1px solid transparent",
                transform: menuOpen ? "translateX(0)" : "translateX(30px)",
                opacity: menuOpen ? 1 : 0,
                transition: `transform 0.35s ease ${index * 0.05 + 0.1}s, opacity 0.35s ease ${index * 0.05 + 0.1}s`,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: item.label === activePage ? "#00D4FF" : "rgba(255,255,255,0.15)" }} />
              <span className="text-sm font-bold uppercase tracking-widest"
                style={{ color: item.label === activePage ? "#00D4FF" : "rgba(255,255,255,0.6)" }}>
                {item.label}
              </span>
              <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ color: "#00D4FF" }}>
                →
              </span>
            </Link>
          ))}
        </div>

        {/* Drawer footer */}
        <div className="relative px-6 py-6 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(0,212,255,0.3)" }}>
            Built with Next.js
          </p>
        </div>
      </div>
    </>
  );
}