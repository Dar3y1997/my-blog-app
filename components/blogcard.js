"use client";
import { AnimatedCard } from "./animations.js";

export default function BlogCard({ title, date, category, summary, onClick }) {
  return (
    <AnimatedCard
      className="rounded-2xl p-6 border transition-all duration-200 group cursor-pointer flex flex-col justify-between"
      style={{
        backgroundColor: "rgba(255,255,255,0.025)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
      onClick={onClick}
    >
      {/* Category badge */}
      <div className="mb-4">
        <span
          className="text-[10px] md:text-xs font-semibold uppercase tracking-widest md:px-3 md:py-1 px-2 py-0.5 rounded-full border"
          style={{
            color: "#00D4FF",
            borderColor: "rgba(0,212,255,0.3)",
            backgroundColor: "rgba(0,212,255,0.06)",
          }}
        >
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold uppercase tracking-wide text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">
        {title}
      </h3>

      {/* Summary */}
      <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
        {summary}
      </p>

      {/* Footer row */}
      <div className="flex items-center justify-between gap-1 mt-auto">
        <span className="text-xs text-gray-600 uppercase tracking-widest">{date}</span>
        <button
          className="text-[10px] md:text-xs font-semibold uppercase tracking-widest md:px-4 px-3 py-1.5 rounded-full border transition-all duration-200 hover:scale-105"
          style={{
            borderColor: "rgba(0,212,255,0.4)",
            color: "#00D4FF",
          }}
        >
          Read More →
        </button>
      </div>
    </AnimatedCard>
  );
}