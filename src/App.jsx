import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  Heart,
  Link,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["About Me", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

const projects = [
  {
    number: "01",
    name: "PharmaSync",
    subtitle: "HopeMed Pharmacy Management System",
    description:
      "A pharmacy management system designed around everyday operations, from inventory tracking to transaction management.",
    contribution:
      "Academic team project · System development",
    tags: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "PayMongo"],
    visual: "pharma",
    icon: "＋",
    url: "https://pharmasync-hopemed.vercel.app/",
  },
  {
    number: "02",
    name: "Cardinal ResourceHub (BookIT)",
    subtitle: "Room & equipment reservations",
    description:
      "A reservation system concept for Mapúa University organization rooms and equipment, shaped through planning and coordination.",
    contribution: "Full-stack development · Project management · System planning · User acceptance testing",
    tags: ["System planning", "Coordination", "UAT"],
    visual: "resource",
    icon: "⌂",
    url: "https://mu-bookit.vercel.app/",
  },
  {
    number: "03",
    name: "MyMapúa Mobile",
    subtitle: "Student portal usability redesign",
    description:
      "A research-led redesign project exploring ways to make the Mapúa student portal experience clearer on mobile.",
    contribution: "User research · Usability evaluation · Interface improvement",
    tags: ["User research", "Usability", "Interface design"],
    visual: "mobile",
    icon: "◉",
    url: "https://mymapua-redesigned.vercel.app/",
  },
  {
    number: "04",
    name: "Vehicle Rental Database",
    subtitle: "Database-focused academic project",
    description:
      "A database project focused on organizing vehicle rental information through considered data structure and SQL.",
    contribution: "Database design · Data organization",
    tags: ["SQL", "Database design", "Data organization"],
    visual: "database",
    icon: "▤",
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: "Programming & web",
    skills: ["React", "Vite", "Node.js", "Express"],
  },
  {
    icon: Database,
    title: "Database management",
    skills: ["PostgreSQL", "SQL", "Database design", "Data organization"],
  },
  {
    icon: Sparkles,
    title: "Data & research",
    skills: ["Data analytics foundations", "User research", "Usability evaluation"],
  },
  {
    icon: BriefcaseBusiness,
    title: "Tools & platforms",
    skills: ["PayMongo", "Azure (introductory learning)"],
  },
  {
    icon: ArrowDownRight,
    title: "Coordination & documentation",
    skills: ["Project coordination", "System planning", "UAT", "Documentation"],
  },
];

const roles = [
  {
    organization: "WebMasters Guild of Mapúa",
    title: "Chief Operating Officer (Vice President)",
    period: "Oct 2026 – Present",
    location: "Philippines · On-site",
    type: "Student organization · Part-time",
    promotion: {
      title: "Chief Knowledge Officer (Secretary)",
      period: "Aug 2026 – Oct 2026",
    },
    focus: ["OPERATIONS", "LEADERSHIP", "KNOWLEDGE MANAGEMENT"],
  },
  {
    organization: "Information Systems Next-Gen",
    title: "Community Initiative Committee Head",
    period: "Aug 2026 – Present",
    location: "Philippines · On-site",
    type: "Student organization · Part-time",
    focus: ["COMMUNITY INITIATIVES", "LEADERSHIP"],
  },
  {
    organization: "Google Developer Groups on Campus – Mapúa University",
    title: "Coordinator of Data Management",
    period: "Aug 2026 – Present",
    location: "Philippines · On-site",
    type: "Student organization · Part-time",
    focus: ["DATA MANAGEMENT", "COORDINATION"],
  },
  {
    organization: "Business Operations Student Society (BOSS)",
    title: "Executive Secretary",
    period: "Sep 2025 – Jul 2026",
    location: "Philippines",
    type: "Student organization · Part-time",
    description:
      "Managed official documents and submissions, coordinated meetings, prepared records, tracked action items, and supported communication and planning across the executive board.",
    focus: ["DOCUMENTATION", "MEETING COORDINATION", "COMMUNICATION"],
  },
];

