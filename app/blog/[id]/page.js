import Link from "next/link";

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
    body: `I'll be honest — when I first saw Tailwind CSS code, I hated it. A wall of class names like "flex items-center justify-between px-4 py-2 bg-gray-800 rounded-lg" looked messy and unreadable to me. I was convinced it was a step backwards from clean, semantic CSS.

Then I actually used it on a project, and within a week I was completely converted.

The speed is the first thing you notice. You never leave your HTML or JSX to write styles. Everything is right there in front of you. No more switching between files, no more naming classes, no more wondering if a class name already exists somewhere.

The constraint-based design system is also underrated. Tailwind's spacing scale, colour palette, and typography utilities are all consistent by default. This means your UI naturally looks cohesive without you having to think too hard about it. Using p-4 everywhere means your padding is always consistent.

The responsive utilities are brilliantly simple too. Prefixing any class with sm:, md:, or lg: applies it at that breakpoint. Responsive design that used to take 20 lines of media queries now takes a single prefix.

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
];

export default function BlogPostPage({ params }) {
  const post = BLOG_POSTS.find((p) => p.id === parseInt(params.id));

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen bg-[#080B0F] font-sans text-white items-center justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: "rgba(0,212,255,0.6)" }}>
          Oops
        </p>
        <h1 className="text-4xl font-black uppercase tracking-tight mb-4"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Post Not Found
        </h1>
        <p className="text-gray-500 text-sm mb-8">This post doesn't exist or may have been removed.</p>
        <Link
          href="/blog"
          className="px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105"
          style={{ borderColor: "rgba(0,212,255,0.4)", color: "#00D4FF" }}
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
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

      {/* Glow blob */}
      <div
        className="absolute top-[-100px] right-[-100px] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)" }}
      />

      {/* ── NAVBAR ── */}
      <Navbar activePage="Blog" />

      {/* ── POST CONTENT ── */}
      <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-20 flex-1">
        <div className="w-full max-w-2xl">

          {/* Category badge */}
          <span
            className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border mb-6 inline-block"
            style={{
              color: "#00D4FF",
              borderColor: "rgba(0,212,255,0.3)",
              backgroundColor: "rgba(0,212,255,0.06)",
            }}
          >
            {post.category}
          </span>

          {/* Title */}
          <h1
            className="text-3xl md:text-4xl font-black uppercase tracking-tight mt-4 mb-3 leading-snug"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #00D4FF 70%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {post.title}
          </h1>

          {/* Date */}
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">{post.date}</p>

          {/* Divider */}
          <div className="h-px w-full mb-8" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />

          {/* Body */}
          <div className="space-y-5">
            {post.body.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-gray-400 text-sm leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <Link
              href="/blog"
              className="px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:scale-105 inline-block"
              style={{ borderColor: "rgba(0,212,255,0.4)", color: "#00D4FF" }}
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/5 py-5 text-center text-xs text-gray-600 tracking-widest uppercase">
        © {new Date().getFullYear()} Shalom Daramola — Built with Next.js
      </footer>
    </div>
  );
}