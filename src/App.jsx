import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  BookOpen,
  BriefcaseBusiness,
  Contact,
  FolderKanban,
  Home,
  LayoutDashboard,
  MessageSquare,
  PanelsTopLeft,
  Phone,
  Search,
  User,
  Code2,          
  LayoutTemplate, 
  Sparkles,       
  WalletCards,    
  Server,
  FileText,
  GraduationCap,
  Linkedin,
  Menu,
  Sparkles as StarSparkle,
  X,
} from "lucide-react"
import { motion, AnimatePresence, useInView, useScroll, useSpring, useTransform } from "framer-motion"
import {
  SiCss,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFlutter,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGmail,
  SiGoogle,
  SiHtml5,
  SiInstagram,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPhp,
  SiPython,
  SiReact,
  SiRaspberrypi,
  SiSanity,
  SiTailwindcss,
  SiTypescript,
  SiFacebook,
  SiFigma,
  SiLaravel,
  SiSupabase,
  SiVercel,
  SiVite,
  SiWordpress,
} from "react-icons/si"

import DitherVeil from "./components/DitherVeil"

import ComicPreloader from "./components/ComicPreloader"
import "./App.css"
import preloaderImage1 from "./assets/image1_porfolio.jpg"
import preloaderImage2 from "./assets/image2_porfolio.jpg"
import preloaderImage3 from "./assets/image3_porfolio.jpg"
import preloaderImage4 from "./assets/image4_porfolio.jpg"
import profilePic from "./assets/profilepicc.png"
import cvFile from "./assets/Jeffrey_Bonina_CV.pdf"
import { createPlaneScene, cardPose, SHEET_SCALE, SHEET_CY } from "./planeScene"

const projectMediaMap = import.meta.glob(
  "./assets/projectImages/**/*.{jpg,jpeg,png,webp,mp4}",
  { eager: true, import: "default" },
)

const projectMedia = Object.entries(projectMediaMap)
  .map(([path, src]) => ({
    path,
    src,
    isVideo: path.toLowerCase().endsWith(".mp4"),
  }))
  .sort((a, b) => a.path.localeCompare(b.path))

const getProjectMedia = (folder) =>
  projectMedia.filter(({ path }) =>
    path.toLowerCase().includes(`/projectimages/${folder.toLowerCase()}/`),
  )

const getProjectCover = (folder, filename) =>
  getProjectMedia(folder).find(({ path }) =>
    path.toLowerCase().endsWith(`/${filename.toLowerCase()}`),
  ) ?? null

const projectItems = [
  {
    id: "ark-industries",
    title: "Ark Industries",
    category: "ERP Management System",
    status: "Completed",
    description:
      "An ERP platform for managing employee schedules, time logs, attendance, and day-to-day operations.",
    media: getProjectMedia("Ark"),
    cover: getProjectCover("Ark", "ark1.png"),
    stack: ["Supabase", "React", "Express", "GoDaddy", "Node.js"],
  },
  {
    id: "bawat-pieza",
    title: "BawatPieza",
    category: "Kinetic Energy Platform",
    status: "Completed",
    description:
      "A showcase and e-commerce experience for energy-harvesting floor tiles, with product and mechanism views.",
    media: getProjectMedia("BawatPieza"),
    cover: getProjectCover("BawatPieza", "bawatpieza1.png"),
    stack: ["Next.js", "Supabase", "React Native", "Redis", "Python", "TypeScript", "Vercel", "Railway"],
  },
  {
    id: "nutriplan",
    title: "NutriPlan",
    category: "Nutrition & Meal Planning",
    status: "Completed",
    description:
      "A nutrition-focused website featuring meal inspiration, recipes, and helpful food and nutrition information.",
    media: getProjectMedia("Nutriplan"),
    cover: getProjectCover("Nutriplan", "nutriplan1.jpg"),
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "fallguard",
    title: "FallGuard",
    category: "AI-Powered Fall Detection",
    status: "Completed",
    description:
      "A home monitoring app that uses AI-powered fall detection to send emergency alerts, with camera monitoring and family sharing.",
    media: getProjectMedia("FallGuard"),
    cover: getProjectCover("FallGuard", "Fallguard_2.jpg"),
    stack: ["AI Fall Detection", "Emergency Alerts", "Camera Monitoring", "Family Sharing"],
  },
]

