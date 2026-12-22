"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { GooglePlayIcon } from "@/components/icons/google-play"
import { RotateCcw, ChevronDown, Trophy } from "lucide-react"
import { motion } from "framer-motion"
import { projectsData, type ProjectCategory } from "@/lib/data/projects"

const CATEGORIES: ("All" | ProjectCategory)[] = ["All", "AI / ML", "Mobile", "Web", "Backend & DevOps"]
const TAG_PREVIEW = 14

// Featured first (in the order listed in projects.ts), then the rest newest first
const sortedProjects = [...projectsData].sort(
  (a, b) => Number(!!b.featured) - Number(!!a.featured) || (a.featured ? 0 : b.year - a.year),
)

export default function Projects() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All")
  const [showAllTags, setShowAllTags] = useState(false)
  const [displayCount, setDisplayCount] = useState(6)
  const [onPlayStore, setOnPlayStore] = useState(false)

  const inCategory = useMemo(
    () => (category === "All" ? sortedProjects : sortedProjects.filter((p) => p.category === category)),
    [category],
  )

  // Tags ordered by how often they appear in the current category
  const allTags = useMemo(() => {
    const counts = new Map<string, number>()
    inCategory.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)
  }, [inCategory])
  const visibleTags = showAllTags
    ? allTags
    : [...allTags.slice(0, TAG_PREVIEW), ...selectedTags.filter((t) => !allTags.slice(0, TAG_PREVIEW).includes(t))]

  const playStoreCount = inCategory.filter((p) => p.playStoreUrl).length

  const filteredProjects = useMemo(() => {
    const base = onPlayStore ? inCategory.filter((p) => p.playStoreUrl) : inCategory
    if (selectedTags.length === 0) return base
    return base.filter((project) => selectedTags.every((tag) => project.tags.includes(tag)))
  }, [selectedTags, inCategory, onPlayStore])

  const selectCategory = (c: (typeof CATEGORIES)[number]) => {
    setCategory(c)
    setSelectedTags([])
    setOnPlayStore(false)
    setDisplayCount(6)
  }

  const displayedProjects = filteredProjects.slice(0, displayCount)
  const hasMore = displayCount < filteredProjects.length

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
    setDisplayCount(6) 
  }

  const resetFilters = () => {
    setSelectedTags([])
    setCategory("All")
    setOnPlayStore(false)
    setDisplayCount(6)
  }

  const loadMore = () => {
    setDisplayCount((prev) => prev + 6) 
  }

  function ProjectImage({ src, alt, className }: { src: string; alt: string; className: string }) {
    const [imageSrc, setImageSrc] = useState("/default.webp")
    const [isPortrait, setIsPortrait] = useState(false)

    useEffect(() => {
      if (!src || src === "/default.webp") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setImageSrc("/default.webp")
        return
      }

      const img = new Image()
      img.onload = () => {
        setImageSrc(src)
        // Phone screenshots: show whole screen instead of cropping
        setIsPortrait(img.naturalHeight > img.naturalWidth * 1.05)
      }
      img.onerror = () => setImageSrc("/default.webp")
      img.src = src
    }, [src])

    if (isPortrait) {
      return (
        <div className="relative w-full h-full">
          <img src={imageSrc} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50" />
          <img src={imageSrc} alt={alt} className="relative w-full h-full object-contain py-3 drop-shadow-xl group-hover:scale-105 transition duration-300" />
        </div>
      )
    }

    return <img src={imageSrc} alt={alt} className={className} />
  }

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="space-y-12">
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">Portfolio</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {projectsData.length} projects across AI/ML, mobile, web, and backend systems, from award-winning hackathon
            builds to production platforms.
          </p>
        </motion.div>

        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-wrap gap-2 p-1 bg-secondary/60 rounded-xl w-fit">
            {CATEGORIES.map((c) => {
              const count = c === "All" ? projectsData.length : projectsData.filter((p) => p.category === c).length
              return (
                <button
                  key={c}
                  onClick={() => selectCategory(c)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                    category === c ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c} <span className="text-xs opacity-60">{count}</span>
                </button>
              )
            })}
          </div>
          <p className="text-sm text-muted-foreground font-medium">Filter by technology:</p>
          <div className="flex flex-wrap items-center gap-3">
            {playStoreCount > 0 && (
              <motion.button
                onClick={() => {
                  setOnPlayStore((v) => !v)
                  setDisplayCount(6)
                }}
                aria-pressed={onPlayStore}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer border ${
                  onPlayStore
                    ? "bg-accent text-accent-foreground border-accent shadow-md"
                    : "bg-background text-foreground border-border hover:shadow-sm"
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className={onPlayStore ? "rounded-full bg-white p-0.5 -ml-1" : "-ml-0.5"}>
                  <GooglePlayIcon className="w-3.5 h-3.5" />
                </span>
                On Google Play <span className="text-xs opacity-60">{playStoreCount}</span>
              </motion.button>
            )}
            {visibleTags.map((tag, index) => (
              <motion.button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                  selectedTags.includes(tag)
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-muted hover:shadow-sm"
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tag}
              </motion.button>
            ))}

            {allTags.length > TAG_PREVIEW && (
              <button
                onClick={() => setShowAllTags((v) => !v)}
                className="px-3 py-2 text-sm font-medium text-accent hover:underline cursor-pointer"
              >
                {showAllTags ? "Show less" : `+${allTags.length - TAG_PREVIEW} more`}
              </button>
            )}

            {(selectedTags.length > 0 || category !== "All" || onPlayStore) && (
              <motion.button
                onClick={resetFilters}
                className="ml-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-accent to-blue-500 text-accent-foreground hover:shadow-lg transition cursor-pointer relative overflow-hidden group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Reset Filters
                </span>
              </motion.button>
            )}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/projects/${project.slug}`} className="group cursor-pointer">
                <div className="space-y-4">
                  <motion.div 
                    className="relative overflow-hidden rounded-lg bg-card aspect-video group-hover:opacity-80 transition"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectImage
                      src={project.image || "/default.webp"}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                    />
                    {(project.award || project.playStoreUrl) && (
                      <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                        {project.award && (
                          <span className="w-fit max-w-full inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-900/85 backdrop-blur-sm text-foreground border border-border text-xs font-medium shadow-sm">
                            <Trophy className="w-3.5 h-3.5 shrink-0 text-accent" />
                            <span className="truncate">{project.award}</span>
                          </span>
                        )}
                        {project.playStoreUrl && (
                          <span className="w-fit inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-900/85 backdrop-blur-sm text-foreground border border-border text-xs font-medium shadow-sm">
                            <GooglePlayIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              On Google Play
                              {project.playStoreDownloads && (
                                <span className="text-muted-foreground"> · {project.playStoreDownloads} users</span>
                              )}
                            </span>
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="font-semibold text-lg group-hover:text-accent transition">{project.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <motion.div 
            className="flex justify-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={loadMore}
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg hover:scale-105 transition cursor-pointer"
            >
              Load More Projects
              <ChevronDown className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {filteredProjects.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground">No projects match the selected filters.</p>
          </motion.div>
        )}

        {!hasMore && filteredProjects.length > 0 && (
          <motion.div 
            className="text-center py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-muted-foreground">You&apos;ve reached the end of the list</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}