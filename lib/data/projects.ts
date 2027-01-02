export type ProjectCategory = "AI / ML" | "Mobile" | "Web" | "Backend & DevOps";

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  slug: string;
  category: ProjectCategory;
  year: number;
  featured?: boolean;
  /** Competition result or recognition, shown as a badge */
  award?: string;
  /** Team context, e.g. "Team of 3" */
  team?: string;
  /** Extra screenshots shown on the detail page (the cover image is shown first) */
  gallery?: string[];
  // Detail fields
  role: string;
  duration: string;
  challenge: string;
  solution: string;
  impact: string;
  keyFeatures: string[];
  architecture: string;
  liveUrl: string | null;
  playStoreUrl: string | null;
  /** Install count as shown on Google Play, e.g. "1K+" */
  playStoreDownloads?: string;
  apkUrl: string | null;
  repoUrl: string | null;
}

const g = (folder: string, files: string[]) => files.map((f) => `/projects/${folder}/${f}.webp`);

export const projectsData: Project[] = [
  // ───────────────────────── Featured ─────────────────────────
  {
    id: 110,
    title: "Vinara: AI Visual Assistant for the Blind",
    description:
      "Voice-first Android assistant for blind and low-vision users: obstacle warnings, Rupiah recognition, text reading, and sidewalk navigation that work offline.",
    tags: ["Flutter", "TensorFlow Lite", "YOLO11", "FastAPI", "Moondream2", "Accessibility"],
    image: "/projects/vinara/cover.webp",
    gallery: g("vinara", ["1", "2", "3", "4", "award"]),
    slug: "vinara-visual-assistant",
    category: "AI / ML",
    year: 2026,
    featured: true,
    award: "2nd Place · KMIPN VIII 2026",
    team: "Team Lead",
    role: "Team Lead, Mobile & AI Developer",
    duration: "Jul 2026 - Sep 2026",
    challenge:
      "Blind users told us they struggle to walk alone, recognize cash, and read printed text. Most assistive apps depend on a stable internet connection and a sighted-style UI with deep menus, which breaks exactly when users need help the most.",
    solution:
      "Built Vinara, a zero-touch assistant with six flat modes and three fixed bottom buttons. Safety-critical features run fully on-device: obstacle detection, Rupiah classification (MobileNetV2 INT8), ML Kit OCR, and a four-model navigation stack (PIDNet-S sidewalk segmentation + YOLO11n hazards). A FastAPI server adds open-vocabulary object search (YOLOE) and scene description (Moondream2 VLM), with graceful offline fallback.",
    impact:
      "Won 2nd Place at KMIPN VIII 2026 and was published on Google Play. Obstacle warnings never wait for the network, and every screen follows TalkBack semantics so the phone can be used without looking at it.",
    keyFeatures: [
      "Obstacle detection with spoken distance and direction, fully on-device",
      "Rupiah banknote recognition (7 classes) robust to worn and folded notes",
      "Text reading (menus, signs, medicine labels) with ML Kit OCR",
      "Sidewalk navigation: 3-zone path segmentation + 6-class hazard detection",
      "Voice commands with a local intent parser (0 ms, works offline)",
      "Find-an-object by voice (YOLOE) and scene narration (Moondream2 VLM)",
      "TalkBack-first UI: no dead ends, no silent buttons, color never the only signal",
    ],
    architecture:
      "Flutter (Provider) Android app running several TFLite models in parallel from one camera frame, with a pure-Dart SORT tracker, a detection filter, and a narration scheduler that decides what to say and when. A FastAPI backend hosts the heavy models (YOLOE, Moondream2) and is only used for the two server-dependent features.",
    liveUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pens.vinara",
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/guidio-blind-assist",
  },
  {
    id: 111,
    title: "FoodLAB: Campus Food Delivery & Payment Platform",
    description:
      "Multi-tenant campus food ordering, delivery, and wallet platform with QRIS payments, append-only ledger, and zero-downtime deployments.",
    tags: ["Laravel", "ASP.NET Core", "PostgreSQL", "Redis", "Docker", "Midtrans", "Grafana"],
    image: "/projects/foodlab/cover.webp",
    gallery: g("foodlab", ["1", "2", "3", "4", "5", "6", "7", "8"]),
    slug: "foodlab-campus-delivery",
    category: "Backend & DevOps",
    year: 2026,
    featured: true,
    team: "Lead of Backend & Mobile team",
    role: "Lead Backend & DevOps Engineer",
    duration: "Jun 2026 - Present",
    challenge:
      "Campus canteens needed one platform for buyers, tenants, drivers, and the campus operator, with real money flowing between them. Payments, cashback, tenant revenue splits, and driver payouts all had to reconcile exactly, and deployments could not interrupt lunch-hour traffic.",
    solution:
      "Led a cross-functional backend and mobile team and designed the architecture. Built the financial engine on an append-only ledger with an internal coin wallet, automated settlements, and multi-tenant revenue splits. Integrated Midtrans QRIS end to end with asynchronous webhooks and circuit breakers, and set up GitOps CI/CD with blue-green deployments behind Nginx.",
    impact:
      "Settlement, revenue splits, and driver payouts run with zero accounting discrepancy. Releases ship without downtime, and Prometheus + Grafana alerting gives the team visibility into the system in production.",
    keyFeatures: [
      "Multi-tenant ordering across campus canteens (buyer, tenant, driver, operator roles)",
      "Internal coin wallet on an append-only ledger with automated settlements",
      "Midtrans QRIS payments with async webhooks and circuit breaker",
      "Vouchers and cashback, delivery or pick-up, live order tracking",
      "Tenant dashboard: menu catalog, store hours, staff, income statistics",
      "Blue-green zero-downtime deployments via Docker + Nginx",
      "Monitoring and alerting with Prometheus, Grafana, and Komodo",
    ],
    architecture:
      "Laravel + MySQL core API alongside ASP.NET Core services on PostgreSQL and Redis. Firebase for push notifications, Midtrans for payments. Everything containerized with Docker, deployed through a GitOps pipeline with blue-green switching, and observed with Prometheus and Grafana.",
    liveUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.foodlab.pens",
    playStoreDownloads: "1K+",
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 1,
    title: "RiMa: Reading Manager App",
    description:
      "Smart reading assistant with AI-powered Q&A, auto quizzes, summaries, and semantic search over your PDFs using RAG and Gemini.",
    tags: ["Flutter", "FastAPI", "Gemini API", "RAG", "pgvector"],
    image: "/rima.webp",
    gallery: g("rima", ["1", "2", "3", "4"]),
    slug: "reading-manager-app",
    category: "AI / ML",
    year: 2025,
    featured: true,
    award: "Top 1 Back-End Architecture · PensFest 2025",
    team: "Team Lead",
    role: "Team Lead, Backend (AI/RAG) & Mobile Developer",
    duration: "Mar 2025 - Nov 2025",
    challenge:
      "Students scatter PDFs across apps, forget where they stopped, and read passively. The app needed to understand context from large PDF documents and give accurate answers tied to the source.",
    solution:
      "Built a smart reading assistant in Flutter with one library, progress tracking, AI chat per book, and auto-generated quizzes. Designed the RAG backend (FastAPI + pgvector + Gemini) so answers stay grounded in the uploaded document.",
    impact:
      "Won Top 1 Back-End Architecture and Top 2 Mobile at PensFest 2025, and is published on Google Play.",
    keyFeatures: [
      "AI chat per book with answers grounded in the PDF (RAG)",
      "Auto-generated quizzes from uploaded documents",
      "Automatic document summarization using Gemini API",
      "Book tracking and reading progress management",
      "Smart annotations and highlighting system",
      "Semantic search across document library",
    ],
    architecture:
      "Flutter mobile app backed by a FastAPI RAG service: PDFs are chunked and embedded into PostgreSQL + pgvector, retrieved by similarity, and answered by Gemini. Firebase for user data and document storage.",
    liveUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.bfour.rima_app",
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 102,
    title: "ADMA: Agentic DevOps Monitoring Agents",
    description:
      "AI guard for servers: it watches Docker containers, finds out why something failed, and recovers what is safe to recover. Anything risky waits for human approval.",
    tags: ["Go", "ASP.NET Core", "React", "NATS", "PostgreSQL", "Docker", "LLM"],
    image: "/projects/adma/cover.webp",
    gallery: g("adma", [
      "landing",
      "overview-light",
      "overview-dark",
      "incident-light",
      "incident-dark",
      "approvals-light",
      "approvals-dark",
      "statistics-light",
      "statistics-dark",
    ]),
    slug: "adma-devops-monitor",
    category: "Backend & DevOps",
    year: 2026,
    featured: true,
    role: "Full Stack Developer (Final Project)",
    duration: "Apr 2026 - Dec 2026",
    challenge:
      "When a container fails at night, someone has to read logs, metrics, and recent changes before they know what to fix. The challenge was to let an LLM do that investigation without giving it the freedom to break a server.",
    solution:
      "Built a Go agent that runs next to Docker and investigates with read-only tools for containers, the host, databases, and source code. The LLM only proposes actions. A separate risk gate decides: LOW runs automatically, MEDIUM waits for approval, and HIGH is always blocked. An ASP.NET Core hub and a React dashboard manage every server.",
    impact:
      "Tested with 42 injected faults across 14 scenarios on a microservice app: all 42 were detected, 40 diagnoses were correct and 2 partly correct. Median time to detect was 47 seconds. Stopped containers were started again without human help in 23 of 24 runs, with a median of 62 seconds to recover.",
    keyFeatures: [
      "Root cause analysis with an LLM, where every claim must point to collected evidence",
      "71 read-only investigation tools for Docker, the host, databases, message queues, and GitLab",
      "Three risk levels: run automatically, wait for approval, or always blocked",
      "Automatic recovery of stopped containers",
      "Merge requests with proposed code fixes for a human to review",
      "Incident timeline, statistics, and Telegram notifications",
      "Dashboard in light and dark mode, in English and Indonesian",
    ],
    architecture:
      "A Go agent on each server talks to an ASP.NET Core hub over NATS. PostgreSQL stores incidents, proposed actions, and the action log, and Redis keeps track of which agents are online. The React (Vite) dashboard gets live updates through SignalR, and its landing page shows a 3D harbor built with three.js.",
    liveUrl: "https://adma.pify.site/",
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 103,
    title: "Resummy App",
    description: "Mobile app for CV building, ATS conversion, CV analysis, and AI-powered interview simulation with STAR-method feedback.",
    tags: ["Flutter", "Gemini AI", "Firebase", "SQLite", "Clean Architecture"],
    image: "/projects/resummy/cover.webp",
    gallery: g("resummy", ["1", "2", "3", "4"]),
    slug: "resummy-app",
    category: "Mobile",
    year: 2026,
    featured: true,
    award: "2nd Honorable Mention · Flutter Fusion 2026",
    team: "Team of 3 (Team Lead)",
    role: "Team Lead & Flutter Developer",
    duration: "Jan 2026 - Feb 2026",
    challenge: "Fresh graduates send CVs that fail ATS screening and rarely practice interviews. We needed a comprehensive, AI-driven mobile app for real-time CV analysis and mock interviews, while overcoming API quota limits and ensuring offline capability.",
    solution: "Designed an offline-first Flutter application using SQLite and Firebase synchronization. Implemented a round-robin system across 51 Gemini API keys to handle high-throughput requests without bottlenecks.",
    impact: "Won 2nd Honorable Mention at Flutter Fusion: Connect & Create 2026 (GDG Surabaya, judged by a Flutter GDE). Gives job seekers one tool for resume improvement and interview preparation that keeps working offline.",
    keyFeatures: [
      "CV builder and ATS-friendly CV converter",
      "AI-powered CV analysis and translation",
      "Interview simulation with STAR-method feedback",
      "Offline-first architecture with automatic sync",
      "Gemini API round-robin system for high throughput",
      "Clean Architecture implementation",
    ],
    architecture: "Flutter frontend with Clean Architecture. Offline-first local SQLite database that syncs to Firebase Firestore when online. Custom API key rotation strategy for LLM access.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/resummy_app",
  },
  {
    id: 2,
    title: "D-Cows Livestock Monitoring",
    description:
      "IoT-based livestock monitoring system with RFID integration for real-time health tracking",
    tags: ["Golang", "Flutter", "Firebase", "MQTT", "IoT"],
    image: "/dcows.webp",
    slug: "dcows-livestock-monitoring",
    category: "Mobile",
    year: 2025,
    featured: true,
    role: "Full Stack Developer",
    duration: "Mar 2025 - Jul 2025",
    challenge:
      "Develop a comprehensive livestock monitoring system that can track multiple animals simultaneously with real-time data from various sensors. Integration of RFID readers for automated cow identification was critical.",
    solution:
      "Built a scalable IoT platform using Golang backend with MQTT protocol for sensor communication. Developed Flutter mobile app for farmers to monitor livestock health and receive alerts. Integrated RFID reader for efficient and automated cow identification.",
    impact:
      "Enabled farmers to monitor livestock health 24/7, reducing manual checking time by 70%. Early detection of health issues improved animal welfare and reduced veterinary costs.",
    keyFeatures: [
      "Real-time sensor data processing and monitoring",
      "RFID-based automated cow identification system",
      "Health status alerts and notifications",
      "Environmental condition monitoring (temperature, humidity)",
      "Activity tracking and behavior analysis",
      "Historical data visualization and reporting",
    ],
    architecture:
      "Golang backend with MQTT broker for IoT communication. Flutter mobile app with Firebase for real-time data synchronization. Sensor data processed and stored in time-series database for analytics.",
    liveUrl: null,
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pens.the_cows_reog",
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 101,
    title: "Retail Intelligence System",
    description: "Real-time video analytics platform for retail environments with multi-person detection, foot traffic heatmap, and queue monitoring.",
    tags: ["Python", "YOLO11", "FastAPI", "React", "WebSocket", "OpenCV"],
    image: "/projects/retail/cover.webp",
    gallery: g("retail", ["1", "2", "3"]),
    slug: "retail-intelligence-system",
    category: "AI / ML",
    year: 2026,
    featured: true,
    team: "Solo",
    role: "Solo Developer (Computer Vision & Full Stack)",
    duration: "Mar 2026 - Apr 2026",
    challenge: "Build a real-time analytics system capable of processing video streams to track foot traffic, monitor checkout queues, and estimate demographics without storing any facial embeddings for privacy.",
    solution: "Developed a Python/FastAPI backend utilizing YOLO11 and ByteTrack for robust multi-person detection and tracking. Connected to a React dashboard via WebSockets to stream real-time metrics and video feeds.",
    impact: "Enabled retail store managers to optimize staff allocation based on real-time queue length alerts and understand store hot-spots through dynamic heatmaps.",
    keyFeatures: [
      "Real-time multi-person tracking with YOLO11 & ByteTrack",
      "Entry counting and foot traffic heatmap generation",
      "Checkout queue monitoring with threshold alerts",
      "Privacy-preserving demographic estimation (no identity stored)",
      "Live dashboard with WebSocket streaming",
    ],
    architecture: "FastAPI backend running YOLO11 models for computer vision tasks. Real-time WebSocket connection to a React/Vite frontend using Recharts for data visualization.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/smart-retail-analytics",
  },
  {
    id: 112,
    title: "SkyRescue: Disaster Victim Detection from Drones",
    description:
      "Offline computer vision system that finds disaster victims in aerial drone photos, tags GPS positions, and builds an evacuation priority heatmap.",
    tags: ["Python", "YOLOv8", "ONNX", "OpenCV", "Computer Vision"],
    image: "/projects/skyrescue/cover.webp",
    gallery: g("skyrescue", ["1", "2", "3"]),
    slug: "skyrescue-drone-detection",
    category: "AI / ML",
    year: 2026,
    featured: true,
    team: "Team AeroSigma (Team Lead)",
    role: "Team Lead, Computer Vision Engineer",
    duration: "Mar 2026 - Apr 2026",
    challenge:
      "After a disaster, rescue teams scan drone photos by hand for hours, often in the field with no internet. The hackathon track required a model under 50 MB that runs on a CPU laptop in under 3 seconds per image.",
    solution:
      "Fine-tuned YOLOv8n (from COCO weights) on aerial search-and-rescue datasets and exported it to ONNX for CPU-only inference. The pipeline reads GPS coordinates from EXIF metadata, annotates detected victims, and aggregates them into an evacuation priority heatmap.",
    impact:
      "Reached 84.7% mAP50 with a ~6 MB model at about 0.3 s per image on CPU, well inside the track constraints, so it can run on a field laptop with no cloud access.",
    keyFeatures: [
      "Victim detection in aerial drone imagery (YOLOv8n fine-tuned)",
      "ONNX export for fully offline CPU inference",
      "GPS tagging from photo EXIF metadata",
      "Evacuation priority zone heatmap",
      "Inference time validated across 50 iterations",
    ],
    architecture:
      "Training in Jupyter with Ultralytics YOLOv8, exported to ONNX Runtime. A lightweight Python app runs batch inference on a folder of drone photos and produces annotated images, a GPS table, and a heatmap.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/AeroSigma_Tahap2_FindIT2026",
  },
  {
    id: 113,
    title: "Smart Waste Management System",
    description:
      "AI waste reporting platform: citizens photograph garbage, a MobileNetV2 model classifies it, and admins follow up on a map-based dashboard.",
    tags: ["Laravel", "React", "Flutter", "TensorFlow", "FastAPI", "PostgreSQL", "Docker"],
    image: "/projects/smart-waste/cover.webp",
    gallery: g("smart-waste", ["web-1", "web-2", "web-3", "web-4", "app-1", "app-2", "app-3", "app-4"]),
    slug: "smart-waste-management",
    category: "AI / ML",
    year: 2026,
    featured: true,
    role: "Full Stack & ML Developer",
    duration: "Oct 2026 - Nov 2026",
    challenge:
      "Illegal garbage piles are reported informally and rarely followed up. The system had to accept reports from web and mobile, recognise the waste type from a photo, reject photos that are not garbage, and keep working even if the ML service is down.",
    solution:
      "Built a Laravel 13 + Sanctum API, a React/Vite admin dashboard, and a Flutter citizen app. Trained a 4-class MobileNetV2 classifier (organic, paper, plastic, other) on 9,812 images and served it as a separate FastAPI + TFLite service that the backend calls internally.",
    impact:
      "The model reaches 91.32% test accuracy and rejects 87.7% of non-garbage objects instead of forcing a wrong label. Reports are still saved when the ML service is unavailable, and the backend is covered by 34 feature tests.",
    keyFeatures: [
      "Photo report with automatic AI waste classification",
      "GPS location, reverse-geocoded address, and OpenStreetMap picker",
      "Status workflow (Pending → In Progress → Completed/Rejected) with audit log",
      "Admin dashboard: stats per status and category, 7/30-day trends, field AI accuracy",
      "Report distribution map and user management",
      "Flutter app for citizens with timeline of report status",
    ],
    architecture:
      "Web and mobile clients talk only to the Laravel API (PostgreSQL, photo storage on a Docker volume). The backend proxies images to an internal FastAPI + TFLite /predict service, so the model can be updated without redeploying the API. Everything runs with Docker Compose.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/smart-waste-management",
  },

  // ───────────────────────── AI / ML ─────────────────────────
  {
    id: 114,
    title: "Ocula Vision Benchmark",
    description:
      "Browser-based benchmark comparing four open-source vision models (YOLO-World, YOLOE, Grounding DINO, Grounded-SAM) for blind navigation.",
    tags: ["Python", "FastAPI", "YOLOE", "Grounding DINO", "Next.js"],
    image: "/projects/ocula/cover.webp",
    gallery: g("ocula", ["1"]),
    slug: "ocula-vision-benchmark",
    category: "AI / ML",
    year: 2026,
    role: "AI Engineer",
    duration: "May 2026",
    challenge:
      "Vinara needed an open-vocabulary detector to find objects by voice, but there was no clear answer on which open-source model gives the best speed and accuracy trade-off on real street footage.",
    solution:
      "Built a benchmark app where each model can be tested from the browser with images, video, or webcam, and compared side by side on the same input.",
    impact:
      "Gave the team evidence to choose YOLOE for the Find-an-Object feature in Vinara instead of guessing from papers.",
    keyFeatures: [
      "Side-by-side comparison of 4 open-vocabulary vision models",
      "Image, video, and live webcam input",
      "Per-model latency and detection results",
      "FastAPI inference backend with a web front end",
    ],
    architecture: "FastAPI Python backend hosting the four models, with a web UI deployed on Vercel.",
    liveUrl: "https://ocula-vision.vercel.app",
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/ocula-vision-benchmark",
  },
  {
    id: 5,
    title: "House Price Predictor",
    description:
      "Mobile ML app for house price prediction using TensorFlow Lite with user-contributed training data",
    tags: ["Flutter", "TensorFlow Lite", "Firebase ML"],
    image: "/homepredictor.webp",
    slug: "house-price-predictor",
    category: "AI / ML",
    year: 2025,
    role: "Mobile Full Stack Developer",
    duration: "May 2025",
    challenge:
      "Build a mobile app that can predict house prices accurately using machine learning, while allowing users to contribute training data to improve predictions over time.",
    solution:
      "Developed a Flutter app with TensorFlow Lite integration for on-device ML inference. Implemented Firebase ML for model training and updates. Enabled user-added training data via Firebase to continuously improve prediction accuracy.",
    impact:
      "Provided users with instant house price estimates with 85% accuracy. User-contributed data improved model performance by 15% over three months.",
    keyFeatures: [
      "TensorFlow Lite on-device ML inference",
      "House price prediction based on multiple features",
      "User data contribution system via Firebase",
      "Model training and updates through Firebase ML",
      "Historical prediction tracking",
      "Comparison with market prices",
    ],
    architecture:
      "Flutter mobile app with TensorFlow Lite for ML inference. Firebase ML for model training and deployment. Firebase Firestore for storing user-contributed data and predictions.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/house_price_predictor_app",
  },

  // ───────────────────────── Web ─────────────────────────
  {
    id: 6,
    title: "Nusajar UTBK Tryout Platform",
    description:
      "Online UTBK tryout platform migrated from Laravel to Golang & Next.js for better performance",
    tags: ["Golang", "Next.js", "TypeScript", "Tailwind"],
    image: "/nusajar.webp",
    slug: "nusajar-utbk-platform",
    category: "Web",
    year: 2025,
    role: "Full Stack Web Developer",
    duration: "Oct 2024 - Mar 2025",
    challenge:
      "Migrate an existing Laravel + Inertia.js platform to modern tech stack while maintaining all features and improving performance. The challenge was to ensure zero downtime during migration and improve the overall user experience.",
    solution:
      "Engineered a complete migration to Golang backend and Next.js frontend. Created a centralized interface for managing tryout sessions, question banks, and participant tracking. Refined frontend structure and optimized data flow to ensure seamless experience across devices.",
    impact:
      "Successfully improved platform performance by 40%, reduced server load, and enhanced maintainability. Platform now handles thousands of concurrent users efficiently with improved response times.",
    keyFeatures: [
      "Centralized tryout session management system",
      "Dynamic question bank with multiple question types",
      "Real-time participant tracking and scoring",
      "Optimized data flow for better performance",
      "Responsive design for seamless cross-device experience",
      "Admin dashboard for content and user management",
    ],
    architecture:
      "Golang RESTful API backend with Next.js frontend using TypeScript. Implemented efficient data caching and optimized database queries for handling large-scale tryout sessions.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 3,
    title: "Website Sekolah Mitra Harapan",
    description:
      "Complete school management system with attendance, scheduling, and online examination features",
    tags: ["Laravel", "Inertia.js", "React", "MySQL", "RBAC"],
    image: "/school-website.webp",
    slug: "school-mitra-harapan",
    category: "Web",
    year: 2025,
    role: "Full Stack Web Developer",
    duration: "Aug 2025 - Sep 2025",
    challenge:
      "Build a comprehensive school management system that could handle multiple user roles (admin, teachers, students, parents) with different access levels and features. Online examination system needed to be robust and secure.",
    solution:
      "Developed a full-featured school management website using Laravel backend with Inertia.js and React frontend. Designed scalable database schema and implemented secure role-based access control. Created an online exam feature with automated scoring and result tracking.",
    impact:
      "Streamlined school administration processes, reduced manual paperwork by 80%, and improved communication between teachers, students, and parents. Online exam system saved teachers hours of grading time.",
    keyFeatures: [
      "Multi-role access control (Admin, Teacher, Student, Parent)",
      "Real-time attendance tracking and reporting",
      "Class scheduling and timetable management",
      "Online examination system with automated scoring",
      "Grade management and report card generation",
      "Communication portal for announcements and messages",
    ],
    architecture:
      "Laravel MVC backend with Inertia.js for seamless React integration. MySQL database with optimized schema for handling school data. Role-based middleware for secure access control.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 121,
    title: "Glamora: Beauty & Face Analysis Website",
    description: "Modern beauty website featuring face analysis, skin progress tracking, and virtual try-on pages.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/glamora/cover.webp",
    gallery: g("glamora", ["1"]),
    slug: "glamora-beauty",
    category: "Web",
    year: 2024,
    role: "Frontend Developer",
    duration: "Sep 2024",
    challenge: "Design a beauty product landing that explains AI face analysis in a friendly, visual way.",
    solution: "Built a responsive Next.js site with an animated hero showing face shape, skin type, and recommended ingredients, plus pages for progress tracking and virtual try-on.",
    impact: "Deployed publicly on Vercel.",
    keyFeatures: ["Face analysis showcase", "Progress tracking page", "Virtual try-on page", "Responsive design"],
    architecture: "Next.js + TypeScript + Tailwind CSS, deployed on Vercel.",
    liveUrl: "https://glamora-beauty-nine.vercel.app",
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/glamora",
  },
  {
    id: 8,
    title: "HIMIT One Gate (SSO)",
    description:
      "Central single sign-on and member platform for HIMIT PENS: users, achievements, official document generation, and public API.",
    tags: ["Laravel", "MySQL", "JWT", "REST API", "Docker"],
    image: "/default.webp",
    slug: "himit-onegate-system",
    category: "Backend & DevOps",
    year: 2025,
    role: "Backend Developer",
    duration: "Jan 2025",
    challenge:
      "Each HIMIT app used to manage its own accounts. The association needed one identity source for every app, plus member data, achievements, and official documents in one place.",
    solution:
      "Built One Gate as the SSO hub: JWT login used by other HIMIT apps, user management (class, cohort, roles, access control, OpenID), achievement records, and PDF document generation from templates via Browsershot. Containerized it with Docker for local and production use.",
    impact:
      "Members log in once for all HIMIT apps, and achievements and documents are managed centrally.",
    keyFeatures: [
      "Centralized JWT authentication for all HIMIT apps",
      "User management with roles, cohorts, and access control",
      "Achievement tracking",
      "Official document and PDF generation from templates",
      "Partner and alumni data",
      "Token-protected public API for other apps",
    ],
    architecture:
      "Laravel 8 RESTful API with MySQL and JWT auth. Browsershot + Chromium for PDF generation. Docker setup shared with the Dynamic event app.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 122,
    title: "HIMIT Dynamic: Event & Attendance",
    description: "Event and attendance app for HIMIT PENS that logs in via One Gate, with QR attendance sessions, committees, FCM notifications, and Excel export.",
    tags: ["Laravel", "JWT", "Firebase FCM", "MySQL", "Vite"],
    image: "/projects/himit-dynamic/cover.webp",
    gallery: g("himit-dynamic", ["1", "2"]),
    slug: "himit-dynamic-attendance",
    category: "Web",
    year: 2025,
    role: "Backend Developer",
    duration: "Feb 2025",
    challenge: "Track attendance for many HIMIT events without paper lists, using the same accounts as One Gate.",
    solution: "Built a Laravel app that delegates login to One Gate, lets admins create events and open or close attendance sessions, assigns committees, and pushes notifications via Firebase Cloud Messaging.",
    impact: "Attendance for events like Pekan Komunitas and Dynamic is recorded per session and exported to Excel in one click.",
    keyFeatures: [
      "Login delegated to One Gate SSO",
      "Event management (create, edit, delete)",
      "Attendance sessions per event (open/close, QR code)",
      "Committee assignment per event",
      "Push notifications via FCM",
      "Attendance export to Excel",
    ],
    architecture: "Laravel 9 + MySQL, JWT auth delegated to One Gate, Vite front end, Maatwebsite Excel for exports.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },
  {
    id: 9,
    title: "HIMIT ITDS Website",
    description:
      "Association website with dynamic content management for agenda, articles, and community profiles",
    tags: ["Laravel", "MySQL", "REST API"],
    image: "/default.webp",
    slug: "himit-itds-website",
    category: "Web",
    year: 2025,
    role: "Backend Developer",
    duration: "Feb 2025",
    challenge:
      "Develop a flexible backend system that supports dynamic content management for various types of content including agenda, articles, galleries, and community profiles.",
    solution:
      "Developed comprehensive APIs for key features: agenda management, article publishing, gallery system, community section, and cabinet profiles. Structured models & controllers to support dynamic content and modular page rendering.",
    impact:
      "Streamlined content management for ITDS organization. Reduced content update time by 70% and improved website maintainability.",
    keyFeatures: [
      "Dynamic agenda and event management",
      "Article publishing system with categories",
      "Gallery management with image optimization",
      "Community profile pages",
      "Cabinet and member profiles",
      "RESTful API architecture",
      "Admin panel integration support",
    ],
    architecture:
      "Laravel MVC backend with RESTful API design. MySQL database with normalized schema. Modular controller structure for maintainability.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: null,
  },

  // ───────────────────────── Mobile ─────────────────────────
  {
    id: 123,
    title: "Routify: Daily Planner & Workout Tracker",
    description: "Flutter app combining daily schedules, tasks, and workout tracking, with per-day bootcamp schedules and recurring routines.",
    tags: ["Flutter", "Dart", "Local Notifications"],
    image: "/projects/routify/cover.webp",
    gallery: g("routify", ["home", "schedule", "task", "workout"]),
    slug: "routify-planner",
    category: "Mobile",
    year: 2026,
    role: "Mobile Developer",
    duration: "Jan 2026",
    challenge: "Most planners separate schedules, to-dos, and workouts into different apps, and none handle a bootcamp with different hours on each day.",
    solution: "Built one app with three modules and a Bootcamp mode where one schedule can have different times per weekday, plus optional active periods and auto-filled end times.",
    impact: "Personal daily driver, distributed as an APK.",
    keyFeatures: [
      "Daily schedule with recurring days",
      "Bootcamp mode: different hours per weekday",
      "Tasks with priority and due dates",
      "Workout plans, sessions, and weekly progress",
      "Reminders",
    ],
    architecture: "Flutter app with local storage and notifications.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: "https://s.id/Mzehk",
    repoUrl: "https://github.com/Asadell/routify_app",
  },
  {
    id: 4,
    title: "Vorka Multi-Organization App",
    description:
      "Organization management app with Firebase RBAC and real-time QR code attendance system",
    tags: ["Flutter", "Firebase", "RBAC", "QR Code"],
    image: "/vorka.webp",
    slug: "vorka-organization-app",
    category: "Mobile",
    year: 2024,
    role: "Mobile Full Stack Developer",
    duration: "Dec 2024",
    challenge:
      "Build a multi-organization management app with complex role-based access control where each organization can have different user roles and permissions. QR code attendance needed to be secure with time-sensitive codes.",
    solution:
      "Developed a Flutter app with Firebase-based Role-Based Access Control (RBAC) supporting multiple organizations. Implemented real-time QR code attendance system with unique, time-sensitive codes for enhanced security.",
    impact:
      "Enabled organizations to manage members efficiently with 90% reduction in manual attendance tracking. Security features prevented attendance fraud completely.",
    keyFeatures: [
      "Multi-organization support with isolated data",
      "Firebase RBAC for granular permission control",
      "Real-time QR code generation for attendance",
      "Time-sensitive QR codes for security",
      "Member management and role assignment",
      "Meeting and event scheduling",
      "Attendance history and reporting",
    ],
    architecture:
      "Flutter mobile app with Firebase Authentication and Firestore. Custom RBAC implementation using Firebase security rules. Cloud Functions for QR code generation and validation.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/vorka_app",
  },
  {
    id: 7,
    title: "Stayzio Hotel Booking App",
    description:
      "Location-based hotel booking platform with Google Maps integration and instant reservation",
    tags: ["Flutter", "Google Maps API", "Firebase"],
    image: "/stayzio.webp",
    gallery: g("stayzio", ["1", "2"]),
    slug: "hotel-booking-app",
    category: "Mobile",
    year: 2025,
    role: "Mobile Full Stack Developer",
    duration: "Apr 2025",
    challenge:
      "Create a user-friendly hotel booking app that shows nearby hotels based on user location and allows instant reservation with real-time availability checking.",
    solution:
      "Integrated Google Maps API to display nearby hotels based on current location. Implemented booking system with real-time room availability and instant reservation confirmation. Used Firebase for backend services and real-time data synchronization.",
    impact:
      "Simplified hotel search and booking process, reducing booking time by 60%. Users appreciated the location-based search and instant confirmation features.",
    keyFeatures: [
      "Google Maps integration for hotel location visualization",
      "Location-based hotel search and filtering",
      "Real-time room availability checking",
      "Instant booking and reservation system",
      "Hotel reviews and ratings",
      "Booking history and management",
    ],
    architecture:
      "Flutter mobile app with Google Maps SDK integration. Firebase backend for hotel data, bookings, and user management. Real-time database for availability synchronization.",
    liveUrl: null,
    playStoreUrl: null,
    apkUrl: null,
    repoUrl: "https://github.com/Asadell/stayzio_app",
  },

  // ───────────────────────── Backend & DevOps ─────────────────────────
];