const servicesData = [
  {
    id: "frontend",
    label: "Frontend Web",
    icon: LayoutTemplate,
    title: "Frontend Development",
    description: "Turning ideas into scalable, user-friendly web apps with modern interfaces.",
    skills: ["Responsive Web Design", "Single Page Apps (SPA)", "Interactive UIs", "Landing Pages"],
    tools: [
      { icon: SiReact, color: "#61DAFB", name: "React" },
      { icon: SiNextdotjs, color: "#ffffff", name: "Next.js" },
      { icon: SiTypescript, color: "#3178C6", name: "TypeScript" },
      { icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind CSS" },
    ]
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    icon: Server,
    title: "Full-Stack & Backend",
    description: "End-to-end development, shipping real client projects including CMS and e-commerce platforms.",
    skills: ["E-Commerce Platforms", "Custom CMS", "RESTful APIs", "Database Management"],
    tools: [
      { icon: SiNodedotjs, color: "#339933", name: "Node.js" },
      { icon: SiFirebase, color: "#FFCA28", name: "Firebase" },
      { icon: SiMongodb, color: "#47A248", name: "MongoDB" },
    ]
  },
  {
    id: "ai",
    label: "AI Agents",
    icon: Sparkles,
    title: "AI & LLM Integration",
    description: "Building intelligent, context-aware web experiences that solve real problems.",
    skills: ["LLM Integration", "AI Agents", "Automated Workflows", "Prompt Engineering"],
    tools: [
      { icon: SiOpenai, color: "#412991", name: "OpenAI" },
      { icon: SiGoogle, color: "#4285F4", name: "Gemini API" },
      { icon: Code2, color: "#eab308", name: "API Integration" }
    ]
  }
]

const resumeProjects = [
  {
    id: "ark-industries",
    name: "Ark Industries",
    role: "Fullstack Developer",
    link: "https://arkindustriesinc.com/login",
    bullets: [
      "Developed a geofencing and geotagging attendance system with location-based time-in/time-out validation.",
      "Implemented an employee scheduling module for managing work shifts.",
      "Built an automated Daily Time Record (DTR) system that calculates attendance and working hours based on time-in/time-out logic.",
      "Maintained and enhanced full-stack web application features for performance and reliability.",
    ],
  },
  {
    id: "infini-stock",
    name: "Infini-Stock",
    role: "Fullstack Developer",
    link: "https://infini-stock.vercel.app/login",
    bullets: [
      "Developed a QR code-based asset tracking system that assigns unique identifiers to monitor and CPU inventory for efficient asset management.",
      "Designed and implemented the mobile application interface and core inventory management logic.",
      "Built role-based access control (RBAC) to manage permissions for adding, editing, and deleting inventory records.",
      "Enhanced inventory organization and tracking through secure, streamlined asset management workflows.",
    ],
  },
  {
    id: "fallguard",
    name: "FallGuard",
    role: "Fullstack Developer",
    link: null,
    bullets: [
      "Developed an IoT-based fall detection system integrating a Raspberry Pi, camera module, and mobile application for real-time elderly monitoring.",
      "Implemented a machine learning-powered detection system to identify potential falls and automatically notify caregivers or family members during emergencies.",
      "Built full-stack features for real-time alerts, device integration, and emergency response to improve elderly safety and reduce response time.",
    ],
  },
]

const resumeEducation = {
  school: "University of Caloocan City",
  degree: "Bachelor of Science in Information Technology",
  period: "June 2023 - Present",
  coursework: [
    "Database Management",
    "Software Engineering",
    "Artificial Intelligence",
    "Programming",
    "Data Structures and Algorithms",
    "Internet of Things",
    "Web Development",
  ],
}

const resumeSkillGroups = [
  {
    label: "Language",
    items: ["React", "TypeScript", "Laravel", "PHP", "Python", "Flutter", "Kotlin", "Java", "JavaScript", "HTML", "CSS"],
  },
  {
    label: "Developer Tools",
    items: ["VS Code", "Figma", "Lovable", "Gemini", "Supabase", "Firebase"],
  },
  {
    label: "Technologies & Frameworks",
    items: ["Windows", "GitHub", "WordPress", "Excel", "Docs"],
  },
]

// Everything below the hero (logo strip, services orbit, about menu, sidebar + tab pages, dock).
// Set to true to bring it all back; nothing was deleted.
const SHOW_REST_OF_PAGE = false

function buildMenuImage(title, subtitle, accent, highlight) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#020617" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.95" />
          <stop offset="60%" stop-color="${accent}" stop-opacity="0.18" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="900" rx="80" fill="url(#bg)" />
      <circle cx="450" cy="400" r="255" fill="url(#glow)" />
      <circle cx="650" cy="170" r="70" fill="${highlight}" fill-opacity="0.16" />
      <circle cx="250" cy="680" r="110" fill="${highlight}" fill-opacity="0.08" />
      <path d="M150 620C250 520 330 500 450 520C580 542 660 492 770 362" stroke="${highlight}" stroke-opacity="0.32" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 18" />
      <text x="70" y="220" fill="#f8fafc" font-size="82" font-family="Arial, Helvetica, sans-serif" font-weight="700">${title}</text>
      <text x="70" y="285" fill="#cbd5e1" font-size="34" font-family="Arial, Helvetica, sans-serif">${subtitle}</text>
      <text x="70" y="770" fill="#94a3b8" font-size="28" font-family="Arial, Helvetica, sans-serif">Jeffrey C. Bonina</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const serviceMenuItems = [
  {
    image: profilePic,
    link: "mailto:jeffreybonina05@gmail.com",
    title: "Introduction",
    description: "Jeffrey C. Bonina, 3rd-year BSIT student at the University of Caloocan City.",
  },
  {
    image: buildMenuImage("My Role", "Full-stack developer and technical researcher.", "#a78bfa", "#c4b5fd"),
    link: "https://www.linkedin.com/in/jeffbonina/",
    title: "My Role",
    description: "Full-stack developer and technical researcher.",
  },
  {
    image: buildMenuImage("Tech Stack", "React, Flutter, Node.js, PHP, Python, Firebase, and Supabase.", "#38bdf8", "#67e8f9"),
    link: "#services",
    title: "Tech Stack",
    description: "React, Flutter, Node.js, PHP, Python, Firebase, and Supabase.",
  },
  {
    image: buildMenuImage("Specialties", "Mobile, web, IoT, and serverless systems.", "#f59e0b", "#fbbf24"),
    link: "#services",
    title: "Specialties",
    description: "Mobile and web applications, IoT integration (Raspberry Pi, ESP32), and serverless backend architectures.",
  },
  {
    image: buildMenuImage("Focus Areas", "Security-first product thinking.", "#22d3ee", "#67e8f9"),
    link: "#services",
    title: "Focus Areas",
    description: "Developing safety and security systems, and implementing strong data privacy and cybersecurity measures.",
  },
]


// Fallback backgrounds for projects that have no image / video
const PROJECT_GRADIENTS = [
  "linear-gradient(135deg, #3b0764 0%, #0f172a 100%)",
  "linear-gradient(135deg, #7c2d12 0%, #1c1917 100%)",
  "linear-gradient(135deg, #064e3b 0%, #0f172a 100%)",
  "linear-gradient(135deg, #1e3a8a 0%, #020617 100%)",
  "linear-gradient(135deg, #831843 0%, #1e1b4b 100%)",
  "linear-gradient(135deg, #713f12 0%, #0c0a09 100%)",
]

// Gradient placeholders (as images) for projects without a still image, plus varied tile heights for the masonry
const PROJECT_COLORS = [
  ["#3b0764", "#0f172a"],
  ["#7c2d12", "#1c1917"],
  ["#064e3b", "#0f172a"],
  ["#1e3a8a", "#020617"],
  ["#831843", "#1e1b4b"],
  ["#713f12", "#0c0a09"],
]

const projectPlaceholder = (index) => {
  const [a, b] = PROJECT_COLORS[index % PROJECT_COLORS.length]
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='900' viewBox='0 0 600 900'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='600' height='900' fill='url(#g)'/></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function GallerySection({
  title = "PORTFOLIO",
  labelLeft = "JEFFREY",
  labelRight = "BONINA",
  side = "PORTFOLIO GALLERY",
  image,
}) {
  return (
    <section className="gallery-section">
      <h2 className="gallery-title">{title}</h2>

      <div className="gallery-labels">
        <span>{labelLeft}</span>
        <span>{labelRight}</span>
      </div>

      <div className="gallery-frame">
        <div className="gallery-panel gallery-panel--top">
          {image ? <img src={image} alt="" /> : null}
        </div>
        <div className="gallery-panel gallery-panel--bottom">
          <span className="gallery-panel__mark">&lt;/&gt;</span>
        </div>
        <span className="gallery-side">{side}</span>
      </div>
    </section>
  )
}

function AboutNameSection({ first = "JEFFREY", last = "BONINA", image }) {
  // replays every time the section scrolls into view
  const view = { once: false, amount: 0.45 }
  const ease = [0.16, 1, 0.3, 1]

  return (
    <motion.section className="aboutname" initial="hidden" whileInView="show" viewport={view}>
      <motion.h2
        className="aboutname__first"
        variants={{ hidden: { opacity: 0, y: 90 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 1.1, ease, delay: 0.1 }}
      >
        {first}
      </motion.h2>

      <div className="aboutname__reflection" aria-hidden="true">
        <motion.span
          className="aboutname__shadow"
          variants={{ hidden: { opacity: 0, x: -120 }, show: { opacity: 1, x: 0 } }}
          transition={{ duration: 1.3, ease, delay: 0.4 }}
        >
          {last}
        </motion.span>
      </div>

      {image ? (
        <motion.img
          src={image}
          alt={`${first} ${last}`}
          className="aboutname__photo"
          style={{ x: "-50%" }}
          variants={{ hidden: { opacity: 0, y: 140, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: 1.2, ease, delay: 0.25 }}
        />
      ) : null}
    </motion.section>
  )
}

// Time from the section becoming visible to the automatic horizontal slide.
// The name pop-in takes ~1.7s, so 3700ms leaves it fully shown for about 2 seconds.
// The scene is 700vh tall: the first 2/3 of the scroll runs the About -> Tech Stack -> Project Showcase intro
// (its timings are written for the old 500vh scene, so they are stretched by this factor),
// the last 1/3 slides the project wheel up over the white "Project Showcase" intro.
const SCENE_STRETCH = 1.5
// extra scroll (in screens) after the last project: the plane flies across horizontally and wipes in the Contact page.
// Keep in sync with .curtain-wrap height in App.css (700vh + 120vh).
const CONTACT_EXTRA = 1.2

const CONTACT_LINKS = [
  { label: "Gmail", value: "jeffreybonina05@gmail.com", href: "mailto:jeffreybonina05@gmail.com", icon: SiGmail },
  { label: "Phone", value: "+63 976 372 6478", href: "tel:+639763726478", icon: Phone },
  { label: "LinkedIn", value: "in/jeffbonina", href: "https://www.linkedin.com/in/jeffbonina/", icon: Linkedin },
  { label: "Facebook", value: "facebook.com", href: "https://facebook.com/your.profile", icon: SiFacebook },
]
const ABOUT_SLIDE_DELAY_MS = 800
// slide (1.1s) + About Me pop-in (~2s) after the slide starts
const ABOUT_CONTENT_DELAY_MS = 900 // About Me content waits for the slide to land (animating both at once was the lag)
const ABOUT_DONE_DELAY_MS = 2600
// The About text is split into two separate descriptions: top-right and bottom-left
const ABOUT_QUOTES = {
  topRight: {
    label: "WHO I AM",
    text: [
      "An IT student with a dream to chase,",
      "I turn bold ideas into a real-world place.",
      "With React and TypeScript by my side,",
      "I build for people with passion and pride.",
    ],
  },
  bottomLeft: {
    label: "WHAT I BUILD",
    text: [
      "From a spark in my mind to a screen that's alive,",
      "I build apps with purpose that help folks thrive.",
      "A CMS, a store, and AI agents too,",
      "ideas made real — that's what I do.",
    ],
  },
}
// built = every distinct project listed on the page; shipped = the ones that are live or marked completed
const ABOUT_STATS = (() => {
  const built = new Set([...projectItems.map((p) => p.id), ...resumeProjects.map((p) => p.id)])
  const shipped = new Set([
    ...projectItems.filter((p) => p.status === "Completed").map((p) => p.id),
    ...resumeProjects.filter((p) => p.link).map((p) => p.id),
  ])
  return [
    { value: shipped.size, label: "Shipped projects" },
    { value: built.size, label: "Projects built" },
  ]
})()
const ABOUT_MARQUEE = ["FRONTEND", "FULL-STACK", "AI AGENTS", "REACT", "TYPESCRIPT", "LLM", "UI / UX"]

// Poster-style About Me: centered glowing red circle, light serif + heavy red sans title, gliding text
const ABOUT_ME_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');

.abm{position:relative;flex:0 0 50%;width:100%;height:100%;min-width:0;overflow:hidden;color:#f6eeee;
  background:radial-gradient(110% 90% at 50% 44%,#2b0407 0%,#140103 50%,#070001 100%);
  font-family:'Montserrat',system-ui,sans-serif}
.abm::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:4;
  background:radial-gradient(90% 90% at 50% 50%,transparent 55%,rgba(0,0,0,.55) 100%)}

/* centered circle */
.abm__circleWrap{position:absolute;left:50%;top:44%;width:min(66vh,44vw);aspect-ratio:1;transform:translate(-50%,-50%);z-index:1}
.abm__circle{width:100%;height:100%;border-radius:50%;position:relative;
  background:radial-gradient(circle at 50% 64%,#ff6a45 0%,#ff2312 34%,#d90a00 66%,#8d0000 100%);
  box-shadow:0 0 140px 24px rgba(255,26,0,.32),inset 0 -40px 110px rgba(110,0,0,.55);
  animation:abm-float 9s ease-in-out infinite}
.abm__circle::after{content:"";position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(circle at 50% 70%,rgba(255,190,140,.38),transparent 46%);}
@keyframes abm-float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-1.6vh) scale(1.018)}}

/* centered title under the circle */
.abm__headline{position:absolute;left:50%;bottom:4vh;transform:translateX(-50%);z-index:3;margin:0;text-align:center;line-height:.95;white-space:nowrap}
.abm__serif{display:block;font-family:'Playfair Display',Georgia,serif;font-weight:400;
  font-size:clamp(1.5rem,3.6vw,3.8rem);letter-spacing:-.01em;color:#fff}
.abm__big{display:block;font-weight:900;font-size:clamp(2.6rem,7vw,7.6rem);letter-spacing:-.035em;color:#ff1f12;
  text-shadow:0 0 38px rgba(255,31,18,.45),0 6px 30px rgba(120,0,0,.6);margin-top:.02em}

/* name, top-left */
.abm__id{position:absolute;left:clamp(1.2rem,4vw,4.5rem);top:6vh;z-index:3}
.abm__eyebrow{display:flex;align-items:center;gap:.9rem;font-size:.68rem;font-weight:800;letter-spacing:.34em;color:#ff4a36;margin:0 0 .8rem}
.abm__eyebrow::before{content:"";width:2.6rem;height:2px;background:linear-gradient(90deg,#ff1f12,transparent)}
.abm__name{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-style:italic;
  font-size:clamp(1.3rem,2.4vw,2.4rem);margin:0;color:#fff;line-height:1.05}

/* the two separate descriptions */
.abm__quote{position:absolute;z-index:3;width:clamp(15rem,27vw,26rem)}
.abm__quote--tr{right:clamp(1.2rem,4vw,4.5rem);top:6vh}
.abm__quote--bl{left:clamp(1.2rem,4vw,4.5rem);bottom:9vh}
.abm__mark{display:block;font-family:'Playfair Display',Georgia,serif;font-size:clamp(3rem,5vw,5rem);line-height:.7;color:#ff1f12;
  text-shadow:0 0 24px rgba(255,31,18,.5);margin-bottom:.35rem;height:.5em}
.abm__label{margin:0 0 .7rem;font-size:.62rem;font-weight:800;letter-spacing:.3em;color:#ff4a36}
.abm__text{margin:0;font-size:clamp(.74rem,.45vw + .48rem,.98rem);line-height:1.7;color:rgba(246,238,238,.84);font-weight:500}
.abm__quote--tr{padding-left:1.1rem;border-left:2px solid rgba(255,70,50,.5)}
.abm__quote--bl{padding-left:1.1rem;border-left:2px solid rgba(255,70,50,.5)}
.abm__mask{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em}
.abm__word{display:inline-block;will-change:transform}
.abm__line{display:block}
.abm__circleWrap,.abm__marquee{will-change:transform}

/* shipped-work stats, bottom-right */
.abm__stats{position:absolute;z-index:3;right:clamp(1.2rem,4vw,4.5rem);bottom:9vh;display:flex;gap:clamp(1.2rem,2.4vw,2.6rem);
  padding-right:1.1rem;border-right:2px solid rgba(255,70,50,.5);text-align:right}
.abm__stat{display:flex;flex-direction:column;align-items:flex-end}
.abm__statNum{font-weight:900;font-size:clamp(2.2rem,4.4vw,4.6rem);line-height:.95;letter-spacing:-.03em;color:#ff1f12}
.abm__statLabel{margin-top:.5rem;font-size:.62rem;font-weight:800;letter-spacing:.3em;color:#ff4a36;text-transform:uppercase}

/* endlessly gliding ticker */
.abm__marquee{position:absolute;left:0;right:0;top:44%;z-index:0;overflow:hidden;white-space:nowrap;pointer-events:none;transform:translateY(-50%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.abm__marqueeTrack{display:inline-flex;animation:abm-marquee 36s linear infinite}
.abm__marqueeTrack span{font-weight:900;font-size:clamp(3rem,9vw,9rem);letter-spacing:.04em;padding-right:2.4rem;
  color:transparent;-webkit-text-stroke:1px rgba(255,70,50,.16)}
@keyframes abm-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}

@media (max-width:900px){
  .abm{display:flex;flex-direction:column;align-items:stretch;padding:3vh 1.3rem 2vh;gap:1.1rem;overflow-y:auto}
  .abm__circleWrap,.abm__headline,.abm__id,.abm__quote{position:relative;left:auto;right:auto;top:auto;bottom:auto;transform:none}
  .abm__circleWrap{width:min(34vh,62vw);margin:0 auto;flex:0 0 auto}
  .abm__headline{order:2;white-space:normal}
  .abm__id{order:3}
  .abm__quote{width:auto;order:4}
  .abm__quote--bl{order:5}
  .abm__stats{position:relative;right:auto;bottom:auto;order:6;align-self:flex-start;padding-right:0;border-right:0;text-align:left}
  .abm__stat{align-items:flex-start}
  .abm__marquee{display:none}
}
@media (prefers-reduced-motion:reduce){.abm__circle,.abm__marqueeTrack{animation:none}}
`

// text that rises word by word out of a mask
function GlideWords({ text, active, start = 0 }) {
  const ease = [0.16, 1, 0.3, 1]
  const lines = Array.isArray(text) ? text : [text]
  let n = 0
  return (
    <p className="abm__text">
      {lines.map((line, li) => (
        <span key={li} className="abm__line">
          {line.split(" ").map((word, i) => {
            const idx = n++
            return (
              <Fragment key={`${word}-${i}`}>
                <span className="abm__mask">
                  <motion.span
                    className="abm__word"
                    initial={{ y: "120%", opacity: 0 }}
                    animate={active ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
                    transition={{ duration: 0.8, ease, delay: active ? start + idx * 0.05 : 0 }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </Fragment>
            )
          })}
        </span>
      ))}
    </p>
  )
}

function AboutMeSection({ active }) {
  const ease = [0.16, 1, 0.3, 1]
  // everything glides in with a soft blur-to-sharp, and replays whenever the page is shown again
  const glide = (from, delay, duration = 1.25) => ({
    initial: { opacity: 0, ...from },
    animate: active ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, ...from },
    transition: { duration, ease, delay: active ? delay : 0 },
  })

  return (
    <section className={`abm${active ? "" : " abm--idle"}`}>
      <style>{ABOUT_ME_STYLES}</style>

      {/* ticker behind the circle */}
      <motion.div className="abm__marquee" aria-hidden="true" {...glide({ y: 0 }, 1.2, 1.4)}>
        <div className="abm__marqueeTrack">
          {[...ABOUT_MARQUEE, ...ABOUT_MARQUEE, ...ABOUT_MARQUEE, ...ABOUT_MARQUEE].map((item, i) => (
            <span key={`${item}-${i}`}>{item} ✦</span>
          ))}
        </div>
      </motion.div>

      {/* the circle, centered on the page */}
      <div className="abm__circleWrap" aria-hidden="true">
        <motion.div style={{ width: "100%", height: "100%" }} {...glide({ scale: 0.55 }, 0.05, 1.8)}>
          <div className="abm__circle" />
        </motion.div>
      </div>

      {/* top-left: who */}
      <div className="abm__id">
        <motion.p className="abm__eyebrow" {...glide({ x: -60 }, 0.7, 1)}>
          PORTFOLIO · 2026
        </motion.p>
        <motion.h3 className="abm__name" {...glide({ y: 30 }, 0.8)}>
          Jeffrey C. Bonina
        </motion.h3>
      </div>

      {/* top-right description */}
      <div className="abm__quote abm__quote--tr">
        <motion.div {...glide({ x: 80 }, 0.9)}>
          <span className="abm__mark" aria-hidden="true">“</span>
          <p className="abm__label">{ABOUT_QUOTES.topRight.label}</p>
        </motion.div>
        <GlideWords text={ABOUT_QUOTES.topRight.text} active={active} start={1.1} />
      </div>

      {/* bottom-left description */}
      <div className="abm__quote abm__quote--bl">
        <motion.div {...glide({ x: -80 }, 1.3)}>
          <span className="abm__mark" aria-hidden="true">“</span>
          <p className="abm__label">{ABOUT_QUOTES.bottomLeft.label}</p>
        </motion.div>
        <GlideWords text={ABOUT_QUOTES.bottomLeft.text} active={active} start={1.6} />
      </div>

      {/* bottom-right: shipped work */}
      <motion.div className="abm__stats" {...glide({ x: 80 }, 1.5)}>
        {ABOUT_STATS.map(({ value, label }) => (
          <div className="abm__stat" key={label}>
            <span className="abm__statNum">{String(value).padStart(2, "0")}</span>
            <span className="abm__statLabel">{label}</span>
          </div>
        ))}
      </motion.div>

      {/* centered title */}
      <h2 className="abm__headline">
        <motion.span className="abm__serif" {...glide({ x: -140 }, 0.35)}>
          Get to know
        </motion.span>
        <motion.span className="abm__big" {...glide({ x: 160 }, 0.5)}>
          ABOUT ME
        </motion.span>
      </h2>
    </section>
  )
}

// ---------- SVG symbols used by My Role and My Services ----------
const svgProps = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
}

// screen with code brackets sitting on two server racks
function FullStackIcon() {
  return (
    <svg {...svgProps}>
      <rect x="6" y="6" width="52" height="30" rx="5" />
      <path d="M25 15l-8 9 8 9M39 15l8 9-8 9" />
      <path d="M35 14l-6 20" />
      <rect x="6" y="41" width="52" height="8" rx="2.5" />
      <rect x="6" y="52" width="52" height="8" rx="2.5" />
      <circle cx="14" cy="45" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="14" cy="56" r="1.7" fill="currentColor" stroke="none" />
      <path d="M44 45h8M44 56h8" />
    </svg>
  )
}

// processor chip with a spark of intelligence in the middle
function AiSpecialistIcon() {
  return (
    <svg {...svgProps}>
      <rect x="16" y="16" width="32" height="32" rx="7" />
      <path d="M24 8v8M32 8v8M40 8v8M24 48v8M32 48v8M40 48v8M8 24h8M8 32h8M8 40h8M48 24h8M48 32h8M48 40h8" />
      <path d="M32 23l3 6.2 6.2 2.8-6.2 2.8L32 41l-3-6.2L22.8 32l6.2-2.8z" fill="currentColor" />
    </svg>
  )
}

// isometric layers = a complete stack
function LayersIcon() {
  return (
    <svg {...svgProps}>
      <path d="M32 7L7 20l25 13 25-13z" />
      <path d="M7 32l25 13 25-13" />
      <path d="M7 44l25 13 25-13" />
    </svg>
  )
}

// friendly agent / robot head
function AgentIcon() {
  return (
    <svg {...svgProps}>
      <rect x="12" y="21" width="40" height="30" rx="10" />
      <path d="M32 21v-8" />
      <circle cx="32" cy="9" r="3.4" />
      <circle cx="23.5" cy="35" r="4" fill="currentColor" stroke="none" />
      <circle cx="40.5" cy="35" r="4" fill="currentColor" stroke="none" />
      <path d="M25 44.5h14" />
      <path d="M6 31v10M58 31v10" />
    </svg>
  )
}

// ---------- 3D (isometric) SVG symbols for My Role ----------
// Full-stack: a PC with code on its screen
function FullStack3D() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="fs3-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe28a" /><stop offset="1" stopColor="#f7b500" /></linearGradient>
        <linearGradient id="fs3-left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7b500" /><stop offset="1" stopColor="#c77700" /></linearGradient>
        <linearGradient id="fs3-right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b25a00" /><stop offset="1" stopColor="#6e3000" /></linearGradient>
        <linearGradient id="fs3-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a1a08" /><stop offset="1" stopColor="#120a03" /></linearGradient>
        <linearGradient id="fs3-glyph" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ffd35a" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="190" rx="62" ry="7" fill="rgba(0,0,0,.4)" />

      {/* stand */}
      <path d="M70 176L100 190V196L70 182Z" fill="url(#fs3-left)" />
      <path d="M100 190L130 176V182L100 196Z" fill="url(#fs3-right)" />
      <path d="M100 165L130 176L100 188L70 176Z" fill="url(#fs3-top)" stroke="rgba(255,255,255,.5)" strokeWidth="1" strokeLinejoin="round" />
      <rect x="92" y="138" width="16" height="32" fill="url(#fs3-left)" />

      {/* monitor body with depth */}
      <path d="M28 36L40 28H182L172 36Z" fill="url(#fs3-top)" />
      <path d="M172 36L182 28V132L172 140Z" fill="url(#fs3-right)" />
      <rect x="28" y="36" width="144" height="104" rx="9" fill="url(#fs3-left)" stroke="rgba(255,255,255,.5)" strokeWidth="1" />
      <rect x="36" y="44" width="128" height="80" rx="5" fill="url(#fs3-screen)" />
      <circle cx="100" cy="132" r="2.4" fill="#fff6d6" />

      {/* code on the screen */}
      <path d="M48 56h22" stroke="#ffd35a" strokeWidth="3" strokeLinecap="round" />
      <path d="M76 56h30" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <path d="M58 70h34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M98 70h14" stroke="#ffd35a" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 84h16" stroke="#ff9f43" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 84h30" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M48 98h12" stroke="#ffd35a" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 98h28" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <rect x="48" y="108" width="5" height="9" rx="1" fill="#fff" />
      <path d="M134 72l-10 13 10 13M156 72l10 13-10 13M149 68l-8 34" fill="none" stroke="url(#fs3-glyph)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// AI specialist: an isometric processor chip with a spark in its core, orbit ring and floating star
function Ai3D() {
  const pinsL = [0.15, 0.35, 0.55, 0.75].map((t) => [40 + 60 * t, 122 + 30 * t])
  const pinsR = [0.25, 0.45, 0.65, 0.85].map((t) => [100 + 60 * t, 152 - 30 * t])
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="ai3-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffa597" /><stop offset="1" stopColor="#ff5a46" /></linearGradient>
        <linearGradient id="ai3-left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5a46" /><stop offset="1" stopColor="#c42b1c" /></linearGradient>
        <linearGradient id="ai3-right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a81f12" /><stop offset="1" stopColor="#5e0d07" /></linearGradient>
        <linearGradient id="ai3-core" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a0b07" /><stop offset="1" stopColor="#7a1a10" /></linearGradient>
        <radialGradient id="ai3-spark"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ffd35a" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="176" rx="68" ry="9" fill="rgba(0,0,0,.45)" />
      <ellipse className="role3d__ring" cx="100" cy="104" rx="86" ry="34" fill="none" stroke="rgba(255,150,130,.55)" strokeWidth="1.6" strokeDasharray="5 7" />
      {pinsL.map(([x, y], i) => <path key={`l${i}`} d={`M${x} ${y}V${y + 11}`} stroke="#f7b500" strokeWidth="4.5" strokeLinecap="round" />)}
      {pinsR.map(([x, y], i) => <path key={`r${i}`} d={`M${x} ${y}V${y + 11}`} stroke="#c98a00" strokeWidth="4.5" strokeLinecap="round" />)}
      <path d="M40 100L100 130V152L40 122Z" fill="url(#ai3-left)" />
      <path d="M100 130L160 100V122L100 152Z" fill="url(#ai3-right)" />
      <path d="M100 70L160 100L100 130L40 100Z" fill="url(#ai3-top)" stroke="rgba(255,255,255,.6)" strokeWidth="1" strokeLinejoin="round" />
      <path d="M100 82L136 100L100 118L64 100Z" fill="url(#ai3-core)" stroke="#f7b500" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M100 86L104.5 96L115 100L104.5 104L100 114L95.5 104L85 100L95.5 96Z" fill="url(#ai3-spark)" />
      <path d="M16 104A86 34 0 0 0 184 104" fill="none" stroke="rgba(255,170,150,.75)" strokeWidth="1.8" strokeDasharray="5 7" />
      <g className="role3d__float">
        <path d="M100 18L104 30L116 34L104 38L100 50L96 38L84 34L96 30Z" fill="url(#ai3-spark)" />
        <circle cx="132" cy="26" r="2.6" fill="#ffd35a" /><circle cx="70" cy="44" r="2" fill="#ffb3a6" />
      </g>
    </svg>
  )
}

const MY_SERVICES = [
  {
    id: "fullstack",
    Icon: LayersIcon,
    label: "SERVICE 01",
    title: "Web & Mobile Development",
    text: "Web development and mobile development with innovative, creative design — responsive interfaces, secure APIs and polished apps, built and deployed end to end.",
    tags: ["Web Development", "Mobile Development", "Creative Design", "REST APIs"],
  },
  {
    id: "ai",
    Icon: AgentIcon,
    label: "SERVICE 02",
    title: "AI Agents & Automation",
    text: "Custom AI agents and LLM integrations that automate repetitive work and make your product context-aware and genuinely useful.",
    tags: ["LLM Integration", "AI Agents", "Workflows", "Prompt Engineering"],
  },
]

// ---------- GitHub activity (replaces My Services): live 3D contribution graph, drawn from the GitHub contribution data ----------
const GITHUB_USER = "jeepwashington22"
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}?tab=overview&from=2026-11-01&to=2026-11-30`

const GH_PITCH = 20 // distance between neighbouring cells
const GH_SIZE = 18 // cube footprint
const GH_DY = 11.547 // iso step (20 * tan 30deg)
const GH_HALF = 10.39 // GH_SIZE * tan 30deg
const GH_MIN_H = 2.6
const GH_MAX_H = 58

// "season" gradient along the year: green -> yellow -> orange -> red -> purple -> blue -> teal
const GH_HUES = [145, 80, 28, -15, -75, -125, -195]
const GH_TOP_L = [13, 26, 37, 48, 60]
const GH_SAT = [38, 52, 58, 64, 70]
const ghHue = (f) => {
  const t = Math.min(0.9999, Math.max(0, f)) * (GH_HUES.length - 1)
  const i = Math.floor(t)
  return (((GH_HUES[i] + (GH_HUES[i + 1] - GH_HUES[i]) * (t - i)) % 360) + 360) % 360
}
const ghColors = (weekFrac, level) => {
  const h = ghHue(weekFrac)
  const s = GH_SAT[level]
  const l = GH_TOP_L[level]
  return {
    top: `hsl(${h} ${s}% ${l}%)`,
    left: `hsl(${h} ${s}% ${l * 0.78}%)`,
    right: `hsl(${h} ${s}% ${l * 0.6}%)`,
  }
}

const GITHUB_QUOTE = {
  label: "MY COMMITMENT",
  text: [
    "One commit at a time, I show up and I stay,",
    "small steps, steady hands, I build my way.",
    "Every square on this graph is a promise I keep,",
    "consistency is the craft, and the code runs deep.",
  ],
}

const GITHUB_STYLES = `
.ghx{position:relative;width:100%;height:100%;overflow:hidden;display:flex;flex-direction:column;gap:clamp(.7rem,2vh,1.3rem);
  padding:clamp(1rem,4.5vh,2.6rem) clamp(1.1rem,5vw,5rem);color:#f6eeee;
  background:radial-gradient(110% 90% at 50% 44%,#2b0407 0%,#140103 50%,#070001 100%);font-family:'Montserrat',system-ui,sans-serif}
.ghx::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:4;
  background:radial-gradient(90% 90% at 50% 50%,transparent 55%,rgba(0,0,0,.55) 100%)}
.ghx>*{position:relative;z-index:1}
.ghx__head{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;flex-wrap:wrap;flex:none}
.ghx__eyebrow{margin:0 0 .4rem;font-size:.68rem;font-weight:800;letter-spacing:.3em;color:#ff4a36}
.ghx__title{margin:0;font-size:clamp(1.3rem,2.8vw,2.6rem);font-weight:800;letter-spacing:-.02em;line-height:1.1;color:#fff}
.ghx__link{display:inline-flex;align-items:center;gap:.5rem;padding:.5rem .95rem;border-radius:999px;border:1px solid rgba(255,70,50,.45);background:rgba(0,0,0,.35);
  color:#f6eeee;font-size:.78rem;font-weight:600;text-decoration:none;transition:border-color .2s,background .2s;position:relative;z-index:5}
.ghx__link:hover{border-color:#ff4a36;background:rgba(255,31,18,.18)}
.ghx__stage{position:relative;flex:1;min-height:240px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.ghx__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:crosshair}
.ghx__tip{position:absolute;z-index:6;pointer-events:none;transform:translate(-50%,-130%);padding:.3rem .6rem;border-radius:8px;background:rgba(10,2,4,.92);border:1px solid rgba(255,70,50,.4);color:#fff;font-size:.7rem;font-weight:600;white-space:nowrap}
.ghx__range{position:absolute;top:.2rem;right:0;font-size:.7rem;color:rgba(246,238,238,.5);letter-spacing:.02em}
.ghx__count{position:absolute;left:0;right:0;bottom:.2rem;display:flex;justify-content:center;align-items:baseline;gap:.55rem;pointer-events:none}
.ghx__count b{font-size:clamp(1.4rem,2.4vw,2.2rem);font-weight:900;color:#ff1f12}
.ghx__count span{font-size:clamp(.85rem,1.3vw,1.2rem);color:#fff}
.ghx__note{margin:0;font-size:.85rem;color:rgba(246,238,238,.65);padding:0 1rem;text-align:center}
.ghx__quote{position:absolute;z-index:3;left:clamp(1.2rem,4vw,4.5rem);bottom:9vh;width:clamp(15rem,27vw,26rem);padding-left:1.1rem;border-left:2px solid rgba(255,70,50,.5)}
.ghx__mark{display:block;font-family:'Playfair Display',Georgia,serif;font-size:clamp(3rem,5vw,5rem);line-height:.7;color:#ff1f12;
  text-shadow:0 0 24px rgba(255,31,18,.5);margin-bottom:.35rem;height:.5em}
.ghx__qlabel{margin:0 0 .7rem;font-size:.62rem;font-weight:800;letter-spacing:.3em;color:#ff4a36}
.ghx__qtext{margin:0;font-size:clamp(.74rem,.45vw + .48rem,.98rem);line-height:1.7;color:rgba(246,238,238,.84);font-weight:500}
.ghx__qtext span{display:block}
@media (max-width:800px){
  .ghx{gap:.7rem}
  .ghx__stage{min-height:200px}
  .ghx__quote{position:relative;left:auto;bottom:auto;width:auto;max-width:34rem;padding-left:.8rem;flex:none}
  .ghx__mark{display:none}
  .ghx__qlabel{margin-bottom:.35rem}
  .ghx__qtext{font-size:.72rem;line-height:1.5}
  .ghx__range{font-size:.62rem}
}
@media (max-width:420px){
  .ghx__title{font-size:1.25rem}
  .ghx__link{padding:.4rem .75rem;font-size:.7rem}
  .ghx__count b{font-size:1.25rem}
  .ghx__count span{font-size:.8rem}
}
@media (max-height:560px){
  .ghx{padding-top:.8rem;padding-bottom:.6rem;gap:.5rem}
  .ghx__quote,.ghx__eyebrow{display:none}
  .ghx__stage{min-height:0}
}

`

function GithubActivitySection({ active }) {
  const ease = [0.16, 1, 0.3, 1]
  const [calendar, setCalendar] = useState(null) // { total, days: [{ date, count, level }] }
  const [failed, setFailed] = useState(false)
  const [rows, setRows] = useState(1) // 1 = one long band; 2 or 3 = the year split into stacked bands for tall / narrow screens
  const requested = useRef(false)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const gfx = useRef(null)
  const [tip, setTip] = useState(null)

  // pick the layout from the shape of the available space (any screen size or orientation)
  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof ResizeObserver === "undefined") return undefined
    const pick = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      const aspect = width / height
      setRows(aspect > 1.25 ? 1 : aspect > 0.62 ? 2 : 3)
    }
    pick()
    const ro = new ResizeObserver(pick)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // fetch once, the first time the section is shown
  useEffect(() => {
    if (!active || requested.current) return undefined
    requested.current = true
    const ctrl = new AbortController()
    // public proxy of the GitHub contribution graph (GitHub's own API needs a token for this)
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("calendar"))))
      .then((data) => {
        const days = (data.contributions ?? []).slice().sort((a, b) => a.date.localeCompare(b.date))
        if (!days.length) throw new Error("empty")
        const total = data.total?.lastYear ?? Object.values(data.total ?? {}).reduce((a, b) => a + b, 0)
        setCalendar({ total, days })
      })
      .catch((err) => { if (err.name !== "AbortError") setFailed(true) })
    return () => ctrl.abort()
  }, [active])

  // project every day into isometric cubes (back to front so nearer cubes cover farther ones)
  const scene = useMemo(() => {
    if (!calendar) return null
    const days = calendar.days
    const lead = new Date(`${days[0].date}T00:00:00`).getDay() // first column starts on Sunday
    const weekCount = Math.ceil((lead + days.length) / 7)
    const max = Math.max(1, ...days.map((d) => d.count))
    const split = Math.ceil(weekCount / rows) // weeks per band
    const rowH = (split + 7) * GH_DY + 2 * GH_HALF + 8 // vertical distance between stacked bands
    const cubes = days.map((d, i) => {
      const w = Math.floor((lead + i) / 7)
      const dy = (lead + i) % 7
      const row = Math.floor(w / split)
      const wl = w - row * split
      const h = d.count === 0 ? GH_MIN_H : GH_MIN_H + Math.pow(d.count / max, 0.75) * GH_MAX_H
      return { ...d, w, wl, row, dy, h, x: (wl - dy) * GH_PITCH, y: (wl + dy) * GH_DY + row * rowH, colors: ghColors(w / Math.max(1, weekCount - 1), d.level) }
    })
    cubes.sort((a, b) => a.row - b.row || a.wl + a.dy - (b.wl + b.dy) || a.wl - b.wl)
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
    for (const c of cubes) {
      minX = Math.min(minX, c.x - GH_SIZE)
      maxX = Math.max(maxX, c.x + GH_SIZE)
      minY = Math.min(minY, c.y - c.h)
      maxY = Math.max(maxY, c.y + 2 * GH_HALF)
    }
    const pad = 24
    return {
      cubes,
      vb: { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 + 30 },
      weekCount,
      range: `${days[0].date} / ${days[days.length - 1].date}`,
    }
  }, [calendar, rows])

  // draw the 3D graph on one canvas (GPU composited): bars grow in, then a light sweeps across; it pauses when off-screen
  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!active || !scene || !canvas || !stage) return undefined
    const ctx = canvas.getContext("2d")
    const base = document.createElement("canvas")
    const bctx = base.getContext("2d")
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const { cubes, vb, weekCount } = scene
    const byWeek = new Map()
    cubes.forEach((c) => {
      if (!byWeek.has(c.w)) byWeek.set(c.w, [])
      byWeek.get(c.w).push(c)
    })
    let dpr = 1, cw = 1, ch = 1, k = 1, tx = 0, ty = 0
    let raf = 0, startAt = 0, shineAt = 0, last = 0
    let phase = "grow" // grow -> shine
    let baked = false, dirty = true, visible = true
    const GROW = 800, STAGGER = 16, CYCLE = 7000, SWEEP = 4500, WIDTH = 3

    const faces = (c, h) => {
      const { x, y } = c
      const y0 = y - h
      return {
        left: [x - GH_SIZE, y0 + GH_HALF, x, y0 + 2 * GH_HALF, x, y + 2 * GH_HALF, x - GH_SIZE, y + GH_HALF],
        right: [x, y0 + 2 * GH_HALF, x + GH_SIZE, y0 + GH_HALF, x + GH_SIZE, y + GH_HALF, x, y + 2 * GH_HALF],
        top: [x, y0, x + GH_SIZE, y0 + GH_HALF, x, y0 + 2 * GH_HALF, x - GH_SIZE, y0 + GH_HALF],
      }
    }
    const fill = (g, pts, style) => {
      g.beginPath()
      g.moveTo(pts[0], pts[1])
      for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1])
      g.closePath()
      g.fillStyle = style
      g.fill()
    }
    const drawCube = (g, c, h) => {
      const f = faces(c, h)
      fill(g, f.left, c.colors.left)
      fill(g, f.right, c.colors.right)
      fill(g, f.top, c.colors.top)
    }
    const washCube = (g, c, a) => {
      const f = faces(c, c.h)
      fill(g, f.left, `rgba(255,255,255,${(0.34 * a).toFixed(3)})`)
      fill(g, f.right, `rgba(255,255,255,${(0.2 * a).toFixed(3)})`)
      fill(g, f.top, `rgba(255,255,255,${(0.62 * a).toFixed(3)})`)
    }
    const applyT = (g) => g.setTransform(dpr * k, 0, 0, dpr * k, dpr * tx, dpr * ty)
    const clear = (g) => {
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.clearRect(0, 0, canvas.width, canvas.height)
    }

    const fit = () => {
      const r = stage.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cw = Math.max(1, Math.round(r.width))
      ch = Math.max(1, Math.round(r.height))
      canvas.width = base.width = Math.round(cw * dpr)
      canvas.height = base.height = Math.round(ch * dpr)
      k = Math.min(cw / vb.w, ch / vb.h)
      tx = (cw - vb.w * k) / 2 - vb.x * k
      ty = (ch - vb.h * k) / 2 - vb.y * k
      baked = false
      dirty = true
    }
    const bake = () => {
      clear(bctx)
      applyT(bctx)
      cubes.forEach((c) => drawCube(bctx, c, c.h))
      baked = true
    }
    const drawStatic = () => {
      if (!baked) bake()
      clear(ctx)
      ctx.drawImage(base, 0, 0)
    }
    const drawGrow = (now) => {
      clear(ctx)
      applyT(ctx)
      let done = true
      for (const c of cubes) {
        const p = (now - startAt - c.w * STAGGER) / GROW
        if (p <= 0) { done = false; continue }
        const q = Math.min(1, p)
        if (q < 1) done = false
        ctx.globalAlpha = Math.min(1, q * 1.6)
        drawCube(ctx, c, c.h * (1 - Math.pow(1 - q, 4)))
      }
      ctx.globalAlpha = 1
      return done
    }
    const drawShine = (now) => {
      const ph = (now - shineAt) % CYCLE
      if (ph >= SWEEP) {
        if (dirty) { drawStatic(); dirty = false }
        return
      }
      drawStatic()
      applyT(ctx)
      const wc = -WIDTH + (ph / SWEEP) * (weekCount + WIDTH * 2)
      for (let w = Math.ceil(wc - WIDTH); w <= Math.floor(wc + WIDTH); w++) {
        const list = byWeek.get(w)
        if (!list) continue
        const a = Math.pow(1 - Math.abs(w - wc) / WIDTH, 1.5)
        if (a > 0.02) list.forEach((c) => washCube(ctx, c, a))
      }
      dirty = true
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (phase === "grow") {
        if (drawGrow(now)) {
          phase = "shine"
          shineAt = now + 600
          dirty = true
        }
        return
      }
      if (now - last < 33) return // shine runs at ~30fps, plenty for a soft light and easier on phone batteries
      last = now
      drawShine(now)
    }
    const run = () => {
      if (raf || !visible || document.hidden || reduce) return
      if (!startAt) startAt = performance.now() + 150
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    fit()
    if (reduce) drawStatic()
    else run()
    const ro = new ResizeObserver(() => {
      fit()
      if (reduce || phase === "shine") drawStatic()
    })
    ro.observe(stage)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) run()
      else stop()
    })
    io.observe(stage)
    const onVis = () => (document.hidden ? stop() : run())
    document.addEventListener("visibilitychange", onVis)

    // hover / tap: find the cube under the pointer
    const inPoly = (pts, x, y) => {
      let inside = false
      for (let i = 0, j = pts.length - 2; i < pts.length; j = i, i += 2) {
        const xi = pts[i], yi = pts[i + 1], xj = pts[j], yj = pts[j + 1]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
      }
      return inside
    }
    gfx.current = {
      hit: (clientX, clientY) => {
        const r = canvas.getBoundingClientRect()
        const px = clientX - r.left
        const py = clientY - r.top
        const x = (px - tx) / k
        const y = (py - ty) / k
        for (let i = cubes.length - 1; i >= 0; i--) {
          const f = faces(cubes[i], cubes[i].h)
          if (inPoly(f.top, x, y) || inPoly(f.left, x, y) || inPoly(f.right, x, y)) return { cube: cubes[i], px, py }
        }
        return null
      },
    }
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      gfx.current = null
    }
  }, [active, scene])

  const onPointer = (e) => {
    const h = gfx.current?.hit(e.clientX, e.clientY)
    if (!h) return setTip((t) => (t ? null : t))
    const text = `${h.cube.count} contribution${h.cube.count === 1 ? "" : "s"} on ${h.cube.date}`
    setTip((t) => (t && t.text === text ? t : { text, left: h.px, top: h.py }))
  }

  const reveal = (delay, from) => ({
    initial: { opacity: 0, ...from },
    animate: active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...from },
    transition: { duration: 0.9, ease, delay: active ? delay : 0 },
  })

  return (
    <section className={`ghx${active && scene ? " ghx--on" : ""}`}>
      <style>{GITHUB_STYLES}</style>

      <motion.div className="ghx__head" {...reveal(0.1, { y: 36 })}>
        <div>
          <p className="ghx__eyebrow">GITHUB · @{GITHUB_USER.toUpperCase()}</p>
          <h2 className="ghx__title">My commit graph</h2>
        </div>
        <a className="ghx__link" href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
          <SiGithub aria-hidden="true" /> View on GitHub ↗
        </a>
      </motion.div>

      <motion.div ref={stageRef} className="ghx__stage" {...reveal(0.25, { y: 48 })}>
        {scene ? (
          <>
            <canvas
              ref={canvasRef}
              className="ghx__canvas"
              role="img"
              aria-label={`3D contribution graph, ${calendar.total} contributions in the last year`}
              onPointerMove={onPointer}
              onPointerDown={onPointer}
              onPointerLeave={() => setTip(null)}
            />
            {tip && <span className="ghx__tip" style={{ left: tip.left, top: tip.top }}>{tip.text}</span>}
            <span className="ghx__range">{scene.range}</span>
            <div className="ghx__count"><b>{calendar.total.toLocaleString()}</b><span>contributions</span></div>
          </>
        ) : (
          <p className="ghx__note">
            {failed
              ? "Couldn't load the contribution graph right now — you can still see it on my GitHub profile."
              : "Fetching my commits from GitHub…"}
          </p>
        )}
      </motion.div>

      {/* commitment quote, bottom-left (same style as About Me) */}
      <motion.div className="ghx__quote" {...reveal(0.7, { x: -80 })}>
        <span className="ghx__mark" aria-hidden="true">“</span>
        <p className="ghx__qlabel">{GITHUB_QUOTE.label}</p>
        <p className="ghx__qtext">
          {GITHUB_QUOTE.text.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </motion.div>
    </section>
  )
}

