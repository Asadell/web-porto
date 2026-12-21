"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Award, ArrowUpRight } from "lucide-react";

function CardWrapper({ project, children }: { project?: string; children: React.ReactNode }) {
  if (project) {
    return (
      <Link href={`/projects/${project}`} className="group cursor-pointer h-full block">
        {children}
      </Link>
    );
  }
  return <div className="group h-full">{children}</div>;
}

const achievementsData: {
  id: number;
  title: string;
  achievements: string[];
  image: string;
  project?: string;
}[] = [
  {
    id: 5,
    title: "Hackathon KMIPN VIII 2026",
    achievements: ["2nd Place", "Vinara: AI Visual Assistant"],
    image: "/achievements/kmipn-2026.webp",
    project: "vinara-visual-assistant",
  },
  {
    id: 4,
    title: "Flutter Fusion: Connect & Create 2026",
    achievements: ["2nd Honorable Mention - Resummy App"],
    image: "/achievements/flutter-fusion-2026.webp",
    project: "resummy-app",
  },
  {
    id: 1,
    title: "PENS FEST 2025",
    achievements: [
      "Top 1 Best Backend Architecture",
      "Top 2 Best Mobile",
      "Best Human Capital",
    ],
    image: "/achievements/pensfest2025.webp",
    project: "reading-manager-app",
  },
  {
    id: 2,
    title: "Decode 2024 - Universitas Negeri Jakarta",
    achievements: ["3rd Winner - National CP"],
    image: "/achievements/decode-2024.webp",
  },
  {
    id: 3,
    title: "Srifoton 2024 - Universitas Sriwijaya",
    achievements: ["Finalist - National CP"],
    image: "/achievements/srifoton-2024.webp",
  },
];

function AchievementImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  const [imageSrc, setImageSrc] = useState("/default.webp");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!src || src === "/default.webp") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setImageSrc("/default.webp");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const img = new Image();

    img.onload = () => {
      setImageSrc(src);
      setIsLoading(false);
    };

    img.onerror = () => {
      setImageSrc("/default.webp");
      setIsLoading(false);
    };

    img.src = src;
  }, [src]);

  return <img src={imageSrc} alt={alt} className={className} />;
}

export default function Achievements() {
  return (
    <section className="bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="space-y-12">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide flex items-center gap-2">
              <Award className="w-4 h-4" />
              Achievements
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold">
              Recognition & Awards
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Milestones and recognitions achieved throughout my development
              journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievementsData.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}>
                <CardWrapper project={achievement.project}>
                  <div className="bg-background rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    {/* Image Container */}
                    <motion.div
                      className="relative overflow-hidden aspect-[4/3] bg-secondary"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}>
                      <AchievementImage
                        src={achievement.image || "/default.webp"}
                        alt={achievement.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-semibold text-base mb-3 group-hover:text-accent transition-colors">
                        {achievement.title}
                      </h3>
                      {achievement.project && (
                        <p className="text-xs text-muted-foreground mb-3 -mt-1 inline-flex items-center gap-1 group-hover:text-accent transition-colors">
                          View project <ArrowUpRight className="w-3 h-3" />
                        </p>
                      )}

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {achievement.achievements.map((badge, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center px-3 py-1.5 bg-accent/10 text-accent border border-accent/20 text-xs font-medium rounded-full">
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardWrapper>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