const credentials = [
  { title: "Data Analytics Essentials", issuer: "Cisco", mark: "DA" },
  { title: "English for IT: People and Quantities", issuer: "Cisco", mark: "EN" },
  { title: "Interactivity with JavaScript", issuer: "University of Michigan | Coursera", mark: "JS" },
  { title: "Oracle APEX: Foundations", issuer: "Oracle | Coursera", mark: "AP" },
  { title: "Oracle Database Foundations", issuer: "LearnQuest | Coursera", mark: "DB" },
  { title: "Information Security Fundamentals", issuer: "EC-Council | Coursera", mark: "IS" },
  { title: "Introduction to Microsoft Azure", issuer: "Microsoft", mark: "AZ" },
  { title: "Database Management Essentials", issuer: "University of Colorado | Coursera", mark: "DM" },
  { title: "Data Modeling & Warehousing Fundamentals in Data Engineering", issuer: "Coursera", mark: "DW" },
  { title: "UX Design Fundamentals", issuer: "California Institute of the Arts | Coursera", mark: "UX" },
];

function Bow({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 56 40"
      fill="none"
    >
      <path
        d="M27.8 19.7C21.6 12.4 10.1 4.1 4.7 7.6.1 10.5 9.1 25 24.9 21.3c-3.1 5.2-5.8 11.6-3 13.3 3.1 1.8 7.1-7.5 7.7-12.8 1 5.3 5.5 14.4 8.5 12.4 2.7-1.8-.6-8-4-13 15.9 2.9 24.1-12 19.4-14.6-5.7-3.1-16.5 6-22.8 13.1Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="20" r="3.1" fill="#FFFDF9" />
    </svg>
  );
}