// My Role: sits under About Me (About slides down to reveal it). Home colours, blurred rail on the left with the vertical label.
const MY_ROLE = {
  eyebrow: "MY ROLE & SERVICES",
  title: "Two roles, one builder",
}

// each role also carries the matching service (MY_SERVICES[0] = web & mobile, [1] = AI)
const MY_ROLES = [
  {
    id: "fullstack",
    Icon: FullStack3D,
    label: "ROLE 01",
    title: "Full-Stack Developer",
    text: "I build complete products — from the React and Flutter interfaces people touch to the Laravel, Node and Supabase backends behind them — and take them all the way to production.",
    tags: ["React", "TypeScript", "Laravel", "Supabase"],
  },
  {
    id: "ai",
    Icon: Ai3D,
    label: "ROLE 02",
    title: "AI Specialist",
    text: "I design AI agents and LLM integrations, connecting OpenAI and Gemini to real workflows so products can reason, automate and respond with context.",
    tags: ["LLM Integration", "AI Agents", "Prompt Design", "Automation"],
  },
]

const MY_ROLES_FULL = MY_ROLES.map((role, i) => ({
  ...role,
  offerTitle: MY_SERVICES[i].title,
  offer: MY_SERVICES[i].text,
  tags: [...new Set([...role.tags, ...MY_SERVICES[i].tags])],
}))

