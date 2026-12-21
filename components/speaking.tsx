"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mic, Calendar, Users, Images, ChevronLeft, ChevronRight, X, Presentation, ArrowUpRight } from "lucide-react";

type Talk = {
  id: string;
  title: string;
  event: string;
  date: string;
  role: string;
  audience?: string;
  coSpeaker?: string;
  description: string;
  topics: string[];
  photos: string[];
  contain?: boolean;
  cover?: string;
  project?: string;
};

const p = (folder: string, files: string[]) => files.map((f) => `/speaking/${folder}/${f}`);

const talks: Talk[] = [
  {
    id: "agentic-ai-webinar",
    title: "Agentic AI for Entrepreneurs: From Assistants That Answer to Teams That Work",
    event: "Digital Entrepreneurship Webinar · DTIK PENS",
    date: "Nov 14, 2026",
    role: "Speaker",
    audience: "Open to the public, live on Zoom",
    coSpeaker: "moderated by Marcel Dwi Astika",
    description:
      "Showed solopreneurs and small businesses how AI can move from a chatbot that answers to agents that run daily tasks on their own: the solopreneur trap, beyond-chatbot agents, an orchestrator mindset for delegating work, and the risks of agent washing.",
    topics: ["Agentic AI", "LLM", "RAG", "Live Demo", "Entrepreneurship"],
    photos: p("agentic-ai", ["zoom-title.webp", "zoom-agenda.webp", "poster.webp", "certificate.webp"]),
    cover: "/speaking/agentic-ai/cover.webp",
  },
  {
    id: "backend-fundamental",
    title: "Backend Fundamental: From Beginner to Professional",
    event: "Backend Class · Informatics Engineering PENS",
    date: "Sep 24–25, 2026",
    role: "Mentor & Speaker",
    audience: "~120 students across 4 classes",
    description:
      "Two-day backend class for 5th-semester Informatics students, built from my day-to-day work during my internship. Opened with questions about what backend developers actually do, then live-coded an API so everyone could follow step by step.",
    topics: ["HTTP & API", "Database", "Auth", "Scalability", "Live Coding"],
    photos: p("backend", ["2.webp", "1.webp", "3.webp", "4.webp", "5.webp"]),
  },
  {
    id: "design-thinking",
    title: "Design Thinking",
    event: "DYNAMIC HIMIT PENS 2025",
    date: "May 16, 2026",
    role: "Speaker",
    description:
      "Introduced the design thinking process to HIMIT PENS students, from empathizing with users to prototyping and testing, using a real local app as a case study for turning problems into product ideas.",
    topics: ["Design Thinking", "UI/UX", "Ideation"],
    photos: p("design-thinking", ["cover.webp", "1.webp", "2.webp", "3.webp"]),
  },
  {
    id: "git-guest-lecture",
    title: "Git for Real Teams: Failure Stories & Pull Requests",
    event: "Guest Lecture",
    date: "Mar 11, 2026",
    role: "Guest Speaker",
    coSpeaker: "with Eka Danis Saputri",
    description:
      "Asked to fill a guest lecture with about three hours to prepare. We shared our own Git failure stories, answered the questions we had when we first learned Git, and walked through industry-style collaboration with branches and pull requests.",
    topics: ["Git", "Pull Request", "Collaboration"],
    photos: p("git", ["1.webp", "2.webp", "3.webp", "4.webp"]),
  },
  {
    id: "rima-pitch",
    title: "RiMa: Reading Manager App",
    event: "PENS FEST 2025 · Final Presentation",
    date: "Nov 20, 2025",
    role: "Presenter",
    description:
      "Pitched RiMa on stage: the problems readers face (messy book management, no progress tracking, no one to ask when stuck) and how the app solves them with AI-powered Q&A and semantic search.",
    topics: ["Product Pitch", "Flutter", "AI"],
    photos: p("rima", ["2.webp", "3.webp", "4.webp", "1.webp", "5.webp", "6.webp"]),
    project: "reading-manager-app",
  },
  {
    id: "miniclass-backend",
    title: "Unlock the Power of Backend: Easy CRUD APIs for Task Management",
    event: "Mini Class × E-Code HIMIT PENS",
    date: "Mar 21, 2025",
    role: "Speaker",
    coSpeaker: "with Marcel Dwi Astika",
    audience: "2024 Informatics & Applied Data Science students",
    description:
      "Mini class on building CRUD APIs for a task management app, part of a team-based program where first-year students build a website and compete as finalists.",
    topics: ["REST API", "CRUD", "Backend"],
    photos: p("miniclass", [
      "poster.webp",
      "practice-1.webp",
      "practice-2.webp",
      "practice-3.webp",
      "practice-4.webp",
      "certificate.webp",
    ]),
    cover: "/speaking/miniclass/cover.webp",
  },
];

