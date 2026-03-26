"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import BlogCard from "../../components/blogcard.js";
import Navbar from "../../components/navbar.js";
import { PageTransition, ScanLine, CardGrid, AnimatedCard, FadeIn, HeroText } from "../../components/animations.js";

const BLOG_POSTS = [
  {
    id: 1,
    title: "Why I Chose React as My First Frontend Framework",
    date: "Jan 12, 2025",
    category: "React",
    summary:
      "Starting out in web development can be overwhelming with so many frameworks to choose from. Here's why React stood out to me and how it shaped the way I think about building UIs.",
    body: `When I first started learning web development, the number of choices was honestly intimidating. Vue, Angular, Svelte, React — everyone had an opinion. After doing my research and watching countless tutorials, I landed on React, and it turned out to be one of the best decisions I made early in my journey.

React's component-based architecture immediately clicked for me. The idea that you can break a UI into small, reusable pieces — each responsible for its own logic and appearance — made building interfaces feel logical and organised. Instead of thinking about a whole page at once, I started thinking in components: a Navbar component, a Card component, a Button component.

The JSX syntax felt strange at first, writing HTML inside JavaScript felt wrong. But once it clicked, I couldn't imagine going back. It keeps everything — logic and markup — in one place, which makes components easy to read and reason about.

The React ecosystem is also massive. Whatever you need — routing, state management, animations, data fetching — there's a well-maintained library for it. This meant I was never stuck; solutions were always a search away.

Looking back, React gave me a strong mental model for frontend development that has carried over into everything else I've learned since, including Next.js. If you're just starting out and wondering which framework to pick, React is still a brilliant choice in 2025.`,
  },
  {
    id: 2,
    title: "Next.js vs Plain React: What's the Difference?",
    date: "Feb 3, 2025",
    category: "Next.js",
    summary:
      "After getting comfortable with React, I encountered Next.js and wondered if I even needed it. Turns out, the answer is almost always yes. Here's what I learned.",
    body: `After spending a few months building with React, I kept hearing about Next.js everywhere. At first I dismissed it — I already knew React, why add another layer? But after trying it out on a small project, I quickly understood what all the hype was about.

The biggest difference is rendering. Plain React renders everything on the client side — your browser downloads a JavaScript bundle and builds the page. This is fine for many apps, but it means slower initial loads and poor SEO out of the box. Next.js gives you options: Server-Side Rendering (SSR), Static Site Generation (SSG), or client-side rendering — all within the same project.

File-based routing was another game changer. In plain React, you install React Router and configure your routes manually. In Next.js, you just create a file in the app folder and it becomes a route automatically. It sounds small, but it massively speeds up development.

Next.js also comes with API routes built in, so you can write backend logic in the same project without setting up a separate server. For small to medium projects, this is incredibly convenient.

After building this very blog with Next.js, I can say the developer experience is genuinely excellent. Hot reloading, built-in image optimisation, font optimisation, and seamless deployment on Vercel make it my go-to choice for any new project.

If you know React, learning Next.js is a natural and highly rewarding next step.`,
  },
  {
    id: 3,
    title: "How Tailwind CSS Changed the Way I Write Styles",
    date: "Mar 18, 2025",
    category: "Tailwind CSS",
    summary:
      "I used to write CSS the traditional way — separate files, class names, the works. Then I tried Tailwind and everything changed. Here's my honest take after using it for several months.",
    body: `I'll be honest — when I first saw Tailwind CSS code, I hated it. A wall of class names like 'flex items-center justify-between px-4 py-2 bg-gray-800 rounded-lg' looked messy and unreadable to me. I was convinced it was a step backwards from clean, semantic CSS.

Then I actually used it on a project, and within a week I was completely converted.

The speed is the first thing you notice. You never leave your HTML or JSX to write styles. Everything is right there in front of you. No more switching between files, no more naming classes, no more wondering if a class name already exists somewhere.

The constraint-based design system is also underrated. Tailwind's spacing scale, colour palette, and typography utilities are all consistent by default. This means your UI naturally looks cohesive without you having to think too hard about it. Using 'p-4' everywhere means your padding is always consistent.

The responsive utilities are brilliantly simple too. Prefixing any class with 'sm:', 'md:', or 'lg:' applies it at that breakpoint. Responsive design that used to take 20 lines of media queries now takes a single prefix.

Yes, the class names can get long. But with component-based frameworks like React, that complexity lives inside one component and never leaks out. The trade-off is absolutely worth it.

Tailwind has genuinely made me a faster developer, and I don't see myself going back to traditional CSS for UI work anytime soon.`,
  },
  {
    id: 4,
    title: "5 Things I Wish I Knew Before Starting Web Development",
    date: "Apr 5, 2025",
    category: "Web Dev",
    summary:
      "Looking back at where I started, there are a handful of things I wish someone had told me on day one. If you're just beginning your dev journey, this one's for you.",
    body: `Starting out in web development is exciting, but it can also be deeply confusing. There's so much to learn and the internet is full of conflicting advice. Now that I'm further along in my journey, here are five things I genuinely wish I had known from the very beginning.

1. Master the basics before touching frameworks.
I jumped into React before I truly understood JavaScript. This made everything harder than it needed to be. Spend real time with HTML, CSS, and vanilla JavaScript first. Frameworks make much more sense when you understand what they're doing for you.

2. You don't need to learn everything.
The web development world is enormous. There will always be a new framework, tool, or language to learn. Focus on one path — frontend, backend, or fullstack — and go deep before going wide. Breadth comes naturally with time.

3. Build projects, not just tutorials.
Tutorials are comfortable. You follow along, things work, and you feel productive. But real learning happens when you build something from scratch and hit problems you have to solve yourself. Start a personal project as early as possible.

4. Read error messages carefully.
I used to panic at error messages and immediately search for them online. Over time I learned that most error messages actually tell you exactly what's wrong and where. Learning to read them carefully is one of the most valuable skills you can develop.

5. The community is incredibly helpful.
Whether it's Stack Overflow, GitHub Discussions, or developer communities on Twitter and Discord — developers love helping each other. Don't be afraid to ask questions. Everyone started where you are.

Your journey won't be linear, and that's completely fine. Keep building, keep asking questions, and trust the process.`,
  },
  {
    id: 5,
    title: "Getting Started with Node.js: My First Steps into Backend",
    date: "May 10, 2025",
    category: "Node.js",
    summary:
      "I had always been a frontend-only developer, but curiosity pushed me to explore what happens on the server side. Here's how Node.js opened that door for me.",
    body: `For the longest time, I was happy living entirely on the frontend. HTML, CSS, JavaScript, React — that was my world. But at some point I started wondering what was happening on the other side of the fence. How do servers work? Where does data actually come from? That curiosity led me to Node.js.

Node.js is essentially JavaScript running on the server instead of the browser. This was a huge deal for me because it meant I didn't need to learn an entirely new language to start writing backend code. I already knew JavaScript — Node.js just let me use it in a completely new context.

The first thing I built was a simple Express server that returned a JSON response. It was just a few lines of code, but seeing my browser receive data from a server I had written myself felt genuinely exciting. From there I started exploring routes, middleware, and connecting to a database.

One thing that surprised me about Node.js is how lightweight it feels. You start with almost nothing and add only what you need. This is very different from heavier backend frameworks in other languages that come loaded with features out of the box.

I'm still at the beginner stage with Node.js, but it has already changed how I think about web development as a whole. Understanding both the frontend and the backend — even just a little — makes you a much more complete developer. It helps you communicate better, debug more effectively, and build more confidently.

If you're a frontend developer thinking about dipping your toes into the backend, Node.js is the most natural starting point I can think of.`,
  },
  {
    id: 6,
    title: "Git and GitHub: The Tools That Made Me a Better Developer",
    date: "Jun 2, 2025",
    category: "Git & GitHub",
    summary:
      "Before I understood version control, I was saving files as 'final_v2_REAL_this_time.js'. Learning Git changed everything about how I work and collaborate.",
    body: `Before I learned Git, my version control system was a folder full of files named things like 'index_backup.js', 'style_old.css', and the classic 'final_FINAL_v3.js'. It was messy, anxiety-inducing, and completely unsustainable. Then I discovered Git, and everything changed.

Git is a version control system that tracks every change you make to your code over time. Think of it like a detailed save history for your entire project. You can go back to any point in time, see exactly what changed, and even work on multiple features simultaneously without them interfering with each other.

The core concepts that clicked everything into place for me were commits, branches, and merges. A commit is like taking a snapshot of your project at a specific moment with a message explaining what you did. A branch lets you work on something new without touching the main codebase. A merge brings that work back in when it's ready.

GitHub takes Git a step further by hosting your repositories online. This means your code is backed up, accessible from anywhere, and — most importantly — shareable. Having a GitHub profile with active repositories is one of the best things a developer can do for their portfolio. It shows that you actually build things.

The commands I use most day to day are simple: git add, git commit, git push, and git pull. Once those become second nature, branching and pull requests feel like a natural next step.

Learning Git felt tedious at first. The command line was unfamiliar and the concepts seemed abstract. But within a few weeks it became one of the tools I can't imagine working without. It gives you confidence to experiment freely, knowing you can always roll back if something goes wrong.

If you haven't started using Git yet, start today. Your future self will thank you.`,
  },
  {
    id: 7,
    title: "Django: My First Taste of Python Web Development",
    date: "Jul 8, 2025",
    category: "Django",
    summary:
      "Coming from a JavaScript-heavy background, picking up Django was a culture shock in the best possible way. Here's what surprised me, what challenged me, and what I genuinely loved about it.",
    body: `I want to ask you something. Have you ever picked up a tool expecting to struggle with it, and then found yourself genuinely enjoying it within days? That was my experience with Django.

Coming from JavaScript and Node.js, I expected Python to feel foreign. Instead, it felt refreshingly readable. Python's syntax is so clean that most of the time the code almost reads like plain English. That alone made the learning curve much gentler than I anticipated.

So what exactly is Django? Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Unlike Express in Node.js where you build everything from scratch, Django comes batteries included. Authentication, an admin panel, database management, form handling — it's all built in and ready to use straight away.

The Django admin panel genuinely blew my mind the first time I saw it. You define your data models in Python, run two commands, and suddenly you have a fully functional admin dashboard where you can create, read, update and delete your data. No extra code required. Coming from the frontend world where everything has to be manually built, this felt like magic.

The MTV architecture — Model, Template, View — took a little getting used to coming from React's component model. But once it clicked, the separation of concerns made a lot of sense. Your Model defines the data structure, your View handles the logic, and your Template handles what the user sees.

I am still very early in my Django journey, but it has already broadened my perspective massively. Learning a second framework, especially in a different language, teaches you that there are many valid ways to solve the same problem. That kind of thinking makes you a better developer regardless of what stack you end up working with.

Are you curious about Django? My honest advice — just start. Install Python, run through the official Django tutorial, and let the framework surprise you. I promise it will.`,
  },
  {
    id: 8,
    title: "Understanding APIs: The Glue That Holds the Web Together",
    date: "Aug 14, 2025",
    category: "APIs",
    summary:
      "APIs are everywhere, but when I first heard the term I had absolutely no idea what it meant. Here's the explanation I wish someone had given me on day one, plus what I've learned building with them.",
    body: `Let me paint you a picture. You open a weather app on your phone. It shows you the current temperature, a five-day forecast, and a little sun icon. But that app didn't collect that weather data itself — it asked someone else for it. That 'asking' is exactly what an API does.

API stands for Application Programming Interface. I know, that sounds complicated. But the idea is simple: an API is a way for two pieces of software to talk to each other. One side asks for something, the other side responds with data.

Here's a more relatable analogy. Think of an API like a waiter in a restaurant. You don't go into the kitchen and cook your own food — you tell the waiter what you want, the waiter takes your request to the kitchen, and brings back what you ordered. The API is the waiter. Your app is the customer. The server or database is the kitchen.

Now let's get a little more technical. Most web APIs you'll work with as a developer are REST APIs. They communicate over HTTP and respond with data in JSON format — the same JavaScript object format you already know. A typical interaction looks like this:

1. Your frontend makes a fetch request to a URL endpoint
2. The server receives the request and processes it
3. The server sends back a JSON response
4. Your frontend reads the response and displays the data

The first API I ever called was a free weather API. I used the JavaScript fetch function, sent a request with a city name, and received back a JSON object full of temperature data. Seeing live data appear on a page I had built myself was one of the most satisfying moments in my learning journey.

REST APIs use HTTP methods to define what kind of action you want to perform. GET retrieves data. POST creates new data. PUT or PATCH updates existing data. DELETE removes data. These four operations map directly to the four things you can do with any data — Create, Read, Update, Delete — which developers call CRUD.

One thing that tripped me up early on was authentication. Many APIs require you to include an API key in your request so they know who is asking. Always keep your API keys secret and never push them to GitHub — use environment variables instead.

APIs have completely changed how I think about building applications. Instead of trying to build everything yourself, you can stand on the shoulders of giants — integrating maps, payments, authentication, AI, and more with just a few lines of code.

The web is essentially a giant network of APIs talking to each other. Once you understand that, everything starts to make a lot more sense. So go find a free public API, make your first fetch request, and see what comes back. That moment of data appearing on your screen? It never gets old.`,
  },
];

