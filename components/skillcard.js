import { AnimatedCard } from "./animations.js";
export default function SkillCard({ skill, level }) {
  const levelConfig = {
    Beginner:     { width: "w-1/4",  color: "#64748b", label: "Beginner",     dots: 1 },
    Intermediate: { width: "w-2/4",  color: "#00D4FF", label: "Intermediate", dots: 2 },
    Advanced:     { width: "w-3/4",  color: "#00D4FF", label: "Advanced",     dots: 3 },
    Expert:       { width: "w-full", color: "#00D4FF", label: "Expert",       dots: 4 },
  };

  const config = levelConfig[level] || levelConfig["Beginner"];

  return (
    <AnimatedCard
      className="rounded-2xl p-6 border transition-all duration-200 group"
      style={{
        backgroundColor: "rgba(255,255,255,0.025)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <h3 className="text-base font-bold uppercase tracking-wider text-white mb-1 group-hover:text-cyan-400 transition-colors duration-200">
        {skill}
      </h3>
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: level === "Beginner" ? "#64748b" : "rgba(0,212,255,0.7)" }}
      >
        {config.label}
      </p>
      <div
        className="w-full h-1.5 rounded-full overflow-hidden"
        style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
      >
        <div
          className={`h-full rounded-full ${config.width} transition-all duration-500`}
          style={{
            background: level === "Beginner"
              ? "#64748b"
              : "linear-gradient(90deg, #0099BB, #00D4FF)",
          }}
        />
      </div>
      <div className="flex gap-2 mt-3">
        {[1, 2, 3, 4].map((dot) => (
          <div
            key={dot}
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: dot <= config.dots
                ? level === "Beginner" ? "#64748b" : "#00D4FF"
                : "rgba(255,255,255,0.08)",
            }}
          />
        ))}
      </div>
    </AnimatedCard>
  );
}