function MyRoleSection({ active }) {
  const ease = [0.16, 1, 0.3, 1]
  const reveal = (delay, from = { y: 36 }) => ({
    initial: { opacity: 0, ...from },
    animate: active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...from },
    transition: { duration: 0.9, ease, delay: active ? delay : 0 },
  })
  return (
    <section className={`rolepage${active ? "" : " rolepage--idle"}`}>
      <div aria-hidden="true" className="rolepage__bg">
        <div className="hero-bg" />
        <div className="hero-glow" />
        <motion.div
          className="rolepage__orb"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 1.1, ease, delay: active ? 0.1 : 0 }}
        />
      </div>
      <div className="rolepage__head">
        <motion.p className="rolepage__eyebrow" {...reveal(0.2)}>{MY_ROLE.eyebrow}</motion.p>
        <motion.h2 className="rolepage__title rolepage__title--sm" {...reveal(0.32)}>{MY_ROLE.title}</motion.h2>
      </div>
      <div className="rolepage__halves">
        {MY_ROLES_FULL.map(({ id, Icon, label, title, text, offerTitle, offer, tags }, index) => (
          <motion.article
            key={id}
            className={`rolecard${index === 1 ? " rolecard--ai" : ""}`}
            {...reveal(0.3 + index * 0.14, { x: index === 0 ? -90 : 90 })}
          >
            <div className="rolecard__top">
              <span className="rolecard__icon role3d"><Icon /></span>
              <span className="rolecard__label">{label}</span>
            </div>
            <h3 className="rolecard__title">{title}</h3>
            <p className="rolecard__text">{text}</p>
            <div className="rolecard__offer">
              <span className="rolecard__offerLabel">WHAT I OFFER · {offerTitle.toUpperCase()}</span>
              <p>{offer}</p>
            </div>
            <ul className="rolecard__tags">
              {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

// Web tech stack: icons lie like real tiles resting in the four corners (x / y = % of screen, r = tilt in degrees, s = size)
const TECH_ICONS = [
  // bottom-left pile
  { icon: SiReact, color: "#0EA5E9", name: "React", x: 5.5, y: 91, s: 1.15, r: -4 },
  { icon: SiTypescript, color: "#3178C6", name: "TypeScript", x: 12, y: 93, s: 1, r: 7 },
  { icon: SiJavascript, color: "#E6B800", name: "JavaScript", x: 18.5, y: 91.5, s: 1.05, r: -9 },
  { icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind CSS", x: 8.5, y: 79, s: 1.05, r: 11 },
  { icon: SiHtml5, color: "#E34F26", name: "HTML5", x: 15, y: 80.5, s: 0.95, r: -6 },
  { icon: SiExpress, color: "#333333", name: "Express", x: 11.5, y: 67.5, s: 0.9, r: 5 },
  // bottom-right pile
  { icon: SiGithub, color: "#181717", name: "GitHub", x: 94.5, y: 91, s: 1.15, r: 5 },
  { icon: SiGit, color: "#F05032", name: "Git", x: 88, y: 93, s: 0.95, r: -8 },
  { icon: SiFigma, color: "#F24E1E", name: "Figma", x: 81.5, y: 91.5, s: 1.05, r: 10 },
  { icon: SiVercel, color: "#000000", name: "Vercel", x: 91.5, y: 79, s: 0.95, r: -12 },
  { icon: SiWordpress, color: "#21759B", name: "WordPress", x: 85, y: 80.5, s: 1, r: 6 },
  { icon: SiOpenai, color: "#10A37F", name: "OpenAI", x: 88.5, y: 67.5, s: 1, r: -5 },
  // top-left corner
  { icon: SiSupabase, color: "#3ECF8E", name: "Supabase", x: 5.5, y: 9, s: 1.1, r: 6 },
  { icon: SiFirebase, color: "#F59E0B", name: "Firebase", x: 12, y: 7.5, s: 1, r: -7 },
  { icon: SiPhp, color: "#777BB4", name: "PHP", x: 8.5, y: 20, s: 1, r: -10 },
  // top-right corner
  { icon: SiNextdotjs, color: "#111111", name: "Next.js", x: 94.5, y: 9, s: 1.1, r: -6 },
  { icon: SiNodedotjs, color: "#5FA04E", name: "Node.js", x: 88, y: 7.5, s: 1.15, r: 8 },
  { icon: SiCss, color: "#1572B6", name: "CSS3", x: 91.5, y: 20, s: 0.95, r: 11 },
  { icon: SiVite, color: "#8B5CF6", name: "Vite", x: 81.5, y: 9.5, s: 0.95, r: -4 },
  { icon: SiMongodb, color: "#47A248", name: "MongoDB", x: 18.5, y: 9, s: 0.95, r: 9 },
  { icon: SiPython, color: "#3776AB", name: "Python", x: 5.5, y: 31, s: 1, r: -5 },
  { icon: SiLaravel, color: "#FF2D20", name: "Laravel", x: 94.5, y: 31, s: 1, r: 7 },
]

function TechStackSection() {
  const boxRef = useRef(null)
  const [resetKey, setResetKey] = useState(0)

  return (
    <section ref={boxRef} className="techstack">
      <div className="techstack__glow" aria-hidden="true" />

      {/* giant shiny textmark split around the center veil: TECH [veil] STACK */}
      <div className="techstack__bgword" aria-hidden="true">
        <span>TECH</span>
        <span>STACK</span>
      </div>

      {/* DitherVeil in the center: move the cursor over it to reveal the image in colour */}
      <div className="techstack__veil">
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          fit="cover"
          pattern="floyd"
          pixelSize={2}
          inkColor="#ffffff"
          paperColor="#c98a00"
          revealRadius={220}
          softness={0.6}
          linger={1}
        />
      </div>

      {TECH_ICONS.map((item, i) => {
        const Icon = item.icon

        return (
          <div
            key={`${resetKey}-${item.name}`}
            className="techstack__item"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              "--s": item.s,
              "--r": `${item.r}deg`,
            }}
          >
            <motion.div
              className="techstack__tile"
              drag
              dragConstraints={boxRef}
              dragElastic={0.12}
              dragTransition={{ power: 0.25, timeConstant: 220 }}
              whileHover={{ scale: 1.12 }}
              whileDrag={{ scale: 1.25, zIndex: 10 }}
              aria-label={item.name}
            >
              <Icon className="techstack__icon" style={{ color: item.color }} aria-hidden="true" />
              <span className="techstack__name">{item.name}</span>
            </motion.div>
          </div>
        )
      })}

      <p className="techstack__hint">Drag the icons around</p>
      <button type="button" className="techstack__reset" onClick={() => setResetKey((k) => k + 1)}>
        Reset
      </button>
    </section>
  )
}

// Project Showcase: the Tech Stack page folds into a paper plane, the plane flies down a path,
// and the project cards walk up that path as the visitor scrolls.
function ProjectPlaneStage({ projects, onSelect, prep, fold, flight, walk, pContact, selectedId, selectedRect }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const cardRefs = useRef([])
  const contactRef = useRef(null)
  const items = projects.slice(0, 6)

  const pageVisibility = useTransform(prep, (v) => (v <= 0.001 ? "hidden" : "visible"))
  const contactOpacity = useTransform(pContact, [0.45, 0.9], [0, 1])
  const contactX = useTransform(pContact, [0.3, 1], [-60, 0])
  const wordOpacity = useTransform(flight, [0.12, 0.75], [0, 1])
  const hintOpacity = useTransform([flight, walk], ([f, w]) => Math.max(0, Math.min(1, (f - 0.9) * 10)) * Math.max(0, 1 - w * 6))

  useEffect(() => {
    const canvas = canvasRef.current
    const stageEl = stageRef.current
    if (!canvas || !stageEl) return undefined
    const scene = createPlaneScene(canvas, items.length)
    let raf = 0
    const dir = { last: 0, target: 0, rev: 0 } // scroll direction -> the plane turns to face the way it is travelling
    const draw = () => {
      raf = 0
      const pr = prep.get()
      const on = pr >= 0.999
      canvas.style.visibility = on ? "visible" : "hidden"
      const ex = pContact.get()
      const m = flight.get() + walk.get() + ex
      if (m > dir.last + 0.0004) dir.target = 0
      else if (m < dir.last - 0.0004) dir.target = 1
      dir.last = m
      dir.rev += (dir.target - dir.rev) * 0.14
      const turning = Math.abs(dir.target - dir.rev) > 0.004
      if (!turning) dir.rev = dir.target
      const wipe = on ? scene.render({ fold: fold.get(), flight: flight.get(), walk: walk.get(), exit: ex, turn: dir.rev }) : 0
      stageEl.style.setProperty("--pp-walk", walk.get().toFixed(4))
      stageEl.classList.toggle("pp-stage--exit", ex > 0.02)
      if (turning) schedule()
      const cEl = contactRef.current
      if (cEl) {
        const [cw] = scene.size
        cEl.style.clipPath = ex <= 0 ? "inset(0 100% 0 0)" : wipe >= cw ? "none" : `inset(0 ${Math.max(0, cw - wipe)}px 0 0)`
        cEl.style.pointerEvents = ex >= 0.98 ? "auto" : "none"
      }
      const layout = scene.layout
      if (!layout) return
      const [W, H] = scene.size
      stageEl.style.setProperty("--pp-card-w", `${Math.round(Math.min(W * 0.42, H * 0.46))}px`)
      const w = walk.get()
      const walking = on && flight.get() >= 0.999
      cardRefs.current.forEach((el, i) => {
        if (!el) return
        const c = cardPose(i, layout, w, W, H)
        if (!walking || !c.visible) {
          el.style.visibility = "hidden"
          return
        }
        el.style.visibility = "visible"
        el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) rotate(${c.rot}rad) scale(${c.scale})`
        el.style.zIndex = String(c.z)
      })
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => {
      scene.resize()
      schedule()
    })
    ro.observe(canvas)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        scene.resize()
        schedule()
      })
    }
    const offs = [prep, fold, flight, walk, pContact].map((mv) => mv.on("change", schedule))
    scene.resize()
    schedule()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      offs.forEach((off) => off())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prep, fold, flight, walk, pContact, items.length])

  // story-telling camera: fly to the clicked card, enlarge it and park it on one side (the description takes the other)
  let worldStyle
  if (selectedId && selectedRect) {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const cx = selectedRect.left + selectedRect.width / 2
    const cy = selectedRect.top + selectedRect.height / 2
    const S = Math.min((vw * 0.5) / selectedRect.width, (vh * 0.72) / selectedRect.height)
    const tx = (cx < vw / 2 ? 0.29 : 0.71) * vw
    const ty = vh * 0.5
    worldStyle = { transform: `translate3d(${tx - S * cx}px, ${ty - S * cy}px, 0) scale(${S})` }
  }

  return (
    <div ref={stageRef} className={`pp-stage${selectedId ? " pp-stage--zoomed" : ""}`}>
      <motion.div className="pp-page" style={{ visibility: pageVisibility }}>
        <div className="pp-clouds" aria-hidden="true">
          <div className="pp-clouds__layer pp-clouds__layer--far"><i /></div>
          <div className="pp-clouds__layer pp-clouds__layer--mid"><i /></div>
          <div className="pp-clouds__layer pp-clouds__layer--near"><i /></div>
        </div>
        <motion.div className="techstack__bgword pp-word" style={{ opacity: wordOpacity }} aria-hidden="true">
          <span>PROJECT</span>
          <span>SHOWCASE</span>
        </motion.div>
      </motion.div>

      <div ref={contactRef} className="pp-contact" style={{ clipPath: "inset(0 100% 0 0)" }}>
        <motion.div className="pp-contact__inner" style={{ opacity: contactOpacity, x: contactX }}>
          <div className="pp-contact__layout">
            <div className="pp-contact__intro">
              <span className="pp-contact__eyebrow">Let&apos;s work together</span>
              <h2 className="pp-contact__title">Contact</h2>
              <p className="pp-contact__lead">Have a project in mind or just want to say hi? Tell me what you&apos;re building and I&apos;ll get back to you.</p>
              <div className="pp-contact__grid">
                {CONTACT_LINKS.map(({ label, value, href, icon: Icon }) => (
                  <a
                    key={label}
                    className="pp-contact__item"
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <span className="pp-contact__icon"><Icon aria-hidden="true" /></span>
                    <span className="pp-contact__text">
                      <span className="pp-contact__label">{label}</span>
                      <span className="pp-contact__value">{value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </motion.div>
      </div>

      <div className="pp-world" style={worldStyle}>
      <canvas ref={canvasRef} className="pp-canvas" aria-hidden="true" />

      {items.map((project, i) => {
        const media = project.cover ?? project.media?.[0]
        return (
          <div
            key={project.id}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            className={`pp-card${selectedId === project.id ? " is-selected" : ""}`}
            style={{ visibility: "hidden" }}
            role="button"
            tabIndex={0}
            aria-label={`Open ${project.title}`}
            onClick={(e) => onSelect(project.id, e.currentTarget.getBoundingClientRect())}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onSelect(project.id, e.currentTarget.getBoundingClientRect())
            }}
          >
            <div className="pp-card__inner" style={{ background: PROJECT_GRADIENTS[i % PROJECT_GRADIENTS.length] }}>
              {media ? (
                media.isVideo ? (
                  <video className="pp-card__media" src={media.src} muted loop autoPlay playsInline />
                ) : (
                  <img className="pp-card__media" src={media.src} alt="" draggable={false} />
                )
              ) : null}
              <span className="pp-card__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="pp-card__name">{project.title}</span>
            </div>
          </div>
        )
      })}

      </div>

      <motion.p className="pp-hint" style={{ opacity: hintOpacity }}>
        Scroll down · follow the plane through the projects · click one to open it
      </motion.p>
    </div>
  )
}

function ContactForm({ className = "" }) {
  const [status, setStatus] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const email = String(form.get("email") ?? "").trim()
    const message = String(form.get("message") ?? "").trim()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    setStatus("Opening your email app...")
    window.location.href = `mailto:jeffreybonina05@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form className={`contact-form ${className}`} onSubmit={handleSubmit}>
      <div className="contact-form__heading">
        <span>Send a message</span>
        <small>Usually replies within 24–48 hours</small>
      </div>
      <div className="contact-form__row">
        <label>
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows="6" placeholder="Tell me about your project..." required />
      </label>
      <button type="submit">Send message <span aria-hidden="true">→</span></button>
      {status ? <p className="contact-form__status" role="status">{status}</p> : null}
    </form>
  )
}

// One pinned (fixed) scene: About -> My Role -> My Services -> Tech Stack -> Project Showcase intro -> projects slide up
function PortfolioScrollScene({ image, projects, onOpenProjectGallery }) {
  const ref = useRef(null)
  const geometryRef = useRef(null)
  const [aboutDone, setAboutDone] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [selectedRect, setSelectedRect] = useState(null) // where the clicked card sits, so it can zoom from/to there
  useEffect(() => {
    if (!selectedId) return undefined
    const stop = (e) => {
      if (e.target instanceof Element && e.target.closest(".project-gallery-dialog")) return
      e.preventDefault()
    }
    window.addEventListener("wheel", stop, { passive: false })
    window.addEventListener("touchmove", stop, { passive: false })
    return () => {
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchmove", stop)
    }
  }, [selectedId])
  const openProject = (id, rect) => {
    setSelectedRect(rect)
    setSelectedId(id)
  }
  const selected = projects.find((p) => p.id === selectedId) ?? null
  const selectedIndex = selected ? projects.indexOf(selected) : 0

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const measure = () => {
      const rect = el.getBoundingClientRect()
      geometryRef.current = {
        top: rect.top + window.scrollY,
        h: el.offsetHeight,
        vh: window.innerHeight,
        span: el.offsetHeight - window.innerHeight * (1 + CONTACT_EXTRA),
      }
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(el)
    window.addEventListener("resize", measure)
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  // Escape closes the detail panel
  useEffect(() => {
    if (!selectedId) return undefined
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedId(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selectedId])

  const doneRef = useRef(false)
  const { scrollY: pageY } = useScroll()

  // Cache layout measurements so scroll updates don't force repeated layout reads.
  const clamp01 = (n) => Math.min(1, Math.max(0, n))
  const geom = () => geometryRef.current
  // entry: the scene slides up over the gallery while the spacer approaches the top of the screen
  const entry = useTransform(pageY, (v) => {
    const g = geom()
    return g ? clamp01((v - (g.top - g.vh)) / g.vh) : 0
  })
  // main: runs while the scene is pinned; stays at 0 until the About intro (name + slide) is done
  const pAll = useTransform(pageY, (v) => {
    const g = geom()
    if (!g || !doneRef.current) return 0
    return clamp01((v - g.top) / g.span)
  })
  // contact: after the scene (pAll = 1) the plane flies across horizontally and the Contact page is wiped in
  const pContact = useTransform(pageY, (v) => {
    const g = geom()
    if (!g || !doneRef.current) return 0
    return clamp01((v - g.top - g.span) / (g.vh * CONTACT_EXTRA))
  })
  // scene progress: About -> My Role -> My Services -> Tech Stack -> showcase intro
  const p = useTransform(pAll, (v) => clamp01(v * SCENE_STRETCH))
  const roleSlideT = useTransform(p, [0.02, 0.12], [0, 1])
  const servicesT = useTransform(p, [0.17, 0.29], [0, 1])

  const stageY = useTransform(entry, (v) => `${(1 - v) * 100}%`)
  const stageVisibility = useTransform(entry, (v) => (v <= 0.001 ? "hidden" : "visible"))

  useEffect(() => {
    doneRef.current = aboutDone
    pageY.set(window.scrollY + 0.001)
    pageY.set(window.scrollY)
  }, [aboutDone, pageY])

  // Hold the page at the pinned About scene until the name -> About Me slide has finished
  useEffect(() => {
    if (aboutDone) return undefined
    const el = ref.current
    if (!el) return undefined

    const pinTop = () => geometryRef.current?.top ?? el.getBoundingClientRect().top + window.scrollY
    const atPin = () => window.scrollY >= pinTop() - 2
    let touchY = 0
    const onWheel = (e) => {
      if (e.deltaY > 0 && atPin()) e.preventDefault()
    }
    const onTouchStart = (e) => {
      touchY = e.touches[0].clientY
    }
    const onTouchMove = (e) => {
      if (touchY - e.touches[0].clientY > 0 && atPin()) e.preventDefault()
    }
    let wheelLocked = false
    const setWheelLock = (locked) => {
      if (wheelLocked === locked) return
      wheelLocked = locked
      if (locked) {
        window.addEventListener("wheel", onWheel, { passive: false })
        window.addEventListener("touchmove", onTouchMove, { passive: false })
      } else {
        window.removeEventListener("wheel", onWheel)
        window.removeEventListener("touchmove", onTouchMove)
      }
    }
    const clamp = () => {
      const top = pinTop()
      setWheelLock(window.scrollY >= top - 2)
      if (window.scrollY > top) window.scrollTo(0, top)
    }
    const onKey = (e) => {
      if (atPin() && ["ArrowDown", "PageDown", "End", " ", "Spacebar"].includes(e.key)) e.preventDefault()
    }

    clamp()
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("keydown", onKey)
    window.addEventListener("scroll", clamp, { passive: true })
    return () => {
      setWheelLock(false)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("scroll", clamp)
    }
  }, [aboutDone])

  // 1) About slides down to reveal My Role (0.02 -> 0.12), then My Role slides down to reveal My Services (0.17 -> 0.29)
  // 2) circle mask grows from the top-left corner and reveals Tech Stack (0.34 -> 0.54)
  const circleT = useTransform(p, [0.34, 0.54], [0, 1])
  const techClip = useTransform(circleT, (t) => {
    const r = t * Math.hypot(window.innerWidth, window.innerHeight) * 1.05
    return `circle(${r}px at 0px 0px)`
  })
  // 3) Tech Stack shrinks into a sheet of paper (0.43 -> 0.47), folds into a plane (0.47 -> 0.61),
  //    the plane flies down the path (0.61 -> 0.78), then the project cards walk up it (0.78 -> 1)
  const prep = useTransform(pAll, [0.43, 0.47], [0, 1])
  const fold = useTransform(pAll, [0.47, 0.61], [0, 1])
  const flight = useTransform(pAll, [0.61, 0.78], [0, 1])
  const walkRaw = useTransform(pAll, [0.78, 1], [0, 1])
  const walk = useSpring(walkRaw, { stiffness: 90, damping: 24, mass: 0.7, restDelta: 0.0005 })
  const sheetScale = useTransform(prep, (v) => 1 - (1 - SHEET_SCALE) * v)
  const sheetY = useTransform(prep, (v) => (SHEET_CY - 0.5) * window.innerHeight * v)
  const sheetRadius = useTransform(prep, (v) => `${v * 16}px`)
  const sheetShadow = useTransform(prep, (v) => `0 ${28 * v}px ${70 * v}px -12px rgba(70,45,0,${0.34 * v})`)
  const tFade = useTransform(prep, [0, 0.6], [0, 1])
  const techVisibility = useTransform([circleT, prep], ([c, pr]) => (c <= 0.001 || pr >= 0.999 ? "hidden" : "visible"))
  const ringSize = useTransform(circleT, (t) => `${t * Math.hypot(window.innerWidth, window.innerHeight) * 2.1}px`)
  const ringOpacity = useTransform(circleT, [0, 0.05, 0.9, 1], [0, 1, 1, 0])

  // Leaving Tech Stack, the page takes over by itself: the sheet shrinks, folds into a plane and flies down the path.
  // Scrolling is locked while it runs, then the visitor scrolls to walk the projects up the path.
  useEffect(() => {
    const st = { armed: true, busy: false, inputBlocked: false, timer: 0, safety: 0, raf: 0 }
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
    const block = (e) => e.preventDefault()
    const blockKey = (e) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "End", "Home", " ", "Spacebar"].includes(e.key)) e.preventDefault()
    }
    const setInputBlocked = (blocked) => {
      if (st.inputBlocked === blocked) return
      st.inputBlocked = blocked
      if (blocked) {
        window.addEventListener("wheel", block, { passive: false })
        window.addEventListener("touchmove", block, { passive: false })
        window.addEventListener("keydown", blockKey)
      } else {
        window.removeEventListener("wheel", block)
        window.removeEventListener("touchmove", block)
        window.removeEventListener("keydown", blockKey)
      }
    }
    const finish = () => {
      st.busy = false
      setInputBlocked(false)
      clearTimeout(st.safety)
    }
    const run = (from, to, dur, done) => {
      const t0 = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur)
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" })
        if (t < 1) {
          st.raf = requestAnimationFrame(tick)
        } else {
          st.raf = 0
          done()
        }
      }
      st.raf = requestAnimationFrame(tick)
    }
    const start = () => {
      const g = geom()
      if (!g) {
        finish()
        return
      }
      const range = g.span
      const endY = g.top + range * 0.78 // the plane has landed; the cards are about to walk
      const from = window.scrollY
      st.safety = window.setTimeout(finish, 11000)
      if (endY - from < 4) finish()
      else run(from, endY, 6400, finish)
    }
    const onProgress = (v) => {
      if (v < 0.37) {
        if (st.timer || st.raf) {
          clearTimeout(st.timer)
          cancelAnimationFrame(st.raf)
          st.timer = 0
          st.raf = 0
          finish()
        }
        st.armed = true
        return
      }
      // 0.40 = the visitor has started to scroll on from Tech Stack
      if (v >= 0.4 && v < 0.78 && st.armed && !st.busy) {
        st.armed = false
        st.busy = true
        setInputBlocked(true)
        start()
      }
    }
    const unsub = pAll.on("change", onProgress)
    return () => {
      unsub()
      clearTimeout(st.timer)
      clearTimeout(st.safety)
      cancelAnimationFrame(st.raf)
      setInputBlocked(false)
      window.removeEventListener("wheel", block)
      window.removeEventListener("touchmove", block)
      window.removeEventListener("keydown", blockKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pAll])

  // After About Me, the page navigates by itself down to My Role and waits there:
  // My Services only slides in once the visitor scrolls on from My Role.
  // Scrolling back up from My Role glides smoothly back to About Me and stops there (About Me shows first,
  // and only a further scroll up goes on to the section above).
  useEffect(() => {
    const st = { armed: true, busy: false, raf: 0, safety: 0, armedBack: false, last: 0, idle: 0 }
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
    const block = (e) => e.preventDefault()
    const blockKey = (e) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "End", "Home", " ", "Spacebar"].includes(e.key)) e.preventDefault()
    }
    const lock = (on) => {
      const m = on ? "addEventListener" : "removeEventListener"
      window[m]("wheel", block, { passive: false })
      window[m]("touchmove", block, { passive: false })
      window[m]("keydown", blockKey)
    }
    const finish = () => {
      if (st.busy) lock(false)
      st.busy = false
      clearTimeout(st.safety)
    }
    const TARGET_P = 0.14 // My Role fully shown, My Services not sliding in yet (it starts at 0.17)
    const start = () => {
      const g = geom()
      if (!g) {
        finish()
        return
      }
      const to = g.top + g.span * (TARGET_P / SCENE_STRETCH)
      const from = window.scrollY
      if (to - from < 4) {
        finish()
        return
      }
      st.safety = window.setTimeout(finish, 6000)
      const t0 = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / 1500)
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" })
        if (t < 1) {
          st.raf = requestAnimationFrame(tick)
        } else {
          st.raf = 0
          finish()
        }
      }
      st.raf = requestAnimationFrame(tick)
    }
    const REST = TARGET_P / SCENE_STRETCH // pAll where My Role rests
    const startBack = () => {
      const g = geom()
      if (!g) {
        finish()
        return
      }
      const to = g.top + 1 // About Me fully shown
      const from = window.scrollY
      if (from - to < 4) {
        finish()
        return
      }
      st.safety = window.setTimeout(finish, 6000)
      const t0 = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / 1300)
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" })
        if (t < 1) {
          st.raf = requestAnimationFrame(tick)
        } else {
          st.raf = 0
          finish()
        }
      }
      st.raf = requestAnimationFrame(tick)
    }
    const unsub = pAll.on("change", (v) => {
      const goingUp = v < st.last - 0.00002
      st.last = v
      // the back-glide is only armed once the visitor has actually rested on My Role
      if (v >= REST - 0.012 && v <= REST + 0.004) {
        clearTimeout(st.idle)
        st.idle = window.setTimeout(() => {
          st.armedBack = true
        }, 300)
      } else {
        clearTimeout(st.idle)
        if (v > REST + 0.01) st.armedBack = false
      }
      if (goingUp && st.armedBack && !st.busy && v < REST - 0.002 && v > 0.006) {
        st.armedBack = false
        st.busy = true
        lock(true)
        startBack()
        return
      }
      if (v < 0.008) {
        st.armed = true
        return
      }
      if (v >= 0.016 && st.armed && !st.busy) {
        st.armed = false
        if (v < TARGET_P / SCENE_STRETCH - 0.004) {
          st.busy = true
          lock(true)
          start()
        }
      }
    })
    return () => {
      unsub()
      cancelAnimationFrame(st.raf)
      clearTimeout(st.safety)
      clearTimeout(st.idle)
      if (st.busy) lock(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pAll])

  return (
    <div ref={ref} className="curtain-wrap">
      <motion.div className="curtain-stage" style={{ y: stageY, visibility: stageVisibility }}>
        <div className="stage-about">
          <AboutSlider image={image} onDoneChange={setAboutDone} slideProgress={roleSlideT} servicesProgress={servicesT} />
        </div>

        {/* Tech Stack: revealed by a circle growing from the top-left corner */}
        <motion.div
          className="techstack-layer"
          style={{ clipPath: techClip, visibility: techVisibility, scale: sheetScale, y: sheetY, borderRadius: sheetRadius, boxShadow: sheetShadow, "--tfade": tFade }}
        >
          <TechStackSection />
        </motion.div>
        <motion.div
          className="techstack-edge"
          style={{ width: ringSize, height: ringSize, opacity: ringOpacity }}
          aria-hidden="true"
        />


        {/* Project Showcase: desk, folding paper plane, path and the walking project cards */}
        <ProjectPlaneStage projects={projects} onSelect={openProject} selectedId={selectedId} selectedRect={selectedRect} pContact={pContact} prep={prep} fold={fold} flight={flight} walk={walk} />

        {/* project details */}
        <section className="projects-white projects-white--stack pp-layer">
          {/* story-telling detail: the camera flies to the card, the description sits beside it (no modal) */}
          <AnimatePresence>
            {selected && selectedRect && (() => {
              const cardOnLeft = selectedRect.left + selectedRect.width / 2 < window.innerWidth / 2
              return (
                <motion.aside
                  key="pp-story"
                  className={`pp-story ${cardOnLeft ? "pp-story--right" : "pp-story--left"}`}
                  aria-label={selected.title}
                  initial={{ opacity: 0, x: cardOnLeft ? 70 : -70 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <span className="projects-detail__meta">
                    {String(selectedIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {selected.category} · {selected.status}
                  </span>
                  <h3 className="projects-detail__title">{selected.title}</h3>
                  <p className="projects-detail__desc">{selected.description}</p>
                  <div className="projects-detail__stack">
                    {selected.stack.map((technology) => (
                      <span key={`${selected.id}-${technology}`} className="projects-detail__chip">
                        {technology}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="pp-story__back"
                    onClick={() => onOpenProjectGallery(selected)}
                    aria-label={`View images and tech stack for ${selected.title}`}
                  >
                    View more · {selected.media.length} images
                  </button>
                  <button type="button" className="pp-story__back" onClick={() => setSelectedId(null)}>
                    ← Back to projects
                  </button>
                </motion.aside>
              )
            })()}
          </AnimatePresence>
        </section>
      </motion.div>
    </div>
  )
}


// Name section -> automatic About slide -> About slides down onto My Role -> My Role slides down onto My Services
function AboutSlider({ image, onDoneChange, slideProgress: rawSlide, servicesProgress: rawServices }) {
  // spring-smoothed scroll progress: the pages keep gliding a moment after the wheel stops, never step
  const slideProgress = useSpring(rawSlide, { stiffness: 80, damping: 26, mass: 0.6, restDelta: 0.0004 })
  const servicesProgress = useSpring(rawServices, { stiffness: 80, damping: 26, mass: 0.6, restDelta: 0.0004 })
  // the 300%-tall column holds About / My Role / My Services; each unit of progress moves it up one screen
  const trackY = useTransform([slideProgress, servicesProgress], ([a, b]) => `${-(a + b) * (100 / 3)}%`)
  const aboutVisibility = useTransform(slideProgress, (v) => (v >= 0.999 ? "hidden" : "visible"))
  const [roleShown, setRoleShown] = useState(false)
  const [servicesShown, setServicesShown] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.6 })
  const [slid, setSlid] = useState(false)
  const [contentOn, setContentOn] = useState(false)
  const [paperBg, setPaperBg] = useState({ backgroundColor: "#0b0b0d" })

  // The About page copies whatever background it sits on
  useEffect(() => {
    let el = ref.current
    while (el) {
      const cs = getComputedStyle(el)
      const color = cs.backgroundColor
      const hasColor = color && color !== "rgba(0, 0, 0, 0)" && color !== "transparent"
      if (hasColor || cs.backgroundImage !== "none") {
        setPaperBg({
          backgroundColor: color,
          backgroundImage: cs.backgroundImage,
          backgroundSize: cs.backgroundSize,
          backgroundPosition: cs.backgroundPosition,
        })
        return
      }
      el = el.parentElement
    }
  }, [])

  useEffect(() => {
    const unsubSlide = slideProgress.on("change", (v) => setRoleShown(v > 0.85))
    const unsubServices = servicesProgress.on("change", (v) => setServicesShown(v > 0.7))
    return () => {
      unsubSlide()
      unsubServices()
    }
  }, [slideProgress, servicesProgress])

  useEffect(() => {
    if (!inView) {
      setSlid(false)
      return undefined
    }
    const timer = setTimeout(() => setSlid(true), ABOUT_SLIDE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [inView])

  useEffect(() => {
    if (!slid) {
      setContentOn(false)
      return undefined
    }
    const timer = setTimeout(() => setContentOn(true), ABOUT_CONTENT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [slid])

  // "done" = the slide to About Me finished and its content popped in
  useEffect(() => {
    if (!slid) {
      onDoneChange?.(false)
      return undefined
    }
    const timer = setTimeout(() => onDoneChange?.(true), ABOUT_DONE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [slid, onDoneChange])

  const third = `${100 / 3}%`

  return (
    <div ref={ref} className="about-slider">
      <motion.div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "300%", y: trackY }}>
        {/* 1. About Me (name -> About Me slides sideways) */}
        <motion.div
          style={{ position: "relative", width: "100%", height: third, overflow: "hidden", ...paperBg, visibility: aboutVisibility }}
        >
          <motion.div
            className="about-slider__track"
            animate={{ x: slid ? "-50%" : "0%" }}
            transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
          >
            <AboutNameSection image={image} />
            <AboutMeSection active={contentOn} />
          </motion.div>
        </motion.div>

        {/* 2. My Role, right below About Me */}
        <div style={{ position: "relative", width: "100%", height: third }}>
          <MyRoleSection active={roleShown} />
        </div>

        {/* 3. GitHub activity, right below My Role */}
        <div style={{ position: "relative", width: "100%", height: third }}>
          <GithubActivitySection active={servicesShown} />
        </div>
      </motion.div>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState("Home")
  const [heroIn, setHeroIn] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [projectQuery, setProjectQuery] = useState("")
  const [projectSort, setProjectSort] = useState("asc")
  const [selectedProjectGallery, setSelectedProjectGallery] = useState(null)
  const mainScrollRef = useRef(null)
  useEffect(() => {
    if (!selectedProjectGallery) return undefined

    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedProjectGallery(null)
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [selectedProjectGallery])

  // Scroll-driven transition: home zooms in -> small circle grows -> gallery section is revealed.
  // The effect runs over the first 200vh of scroll (the spacer below is 300vh tall).
  const { scrollY: pageScrollY } = useScroll()
  const effectLength = () => (typeof window === "undefined" ? 1 : window.innerHeight * 2)
  const heroProgress = useTransform(pageScrollY, (v) => Math.min(1, Math.max(0, v / effectLength())))
  // The hero/gallery layer stays put; the About scene slides over it. Hide it once fully covered.
  const heroLayerVisibility = useTransform(pageScrollY, (v) =>
    typeof window !== "undefined" && v >= window.innerHeight * 2.97 ? "hidden" : "visible",
  )
  const heroZoom = useTransform(heroProgress, [0, 0.6], [1, 1.6])
  const circleScale = useTransform(heroProgress, [0.12, 1], [0, 1])
  const circleOpacity = useTransform(heroProgress, [0.12, 0.16, 0.9, 1], [0, 1, 1, 0])
  const circleClip = useTransform(circleScale, (v) => `circle(${v * 75}vmax at 50% 50%)`)
  const galleryVisibility = useTransform(circleScale, (v) => (v <= 0.001 ? "hidden" : "visible"))
  const [orbitalServiceTab, setOrbitalServiceTab] = useState(null)
  const [activeServiceTab, setActiveServiceTab] = useState("frontend")
  const activeService = servicesData.find((s) => s.id === activeServiceTab)
  const orbitalActiveService = orbitalServiceTab
    ? servicesData.find((s) => s.id === orbitalServiceTab)
    : null

  const theme = {
    shell: "bg-[#080808] text-zinc-100",
    shellOverlay: "bg-[#080808]",
    sidebar: "border-yellow-400/20 bg-zinc-950/30",
    navActive: "bg-yellow-400/12 text-yellow-100",
    navInactive: "text-zinc-300 hover:bg-yellow-400/10 hover:text-yellow-100",
    navIcon: "text-yellow-300",
  }

  const themeClasses = {
    card: "border-zinc-800/80 bg-zinc-950/25",
    text: { primary: "text-zinc-100", secondary: "text-zinc-300", muted: "text-zinc-500" },
    input: "border-zinc-800/80 bg-zinc-950/20 text-zinc-200 placeholder:text-zinc-600 focus:border-zinc-700/80",
    inputIcon: "text-zinc-500",
    border: "border-zinc-800/80",
    divider: "bg-zinc-800/80",
  }

  const techStack = [
    { label: "HTML", icon: SiHtml5, iconClassName: "text-orange-300" },
    { label: "CSS", icon: SiCss, iconClassName: "text-blue-300" },
    { label: "JavaScript", icon: SiJavascript, iconClassName: "text-yellow-300" },
    { label: "TypeScript", icon: SiTypescript, iconClassName: "text-sky-300" },
    { label: "React", icon: SiReact, iconClassName: "text-sky-300" },
    { label: "Next.js", icon: SiNextdotjs, iconClassName: "text-zinc-100" },
    { label: "Tailwind CSS", icon: SiTailwindcss, iconClassName: "text-cyan-300" },
    { label: "Node.js", icon: SiNodedotjs, iconClassName: "text-green-300" },
    { label: "Express", icon: SiExpress, iconClassName: "text-zinc-200" },
    { label: "MongoDB", icon: SiMongodb, iconClassName: "text-emerald-300" },
    { label: "Firebase", icon: SiFirebase, iconClassName: "text-amber-300" },
    { label: "Docker", icon: SiDocker, iconClassName: "text-sky-300" },
    { label: ".NET", icon: SiDotnet, iconClassName: "text-violet-300" },
    { label: "PHP", icon: SiPhp, iconClassName: "text-indigo-300" },
    { label: "Python", icon: SiPython, iconClassName: "text-blue-300" },
    { label: "Flutter", icon: SiFlutter, iconClassName: "text-cyan-300" },
    { label: "Raspberry Pi", icon: SiRaspberrypi, iconClassName: "text-pink-300" },
    { label: "Sanity", icon: SiSanity, iconClassName: "text-red-300" },
    { label: "Git", icon: SiGit, iconClassName: "text-orange-300" },
    { label: "GitHub", icon: SiGithub, iconClassName: "text-zinc-100" },
    { label: "OpenAI", icon: SiOpenai, iconClassName: "text-zinc-100" },
    { label: "Google", icon: SiGoogle, iconClassName: "text-zinc-100" },
    { label: "Gmail", icon: SiGmail, iconClassName: "text-zinc-100" },
    { label: "Instagram", icon: SiInstagram, iconClassName: "text-zinc-100" },
    { label: "Facebook", icon: SiFacebook, iconClassName: "text-zinc-100" },
  ]

  const techStackLoop = techStack.map((item) => ({
    title: item.label,
    node: <item.icon className={`h-8 w-8 ${item.iconClassName ?? "text-zinc-100"}`} aria-hidden="true" />,
  }))

  const solarStars = [
    { left: "12%", top: "18%", size: 2, opacity: 0.75 },
    { left: "22%", top: "10%", size: 1.5, opacity: 0.5 },
    { left: "35%", top: "24%", size: 2.5, opacity: 0.65 },
    { left: "78%", top: "15%", size: 2, opacity: 0.6 },
    { left: "86%", top: "32%", size: 1.5, opacity: 0.5 },
    { left: "72%", top: "78%", size: 2, opacity: 0.55 },
    { left: "18%", top: "74%", size: 1.5, opacity: 0.45 },
    { left: "46%", top: "88%", size: 2.5, opacity: 0.6 },
    { left: "58%", top: "8%", size: 1.5, opacity: 0.45 },
    { left: "90%", top: "68%", size: 2, opacity: 0.7 },
  ]
  const orbitalDust = Array.from({ length: 18 }).map((_, index) => ({
    left: `${(index * 17 + 11) % 100}%`,
    top: `${(index * 29 + 7) % 100}%`,
    size: 1 + (index % 3) * 0.75,
    opacity: 0.2 + (index % 5) * 0.11,
  }))
  // --- ADDED: Services Data ---

  const nav = [
    { label: "Home", icon: Home },
    { label: "About", icon: User },
    { label: "Resume", icon: FileText },
    { label: "Projects", icon: FolderKanban },
    { label: "Tutorials", icon: BookOpen },
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Chat Room", icon: MessageSquare },
    { label: "Services", icon: BriefcaseBusiness },
    { label: "Contact", icon: Contact },
    { label: "Showcase", icon: PanelsTopLeft },
  ]

  const projects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase()
    const filtered = q
      ? projectItems.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q),
        )
      : projectItems

    const sorted = [...filtered].sort((a, b) =>
      projectSort === "desc"
        ? b.title.localeCompare(a.title)
        : a.title.localeCompare(b.title),
    )

    return sorted
  }, [projectQuery, projectSort])

  const contacts = [
    {
      label: "Gmail",
      href: "mailto:jeffreybonina05@gmail.com",
      icon: SiGmail,
    },
    {
      label: "Facebook",
      href: "https://facebook.com/your.profile",
      icon: SiFacebook,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jeffbonina/",
      icon: Linkedin,
    },
    {
      label: "Phone",
      href: "tel:+639763726478",
      icon: Phone,
    },
  ]

  const handleNavClick = (label) => {
    setActiveTab(label)
    setIsSidebarOpen(false)
    mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <ComicPreloader
        images={[preloaderImage1, preloaderImage2, preloaderImage3, preloaderImage4]}
        onReveal={() => setHeroIn(true)}
      />
            <div className="relative h-[300vh]">
            <motion.div style={{ visibility: heroLayerVisibility }} className="fixed inset-0 z-10 h-[100svh] w-full overflow-hidden bg-[#0f0204]">
            <motion.div style={{ scale: heroZoom }} className="h-full w-full">
            <section className="hero-shell relative isolate h-[100svh] w-full overflow-hidden border border-rose-300/20 bg-[#0f0204] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.6 }}
                  animate={{ scale: heroIn ? 1 : 1.6 }}
                  transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="hero-bg" aria-hidden="true" />
                  <div className="hero-glow" aria-hidden="true" />
                </motion.div>
              </div>
              {/* BACKGROUND TEXTMARK: big </> glyph + sliding cursive lorem text */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={heroIn ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="hero-codemark">&lt;/&gt;</span>
                </div>

                <div className="hero-marquee">
                  <div className="hero-marquee__track">
                    {[0, 1].map((copy) => (
                      <span key={copy} className="hero-marquee__text">
                        Lorem ipsum dolor sit amet ✦ consectetur adipiscing elit ✦ sed do eiusmod tempor ✦{" "}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* logo, top-left */}
              <motion.a
                href="#top"
                aria-label="@JB.DEV"
                className="hero-logo"
                initial={{ opacity: 0, y: -16 }}
                animate={heroIn ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              >
                @JB<span>.DEV</span>
              </motion.a>

              {/* CV button: opens the CV (PDF) in a new tab */}
              <div className="hero-cv-wrap">
                <motion.a
                  href={cvFile}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-cv"
                  initial={{ opacity: 0, y: 26 }}
                  animate={heroIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                  transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <FileText aria-hidden="true" />
                  <span>View my CV</span>
                </motion.a>
              </div>
            </section>
            </motion.div>

            {/* Next section, revealed through a circle that grows while scrolling */}
            <motion.div style={{ clipPath: circleClip, visibility: galleryVisibility }} className="absolute inset-0 z-20 will-change-[clip-path]">
              <GallerySection image={profilePic} />
            </motion.div>

            {/* Growing ring edge of the circle */}
            <motion.div
              aria-hidden="true"
              style={{ x: "-50%", y: "-50%", scale: circleScale, opacity: circleOpacity }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-[150vmax] w-[150vmax] rounded-full border-[18px] border-yellow-400/40 will-change-transform"
            />
            </motion.div>
            </div>

            {/* About me: slides in under the gallery once the transition is done */}
            <PortfolioScrollScene
              image={profilePic}
              projects={projects}
              onOpenProjectGallery={setSelectedProjectGallery}
            />

            {SHOW_REST_OF_PAGE ? (
            <>
            <section className="relative w-full border-t border-yellow-400/20 bg-[#080808] px-5 py-3 sm:px-8 lg:px-10">
              <div className="mx-auto w-full max-w-[1800px]">
  
                <LogoLoop
                  logos={techStackLoop}
                  speed={140}
                  logoHeight={72}
                  gap={72}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut
                  fadeOutColor="#080808"
                  ariaLabel="Tech stack logo loop"
                />
              </div>
            </section>

            <section className="relative w-full overflow-hidden border-t border-yellow-400/20 bg-[#080808] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.10),rgba(8,8,8,0)_34%),radial-gradient(circle_at_top,rgba(250,204,21,0.05),rgba(8,8,8,0)_40%),linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.55))]" />
                <div className="absolute inset-0 orbital-flow" />
                {orbitalDust.map((dust, index) => (
                  <span
                    key={`${dust.left}-${dust.top}-${index}`}
                    className="absolute block rounded-full bg-yellow-100"
                    style={{
                      left: dust.left,
                      top: dust.top,
                      width: `${dust.size}px`,
                      height: `${dust.size}px`,
                      opacity: dust.opacity,
                      boxShadow: "0 0 12px rgba(250,204,21,0.4)",
                    }}
                  />
                ))}
              </div>

              <div className="relative mx-auto grid w-full max-w-[1800px] gap-12 lg:grid-cols-[minmax(460px,1fr)_minmax(0,1.1fr)] lg:items-center">
                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
                      Services
                    </p>
                    <h2 className="mt-2 text-sm font-medium uppercase tracking-[0.28em] text-zinc-400">
                      Solar system selector
                    </h2>
                  </div>

                  <div className="orbital-shell relative mx-auto flex aspect-square w-full max-w-[640px] items-center justify-center overflow-hidden rounded-full border border-yellow-400/10 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.14),rgba(8,8,8,0)_40%),radial-gradient(circle_at_center,rgba(255,255,255,0.04),rgba(8,8,8,0)_74%)] shadow-[inset_0_0_120px_rgba(250,204,21,0.05)]">
                    <div className="pointer-events-none absolute inset-[1.5%] rounded-full border border-yellow-400/10" />
                    <div className="pointer-events-none absolute inset-[12%] rounded-full border border-yellow-400/10" />
                    <div className="pointer-events-none absolute inset-[24%] rounded-full border border-yellow-400/10" />
                    <div className="pointer-events-none absolute inset-[36%] rounded-full border border-yellow-400/10" />
                    <div className="pointer-events-none absolute inset-[48%] rounded-full border border-yellow-400/10" />
                    <div className="pointer-events-none absolute inset-[60%] rounded-full bg-yellow-300/10 blur-3xl" />

                    <div className="absolute inset-0 orbital-track">
                      <div className="absolute inset-0">
                        {servicesData.map((service, index) => {
                          const Icon = service.icon
                          const isActive = orbitalServiceTab === service.id
                          const angle = (index / servicesData.length) * 360 - 90
                          const radius = 225

                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => setOrbitalServiceTab(service.id)}
                              className={
                                "orbital-planet group absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 ease-in-out " +
                                (isActive
                                  ? "border-yellow-300/60 bg-yellow-300/15 text-yellow-100 shadow-[0_0_0_1px_rgba(250,204,21,0.26),0_0_30px_rgba(250,204,21,0.18)]"
                                  : "border-zinc-800/80 bg-zinc-950/60 text-zinc-500 hover:border-yellow-400/30 hover:text-yellow-100")
                              }
                              aria-pressed={isActive}
                              style={{
                                "--orbit-angle": `${angle}deg`,
                                "--orbit-radius": `${radius}px`,
                              }}
                            >
                              <span className="orbital-planet__content flex h-10 w-10 items-center justify-center rounded-full border border-inherit bg-inherit">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="pointer-events-none absolute inset-0">
                      {solarStars.map((star, index) => (
                        <span
                          key={`${star.left}-${star.top}-${index}`}
                          className="absolute block rounded-full bg-yellow-100"
                          style={{
                            left: star.left,
                            top: star.top,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            opacity: star.opacity,
                            boxShadow: "0 0 10px rgba(250,204,21,0.45)",
                          }}
                        />
                      ))}
                    </div>

                    <div className="service-sun relative z-20 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-yellow-300/35 bg-[#080808]/92 text-center shadow-[0_0_0_1px_rgba(250,204,21,0.18),0_0_80px_rgba(250,204,21,0.16)]">
                      <Sparkles className="h-8 w-8 text-yellow-300 drop-shadow-[0_0_14px_rgba(250,204,21,0.5)]" aria-hidden="true" />
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-yellow-300">
                        Available
                      </p>
                        <p className="mt-2 max-w-[8rem] text-[11px] leading-5 text-zinc-400">
                        Rotate the orbit
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[28rem] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {orbitalActiveService ? (
                      <motion.div
                        key={orbitalServiceTab}
                        initial={{ opacity: 0, x: 120 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 120 }}
                        transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                        className="service-panel h-full rounded-[2rem] border border-yellow-400/20 bg-white/[0.02] p-6 backdrop-blur-md shadow-[0_0_0_1px_rgba(250,204,21,0.06),0_28px_70px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10"
                      >
                        <div className="flex h-full flex-col gap-6">
                          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                            <div className="max-w-2xl">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
                                {orbitalActiveService.label}
                              </p>
                              <h3 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                                {orbitalActiveService.title}
                              </h3>
                              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                                {orbitalActiveService.description}
                              </p>
                            </div>

                            <div className="flex items-center gap-3 rounded-full border border-yellow-400/15 bg-yellow-400/8 px-4 py-3 text-sm text-zinc-300">
                              <div className="grid h-10 w-10 place-items-center rounded-full border border-yellow-300/30 bg-yellow-300/10 text-yellow-300">
                                <Sparkles className="h-4 w-4" aria-hidden="true" />
                              </div>
                              <p className="max-w-[18rem] text-sm leading-6 text-zinc-300">
                                Highlighting the specific service you can choose to work on.
                              </p>
                            </div>
                          </div>

                          <div className="mt-auto grid gap-6 md:grid-cols-2">
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
                                Core Capabilities
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {orbitalActiveService.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-full border border-yellow-400/15 bg-yellow-400/8 px-3 py-1.5 text-xs font-medium text-zinc-300"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
                                Tech & Tools
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-3">
                                {orbitalActiveService.tools.map((tool) => {
                                  const ToolIcon = tool.icon

                                  return (
                                    <div
                                      key={tool.name}
                                      className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-800/80 bg-zinc-950/40 transition-colors hover:border-yellow-400/30"
                                      title={tool.name}
                                      aria-label={tool.name}
                                    >
                                      <ToolIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" style={{ color: tool.color }} aria-hidden="true" />
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="grid h-full min-h-[24rem] place-items-center rounded-[2rem] border border-dashed border-yellow-400/20 bg-white/[0.02] p-8 text-center text-zinc-400 backdrop-blur-md">
                        <div className="max-w-md">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-yellow-300">
                            No service selected
                          </p>
                          <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">
                            Rotate the orbit and select a planet to reveal the service details with a smooth ease-in animation.
                          </p>
                        </div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </section>
            <AboutInfiniteMenu />
      <div className={
        "relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 " + theme.shell
      }
    >
      <div
        className={
          "relative flex h-full w-full min-h-0 overflow-hidden transition-colors duration-500 " +
          theme.shellOverlay
        }
      >
        <button
          type="button"
          onClick={() => setIsSidebarOpen((current) => !current)}
          className="hero-menu-toggle fixed right-4 top-4 z-50 inline-flex h-9 w-9 items-center justify-center rounded-full border border-yellow-300/35 bg-zinc-950/80 text-yellow-300 shadow-lg backdrop-blur-xl transition-transform duration-200 ease-in-out hover:scale-105"
          aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isSidebarOpen}
          aria-controls="site-sidebar"
        >
          {isSidebarOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        </button>

        <AnimatePresence>
          {isSidebarOpen ? (
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-30 cursor-default border-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              onClick={() => setIsSidebarOpen(false)}
            />
          ) : null}
        </AnimatePresence>

        <aside
          id="site-sidebar"
          className={
            "fixed inset-y-0 left-0 z-40 w-[285px] max-w-[85vw] border-r p-5 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-in-out " +
            (isSidebarOpen ? "translate-x-0" : "-translate-x-full") +
            " " +
            theme.sidebar
          }
          aria-hidden={!isSidebarOpen}
        >
          <div className="flex items-center justify-between gap-3 pr-14">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800">
                <img
                  src={profilePic}
                  alt="Profile"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-zinc-100">
                    Jeffrey C. Bonina
                  </p>
                  <span className="inline-flex items-center rounded-md border border-zinc-700/80 bg-zinc-900/50 px-1.5 py-0.5 text-[10px] leading-none text-zinc-200">
                    PH
                  </span>
                </div>
                <p className="truncate text-xs text-zinc-400">@jeffreybonina</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800/80 bg-zinc-900/60 text-zinc-200 transition-colors hover:bg-zinc-800/80 hover:text-white"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-5 space-y-1">
            {nav.map((item, index) => {
              const Icon = item.icon
              const isActive = activeTab === item.label
              const revealDelay = isSidebarOpen ? `${140 + index * 70}ms` : "0ms"

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.label)}
                  className={
                    "sidebar-link flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors " +
                    (isActive ? theme.navActive : theme.navInactive) +
                    (isSidebarOpen ? " sidebar-link--open" : "")
                  }
                  style={{ transitionDelay: revealDelay }}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className={`h-4 w-4 ${theme.navIcon}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        <main
          ref={mainScrollRef}
          className="main-scroll min-h-0 flex-1 overflow-y-auto p-5 pt-20 md:p-7 md:pt-20"
        >
          {activeTab === "Home" ? (
            <>
              <header className="mb-5">
                <h1 className={"text-md font-semibold tracking-tight transition-colors duration-500 text-zinc-100"}>
                  <TextType
                    texts={["Hello, I'm Jeffrey C. Bonina.", "Web Developer"]}
                    typingSpeed={75}
                    pauseDuration={1500}
                    showCursor
                    cursorCharacter="_"
                    deletingSpeed={50}
                    variableSpeedEnabled={false}
                    variableSpeedMin={60}
                    variableSpeedMax={120}
                    cursorBlinkDuration={0.5}
                  />
                </h1>
                <p className={"mt-1 font-bold text-lg transition-colors duration-500 " + themeClasses.text.secondary}>
                  Full-Stack Developer | LLM & AI Agent Builder | React · TypeScript · Node.js
                </p>
                <div className={"mt-4 rounded-2xl p-5 backdrop-blur-md transition-colors duration-500 " + themeClasses.card}>
                  <p className={"max-w-11/12 text-sm leading-relaxed text-justify transition-colors duration-500 " + themeClasses.text.muted}>
                   I'm an IT student who fell in love with building things people actually use. I specialize in frontend-focused full-stack development — turning ideas into scalable, user-friendly web apps using React, TypeScript, Node.js, and Tailwind CSS. I've shipped real client projects including a completed content management system (CMS) and an e-commerce platform. I also build and implement AI agents powered by LLMs, integrating OpenAI and Gemini APIs to create intelligent, context-aware web experiences that solve real problems.


                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavClick("Resume")}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_15px_rgba(37,99,235,0.35)] transition-colors hover:bg-blue-500"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View My Resume
                </button>
              </header>

              {/* --- SKILLS SECTION WITH BIGGER COLORED ICONS --- */}
              <section className="mb-8">
                {/* Divider Header */}
                <div className="mb-5 flex items-center gap-4">
                  <h2 className={"text-sm font-semibold uppercase tracking-widest transition-colors duration-500 " + themeClasses.text.secondary}>
                    My Skills
                  </h2>
                  <div className={"h-px flex-1 transition-colors duration-500 " + themeClasses.divider}></div>
                </div>

                {/* Circular Icons Container */}
                <div className="flex flex-wrap gap-4">
                  {[
                    { Icon: SiHtml5, name: "HTML5", color: "#E34F26" },
                    { Icon: SiCss, name: "CSS3", color: "#1572B6" },
                    { Icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
                    { Icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
                    { Icon: SiReact, name: "React", color: "#61DAFB" },
                    { Icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
                    { Icon: SiTailwindcss, name: "Tailwind CSS", color: "#06B6D4" },
                    { Icon: SiNodedotjs, name: "Node.js", color: "#339933" },
                    { Icon: SiExpress, name: "Express", color: "#FFFFFF" },
                    { Icon: SiMongodb, name: "MongoDB", color: "#47A248" },
                    { Icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
                    { Icon: SiDocker, name: "Docker", color: "#2496ED" },
                    { Icon: SiDotnet, name: ".NET", color: "#512BD4" },
                    { Icon: SiPhp, name: "PHP", color: "#777BB4" },
                    { Icon: SiPython, name: "Python", color: "#3776AB" },
                    { Icon: SiFlutter, name: "Flutter", color: "#02569B" },
                    { Icon: SiRaspberrypi, name: "Raspberry Pi", color: "#C51A4A" },
                    { Icon: SiSanity, name: "Sanity", color: "#F03E2F" },
                    { Icon: SiGit, name: "Git", color: "#F05032" },
                    { Icon: SiGithub, name: "GitHub", color: "#FFFFFF" },
                    { Icon: SiOpenai, name: "OpenAI", color: "#412991" },
                    { Icon: SiGoogle, name: "Google", color: "#4285F4" },
                    { Icon: SiGmail, name: "Gmail", color: "#EA4335" },
                    { Icon: SiInstagram, name: "Instagram", color: "#E4405F" },
                    { Icon: SiFacebook, name: "Facebook", color: "#1877F2" },
                  ].map((tech, idx) => (
                    <div
                      key={idx}
                      title={tech.name}
                      className={"group flex h-16 w-16 cursor-pointer items-center justify-center rounded-full shadow-sm transition-all duration-300 hover:scale-110 " + themeClasses.card}>
                      <tech.Icon 
                        // Increased icon to h-8 w-8
                        className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" 
                        style={{ color: tech.color }} 
                      />
                    </div>
                  ))}
                </div>
              </section>

              <MagicBento
                textAutoHide={true}
                enableStars
                enableSpotlight
                enableBorderGlow={true}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect
                spotlightRadius={400}
                particleCount={12}
                glowColor="132, 0, 255"
                disableAnimations={false}
              />
            </>
          
          ) : activeTab === "Projects" ? (
            <>
              <div className="mx-auto w-full max-w-6xl 2xl:max-w-7xl">
                <header className="mb-5">
                  <h1 className={"text-md font-semibold tracking-tight transition-colors duration-500 " + themeClasses.text.primary}>
                    Projects
                  </h1>
                  <p className={"mt-1 text-sm leading-relaxed transition-colors duration-500 " + themeClasses.text.muted}>
                    A showcase of both private and open-source projects I've built or contributed.
                  </p>
                </header>

                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="relative w-full md:max-w-sm">
                    <Search className={"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors duration-500 " + themeClasses.inputIcon} />
                    <input
                      value={projectQuery}
                      onChange={(e) => setProjectQuery(e.target.value)}
                      placeholder="Search projects by title..."
                      className={"w-full rounded-xl py-2 pl-10 pr-3 text-sm outline-none backdrop-blur-md transition-colors duration-500 " + themeClasses.input}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={projectSort}
                      onChange={(e) => setProjectSort(e.target.value)}
                      className={"rounded-xl px-3 py-2 text-sm outline-none backdrop-blur-md transition-colors duration-500 " + themeClasses.input}
                      aria-label="Sort projects"
                    >
                      <option value="asc">A to Z</option>
                      <option value="desc">Z to A</option>
                    </select>
                  </div>
                </div>

                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {projects.map((project) => (
                    <GlareHover
                      key={project.id}  
                      glareOpacity={0.22}
                      glareSize={260}
                      transitionDuration={650}
                      className="rounded-2xl border border-zinc-800/80 bg-zinc-950/25 backdrop-blur-xl"
                    >
                      <article className="flex h-full w-full flex-col overflow-hidden">
                        <div className="relative aspect-[16/9] bg-zinc-950/40">
                          {project.cover ? (
                            project.cover.isVideo ? (
                              <video
                                className="h-full w-full object-cover opacity-70"
                                src={project.cover.src}
                                muted
                                loop
                                playsInline
                                autoPlay
                              />
                            ) : (
                              <img
                                src={project.cover.src}
                                alt={project.title}
                                className="h-full w-full object-cover opacity-70"
                                loading="lazy"
                                decoding="async"
                              />
                            )
                          ) : null}

                          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/50" />

                          <div className="absolute left-4 top-4 flex items-center gap-2">
                            <span className="rounded-full border border-white/10 bg-zinc-950/35 px-2.5 py-1 text-[10px] font-semibold text-zinc-200">
                              {project.status}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProjectGallery(project)}
                            className="absolute inset-0 grid place-items-center focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                            aria-label={`View all ${project.media.length} images for ${project.title}`}
                          >
                            <div className="rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-md">
                              View Images +
                            </div>
                          </button>
                        </div>

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-zinc-100">
                                {project.title}
                              </p>
                              <p className="mt-1 text-xs text-zinc-400">{project.category}</p>
                            </div>
                          </div>

                          <div className="mt-3 text-sm leading-relaxed text-zinc-400">
                            <p className="leading-relaxed">{project.description}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProjectGallery(project)}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition-colors hover:border-blue-400/60 hover:bg-zinc-800"
                            aria-label={`View all ${project.media.length} images for ${project.title}`}
                          >
                            View more
                            <span className="text-xs font-medium text-zinc-400">
                              ({project.media.length} images)
                            </span>
                          </button>
                        </div>
                      </article>
                    </GlareHover>
                  ))}
                </section>

              </div>
            </>
          ) : activeTab === "About" ? (
            <AboutInfiniteMenu />
          ) : activeTab === "Resume" ? (
            <EducationSkillsProcess />
          ) : activeTab === "Services" ? (
            <>
              {/* --- HEADER & OVERVIEW DESCRIPTION --- */}
              <header className="mb-6">
                <h1 className="text-md font-bold tracking-tight text-zinc-100">
                  {activeTab}
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  How I can help bring your ideas to life.
                </p>
                
                {/* Added General Description to fix empty space and add context */}
                <div className="mt-5 rounded-2xl border border-zinc-800/80 bg-zinc-950/20 p-5 backdrop-blur-md">
                  <p className="text-sm leading-relaxed text-zinc-300 text-justify">
                    I offer end-to-end development services tailored to build modern, scalable, and intelligent applications. Whether you need a highly interactive frontend, a robust full-stack architecture, or cutting-edge AI and LLM integrations to automate workflows, I build solutions focused on performance and real-world usability.
                  </p>
                </div>
              </header>

              {/* Sub-Tabs for Services */}
              <div className="flex flex-wrap gap-3 mb-6">
                {servicesData.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeServiceTab === tab.id
                  
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveServiceTab(tab.id)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isActive 
                          ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
                          : "bg-zinc-900/50 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Interactive Content Area - Expanded for better visual balance */}
              <div className="rounded-2xl border border-zinc-800 bg-[#111113]/80 backdrop-blur-sm p-6 md:p-10 min-h-[340px] relative overflow-hidden flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeServiceTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col h-full flex-1"
                  >
                    {/* Top part: Icon, Title, Description */}
                    <div>
                      <div className="flex items-center gap-4 mb-5">
                        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                          {activeService && <activeService.icon className="w-6 h-6 text-blue-400" />}
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight text-white">
                          {activeService?.title}
                        </h3>
                      </div>
                      
                      <p className="text-base text-zinc-400 mb-8 max-w-2xl leading-relaxed">
                        {activeService?.description}
                      </p>
                    </div>

                    {/* Bottom part: Split into 2 columns for wider screens to fill space perfectly */}
                    <div className="mt-auto pt-6 border-t border-zinc-800/50 grid gap-8 md:grid-cols-2">
                      
                      {/* Capabilities Column */}
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">
                          Core Capabilities
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {activeService?.skills.map((skill, index) => (
                            <div 
                              key={index}
                              className="px-3 py-1.5 rounded-lg border border-zinc-800/80 bg-zinc-900/50 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 cursor-default"
                            >
                              {skill}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech & Tools Column */}
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">
                          Tech & Tools
                        </h4>
                        <div className="flex flex-wrap gap-3">
                          {activeService?.tools.map((tool, index) => {
                            const ToolIcon = tool.icon
                            return (
                              <div 
                                key={index}
                                className="group relative p-2.5 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer"
                              >
                                <ToolIcon 
                                  className="w-5 h-5 text-zinc-400 group-hover:scale-110 transition-transform duration-300" 
                                  style={{ color: tool.color }}
                                />
                                {/* Tooltip */}
                                <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-zinc-800 text-[10px] font-semibold tracking-wide rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 shadow-xl">
                                  {tool.name}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                      
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          ) : activeTab === "Contact" ? (
            <section className="min-h-[calc(100vh-8rem)]">
              <div className="grid min-h-[calc(100vh-8rem)] gap-8 rounded-3xl border border-zinc-800/80 bg-zinc-950/40 p-5 backdrop-blur-md lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:p-10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-400">Let&apos;s work together</p>
                  <h1 className="mt-3 text-5xl font-black tracking-tight text-zinc-100 sm:text-6xl">Start a conversation.</h1>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">
                    Share a few details about your idea, project, or opportunity. Your message will open in your email app addressed to Jeffrey.
                  </p>
                  <a
                    href="mailto:jeffreybonina05@gmail.com"
                    className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-zinc-200"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400 text-zinc-950">
                      <SiGmail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    jeffreybonina05@gmail.com
                  </a>
                </div>
                <ContactForm />
              </div>
            </section>
          ) : (
            <>
              <header className="mb-5">
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                  {activeTab}
                </h1>
                <p className="mt-1 text-sm text-zinc-400">Coming soon.</p>
              </header>
            </>
          )}
        </main>
      </div>

      <div className="pointer-events-auto fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {contacts.map((item) => {
          const Icon = item.icon

          return (
            <a
              key={item.label}
              href={item.href}
              target={item.href?.startsWith("http") ? "_blank" : undefined}
              rel={item.href?.startsWith("http") ? "noreferrer" : undefined}
              aria-label={item.label}
              title={item.label}
              className="grid h-12 w-12 place-items-center transition-transform hover:scale-110"
            >
              <Icon className="h-5 w-5 text-zinc-100" aria-hidden="true" />
            </a>
          )
        })}
      </div>
    </div>
            </>
            ) : null}
      {createPortal(
        <AnimatePresence>
          {selectedProjectGallery ? (
            <motion.div
              className="project-gallery-dialog fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProjectGallery(null)}
            >
              <motion.section
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-gallery-title"
                className="max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-zinc-700 bg-zinc-950 p-5 text-zinc-100 shadow-2xl sm:p-7"
                initial={{ y: 20, scale: 0.98 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 20, scale: 0.98 }}
                onClick={(event) => event.stopPropagation()}
              >
                <header className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                      Project gallery
                    </p>
                    <h2
                      id="project-gallery-title"
                      className="mt-1 text-xl font-semibold sm:text-2xl"
                    >
                      {selectedProjectGallery.title}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      {selectedProjectGallery.media.length} project images
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectGallery(null)}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800"
                    aria-label="Close project gallery"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </header>

                <section className="mb-6">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-300">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProjectGallery.stack.map((technology) => (
                      <span
                        key={`${selectedProjectGallery.id}-${technology}`}
                        className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedProjectGallery.media.map((media, index) => (
                    <figure
                      key={media.path}
                      className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70"
                    >
                      {media.isVideo ? (
                        <video
                          src={media.src}
                          controls
                          playsInline
                          className="aspect-video w-full object-cover"
                        />
                      ) : (
                        <img
                          src={media.src}
                          alt={`${selectedProjectGallery.title} screenshot ${index + 1}`}
                          className="aspect-video w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <figcaption className="px-3 py-2 text-xs text-zinc-400">
                        Image {index + 1} of {selectedProjectGallery.media.length}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </motion.section>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

export default App