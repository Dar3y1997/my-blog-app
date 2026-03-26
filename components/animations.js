"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// ── Page wrapper — wraps entire page content ──
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ── Scan line — sweeps down on page load ──
export function ScanLine() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-full pointer-events-none"
      style={{
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)",
        zIndex: 9999,
        boxShadow: "0 0 6px rgba(0,212,255,0.3)",
      }}
      initial={{ top: "0%" }}
      animate={{ top: "100%" }}
      transition={{ duration: 1.6, ease: "easeInOut" }}
    />
  );
}

// ── Staggered container for card grids ──
export function CardGrid({ children, className }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.2,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ── Individual animated card ──
export function AnimatedCard({ children, className, style, onClick }) {
  return (
    <motion.div
      className={className}
      style={style}
      onClick={onClick}
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      whileHover={{
        y: -4,
        scale: 1.015,
        boxShadow: "0 0 20px rgba(0,212,255,0.1)",
        transition: { duration: 0.15, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.99, transition: { duration: 0.1 } }}
    >
      {children}
    </motion.div>
  );
}

// ── Section fade-in (for individual sections) ──
export function FadeIn({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// ── Hero text animation (for big headings) ──
export function HeroText({ children, className, style }) {
  return (
    <motion.h1
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
    >
      {children}
    </motion.h1>
  );
}

// ── Navbar logo flicker ──
export function LogoFlicker({ children, className, style }) {
  return (
    <motion.span
      className={className}
      style={style}
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 1, 0.4, 1, 0.7, 1],
      }}
      transition={{
        duration: 0.8,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 0.6, 0.8, 1],
      }}
    >
      {children}
    </motion.span>
  );
}