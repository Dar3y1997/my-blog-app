"use client";

import Navbar from "../../components/navbar.js";
import { useState, useEffect } from "react";
import Link from "next/link";
import { PageTransition, ScanLine, CardGrid, AnimatedCard, FadeIn, HeroText } from "../../components/animations.js";

const CATEGORIES = [
  {
    id: "landing-page",
    label: "Landing Pages",
    icon: "⬡",
    description: "Responsive and visually rich landing page projects",
  },
  {
    id: "javascript",
    label: "JavaScript Projects",
    icon: "⬡",
    description: "Vanilla JS and interactive functionality projects",
  },
  {
    id: "html-css",
    label: "HTML / CSS Projects",
    icon: "⬡",
    description: "Markup and styling focused projects",
  },
  {
    id: "react",
    label: "React Projects",
    icon: "⬡",
    description: "Component-based UI projects built with React",
  },
  {
    id: "full-stack",
    label: "Full Stack Projects",
    icon: "⬡",
    description: "End-to-end projects with both frontend and backend",
  },
];

function RepoModal({ repo, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border p-8"
        style={{
          backgroundColor: "#0d1117",
          borderColor: "rgba(0,212,255,0.2)",
          boxShadow: "0 0 60px rgba(0,212,255,0.08)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full border flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          ✕
        </button>

        {/* Repo name */}
        <h2
          className="text-2xl font-black uppercase tracking-tight mb-2 pr-8"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {repo.name.replace(/-/g, " ")}
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {repo.description || "No description provided for this repository."}
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Stars", value: repo.stargazers_count },
            { label: "Forks", value: repo.forks_count },
            { label: "Watchers", value: repo.watchers_count },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3 text-center border"
              style={{
                backgroundColor: "rgba(0,212,255,0.04)",
                borderColor: "rgba(0,212,255,0.12)",
              }}
            >
              <p className="text-lg font-black text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Topics */}
        {repo.topics?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {repo.topics.map((topic) => (
              <span
                key={topic}
                className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border"
                style={{
                  color: "#00D4FF",
                  borderColor: "rgba(0,212,255,0.3)",
                  backgroundColor: "rgba(0,212,255,0.06)",
                }}
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Language */}
        {repo.language && (
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-6">
            Primary Language:{" "}
            <span className="text-white font-bold">{repo.language}</span>
          </p>
        )}

        {/* Last updated */}
        <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">
          Last updated:{" "}
          {new Date(repo.updated_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>

        {/* CTA */}
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full block text-center py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #00D4FF, #0099BB)",
            color: "#080B0F",
            boxShadow: "0 0 20px rgba(0,212,255,0.2)",
          }}
        >
          View on GitHub →
        </a>
      </div>
    </div>
  );
}

function RepoCard({ repo, onClick }) {
  return (
    <div
      className="rounded-2xl p-6 border transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/40 group cursor-pointer flex flex-col justify-between"
      style={{
        backgroundColor: "rgba(255,255,255,0.025)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
      onClick={onClick}
    >
      {/* Repo name */}
      <h3 className="text-base font-bold uppercase tracking-wide text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">
        {repo.name.replace(/-/g, " ")}
      </h3>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
        {repo.description || "No description provided."}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-3 text-xs text-gray-600">
          {repo.language && (
            <span className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#00D4FF" }}
              />
              {repo.language}
            </span>
          )}
          <span>⭐ {repo.stargazers_count}</span>
        </div>
        <button
          className="text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border transition-all duration-200 hover:scale-105"
          style={{
            borderColor: "rgba(0,212,255,0.4)",
            color: "#00D4FF",
          }}
        >
          View →
        </button>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedRepo, setSelectedRepo] = useState(null);

  const GITHUB_USERNAME = "Dar3y1997";

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          {
            headers: {
              Accept: "application/vnd.github.mercy-preview+json",
            },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch repositories");
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  // Filter repos by active category
  const filteredRepos =
    activeCategory === "all"
      ? repos
      : repos.filter((repo) => repo.topics?.includes(activeCategory));

  // Count repos per category
  const getCategoryCount = (categoryId) =>
    repos.filter((repo) => repo.topics?.includes(categoryId)).length;

  return (
    <>
      <ScanLine />
      <PageTransition>
        <div className="flex flex-col min-h-screen bg-[#080B0F] font-sans text-white relative overflow-hidden">
          {/* Background grid */}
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
          <Navbar activePage="Portfolio" />

          {/* ── MAIN CONTENT ── */}
          <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 flex-1">
            {/* Page heading */}
            <p
              className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
              style={{ color: "rgba(0,212,255,0.6)" }}
            >
              What I've built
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
              My Portfolio
            </HeroText>
            <div
              className="h-px w-16 mb-6"
              style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
            />
            <FadeIn delay={0.3}>
              <p className="text-gray-500 text-sm mb-6 text-center max-w-md">
                A live view of my GitHub repositories, organised by category.
                Every new project I push and tag automatically appears here.
              </p>
            </FadeIn>

            {/* ── REPO COUNT BADGE ── */}
            {!loading && !error && (
              <div
                className="mb-10 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-center"
                style={{ borderColor: "rgba(0,212,255,0.3)", color: "#00D4FF" }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "#00D4FF" }}
                />
                {repos.length} Public{" "}
                {repos.length === 1 ? "Repository" : "Repositories"} on GitHub
              </div>
            )}

            {/* ── CATEGORY FILTER TABS ── */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              <button
                onClick={() => setActiveCategory("all")}
                className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                style={{
                  borderColor:
                    activeCategory === "all"
                      ? "#00D4FF"
                      : "rgba(255,255,255,0.1)",
                  color:
                    activeCategory === "all"
                      ? "#00D4FF"
                      : "rgba(255,255,255,0.35)",
                  backgroundColor:
                    activeCategory === "all"
                      ? "rgba(0,212,255,0.08)"
                      : "transparent",
                }}
              >
                All ({repos.length})
              </button>
              {CATEGORIES.map((cat) => {
                const count = getCategoryCount(cat.id);
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
                    style={{
                      borderColor:
                        activeCategory === cat.id
                          ? "#00D4FF"
                          : "rgba(255,255,255,0.1)",
                      color:
                        activeCategory === cat.id
                          ? "#00D4FF"
                          : "rgba(255,255,255,0.35)",
                      backgroundColor:
                        activeCategory === cat.id
                          ? "rgba(0,212,255,0.08)"
                          : "transparent",
                    }}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            {/* ── LOADING STATE ── */}
            {loading && (
              <div className="flex flex-col items-center gap-4 mt-10">
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{
                        backgroundColor: "#00D4FF",
                        animationDelay: `${i * 0.15}s`,
                      }}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">
                  Fetching repositories from GitHub...
                </p>
              </div>
            )}

            {/* ── ERROR STATE ── */}
            {error && (
              <div
                className="rounded-2xl p-8 border text-center max-w-md"
                style={{
                  backgroundColor: "rgba(255,50,50,0.05)",
                  borderColor: "rgba(255,50,50,0.2)",
                }}
              >
                <p className="text-red-400 text-sm mb-2 font-semibold uppercase tracking-widest">
                  Failed to load repositories
                </p>
                <p className="text-gray-500 text-xs">{error}</p>
              </div>
            )}

            {/* ── EMPTY STATE ── */}
            {!loading && !error && filteredRepos.length === 0 && (
              <div
                className="rounded-2xl p-10 border text-center max-w-md"
                style={{
                  backgroundColor: "rgba(255,255,255,0.025)",
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                <p className="text-2xl mb-3" style={{ color: "#00D4FF" }}>
                  ⬡
                </p>
                <p className="text-white font-bold text-sm uppercase tracking-widest mb-2">
                  No repos in this category yet
                </p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Push a project to GitHub and add the{" "}
                  <span style={{ color: "#00D4FF" }}>
                    {CATEGORIES.find((c) => c.id === activeCategory)?.id}
                  </span>{" "}
                  topic tag to see it appear here automatically.
                </p>
              </div>
            )}

            {/* ── REPO CARDS GRID ── */}
            {!loading && !error && filteredRepos.length > 0 && (
              <CardGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl">
                {filteredRepos.map((repo) => (
                  <RepoCard
                    key={repo.id}
                    repo={repo}
                    onClick={() => setSelectedRepo(repo)}
                  />
                ))}
              </CardGrid>
            )}

            {/* ── GITHUB PROFILE LINK ── */}
            {!loading && !error && (
              <div className="mt-14 text-center">
                <p className="text-gray-600 text-xs uppercase tracking-widest mb-4">
                  Want to see everything?
                </p>
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3 rounded-full text-xs md:text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:scale-105 inline-block"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #0099BB)",
                    color: "#080B0F",
                    boxShadow: "0 0 20px rgba(0,212,255,0.2)",
                  }}
                >
                  View Full GitHub Profile →
                </a>
              </div>
            )}
          </main>

          {/* ── FOOTER ── */}
          <footer className="relative z-10 border-t border-white/5 py-5 text-center text-xs text-gray-600 tracking-widest uppercase">
            © {new Date().getFullYear()} Shalom Daramola — Built with Next.js
          </footer>

          {/* ── REPO MODAL ── */}
          {selectedRepo && (
            <RepoModal
              repo={selectedRepo}
              onClose={() => setSelectedRepo(null)}
            />
          )}
        </div>
      </PageTransition>
    </>
  );
}