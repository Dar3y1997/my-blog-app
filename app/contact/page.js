"use client";

import Navbar from "../../components/navbar.js";
import { useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { PageTransition, ScanLine, CardGrid, AnimatedCard, FadeIn, HeroText } from "../../components/animations.js";

const EMAILJS_SERVICE_ID = "service_nqos479";
const EMAILJS_TEMPLATE_ID = "template_5079qoi";
const EMAILJS_PUBLIC_KEY = "ei_CbAWXzJ2NiGBFJ";
const WHATSAPP_NUMBER = "2347032063711";

function SuccessPopup({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{
        backgroundColor: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center text-center rounded-2xl border px-6 py-8 max-w-sm w-full mx-4"
        style={{
          backgroundColor: "#0d1117",
          borderColor: "rgba(0,212,255,0.2)",
          boxShadow: "0 0 60px rgba(0,212,255,0.1)",
          animation:
            "popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated tick circle */}
        <div
          className="flex items-center justify-center w-20 h-20 rounded-full mb-6"
          style={{
            background: "rgba(0,255,100,0.08)",
            border: "2px solid rgba(0,255,100,0.3)",
            animation: "scaleIn 0.5s ease forwards",
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="25"
              cy="25"
              r="23"
              stroke="#00E664"
              strokeWidth="2"
              fill="none"
              style={{
                strokeDasharray: 144,
                strokeDashoffset: 144,
                animation: "drawCircle 0.6s ease forwards 0.2s",
              }}
            />
            <polyline
              points="14,25 22,33 36,17"
              stroke="#00E664"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{
                strokeDasharray: 30,
                strokeDashoffset: 30,
                animation: "drawTick 0.4s ease forwards 0.7s",
              }}
            />
          </svg>
        </div>

        {/* Text */}
        <h3
          className="text-xl font-black uppercase tracking-tight mb-2"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Message Sent!
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          Thanks for reaching out! I'll get back to you as soon as possible.
        </p>

        {/* Close button */}
        <button
          onClick={onClose}
          className="px-8 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #00D4FF, #0099BB)",
            color: "#080B0F",
            boxShadow: "0 0 20px rgba(0,212,255,0.2)",
          }}
        >
          Done
        </button>

        {/* Glow pulse behind tick */}
        <div
          className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(0,230,100,0.15) 0%, transparent 70%)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.85); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes scaleIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes drawCircle {
          to { stroke-dashoffset: 0; }
        }
        @keyframes drawTick {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.2); }
        }
      `}</style>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setShowPopup(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const handleWhatsApp = () => {
    if (!formData.name || !formData.message) {
      alert("Please fill in your name and message before opening WhatsApp.");
      return;
    }
    const text = `Hi Shalom! My name is ${formData.name} (${formData.email}).\n\n${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`, "_blank");
  };

  return (
    <>
      <ScanLine />
      <PageTransition>
        {/* Success Popup */}
        {showPopup && <SuccessPopup onClose={() => setShowPopup(false)} />}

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
            className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full pointer-events-none"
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
          <Navbar activePage="Contact" />

          {/* ── MAIN CONTENT ── */}
          <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 flex-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
              style={{ color: "rgba(0,212,255,0.6)" }}
            >
              Let's talk
            </p>
            <HeroText
              className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 text-center"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Contact Me
            </HeroText>
            <div
              className="h-px w-16 mb-6"
              style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
            />
            <FadeIn delay={0.3}>
              <p className="text-gray-500 text-sm mb-12 text-center max-w-md">
                Have a project in mind, a question, or just want to say hi? Fill
                out the form and reach me instantly via email or WhatsApp.
              </p>
            </FadeIn>

            {/* ── FORM CARD ── */}
            <div
              className="w-full max-w-lg rounded-2xl p-8 border"
              style={{
                backgroundColor: "rgba(255,255,255,0.025)",
                borderColor: "rgba(255,255,255,0.07)",
              }}
            >
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "rgba(0,212,255,0.7)" }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(0,212,255,0.5)";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(0,212,255,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(255,255,255,0.08)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "rgba(0,212,255,0.7)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(0,212,255,0.5)";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(0,212,255,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(255,255,255,0.08)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "rgba(0,212,255,0.7)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Type your message here..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 resize-none"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(0,212,255,0.5)";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(0,212,255,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(255,255,255,0.08)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Error status only — success is now the popup */}
                {status === "error" && (
                  <div
                    className="rounded-xl px-4 py-3 text-sm font-medium border"
                    style={{
                      backgroundColor: "rgba(255,50,50,0.06)",
                      borderColor: "rgba(255,50,50,0.25)",
                      color: "rgba(255,100,100,0.9)",
                    }}
                  >
                    ✕ Something went wrong. Please try again or use WhatsApp
                    below.
                  </div>
                )}

                {/* ── ACTION BUTTONS ── */}
                <div className="flex flex-col gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-3 rounded-full text-xs md:text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={{
                      background: "linear-gradient(135deg, #00D4FF, #0099BB)",
                      color: "#080B0F",
                      boxShadow:
                        status === "sending"
                          ? "none"
                          : "0 0 20px rgba(0,212,255,0.2)",
                    }}
                  >
                    {status === "sending"
                      ? "Sending..."
                      : "Send Message via Email"}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full py-3 rounded-full text-xs md:text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
                    style={{
                      borderColor: "rgba(37,211,102,0.4)",
                      color: "rgba(37,211,102,0.9)",
                      backgroundColor: "rgba(37,211,102,0.05)",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Send via WhatsApp
                  </button>
                </div>
              </form>
            </div>

            {/* ── SOCIAL LINKS ── */}
            <div className="mt-10 text-center">
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-4">
                Or reach me via
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                {[
                  { label: "GitHub", href: "https://github.com/Dar3y1997" },
                  { label: "LinkedIn", href: "https://linkedin.com" },
                  { label: "Twitter / X", href: "https://twitter.com" },
                  {
                    label: "Email Me",
                    href: "mailto:daramolashalom2018@gmail.com",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                    style={{
                      borderColor: "rgba(0,212,255,0.3)",
                      color: "rgba(0,212,255,0.7)",
                    }}
                  >
                    {social.label}
                  </a>
                ))}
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