function SatinBow({ isOpening }) {
  const distortionRef = useRef(null);

  useEffect(() => {
    if (isOpening) distortionRef.current.beginElement();
  }, [isOpening]);

  return (
    <svg
      className="entrance-bow-svg"
      viewBox="0 0 800 520"
      fill="none"
      aria-hidden="true"
      filter="url(#satin-flow)"
    >
      <defs>
        <linearGradient id="satin-left" x1="144" y1="102" x2="397" y2="281" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE8ED" />
          <stop offset=".2" stopColor="#E9AFC0" />
          <stop offset=".43" stopColor="#F8DDE5" />
          <stop offset=".67" stopColor="#CF829B" />
          <stop offset=".86" stopColor="#F1C4D0" />
          <stop offset="1" stopColor="#BA718A" />
        </linearGradient>
        <linearGradient id="satin-right" x1="656" y1="110" x2="404" y2="282" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE8ED" />
          <stop offset=".2" stopColor="#E9AFC0" />
          <stop offset=".43" stopColor="#F8DDE5" />
          <stop offset=".67" stopColor="#CF829B" />
          <stop offset=".86" stopColor="#F1C4D0" />
          <stop offset="1" stopColor="#BA718A" />
        </linearGradient>
        <linearGradient id="satin-tail-left" x1="239" y1="242" x2="301" y2="470" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EAB4C2" />
          <stop offset=".27" stopColor="#F9E2E8" />
          <stop offset=".56" stopColor="#D38CA1" />
          <stop offset=".8" stopColor="#F3CFD8" />
          <stop offset="1" stopColor="#C57B92" />
        </linearGradient>
        <linearGradient id="satin-tail-right" x1="555" y1="241" x2="493" y2="471" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EAB4C2" />
          <stop offset=".27" stopColor="#F9E2E8" />
          <stop offset=".56" stopColor="#D38CA1" />
          <stop offset=".8" stopColor="#F3CFD8" />
          <stop offset="1" stopColor="#C57B92" />
        </linearGradient>
        <linearGradient id="satin-knot" x1="358" y1="224" x2="443" y2="299" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE8ED" />
          <stop offset=".35" stopColor="#E2A3B5" />
          <stop offset=".63" stopColor="#F8DDE5" />
          <stop offset="1" stopColor="#C47B93" />
        </linearGradient>
        <filter id="bow-shadow" x="76" y="52" width="648" height="438" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <filter id="satin-flow" x="-.12" y="-.12" width="1.24" height="1.24">
          <feTurbulence type="fractalNoise" baseFrequency=".004 .009" numOctaves="1" seed="7" result="satin-folds" />
          <feDisplacementMap in="SourceGraphic" in2="satin-folds" scale="0" xChannelSelector="R" yChannelSelector="G">
            <animate
              ref={distortionRef}
              attributeName="scale"
              values="0;6;22;34;0"
              keyTimes="0;.2;.68;.88;1"
              dur="4.2s"
              begin="indefinite"
              fill="freeze"
            />
          </feDisplacementMap>
        </filter>
      </defs>
      <ellipse className="bow-ground-shadow" cx="400" cy="429" rx="236" ry="25" fill="#8D596B" opacity=".19" filter="url(#bow-shadow)" />
      <g className="bow-tail bow-tail-left">
        <path d="M376 253C343 268 300 292 268 327C239 359 208 409 181 460C223 441 269 446 308 477C331 427 352 373 370 327C382 297 389 273 391 256L376 253Z" fill="url(#satin-tail-left)" />
        <path d="M181 460L204 418C226 424 245 435 261 451C235 447 208 450 181 460Z" fill="#C77B92" opacity=".7" />
        <path d="M366 270C331 306 285 379 247 446" stroke="#FFF4F6" strokeWidth="5" strokeLinecap="round" opacity=".47" />
        <path d="M376 273C357 331 335 391 307 448" stroke="#9E5E74" strokeWidth="4" strokeLinecap="round" opacity=".18" />
        <g className="bow-lace" fill="none" stroke="#FFF9F5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M370 266C323 290 266 348 220 425" strokeWidth="2" strokeDasharray="1 8" />
          <path d="M251 334C280 348 303 367 321 389" strokeWidth="1.5" opacity=".68" />
        </g>
        <path className="bow-shine" d="M350 264C304 299 254 371 220 431" fill="none" stroke="#FFFDF9" strokeWidth="3" strokeLinecap="round" opacity=".34" />
      </g>
      <g className="bow-tail bow-tail-right">
        <path d="M424 253C457 268 500 292 532 327C561 359 592 409 619 460C577 441 531 446 492 477C469 427 448 373 430 327C418 297 411 273 409 256L424 253Z" fill="url(#satin-tail-right)" />
        <path d="M619 460L596 418C574 424 555 435 539 451C565 447 592 450 619 460Z" fill="#C77B92" opacity=".7" />
        <path d="M434 270C469 306 515 379 553 446" stroke="#FFF4F6" strokeWidth="5" strokeLinecap="round" opacity=".47" />
        <path d="M424 273C443 331 465 391 493 448" stroke="#9E5E74" strokeWidth="4" strokeLinecap="round" opacity=".18" />
        <g className="bow-lace" fill="none" stroke="#FFF9F5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M430 266C477 290 534 348 580 425" strokeWidth="2" strokeDasharray="1 8" />
          <path d="M549 334C520 348 497 367 479 389" strokeWidth="1.5" opacity=".68" />
        </g>
        <path className="bow-shine" d="M450 264C496 299 546 371 580 431" fill="none" stroke="#FFFDF9" strokeWidth="3" strokeLinecap="round" opacity=".34" />
      </g>
      <g className="bow-loop bow-loop-left">
        <path d="M389 250C342 223 288 172 230 136C186 109 122 90 104 118C82 154 133 224 188 258C247 295 320 301 388 273L389 250Z" fill="url(#satin-left)" />
        <path d="M386 252C330 240 266 225 217 201C170 178 127 148 105 121" stroke="#FFF6F7" strokeWidth="8" strokeLinecap="round" opacity=".49" />
        <path d="M374 269C309 285 251 277 199 251" stroke="#A85F79" strokeWidth="7" strokeLinecap="round" opacity=".25" />
        <path d="M386 246C345 201 298 155 251 130" stroke="#FFF9F8" strokeWidth="3" strokeLinecap="round" opacity=".72" />
        <path d="M363 266C308 248 260 219 224 188" stroke="#9F5C74" strokeWidth="4" strokeLinecap="round" opacity=".22" />
        <g className="bow-lace" fill="none" stroke="#FFF9F5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M116 126C164 117 222 159 259 193C302 232 343 251 378 257" strokeWidth="2" strokeDasharray="1 8" />
          <path d="M140 151C187 190 248 232 315 254" strokeWidth="1.5" opacity=".68" />
        </g>
        <path className="bow-shine" d="M150 119C191 106 273 151 340 212" fill="none" stroke="#FFFDF9" strokeWidth="4" strokeLinecap="round" opacity=".52" />
      </g>
      <g className="bow-loop bow-loop-right">
        <path d="M411 250C458 223 512 172 570 136C614 109 678 90 696 118C718 154 667 224 612 258C553 295 480 301 412 273L411 250Z" fill="url(#satin-right)" />
        <path d="M414 252C470 240 534 225 583 201C630 178 673 148 695 121" stroke="#FFF6F7" strokeWidth="8" strokeLinecap="round" opacity=".49" />
        <path d="M426 269C491 285 549 277 601 251" stroke="#A85F79" strokeWidth="7" strokeLinecap="round" opacity=".25" />
        <path d="M414 246C455 201 502 155 549 130" stroke="#FFF9F8" strokeWidth="3" strokeLinecap="round" opacity=".72" />
        <path d="M437 266C492 248 540 219 576 188" stroke="#9F5C74" strokeWidth="4" strokeLinecap="round" opacity=".22" />
        <g className="bow-lace" fill="none" stroke="#FFF9F5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M684 126C636 117 578 159 541 193C498 232 457 251 422 257" strokeWidth="2" strokeDasharray="1 8" />
          <path d="M660 151C613 190 552 232 485 254" strokeWidth="1.5" opacity=".68" />
        </g>
        <path className="bow-shine" d="M650 119C609 106 527 151 460 212" fill="none" stroke="#FFFDF9" strokeWidth="4" strokeLinecap="round" opacity=".52" />
      </g>
      <g className="bow-center">
        <path d="M372 225C385 217 416 216 429 225C438 239 441 269 431 287C416 300 384 300 369 287C359 269 362 239 372 225Z" fill="url(#satin-knot)" />
        <path d="M373 232C387 242 410 242 429 231" stroke="#FFF7F7" strokeWidth="5" strokeLinecap="round" opacity=".6" />
        <path d="M370 282C386 272 415 272 432 283" stroke="#9F5C74" strokeWidth="4" strokeLinecap="round" opacity=".24" />
        <path d="M401 224C395 245 395 275 401 294" stroke="#FFF8F7" strokeWidth="3" strokeLinecap="round" opacity=".37" />
        <g className="bow-lace" fill="none" stroke="#FFF9F5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M375 237C387 231 413 231 426 237M375 278C389 284 412 284 426 278" strokeWidth="1.5" strokeDasharray="1 5" />
          <circle cx="388" cy="252" r="2" fill="#FFF9F5" stroke="none" />
          <circle cx="400" cy="249" r="2.4" fill="#FFFDF9" stroke="none" />
          <circle cx="412" cy="252" r="2" fill="#FFF9F5" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

function LaceCorner({ className }) {
  return (
    <svg className={`lace-corner ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4H59M4 4V59" strokeWidth="1.2" />
        <path d="M9 10C25 10 29 24 42 27C29 32 25 46 10 48M10 10C10 25 24 30 27 43C32 29 46 25 48 10" strokeWidth=".8" />
        <path d="M14 5C16 20 24 26 38 30M5 14C20 16 26 24 30 38M4 54C22 50 31 41 35 31M54 4C50 22 41 31 31 35" strokeWidth=".7" />
        <path d="M4 66C21 65 29 57 36 44M66 4C65 21 57 29 44 36" strokeWidth=".7" strokeDasharray="1 3" />
        <path d="M19 11C24 7 31 8 34 14C40 11 47 15 46 21C52 24 51 31 46 34C49 40 44 46 38 45C35 52 28 51 25 46C19 49 13 44 14 38C8 35 9 28 14 25C11 19 14 14 19 11Z" strokeWidth=".9" />
        <circle cx="30" cy="29" r="4" strokeWidth=".8" />
        <circle cx="30" cy="17" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="42" cy="29" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="30" cy="41" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="29" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="5" cy="5" r="2" fill="#fffdf9" strokeWidth=".8" />
      </g>
      <g fill="currentColor">
        <circle cx="12" cy="59" r="1.2" /><circle cx="20" cy="57" r="1" />
        <circle cx="59" cy="12" r="1.2" /><circle cx="57" cy="20" r="1" />
      </g>
    </svg>
  );
}

function RibbonEntrance({ isOpening, onOpen, onAnimationEnd }) {
  return (
    <section
      className={`entrance-screen${isOpening ? " is-opening" : ""}`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onAnimationEnd();
      }}
      aria-label="Portfolio introduction"
    >
      <div className="entrance-glitter" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <span className="glitter-star" key={index} />)}
      </div>
      <div className="entrance-border" aria-hidden="true">
        <LaceCorner className="lace-top-left" />
        <LaceCorner className="lace-top-right" />
        <LaceCorner className="lace-bottom-left" />
        <LaceCorner className="lace-bottom-right" />
      </div>
      <p className="entrance-eyebrow"><span>AVRIY DIVINE MERCADO</span><i /> A PERSONAL PORTFOLIO</p>
      <div className="entrance-content">
        <h1>A little something <em>about me.</em></h1>
        <p className="entrance-intro">A little world of creativity, technology,<br className="desktop-break" /> and everything in between.</p>
        <button
          className="entrance-bow-button"
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          aria-label="Untie the ribbon and enter Avriy's portfolio"
        >
          <span className="entrance-bow-wrap"><SatinBow isOpening={isOpening} /></span>
          <span className="entrance-sparkle sparkle-a" aria-hidden="true">✦</span>
          <span className="entrance-sparkle sparkle-b" aria-hidden="true">✧</span>
          <span className="entrance-sparkle sparkle-c" aria-hidden="true">✳</span>
          <span className="entrance-sparkle sparkle-d" aria-hidden="true">✦</span>
          <span className="entrance-heart heart-a" aria-hidden="true">♡</span>
          <span className="entrance-heart heart-b" aria-hidden="true">♡</span>
        </button>
        <p className="entrance-instruction"><span /> Untie the ribbon to explore <b>♡</b> <span /></p>
      </div>
      <p className="entrance-footer"><span>CREATIVITY</span><i>·</i><span>TECHNOLOGY</span><i>·</i><span>EVERYTHING IN BETWEEN</span></p>
    </section>
  );
}

function SectionHeading({ eyebrow, title, note, id }) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function ProjectArtwork({ project }) {
  return (
    <div className={`project-art ${project.visual}`} aria-label={`${project.name} visual placeholder`}>
      <div className="art-topline">
        <span className="art-brand"><span>✳</span> {project.name}</span>
        <span className="art-window"><i /><i /><i /></span>
      </div>
      <div className="art-content">
        {project.visual === "pharma" && (
          <>
            <div className="art-sidebar"><b>HM</b><span /><span /><span /><span /></div>
            <div className="pharma-dashboard">
              <span className="art-caption">INVENTORY OVERVIEW</span>
              <strong>Good morning, team <span>♡</span></strong>
              <div className="metric-row"><i /><i /><i /></div>
              <div className="chart-card"><span /><span /><span /><span /><span /><span /><span /></div>
            </div>
          </>
        )}
        {project.visual === "resource" && (
          <div className="resource-board">
            <span className="art-caption">RESERVATION DESK</span>
            <strong>Find your space.</strong>
            <div className="resource-filter">⌕ &nbsp; Search rooms & equipment</div>
            <div className="room-grid"><i>✳<small>Study room</small></i><i>⌂<small>Meeting room</small></i><i>▤<small>Equipment</small></i></div>
          </div>
        )}
        {project.visual === "mobile" && (
          <div className="phone-pair">
            <div className="phone old"><div className="phone-notch" /><span className="phone-label">BEFORE</span><b>MyMapúa</b><i /><i /><i /><i /></div>
            <ArrowRight className="phone-arrow" size={22} />
            <div className="phone new"><div className="phone-notch" /><span className="phone-label">AFTER</span><b>Hi, Avriy <span>♡</span></b><small>Your campus, at a glance.</small><i /><i /><i /></div>
          </div>
        )}
        {project.visual === "database" && (
          <div className="database-scene">
            <span className="art-caption">VEHICLE RENTAL · DATA MODEL</span>
            <div className="db-tables">
              <div><b>TABLE 01</b><span>field 01</span><span>field 02</span><span>field 03</span></div>
              <ArrowRight size={20} />
              <div><b>TABLE 02</b><span>field 01</span><span>field 02</span><span>field 03</span></div>
              <ArrowRight size={20} />
              <div><b>TABLE 03</b><span>field 01</span><span>field 02</span><span>field 03</span></div>
            </div>
            <div className="sql-line"><span>SELECT</span> fields <span>FROM</span> tables;</div>
          </div>
        )}
      </div>
      <span className="art-index">{project.number}</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (!hasEntered) return undefined;

    const elements = document.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [hasEntered]);

  const closeMenu = () => setMenuOpen(false);
  const openPortfolio = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasEntered(true);
      return;
    }
    setIsOpening(true);
  };

  return (
    hasEntered ? <div className="portfolio-reveal">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Avriy Divine Mercado home">
          <span className="monogram">A</span>
          <span className="wordmark-name">Avriy Divine Mercado<small>IT · DATA · DIGITAL</small></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="hero-kicker"><span className="status-dot" /> THIRD-YEAR BSIT · MAPÚA UNIVERSITY</p>
              <h1>Hello, I’m<br /><em>Avriy!</em><span className="hello-heart">♡</span></h1>
              <p className="hero-deck">An IT student passionate about technology, data, and creating meaningful digital solutions.</p>
              <p className="hero-degree">BS INFORMATION TECHNOLOGY <span>—</span> ENTERPRISE DATA MANAGEMENT</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">View my projects <ArrowDownRight size={16} /></a>
                <a className="button button-outline" href="/resume-placeholder.txt" download>Download resume <Download size={15} /></a>
              </div>
              <div className="hero-footnote"><span>01</span><i /> A LITTLE LOGIC, A LITTLE LOVELINESS.</div>
            </div>
            <div className="hero-portrait-wrap" data-reveal>
              <div className="portrait-frame">
                <div className="portrait-top"><span>THE PERSON BEHIND THE PROJECTS</span><span>♡</span></div>
                <div className="portrait-art">
                  <img className="portrait-photo" src="/personal_picture.png" alt="Portrait of Avriy Divine Mercado" />
                </div>
                <div className="portrait-caption"><span>AVRIY DIVINE MERCADO</span><span>FIG. 01</span></div>
              </div>
              <span className="portrait-stamp">DATA<br />WITH<br /><i>INTENTION</i></span>
            </div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <span className="hero-watermark">AD<span>.</span></span>
        </section>

        <section className="intro-strip" aria-label="Portfolio introduction">
          <div className="intro-strip-inner">
            <span>SYSTEMS THINKING</span><i>✳</i><span>DATA-DRIVEN</span><i>✳</i><span>CLEAR COMMUNICATION</span><i>✳</i><span>CONTINUOUS IMPROVEMENT</span>
          </div>
        </section>

        <section className="about section-shell" id="about">
          <div className="about-side" data-reveal>
            <p className="eyebrow">A NOTE ABOUT ME <span>02 / 06</span></p>
            <div className="about-illustration" aria-hidden="true">
              <div className="about-illustration-card"><span className="illus-label">THOUGHTFULLY<br />IN THE MAKING</span><div className="illus-flower">✿</div><Bow className="illus-bow" /><span className="illus-spark">✦</span></div>
              <p>learning in layers <span>♡</span></p>
            </div>
          </div>
          <div className="about-copy" data-reveal>
            <h2>People, patterns,<br /><em>and possibilities.</em></h2>
            <p className="about-lead">I’m a third-year BSIT student at Mapúa University, specializing in Enterprise Data Management.</p>
            <p>I’m drawn to the way technology can make everyday work clearer and more useful. I enjoy exploring data, understanding a problem from the user’s point of view, and helping bring a project from an early idea into a thoughtful solution.</p>
            <p>Alongside my coursework and academic projects, student organization roles have given me room to grow in coordination, communication, and keeping details moving. I’m still learning—and that’s part of what I love about this field.</p>
            <a className="text-link" href="#contact">A little more about my journey <ArrowRight size={15} /></a>
          </div>
          <div className="about-facts" data-reveal>
            <div><span>01</span><p>FOCUS</p><b>Enterprise Data<br />Management</b></div>
            <div><span>02</span><p>EXPLORING</p><b>Analytics · Systems<br />· Digital experiences</b></div>
            <div><span>03</span><p>STUDYING AT</p><b>Mapúa University</b></div>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-shell">
            <div data-reveal><SectionHeading eyebrow="SELECTED ACADEMIC WORK · 03 / 06" title={<>A few things I’ve<br /><em>been building.</em></>} note="A collection of coursework and collaborative projects that reflect what I’m curious about right now." /></div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" data-reveal key={project.name}>
                  <ProjectArtwork project={project} />
                  <div className="project-content">
                    <div className="project-heading-row"><div><p>{project.subtitle}</p><h3>{project.name}</h3></div><span className="project-symbol">{project.icon}</span></div>
                    <p className="project-description">{project.description}</p>
                    <p className="contribution"><span>MY CONTRIBUTION</span>{project.contribution}</p>
                    <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <a
                      className="project-link"
                      href={project.url ?? "#contact"}
                      target={project.url ? "_blank" : undefined}
                      rel={project.url ? "noreferrer" : undefined}
                      aria-label={project.url ? `Visit ${project.name}` : `Ask me about ${project.name}`}
                    >
                      {project.url ? "Visit project" : "View project"} <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="project-disclaimer"><Sparkles size={14} /> Project visuals are illustrative placeholders. Ask me for more details about my work.</p>
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <div data-reveal><SectionHeading eyebrow="WHAT I’M WORKING WITH · 04 / 06" title={<>Tools for curious<br /><em>problem-solvers.</em></>} note="A growing toolkit, shaped by class projects, student organizations, and a lot of learning by doing." /></div>
          <div className="skills-layout">
            <div className="skills-intro" data-reveal><span className="skills-flower">✿</span><p>MY TOOLKIT, SO FAR</p><span>Growing steadily,<br />one project at a time.</span></div>
            <div className="skill-groups">
              {skillGroups.map(({ icon: Icon, title, skills }) => (
                <div className="skill-group" key={title}>
                  <div className="skill-title"><Icon size={16} strokeWidth={1.6} /><h3>{title}</h3></div>
                  <div className="tag-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-shell">
            <div data-reveal><SectionHeading eyebrow="LEADERSHIP & INVOLVEMENT · 05 / 06" title={<>Learning by<br /><em>showing up.</em></>} note="Student organizations and project work have helped me practice collaboration, coordination, and responsibility." /></div>
            <div className="experience-layout">
              <div className="experience-aside" data-reveal>
                <div className="experience-note"><span>✳</span><p>Good work is rarely a solo act.</p><small>COLLABORATION, ALWAYS.</small></div>
                <div className="experience-caption">INVOLVEMENT<br />& PROJECTS<br /><i>— IN PROGRESS</i></div>
              </div>
              <div className="timeline">
                {roles.map((role, index) => (
                  <article className="timeline-item" data-reveal key={`${role.organization}-${role.title}`}>
                    <div className="timeline-marker"><span>0{index + 1}</span></div>
                    <div className="timeline-content">
                      <p>{role.type}</p><h3>{role.organization}</h3><span className="role-title">{role.title}</span>
                      <p className="role-meta">{role.period} · {role.location}</p>
                      {role.promotion && (
                        <p className="role-promotion">
                          <span>PROMOTED FROM</span> {role.promotion.title} · {role.promotion.period}
                        </p>
                      )}
                      {role.description && <p className="role-description">{role.description}</p>}
                      <div className="role-focus">{role.focus.map((item) => <span key={item}>{item}</span>)}</div>
                    </div>
                    <ArrowUpRight className="timeline-arrow" size={17} />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="learning-section section-shell" id="certifications">
          <div data-reveal><SectionHeading eyebrow="CERTIFICATIONS & LEARNING · 06 / 06" title={<>Always room<br /><em>to learn more.</em></>} note="Courses and learning experiences that are adding new perspectives to my IT studies." /></div>
          <div className="learning-grid">
            {credentials.map((credential, index) => (
              <article className="credential-card" data-reveal key={credential.title}>
                <div className="credential-top"><span>0{index + 1} / LEARNING</span><span>↗</span></div>
                <div className="credential-mark">{credential.mark}<span>✳</span></div>
                <div><p>{credential.issuer}</p><h3>{credential.title}</h3></div>
                <a href="#contact" aria-label={`Ask about ${credential.title}`}>Credential details <ExternalLink size={13} /></a>
              </article>
            ))}
          </div>
          <p className="learning-note"><span>♡</span> Credential links are placeholders—I'll add verified details as I update my portfolio.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orbit orbit-left" /><div className="contact-orbit orbit-right" />
          <div className="contact-inner" data-reveal>
            <p className="eyebrow">THE NEXT GOOD CONVERSATION</p>
            <span className="contact-heart">♡</span>
            <h2>Have a project<br />or opportunity <em>in mind?</em></h2>
            <p className="contact-intro">I’d love to hear what you’re working on. Whether it’s an internship, a collaboration, or a conversation about technology and data—my inbox is open.</p>
            <a className="button button-light" href="mailto:avriy.mercado06@gmail.com">Say hello <Mail size={16} /></a>
            <div className="contact-details">
              <a href="mailto:avriy.mercado06@gmail.com"><Mail size={15} /><span>EMAIL</span> avriy.mercado06@gmail.com <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/in/avriy-mercado/" target="_blank" rel="noreferrer"><Link size={15} /><span>LINKEDIN</span> Avriy Mercado <ArrowUpRight size={13} /></a>
              <a href="https://github.com/Divinely06" target="_blank" rel="noreferrer"><Code2 size={15} /><span>GITHUB</span> Divinely06 <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-mark" href="#home">A<span>.</span></a>
        <p>Made with curiosity, care <Heart size={12} fill="currentColor" /> & a little code.</p>
        <a href="/resume-placeholder.txt" download>RESUME <Download size={12} /></a>
        <span>© 2026 AVRIY DIVINE MERCADO</span>
      </footer>
    </div> : (
      <RibbonEntrance
        isOpening={isOpening}
        onOpen={openPortfolio}
        onAnimationEnd={() => setHasEntered(true)}
      />
    )
  );
}

export default App;
