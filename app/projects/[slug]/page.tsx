"use client"

import { use, useState } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { GooglePlayIcon } from "@/components/icons/google-play"
import { Globe, Play, Download, Github, ChevronLeft, ChevronRight, Check, Trophy, Users, X } from "lucide-react"
import { motion } from "framer-motion"
import { projectsData } from "@/lib/data/projects"

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const project = projectsData.find((p) => p.slug === slug)
  const [lightbox, setLightbox] = useState<number | null>(null)

  if (!project) {
    notFound()
  }

  const links = [
    ...(project.liveUrl && project.liveUrl !== "#"
      ? [{ label: "View Live Demo", url: project.liveUrl, icon: Globe }]
      : []),
    ...(project.playStoreUrl && project.playStoreUrl !== "#"
      ? [{ label: "Get on Play Store", url: project.playStoreUrl, icon: Play }]
      : []),
    ...(project.apkUrl && project.apkUrl !== "#"
      ? [{ label: "Download APK", url: project.apkUrl, icon: Download }]
      : []),
    ...(project.repoUrl && project.repoUrl !== "#"
      ? [{ label: "View Code on GitHub", url: project.repoUrl, icon: Github }]
      : []),
  ]

  const images = (project.gallery?.length ? project.gallery : [project.image || "/default.webp"]).filter(
    (src, i, arr) => arr.indexOf(src) === i && !(src === "/default.webp" && arr.length > 1),
  )
  const step = (dir: number) =>
    setLightbox((i) => (i === null ? null : (i + dir + images.length) % images.length))

  function ProjectDetailImage({ src, alt, className }: { src: string; alt: string; className: string }) {
    const [imgSrc, setImgSrc] = useState(src)

    return (
      <img
        src={imgSrc}
        alt={alt}
        className={className}
        onError={(e) => {
          setImgSrc("/default.webp")
        }}
      />
    )
  }

  return (
    <main className="bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8 cursor-pointer transition"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </motion.div>

        <div className="space-y-12">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
              {project.category} · {project.year}
            </p>
            <h1 className="text-5xl sm:text-6xl font-bold">{project.title}</h1>
            <p className="text-xl text-muted-foreground">{project.description}</p>
            {(project.award || project.team || project.playStoreUrl || project.liveUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition"
                  >
                    <Globe className="w-4 h-4" />
                    Visit website
                  </a>
                )}
                {project.award && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-medium">
                    <Trophy className="w-4 h-4" />
                    {project.award}
                  </span>
                )}
                {project.playStoreUrl && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-medium">
                    <GooglePlayIcon className="w-4 h-4" />
                    Live on Google Play
                    {project.playStoreDownloads && <span className="opacity-70">· {project.playStoreDownloads} users</span>}
                  </span>
                )}
                {project.team && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                    <Users className="w-4 h-4" />
                    {project.team}
                  </span>
                )}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
{images.length === 1 ? (
              <button onClick={() => setLightbox(0)} className="block w-full cursor-zoom-in">
                <ProjectDetailImage
                  src={images[0]}
                  alt={project.title}
                  className="w-full max-h-[70vh] object-contain rounded-lg bg-secondary/40"
                />
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{images.length} screenshots · click to enlarge</p>
                <div className={`grid gap-3 ${images.length === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
                  {images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setLightbox(i)}
                      className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary/60 cursor-zoom-in"
                    >
                      <ProjectDetailImage
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        className="w-full h-full object-contain p-2 group-hover:scale-105 transition duration-300"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">Role</h3>
              <p>{project.role}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">Duration</h3>
              <p>{project.duration}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <motion.span
                    key={tag}
                    className="px-2 py-1 text-xs bg-secondary rounded cursor-pointer hover:bg-accent hover:text-accent-foreground transition"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-accent/5 border-l-4 border-accent p-6 rounded"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-3">Impact & Results</h2>
            <p className="text-foreground leading-relaxed">{project.impact}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-2xl font-bold">Challenge</h2>
              <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
            </motion.div>
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h2 className="text-2xl font-bold">Solution</h2>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </motion.div>
          </div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl font-bold">Key Features</h2>
            <ul className="space-y-3">
              {project.keyFeatures.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                >
                  <Check className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="bg-secondary/50 p-6 rounded-lg space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <h2 className="text-2xl font-bold">Architecture Overview</h2>
            <p className="text-foreground leading-relaxed">{project.architecture}</p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.3 }}
          >
            {links.length > 0 ? (
              links.map(({ label, url, icon: Icon }, index) => (
                <motion.a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 hover:shadow-lg transition cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 1.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </motion.a>
              ))
            ) : (
              <p className="text-muted-foreground">Project links coming soon.</p>
            )}
          </motion.div>
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                onClick={(e) => { e.stopPropagation(); step(-1) }}
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                onClick={(e) => { e.stopPropagation(); step(1) }}
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <img
            src={images[lightbox]}
            alt={`${project.title} screenshot ${lightbox + 1}`}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          {images.length > 1 && (
            <p className="absolute bottom-4 text-white/70 text-sm">
              {lightbox + 1} / {images.length}
            </p>
          )}
        </div>
      )}
    </main>
  )
}