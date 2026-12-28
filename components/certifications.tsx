"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Calendar, ExternalLink, X } from "lucide-react";

type Certification = {
  id: string;
  title: string;
  issuer: string;
  program?: string;
  date: string;
  validUntil?: string;
  credentialId: string;
  verifyUrl?: string;
  verifyLabel?: string;
  image: string;
  portrait?: boolean;
  skills: string[];
};

const certifications: Certification[] = [
  {
    id: "dicoding-backend-expert",
    title: "Back-End Developer (Expert Level)",
    issuer: "Dicoding Indonesia",
    program: "AWS Back-End Academy",
    date: "Jan 8, 2025",
    credentialId: "AWS2024/L3-BE-037",
    verifyUrl: "https://www.dicoding.com/certificates/4EXGVRYN9XRL",
    verifyLabel: "View certificate",
    image: "/certifications/dicoding-backend-expert.webp",
    skills: ["Node.js", "Clean Architecture", "Automated Testing", "CI/CD", "Security"],
  },
  {
    id: "dicoding-architecting-aws",
    title: "Architecting on AWS",
    issuer: "Dicoding Indonesia",
    program: "AWS Training and Certification",
    date: "Jul 16, 2024",
    validUntil: "Jul 16, 2027",
    credentialId: "1OP8WMKNLXQK",
    verifyUrl: "https://www.dicoding.com/certificates/1OP8WMKNLXQK",
    image: "/certifications/dicoding-architecting-aws.webp",
    skills: ["AWS", "VPC", "EC2", "RDS", "High Availability"],
  },
  {
    id: "bnsp-programmer",
    title: "Certificate of Competence: Programmer",
    issuer: "BNSP · LSP Universitas Indonesia",
    program: "Programming Services",
    date: "Jun 16, 2023",
    validUntil: "Jun 16, 2026",
    credentialId: "62019 2512 5 0006058 2023",
    image: "/certifications/lsp-ui-programmer.webp",
    portrait: true,
    skills: ["OOP", "Structured Programming", "Database Access", "Debugging", "Unit Testing"],
  },
];

export default function Certifications() {
  const [preview, setPreview] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="space-y-12">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide flex items-center gap-2">
              <BadgeCheck className="w-4 h-4" />
              Certifications
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold">Licenses & Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              National competency certification and formal training in backend engineering and cloud architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-background rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 flex flex-col">
                <button
                  type="button"
                  onClick={() => setPreview(cert)}
                  className="relative aspect-[1.414/1] overflow-hidden bg-muted cursor-zoom-in">
                  {cert.portrait && (
                    <img
                      src={cert.image}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-60"
                    />
                  )}
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    className={`relative w-full h-full ${cert.portrait ? "object-contain" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
                  />
                </button>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground uppercase tracking-wide">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Issued {cert.date}
                    </span>
                    {cert.validUntil && (
                      <>
                        <span>·</span>
                        <span>Valid until {cert.validUntil}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{cert.title}</h3>
                  <p className="text-sm font-medium text-accent">
                    {cert.issuer}
                    {cert.program && <span className="text-muted-foreground font-normal"> · {cert.program}</span>}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">Credential ID: {cert.credentialId}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {cert.skills.map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-muted text-xs rounded-md">
                        {s}
                      </span>
                    ))}
                  </div>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent inline-flex items-center gap-1 hover:underline w-fit">
                      {cert.verifyLabel ?? "Verify credential"} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {preview && (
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
            alt={`${preview.title} certificate`}
            className="max-h-[85vh] max-w-[92vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
