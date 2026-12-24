import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Calendar, ArrowRight, ArrowLeft, ExternalLink } from "lucide-react";

function renderContent(content) {
  if (typeof content === "string") {
    return <p>{content}</p>;
  }

  return content.map((block, i) => {
    if (block.type === "h") {
      return (
        <h2 key={i} className="text-xl font-bold text-white font-mono pt-4">
          {block.text}
        </h2>
      );
    }
    if (block.type === "code") {
      return (
        <pre
          key={i}
          className="overflow-x-auto rounded-lg border border-white/10 bg-black/60 p-4 text-xs sm:text-sm font-mono text-green-300"
        >
          <code>{block.text}</code>
        </pre>
      );
    }
    if (block.type === "link") {
      return (
        <a
          key={i}
          href={block.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-mono hover:bg-green-500/20 transition-colors"
        >
          <ExternalLink size={12} />
          <span>{block.text}</span>
        </a>
      );
    }
    if (block.type === "list") {
      return (
        <ul key={i} className="list-disc pl-5 space-y-2 marker:text-green-500/70">
          {block.items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={i}>{block.text}</p>;
  });
}

export default function BlogView() {
  const [activeSlug, setActiveSlug] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const posts = [
    {
      slug: "katifetch-is-now-written-in-rust",
      title: "Katifetch is now written in Rust",
      date: "December 21 2026",
      summary:
        "Katifetch 1.4 Beta 19 has been ported from about 17,000 lines of bash to a single Rust binary, with the same config, flags and output. Here is what changed, how it was verified, and what is still missing.",
      content: [
        {
          type: "p",
          text: "Katifetch now has a Rust port. It is the same tool, with the same config file, the same flags and the same output, shipped as a single binary that no longer needs bash.",
        },

        { type: "h", text: "Why a port" },
        {
          type: "p",
          text: "The bash script had grown to about 17,000 lines, most of them distro logos, and every run started dozens of subprocesses. A compiled binary starts faster and gathers the system information in parallel. On the same machine, a normal run dropped from about 0.2 seconds to about 0.03 seconds.",
        },

        { type: "h", text: "What carries over" },
        {
          type: "list",
          items: [
            "All 459 distro logos, generated directly from the original script.",
            "The same config.conf, including customizing the layout by editing print_info with info and prin.",
            "The same flags: --phone, --stdout, --json, -L, --random, --ascii_distro, --bad_apple, --remote and the rest.",
            "The Halloween and Christmas editions, now built in as --halloween and --christmas.",
            "Config profiles for systems without a Nerd Font and for BSD.",
          ],
        },

        { type: "h", text: "Checked against the original" },
        {
          type: "p",
          text: "I ran the bash version and the Rust version side by side. Out of 507 logo names and aliases, 498 produce byte-for-byte identical output. The nine names that differ belong to logos the original could never reach because of ordering and quoting bugs in its case statement (AerynOS_old, Oreon_old, VanillaOS_old, Armbian and Kaisen/Kaizen_Old), and the port fixes them.",
        },
        {
          type: "p",
          text: "The full output in normal, phone and stdout modes also matches, and so do the Halloween and Christmas editions. The project ships tests/compare_with_original.sh, so you can repeat the comparison on your own machine.",
        },

        { type: "h", text: "Editing logos" },
        {
          type: "p",
          text: "Logos used to be buried inside a 17,000-line script. They now live in a single plain text file, assets/logos.txt, and each one looks like this:",
        },
        {
          type: "code",
          text: "@@ names: Arch* | arch_linux*\n@@ colors: 6 6 7 1\n${c1}      /\\\n${c1}     /  \\",
        },
        {
          type: "p",
          text: "Edit the art, run cargo build --release, and it is embedded in the binary. Keep the spaces exactly as they are: the width of a logo is the length of its longest line, trailing spaces included.",
        },

        { type: "h", text: "Install" },
        {
          type: "p",
          text: "Run ./install.sh for a system-wide install, or ./install.sh --user to install into ~/.local without privileges. The installer uses the bundled x86_64 Linux binary when it runs on your machine; add --build to compile from source instead. Dependencies are vendored, so the build works offline.",
        },
        { type: "code", text: "./install.sh --user\nkatifetch" },

        { type: "h", text: "Help test it" },
        {
          type: "p",
          text: "A test build is available on the release page below. Windows 32-bit and 64-bit still need testing, and macOS, BSD, Solaris and Haiku have not been tried at all. If you can run it on any of them, please report your OS and version, whether the colors, icons and logo render correctly, and any line that is empty or wrong.",
        },
        {
          type: "link",
          text: "Rusttest2 test release",
          href: "https://github.com/ximimoments/katifetch-rust-test/releases/tag/Rusttest2",
        },

        { type: "h", text: "Known limits" },
        {
          type: "list",
          items: [
            "Tested so far: Linux x86_64 (compared against the original), Linux 32-bit and Termux. Windows 32-bit and 64-bit are next: the Windows backend is new (PowerShell and WMI) and has not run on Windows yet.",
            "macOS, BSD, Solaris and Haiku were ported from the original logic but have not been tested, so reports from those systems are welcome.",
            "Image backends such as w3m, kitty, sixel, chafa and viu are not ported. Katifetch falls back to ASCII.",
            "--lolcat and --cowsay-internal are accepted but do nothing.",
            "--remote runs the katifetch already installed on the remote host instead of uploading the script, because a binary is not portable across architectures.",
          ],
        },
        {
          type: "p",
          text: "If you hit a problem on a platform that has not been tested yet, please open an issue.",
        },
      ],
      url: "https://github.com/ximimoments/katifetch",
    },
    {
      slug: "test-blog-title-1",
      title: "Test Blog Title",
      date: "October 2026",
      summary: "test blog",
      content: "test blog",
      url: "https://github.com/ximimoments/katifetch",
    },
    {
      slug: "test-blog-title-2",
      title: "Test Blog Title",
      date: "October 2026",
      summary: "test blog",
      image:
        "https://raw.githubusercontent.com/ximimoments/katifetch-site/main/src/components/screenshots/Screenshot%20From%202026-10-10%2014-23-32.png",
      content: "Testing Blogs screenshots btw",
      url: "https://github.com/ximimoments/katifetch",
    },
  ];

  const currentPost = posts.find((p) => p.slug === activeSlug);

  if (currentPost) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8 py-6 max-w-3xl mx-auto px-4 font-sans text-slate-200"
      >
        <button
          onClick={() => setActiveSlug(null)}
          className="inline-flex items-center gap-2 text-xs font-mono text-green-400 hover:text-green-300 bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Blog</span>
        </button>

        <div className="space-y-3 border-b border-white/10 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-green-500/70">
            <Calendar size={14} />
            <span>{currentPost.date}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-mono">
            {currentPost.title}
          </h1>
        </div>

        {currentPost.image && (
          <div
            onClick={() => setSelectedImage(currentPost.image)}
            className="rounded-xl overflow-hidden border border-white/10 bg-black/60 cursor-pointer max-h-96"
          >
            <img src={currentPost.image} alt={currentPost.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          {renderContent(currentPost.content)}
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-end">
          <a
            href={currentPost.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-mono hover:bg-green-500/20 transition-colors"
          >
            <BookOpen size={14} />
            <span>View on GitHub</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-12 py-6 max-w-4xl mx-auto px-4 relative"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 font-mono">
          Katifetch <span className="text-[#00ff41]">Blog</span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed font-sans">
          Development logs, release notes, porting guides, and deep dives into the Katifetch ecosystem.
        </p>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            onClick={() => setActiveSlug(post.slug)}
            className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-white/5 hover:border-green-500/30 hover:bg-white/[0.03] transition-all duration-300 flex flex-col space-y-4 shadow-xl group overflow-hidden cursor-pointer"
          >
            {post.image && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(post.image);
                }}
                className="w-full h-48 sm:h-64 rounded-lg overflow-hidden border border-white/10 bg-black/60 block relative group/img"
                title="Click to enlarge image"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-green-500/70">
                <Calendar size={14} />
                <span>{post.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 font-mono group-hover:text-[#00ff41] transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 group-hover:text-green-400 transition-colors">
                <BookOpen size={14} />
                <span>Read full post</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>

              <span className="text-xs font-mono text-slate-500">
                Katifetch DevLog
              </span>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center">
              <img
                src={selectedImage}
                alt="Enlarged screenshot"
                className="max-w-full max-h-[85vh] object-contain rounded-xl border border-green-500/30 shadow-[0_0_30px_rgba(0,255,65,0.2)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
