import { projectsData } from "@/lib/data/projects"
import { site } from "@/lib/site"

// Rendered once at build time and served as a static text file.
export const dynamic = "force-static"

export function GET() {
  const sorted = [...projectsData].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || b.year - a.year,
  )

  const projectLine = (p: (typeof projectsData)[number]) => {
    const extra: string[] = []
    if (p.award) extra.push(p.award)
    if (p.liveUrl && p.liveUrl !== "#") extra.push(`Live: ${p.liveUrl}`)
    if (p.playStoreUrl) extra.push(`Google Play: ${p.playStoreUrl}`)
    if (p.repoUrl) extra.push(`Code: ${p.repoUrl}`)
    const suffix = extra.length ? ` (${extra.join("; ")})` : ""
    return `- [${p.title}](${site.url}/projects/${p.slug}): ${p.description}${suffix}`
  }

  const featured = sorted.filter((p) => p.featured)
  const others = sorted.filter((p) => !p.featured)

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description} ${site.specialties}`,
    "",
    ...site.about.flatMap((para) => [para, ""]),
    "## Featured projects",
    "",
    ...featured.map(projectLine),
    "",
    "## Other projects",
    "",
    ...others.map(projectLine),
    "",
    "## Contact",
    "",
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- CV: ${site.cv}`,
    ...site.sameAs.map((url) => `- ${new URL(url).hostname.replace(/^www\./, "")}: ${url}`),
    "",
  ].join("\n")

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