// ── localStorage helpers ──
function getViews(postId) {
  try {
    const data = JSON.parse(localStorage.getItem("blog_views") || "{}");
    return data[postId] || 0;
  } catch { return 0; }
}

function incrementViews(postId) {
  try {
    const data = JSON.parse(localStorage.getItem("blog_views") || "{}");
    data[postId] = (data[postId] || 0) + 1;
    localStorage.setItem("blog_views", JSON.stringify(data));
    return data[postId];
  } catch { return 0; }
}

function getLikes(postId) {
  try {
    const data = JSON.parse(localStorage.getItem("blog_likes") || "{}");
    return data[postId] || 0;
  } catch { return 0; }
}

function hasLiked(postId) {
  try {
    const data = JSON.parse(localStorage.getItem("blog_liked_posts") || "[]");
    return data.includes(postId);
  } catch { return false; }
}

function toggleLike(postId) {
  try {
    const likes = JSON.parse(localStorage.getItem("blog_likes") || "{}");
    const likedPosts = JSON.parse(localStorage.getItem("blog_liked_posts") || "[]");
    const alreadyLiked = likedPosts.includes(postId);

    if (alreadyLiked) {
      likes[postId] = Math.max((likes[postId] || 1) - 1, 0);
      const updated = likedPosts.filter((id) => id !== postId);
      localStorage.setItem("blog_liked_posts", JSON.stringify(updated));
    } else {
      likes[postId] = (likes[postId] || 0) + 1;
      likedPosts.push(postId);
      localStorage.setItem("blog_liked_posts", JSON.stringify(likedPosts));
    }

    localStorage.setItem("blog_likes", JSON.stringify(likes));
    return { count: likes[postId], liked: !alreadyLiked };
  } catch { return { count: 0, liked: false }; }
}

