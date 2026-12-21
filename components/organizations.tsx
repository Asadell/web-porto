"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { organizationsData, type Organization } from "@/lib/data/organizations"
import { Users, Flag, Calendar, X } from "lucide-react"

export default function Organizations() {
  const [preview, setPreview] = useState<Organization | null>(null)

  return (
    <section id="organizations" className="bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="space-y-12">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide flex items-center gap-2">
              <Users className="w-4 h-4" />
              Organizations
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold">Leadership & Organizations</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Leading event committees and building software with campus organizations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {organizationsData.map((org, index) => (
              <motion.article
                key={org.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 flex flex-col">
                {org.image && (
                  <button
                    type="button"
                    onClick={() => setPreview(org)}
                    aria-label={`View ${org.name} photo`}
                    className="relative aspect-video overflow-hidden bg-muted cursor-zoom-in">
                    <img
                      src={org.image}
                      alt={org.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                )}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                      {org.type === "organization" ? (
                        <Users className="w-5 h-5 text-accent" />
                      ) : (
                        <Flag className="w-5 h-5 text-accent" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold leading-snug">{org.name}</h3>
                      <p className="text-sm font-medium text-accent">{org.role}</p>
                      <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wide inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {org.period}
                        <span className="mx-1">·</span>
                        {org.type === "organization" ? "Organization" : "Committee"}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{org.description}</p>
                  {org.highlights && (
                    <ul className="space-y-1.5">
                      {org.highlights.map((h) => (
                        <li key={h} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-accent">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {preview?.image && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setPreview(null)}>
          <button
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            onClick={() => setPreview(null)}
            aria-label="Close">
            <X className="w-7 h-7" />
          </button>
          <img
            src={preview.image}
            alt={preview.name}
            className="max-h-[85vh] max-w-[92vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/80">{preview.name}</p>
        </div>
      )}
    </section>
  )
}
