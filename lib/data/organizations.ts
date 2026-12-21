export interface Organization {
  id: number
  name: string
  role: string
  period: string
  type: "organization" | "committee"
  description: string
  highlights?: string[]
  image?: string
}

export const organizationsData: Organization[] = [
  {
    id: 1,
    name: "Agile Teknik Festival (AT Fest) End Year 2024",
    role: "Chief Executive",
    period: "2024",
    type: "committee",
    description: "Led the organizing committee of the end-of-year Agile Teknik Festival, from planning to the event day.",
    image: "/organizations/at-fest-2024.webp",
  },
  {
    id: 2,
    name: "Pekan Komunitas Teknologi HIMIT PENS 2024",
    role: "Chief Executive",
    period: "2024",
    type: "committee",
    description:
      "Led HIMIT PENS's technology community week, organized by the Research and Technology Department of the Informatics Engineering Student Association.",
    image: "/organizations/pkt-himit-2024.webp",
  },
  {
    id: 3,
    name: "E-Code HIMIT PENS",
    role: "Backend Developer",
    period: "Dec 2024 - Present",
    type: "organization",
    description: "Backend developer in E-Code, the software development division of HIMIT PENS.",
    highlights: [
      "Built backend features for internal workflows, content management, and user interactions",
      "Designed clean APIs and database structures that integrate smoothly with the frontend",
      "Project Manager for the Mini Class × E-Code 2025 program",
    ],
  },
  {
    id: 4,
    name: "ITDS PENS Association",
    role: "Young Staff",
    period: "Nov 2024 - Dec 2025",
    type: "organization",
    description: "Young staff member of the ITDS student association at PENS, where I led two campus technology events.",
    highlights: ["Chief Executive of Agile Teknik Festival 2024", "Chief Executive of Pekan Komunitas Teknologi 2024"],
  },
]