function Cover({ src, alt, contain = false }: { src: string; alt: string; contain?: boolean }) {
  const [detected, setPortrait] = useState(false);
  const portrait = contain || detected;
  return (
    <div className="relative w-full h-full">
      {portrait && (
        <img src={src} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-60" />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={(e) => {
          const i = e.currentTarget;
          setPortrait(i.naturalHeight > i.naturalWidth * 1.05);
        }}
        className={`relative w-full h-full ${portrait ? "object-contain" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
      />
    </div>
  );
}

export default function Speaking() {
  const [open, setOpen] = useState<{ talk: Talk; index: number } | null>(null);

  const step = (dir: number) =>
    setOpen((o) => (o ? { ...o, index: (o.index + dir + o.talk.photos.length) % o.talk.photos.length } : o));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="speaking" className="bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="space-y-12">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide flex items-center gap-2">
              <Mic className="w-4 h-4" />
              Speaking
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold">Talks & Classes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Sessions where I shared what I learned building real systems, from guest lectures to classes and on-stage pitches.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {talks.map((talk, index) => (
              <motion.article
                key={talk.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <button
                  type="button"
                  disabled={!talk.photos.length}
                  onClick={() => setOpen({ talk, index: 0 })}
                  className="relative aspect-[4/3] overflow-hidden bg-muted text-left disabled:cursor-default cursor-zoom-in">
                  {talk.photos.length ? (
                    <>
                      <Cover src={talk.cover ?? talk.photos[0]} alt={talk.title} contain={talk.contain} />
                      {talk.photos.length > 1 && (
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-900/85 backdrop-blur-sm border border-border text-xs font-medium">
                          <Images className="w-3.5 h-3.5 text-accent" />
                          {talk.photos.length} photos
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent/10 via-muted to-accent/5 text-muted-foreground">
                      <Presentation className="w-10 h-10 text-accent/70" />
                      <span className="text-sm">Photos coming soon</span>
                    </div>
                  )}
                </button>

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground uppercase tracking-wide">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {talk.date}
                    </span>
                    <span>·</span>
                    <span>{talk.role}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{talk.title}</h3>
                  <p className="text-sm font-medium text-accent">{talk.event}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{talk.description}</p>
                  {(talk.audience || talk.coSpeaker) && (
                    <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 shrink-0" />
                      {[talk.audience, talk.coSpeaker].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {talk.topics.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-muted text-xs rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                  {talk.project && (
                    <Link
                      href={`/projects/${talk.project}`}
                      className="text-sm text-accent inline-flex items-center gap-1 hover:underline w-fit">
                      View project <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}>
          <button
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            onClick={() => setOpen(null)}
            aria-label="Close">
            <X className="w-7 h-7" />
          </button>
          {open.talk.photos.length > 1 && (
            <>
              <button
                className="absolute left-2 sm:left-6 p-2 text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous">
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                className="absolute right-2 sm:right-6 p-2 text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next">
                <ChevronRight className="w-9 h-9" />
              </button>
            </>
          )}
          <img
            src={open.talk.photos[open.index]}
            alt={open.talk.title}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/80">
            {open.talk.title} · {open.index + 1} / {open.talk.photos.length}
          </p>
        </div>
      )}
    </section>
  );
}