// ── Modal Component ──
function BlogModal({ post, onClose }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [views, setViews] = useState(0);

  useEffect(() => {
    // Increment views and load likes on open
    const newViews = incrementViews(post.id);
    setViews(newViews);
    setLikes(getLikes(post.id));
    setLiked(hasLiked(post.id));
  }, [post.id]);

  const handleLike = () => {
    const result = toggleLike(post.id);
    setLikes(result.count);
    setLiked(result.liked);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 md:p-8"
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

        {/* Category badge */}
        <span
          className="text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block"
          style={{
            color: "#00D4FF",
            borderColor: "rgba(0,212,255,0.3)",
            backgroundColor: "rgba(0,212,255,0.06)",
          }}
        >
          {post.category}
        </span>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mt-3 mb-2 leading-snug pr-8">
          {post.title}
        </h2>

        {/* Date + Views + Likes row */}
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <p className="text-xs text-gray-600 uppercase tracking-widest">
            {post.date}
          </p>

          {/* Views */}
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
              stroke="rgba(255,255,255,0.3)" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            <span className="text-xs text-gray-600 uppercase tracking-widest">
              {views} {views === 1 ? "view" : "views"}
            </span>
          </div>

          {/* Likes */}
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24"
              fill={liked ? "#ff4d6d" : "none"}
              stroke={liked ? "#ff4d6d" : "rgba(255,255,255,0.3)"}
              strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span className="text-xs text-gray-600 uppercase tracking-widest">
              {likes} {likes === 1 ? "like" : "likes"}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-6" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />

        {/* Body */}
        <div className="space-y-4">
          {post.body.split("\n\n").map((paragraph, i) => (
            <p key={i} className="text-gray-400 text-sm leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Footer — Like button + Back */}
        <div
          className="mt-8 pt-6 border-t flex items-center justify-between flex-wrap gap-4"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          {/* Like button */}
          <button
            onClick={handleLike}
            className="flex items-center gap-2 px-2 py-1.5 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: liked ? "rgba(255,77,109,0.5)" : "rgba(255,255,255,0.1)",
              backgroundColor: liked ? "rgba(255,77,109,0.08)" : "transparent",
              color: liked ? "#ff4d6d" : "rgba(255,255,255,0.4)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24"
              fill={liked ? "#ff4d6d" : "none"}
              stroke={liked ? "#ff4d6d" : "rgba(255,255,255,0.4)"}
              strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {liked ? "Liked" : "Like"} · {likes}
          </button>

          {/* Back button */}
          <button
            onClick={onClose}
            className="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
            style={{ borderColor: "rgba(0,212,255,0.4)", color: "#00D4FF" }}
          >
            ← Back to Blog
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);

  const handleOpenPost = (post) => {
    setSelectedPost(post);
  };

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
          <Navbar activePage="Blog" />

          {/* ── MAIN CONTENT ── */}
          <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 flex-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
              style={{ color: "rgba(0,212,255,0.6)" }}
            >
              Thoughts & Writings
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
              My Blog
            </HeroText>
            <div
              className="h-px w-16 mb-6"
              style={{ backgroundColor: "rgba(0,212,255,0.4)" }}
            />
            <FadeIn delay={0.3}>
              <p className="text-gray-500 text-sm mb-14 text-center max-w-md">
                A collection of my thoughts on web development, things I've
                learned, and lessons from my journey as a developer.
              </p>
            </FadeIn>

            {/* ── BLOG CARDS GRID ── */}
            <CardGrid className="grid gap-6 sm:grid-cols-2 w-full max-w-4xl">
              {BLOG_POSTS.map((post) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  date={post.date}
                  category={post.category}
                  summary={post.summary}
                  onClick={() => handleOpenPost(post)}
                />
              ))}
            </CardGrid>
          </main>

          {/* ── FOOTER ── */}
          <footer className="relative z-10 border-t border-white/5 py-5 text-center text-xs text-gray-600 tracking-widest uppercase">
            © {new Date().getFullYear()} Shalom Daramola — Built with Next.js
          </footer>

          {/* ── MODAL ── */}
          {selectedPost && (
            <BlogModal
              post={selectedPost}
              onClose={() => setSelectedPost(null)}
            />
          )}
        </div>
      </PageTransition>
    </>
  );
}