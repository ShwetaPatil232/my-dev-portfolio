"use client";

import React, { useState, useEffect } from "react";
import {
  Code2,
  ExternalLink,
  ArrowUpRight,
  Terminal,
  X,
  Mail,
  Send,
  FileText,
  Award,
  Layers,
  User,
  MessageSquare,
  Share2,
  CheckCircle2,
  Sparkles,
  Download,
  Gauge,
  GraduationCap,
  MapPin,
  Briefcase,
  Star,
  GitFork,
  Loader2,
  AlertCircle,
  Menu,
} from "lucide-react";

const RESUME_URL = "/Shweta_Patil_Resume.pdf";
const RESUME_FILENAME = "Shweta_Patil_Resume.pdf";

async function isValidPdfBlob(blob: Blob): Promise<boolean> {
  if (blob.size < 100) return false;
  const headerBuffer = await blob.slice(0, 5).arrayBuffer();
  const headerText = new TextDecoder("ascii").decode(headerBuffer);
  return headerText === "%PDF-";
}

async function downloadResumePdf(
  url: string = RESUME_URL,
  filename: string = RESUME_FILENAME,
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "application/pdf" },
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `Resume file not found (${response.status}). Make sure public/Shweta_Patil_Resume.pdf is pushed to GitHub.`,
      };
    }

    const blob = await response.blob();
    const valid = await isValidPdfBlob(blob);

    if (!valid) {
      return {
        ok: false,
        message:
          "Server returned a non-PDF file. Check Vercel rewrites and confirm public/Shweta_Patil_Resume.pdf exists with exact case.",
      };
    }

    const pdfBlob =
      blob.type === "application/pdf"
        ? blob
        : new Blob([blob], { type: "application/pdf" });

    const objectUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    link.rel = "noopener noreferrer";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

    return {
      ok: true,
      message: `${filename} downloaded successfully.`,
    };
  } catch {
    return {
      ok: false,
      message: "Unable to download resume right now. Please try again.",
    };
  }
}

function GithubIcon({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/* Deep Night Sky with Twinkling Stars & Periodic Shooting Stars */
function StarfieldBackground() {
  const stars = [
    { top: "6%", left: "12%", size: "w-0.5 h-0.5", opacity: "opacity-60", delay: "0s" },
    { top: "14%", left: "28%", size: "w-1 h-1", opacity: "opacity-80", delay: "1.2s" },
    { top: "9%", left: "48%", size: "w-0.5 h-0.5", opacity: "opacity-50", delay: "0.5s" },
    { top: "18%", left: "72%", size: "w-1 h-1", opacity: "opacity-75", delay: "2.1s" },
    { top: "7%", left: "88%", size: "w-0.5 h-0.5", opacity: "opacity-60", delay: "1.5s" },
    { top: "24%", left: "8%", size: "w-1 h-1", opacity: "opacity-70", delay: "0.8s" },
    { top: "29%", left: "35%", size: "w-0.5 h-0.5", opacity: "opacity-45", delay: "2.6s" },
    { top: "22%", left: "61%", size: "w-0.5 h-0.5", opacity: "opacity-65", delay: "1.1s" },
    { top: "31%", left: "84%", size: "w-1 h-1", opacity: "opacity-80", delay: "0.3s" },
    { top: "41%", left: "16%", size: "w-0.5 h-0.5", opacity: "opacity-55", delay: "1.9s" },
    { top: "38%", left: "52%", size: "w-1 h-1", opacity: "opacity-70", delay: "2.4s" },
    { top: "46%", left: "77%", size: "w-0.5 h-0.5", opacity: "opacity-60", delay: "0.7s" },
    { top: "44%", left: "94%", size: "w-1 h-1", opacity: "opacity-75", delay: "1.4s" },
    { top: "55%", left: "9%", size: "w-1 h-1", opacity: "opacity-65", delay: "2.8s" },
    { top: "59%", left: "31%", size: "w-0.5 h-0.5", opacity: "opacity-50", delay: "1.0s" },
    { top: "53%", left: "66%", size: "w-1 h-1", opacity: "opacity-85", delay: "0.2s" },
    { top: "64%", left: "89%", size: "w-0.5 h-0.5", opacity: "opacity-55", delay: "2.2s" },
    { top: "71%", left: "21%", size: "w-0.5 h-0.5", opacity: "opacity-70", delay: "1.6s" },
    { top: "75%", left: "46%", size: "w-1 h-1", opacity: "opacity-60", delay: "0.9s" },
    { top: "69%", left: "74%", size: "w-0.5 h-0.5", opacity: "opacity-75", delay: "2.5s" },
    { top: "82%", left: "11%", size: "w-1 h-1", opacity: "opacity-65", delay: "0.4s" },
    { top: "86%", left: "39%", size: "w-0.5 h-0.5", opacity: "opacity-55", delay: "1.8s" },
    { top: "81%", left: "63%", size: "w-1 h-1", opacity: "opacity-80", delay: "2.9s" },
    { top: "89%", left: "85%", size: "w-0.5 h-0.5", opacity: "opacity-65", delay: "1.3s" },
    { top: "94%", left: "27%", size: "w-1 h-1", opacity: "opacity-70", delay: "0.6s" },
    { top: "92%", left: "55%", size: "w-0.5 h-0.5", opacity: "opacity-50", delay: "2.0s" },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05050a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(124,58,237,0.12),transparent_55%),radial-gradient(ellipse_at_80%_75%,rgba(79,70,229,0.10),transparent_55%)]" />

      {stars.map((star, idx) => (
        <span
          key={idx}
          style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          className={`absolute rounded-full bg-white ${star.size} ${star.opacity} animate-pulse`}
        />
      ))}

      <span
        className="shooting-star"
        style={{ top: "8%", left: "82%", animationDelay: "1s", animationDuration: "6s" }}
      />
      <span
        className="shooting-star"
        style={{ top: "22%", left: "95%", animationDelay: "4.5s", animationDuration: "7.5s" }}
      />
      <span
        className="shooting-star"
        style={{ top: "5%", left: "58%", animationDelay: "8s", animationDuration: "6.5s" }}
      />
    </div>
  );
}

type RoleKey = "all" | "cpp" | "java" | "python";

const ROLE_CONFIGS: Record<
  RoleKey,
  {
    label: string;
    headline: string;
    tagline: string;
    badgeTag: string;
    terminalLangs: string;
    terminalFocus: string;
    benchmarks: {
      metric: string;
      label: string;
      sub: string;
      barWidth: string;
    }[];
  }
> = {
  all: {
    label: "All Roles",
    headline:
      "Software Engineer | C++ Systems, Java Backend & Python Development",
    tagline:
      "Software Engineer with experience in Modern C++, Java, and Python development, specializing in low-latency systems, distributed architectures, and scalable backend platforms. Experienced in trading and financial systems including EMS, OEMS, and FX platforms covering Spot, Swap, NDF, and Equities workflows. Strong foundation in Data Structures, Algorithms, Object-Oriented Design, System Design, and performance optimization.",
    badgeTag: "C++20 • JAVA • PYTHON",
    terminalLangs: "Modern C++ (11/14/17/20), Java, Python, SQL",
    terminalFocus:
      "EMS/OEMS & FX Trading Systems, Spring Boot APIs & Low-Latency Tooling",
    benchmarks: [
      { metric: "Low-Latency", label: "Concurrent Architecture", sub: "Modern C++20, STL & POSIX Sockets", barWidth: "94%" },
      { metric: "FIX 4.4", label: "EMS / OEMS & FX Workflows", sub: "Order Matching, Routing & QuickFIX/J", barWidth: "95%" },
      { metric: "C++ / Java", label: "Core Systems Stack", sub: "Multithreading, STL & Spring Boot", barWidth: "92%" },
      { metric: "9.52", label: "B.Tech CGPA (/10)", sub: "Computer Engineering", barWidth: "95%" },
    ],
  },
  cpp: {
    label: "C++ Systems",
    headline: "C++ Software Engineer — Low-Latency & Multithreading",
    tagline:
      "Developing price-time priority order matching engines, OpenSSL socket servers, and rule-engine modules in Modern C++. Focused on deterministic execution, memory efficiency, and concurrent processing for EMS/OEMS trading environments.",
    badgeTag: "C++20 • STL • SOCKETS",
    terminalLangs: "Modern C++ (11/14/17/20), STL, POSIX Sockets, OpenSSL",
    terminalFocus: "Order Matching Engines, Rule Modules & Networked Systems",
    benchmarks: [
      { metric: "O(log N)", label: "Price-Time Matching", sub: "Priority Queue Order Book", barWidth: "95%" },
      { metric: "TLS / SSL", label: "Encrypted File Server", sub: "POSIX Sockets + OpenSSL", barWidth: "90%" },
      { metric: "Multi-Core", label: "Concurrent Processing", sub: "Thread Pools & Burst Throttling", barWidth: "92%" },
      { metric: "C++ Rules", label: "Production Rule Engine", sub: "EMS / OEMS Trading Scenarios", barWidth: "89%" },
    ],
  },
  java: {
    label: "Java Backend",
    headline: "Java Backend Engineer — Spring Boot & FIX Protocol",
    tagline:
      "Architecting modular Spring Boot REST APIs, QuickFIX/J trade simulators, and post-trade reconciliation engines backed by PostgreSQL and MySQL with transactional integrity and auditability.",
    badgeTag: "JAVA • SPRING BOOT • FIX",
    terminalLangs: "Java, Spring Boot, QuickFIX/J, PostgreSQL, MySQL",
    terminalFocus: "Backend Microservices, FIX 4.2/4.4 Flows & Trade Reconciliation",
    benchmarks: [
      { metric: "FIX 4.2/4.4", label: "Order Execution Flow", sub: "NewOrderSingle → ExecReport", barWidth: "94%" },
      { metric: "ACID", label: "Banking Ledger APIs", sub: "Rollback & Audit Logging", barWidth: "91%" },
      { metric: "100%", label: "Trade Reconciliation", sub: "CSV & FIX Replay Matching", barWidth: "96%" },
      { metric: "Docker", label: "Containerized Services", sub: "Layered Architecture & OpenAPI", barWidth: "88%" },
    ],
  },
  python: {
    label: "Python & Data",
    headline: "Python Backend & Performance Systems Engineer",
    tagline:
      "Building high-throughput latency analytics suites, FastAPI services, and automated regression pipelines in Python and Shell to profile millions of trading flows across EMS/OEMS platforms.",
    badgeTag: "PYTHON • FASTAPI • LINUX",
    terminalLangs: "Python, FastAPI, Flask, Streamlit, Shell Scripting",
    terminalFocus: "Telemetry Pipelines, REST Services & Automated Benchmarking",
    benchmarks: [
      { metric: "200+", label: "Trader Apps Profiled", sub: "Multi-Trader Latency Suite", barWidth: "94%" },
      { metric: "50%", label: "Faster Release Cycles", sub: "Automated Sanity & Regression", barWidth: "90%" },
      { metric: "FastAPI", label: "Async Backend APIs", sub: "Python, SQL & REST Services", barWidth: "89%" },
      { metric: "Shell + Py", label: "Linux Automation", sub: "Log Parsing & Telemetry", barWidth: "91%" },
    ],
  },
};

const PORTFOLIO_DATA = {
  name: "Shweta Patil",
  initials: "SP",
  location: "Pune, Maharashtra, India",
  email: "shwetar.patil.23@gmail.com",
  socials: {
    github: "https://github.com/ShwetaPatil232",
    linkedin: "https://linkedin.com/in/shweta-patil232",
    leetcode: "https://leetcode.com/u/Srp232/",
    resume: RESUME_URL,
    resumeFilename: RESUME_FILENAME,
  },
  experience: [
    {
      company: "FlexTrade Systems Inc.",
      role: "Software Development Engineer in Test (SDET)",
      period: "June 2023 – Present · Pune, Maharashtra",
      promotionNote: "Promoted from Associate SDET (Mar 2026)",
      bullets: [
        "Designed and developed a scalable performance benchmarking platform using Python, Shell, and Streamlit, enabling latency analysis across millions of trading workflows.",
        "Engineered benchmarking solutions supporting 200+ trader applications, enabling large-scale performance analysis, bottleneck detection, and system optimization.",
        "Developed C++ rule-engine modules to support trading workflows, business rules, validation logic, and workflow automation.",
        "Collaborated with backend engineering teams to identify architectural bottlenecks, improve system performance, and enhance platform scalability.",
        "Worked extensively with EMS, OEMS, and FX trading platforms supporting Spot, Swap, NDF, and Equities trading workflows.",
        "Built automation frameworks and reusable tooling to streamline validation, reporting, and operational workflows across trading systems.",
        "Automated regression and validation pipelines, reducing execution time by 50% and improving software quality and release confidence.",
      ],
      tags: ["C++", "Python", "Shell", "Streamlit", "Trading Systems"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Engineering",
      institution: "Godavari Foundation’s Godavari College of Engineering, Jalgaon",
      period: "July 2019 – July 2022",
      score: "CGPA: 9.52 / 10",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Smt. Sharadchandrika Suresh Patil Institute of Technology, Chopda",
      period: "June 2016 – June 2019",
      score: "85.25%",
    },
  ],
  projects: [
    {
      title: "MatchX — Trade Order Matching Engine",
      category: "cpp",
      stars: 24,
      forks: 6,
      summary:
        "High-frequency backend order matching engine built in C++ using price-time priority, STL priority queues, and multithreading.",
      details:
        "Developed a concurrent order book engine matching buy/sell orders via price-time priority. Implemented burst-mode simulation, throttling logic, and timestamped execution logging to mimic exchange-grade performance under load.",
      tags: ["C++", "STL", "Multithreading", "File I/O"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
    {
      title: "VaultCore — Modular Banking System",
      category: "java",
      stars: 19,
      forks: 5,
      summary:
        "RESTful banking backend with account creation, fund transfers, rollback simulation, and audit trail logging.",
      details:
        "Built with layered architecture (DTO → Service → Repository) using Java, Spring Boot, and MySQL. Integrated Swagger UI and Docker for seamless API documentation and containerized deployment.",
      tags: ["Java", "Spring Boot", "MySQL", "Swagger", "Docker"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
    {
      title: "FixSimX — FIX Protocol Trade Simulator",
      category: "java",
      stars: 22,
      forks: 7,
      summary:
        "Institutional FIX 4.2/4.4 trade flow simulator supporting latency injection, retry logic, and tag validation.",
      details:
        "Simulated NewOrderSingle → ExecutionReport message exchanges with QuickFIX/J, socket programming, and Logback telemetry for benchmarking high-volume trading environments.",
      tags: ["Java", "QuickFIX/J", "Socket Programming", "Logback"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
    {
      title: "FixReconX — FIX Trade Reconciliation Engine",
      category: "java",
      stars: 17,
      forks: 4,
      summary:
        "Post-trade reconciliation service comparing FIX ExecutionReports against internal PostgreSQL trade logs.",
      details:
        "Parsed FIX ExecutionReports to flag quantity, price, or timestamp discrepancies with resolution tracking, CSV bulk ingestion, and FIX replay workflows.",
      tags: ["Java", "Spring Boot", "PostgreSQL", "QuickFIX/J"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
    {
      title: "SecureXfer — Secure File Transfer Server",
      category: "cpp",
      stars: 21,
      forks: 5,
      summary:
        "Multi-client TCP file transfer server in C++ featuring OpenSSL encryption, checksum verification, and retry logic.",
      details:
        "Built a POSIX socket server using worker threads to handle simultaneous encrypted uploads/downloads with packet integrity checks and transfer history logging.",
      tags: ["C++", "POSIX Sockets", "OpenSSL", "Multithreading"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
    {
      title: "Multi-Trader Latency Analytics Suite",
      category: "python",
      stars: 28,
      forks: 8,
      summary:
        "Interactive performance benchmarking dashboard built with Python, Streamlit, and Shell across millions of trading flows.",
      details:
        "Aggregates execution latency across 200+ trader applications to visualize bottlenecks, compare release builds, and accelerate regression cycles.",
      tags: ["Python", "Streamlit", "Shell", "FastAPI", "ReactJS"],
      codeUrl: "https://github.com/ShwetaPatil232",
      liveUrl: "https://github.com/ShwetaPatil232",
    },
  ],
  certificates: [
    {
      title: "C++20 Masterclass",
      issuer: "Modern C++ & Systems Programming",
      date: "2025",
      credentialId: "CERT-CPP20",
      skills: ["C++20", "STL", "Multithreading", "Memory Model"],
    },
    {
      title: "Java Masterclass",
      issuer: "Core & Enterprise Java Engineering",
      date: "2025",
      credentialId: "CERT-JAVA",
      skills: ["Java", "OOP", "Collections", "Concurrency"],
    },
    {
      title: "Full Stack Java Dev: Java + JSP + Spring Boot + React",
      issuer: "Full-Stack Enterprise Track",
      date: "2025",
      credentialId: "CERT-FSJD",
      skills: ["Spring Boot", "ReactJS", "REST APIs", "JSP"],
    },
    {
      title: "Complete Web Developer Bootcamp",
      issuer: "Modern Web Engineering",
      date: "2025",
      credentialId: "CERT-WEB",
      skills: ["HTML5", "CSS3", "JavaScript", "Full-Stack"],
    },
    {
      title: "Complete Generative AI",
      issuer: "Applied AI & Foundation Models",
      date: "2026",
      credentialId: "CERT-GENAI",
      skills: ["Generative AI", "Prompt Engineering", "AI Workflows"],
    },
    {
      title: "LLM Engineering Master",
      issuer: "Production LLM Systems",
      date: "2026",
      credentialId: "CERT-LLM",
      skills: ["LLMs", "RAG", "Python", "AI Integration"],
    },
  ],
  techStack: [
    {
      group: "Languages",
      items: ["C++ (11/14/17/20)", "Java", "Python", "C", "JavaScript", "HTML / CSS"],
    },
    {
      group: "Frameworks & Libraries",
      items: ["Spring Boot", "ReactJS", "FastAPI", "Flask", "QuickFIX/J", "Streamlit"],
    },
    {
      group: "Core Concepts",
      items: [
        "FIX Protocol",
        "Socket Programming",
        "Multithreading",
        "REST APIs",
        "Data Structures & Algorithms",
        "System Design",
        "OOP",
      ],
    },
    {
      group: "Databases & Tools",
      items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Docker", "Git / GitHub", "Swagger", "Postman"],
    },
  ],
};

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function PortfolioPage() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>("all");
  const [showcaseTab, setShowcaseTab] = useState<
    "projects" | "certificates" | "stack"
  >("projects");
  const [selectedProject, setSelectedProject] = useState<
    (typeof PORTFOLIO_DATA.projects)[0] | null
  >(null);
  const [imgError, setImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleDownloadResume = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    const result = await downloadResumePdf(
      PORTFOLIO_DATA.socials.resume,
      PORTFOLIO_DATA.socials.resumeFilename,
    );
    setIsDownloading(false);
    setToast({
      type: result.ok ? "success" : "error",
      message: result.message,
    });
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${contactForm.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`,
    );
    const mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    document.body.removeChild(mailtoLink);
    setToast({
      type: "success",
      message: "Opening your email client with your message ready to send.",
    });
    setContactForm({ name: "", email: "", message: "" });
  };

  const currentRole = ROLE_CONFIGS[selectedRole];
  const filteredProjects =
    selectedRole === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedRole);

  return (
    <div className="min-h-screen bg-[#07070e] text-slate-200 selection:bg-violet-500/30 selection:text-violet-100 font-sans relative overflow-x-clip">
      <StarfieldBackground />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(139,92,246,0.14),transparent_50%),radial-gradient(ellipse_at_85%_30%,rgba(168,85,247,0.1),transparent_50%)]" />

      {/* Full-Width Glass Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#07070e]/80 border-b border-white/[0.06]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-20 h-16 md:h-20 flex items-center justify-between gap-3">
          <a
            href="#"
            className="font-mono text-base sm:text-lg lg:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 bg-gradient-to-r from-violet-300 via-white to-purple-300 bg-clip-text text-transparent"
          >
            &lt;shweta.dev /&gt;
          </a>

          <nav className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-10 text-xs lg:text-sm font-mono whitespace-nowrap">
            <a href="#about" className="text-slate-300 hover:text-violet-300 transition">
              <span className="text-violet-400">01.</span> About
            </a>
            <a href="#experience" className="text-slate-300 hover:text-violet-300 transition">
              <span className="text-violet-400">02.</span> Experience
            </a>
            <a href="#portfolio" className="text-slate-300 hover:text-violet-300 transition">
              <span className="text-violet-400">03.</span> Projects
            </a>
            <a href="#contact" className="text-slate-300 hover:text-violet-300 transition">
              <span className="text-violet-400">04.</span> Contact
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={isDownloading}
              className="inline-flex items-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 rounded-full border border-violet-400/50 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25 hover:border-violet-300 transition cursor-pointer disabled:opacity-70 whitespace-nowrap"
            >
              {isDownloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              {isDownloading ? "Downloading..." : "Download CV"}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:text-violet-300 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.06] bg-[#0b0a16]/95 backdrop-blur-xl px-4 sm:px-6 py-5 space-y-4 font-mono text-sm">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-violet-300">
              <span className="text-violet-400">01.</span> About
            </a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-violet-300">
              <span className="text-violet-400">02.</span> Experience
            </a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-violet-300">
              <span className="text-violet-400">03.</span> Projects
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-violet-300">
              <span className="text-violet-400">04.</span> Contact
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={isDownloading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-violet-400/50 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25 transition cursor-pointer disabled:opacity-70"
            >
              {isDownloading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
              {isDownloading ? "Downloading..." : "Download CV"}
            </button>
          </div>
        )}
      </header>

      <main className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-20 pt-6 md:pt-8 lg:pt-12 pb-16 sm:pb-24 space-y-16 md:space-y-24 lg:space-y-32 relative z-10">
        {/* 01. HERO SECTION */}
        <section id="about" className="min-h-0 lg:min-h-[min(calc(100vh-8rem),860px)] flex items-start lg:items-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-12 xl:gap-16 items-center md:items-start lg:items-center">
            <div className="md:col-span-7 min-w-0 space-y-5 lg:space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/25 text-violet-300 text-[11px] sm:text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse shrink-0" />
                SOFTWARE ENGINEER • PUNE, INDIA
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  {PORTFOLIO_DATA.name}
                </h1>
                <h2 className="text-base sm:text-lg lg:text-xl xl:text-[22px] xl:whitespace-nowrap leading-snug font-semibold bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                  {currentRole.headline}
                </h2>
              </div>

              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-2xl">
                {currentRole.tagline}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                  <Sparkles size={14} className="text-violet-400 shrink-0" />
                  Explore My Expertise :
                </p>
                <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap min-[900px]:flex-nowrap gap-1.5 lg:gap-2 p-1.5 lg:p-2 w-full sm:w-auto rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                  {(Object.keys(ROLE_CONFIGS) as RoleKey[]).map((key) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => {
                        setSelectedRole(key);
                        setShowcaseTab("projects");
                      }}
                      className={`px-2.5 lg:px-4 xl:px-5 py-2 lg:py-2.5 rounded-xl text-[11px] sm:text-xs lg:text-sm font-mono text-center whitespace-nowrap transition-all duration-300 cursor-pointer ${
                        selectedRole === key
                          ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {ROLE_CONFIGS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap min-[900px]:flex-nowrap gap-2 lg:gap-3 xl:gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={isDownloading}
                  className="inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3 lg:px-5 xl:px-7 py-2.5 lg:py-3 xl:py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 hover:from-indigo-400 hover:via-violet-400 hover:to-purple-400 text-white font-semibold text-xs lg:text-sm shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-75 disabled:hover:translate-y-0 whitespace-nowrap"
                >
                  {isDownloading ? <Loader2 size={15} className="animate-spin shrink-0" /> : <FileText size={15} className="shrink-0" />}
                  {isDownloading ? "Preparing..." : "Download CV"}
                </button>
                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3 lg:px-5 xl:px-6 py-2.5 lg:py-3 xl:py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-xs lg:text-sm font-medium transition backdrop-blur-md whitespace-nowrap"
                >
                  <GithubIcon size={15} className="text-violet-300 shrink-0" /> GitHub
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3 lg:px-5 xl:px-6 py-2.5 lg:py-3 xl:py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-xs lg:text-sm font-medium transition backdrop-blur-md whitespace-nowrap"
                >
                  <LinkedinIcon size={15} className="text-violet-300 shrink-0" /> LinkedIn
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3 lg:px-5 xl:px-6 py-2.5 lg:py-3 xl:py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-xs lg:text-sm font-medium transition backdrop-blur-md whitespace-nowrap"
                >
                  <Code2 size={15} className="text-violet-300 shrink-0" /> LeetCode
                </a>
              </div>

              <div className="w-full max-w-2xl rounded-2xl bg-[#0d0c18]/85 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden font-mono text-xs sm:text-sm">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-white/[0.03] border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-slate-400 flex items-center gap-1.5 text-xs">
                    <Terminal size={14} className="text-violet-400" /> engineer_profile.sh
                  </span>
                </div>
                <div className="p-4 sm:p-6 space-y-2.5 text-slate-300 leading-relaxed overflow-x-auto break-words">
                  <p className="text-violet-300">
                    $ ./engineer_profile --role=&quot;{currentRole.label}&quot;
                  </p>
                  <p>
                    <span className="text-purple-400">languages:</span> {currentRole.terminalLangs}
                  </p>
                  <p>
                    <span className="text-purple-400">focus:</span> {currentRole.terminalFocus}
                  </p>
                  <p className="text-emerald-400">
                    [OK] Systems optimized and ready to deploy.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 min-w-0 flex flex-col items-center md:items-end">
              <div className="w-full max-w-[440px] lg:max-w-[500px] xl:max-w-[540px] flex flex-col items-center space-y-8 lg:space-y-12">
                <div className="relative w-60 h-60 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 flex items-center justify-center group">
                  <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-indigo-500/25 blur-2xl animate-pulse-glow" />

                  <div className="absolute inset-0 rounded-full border border-dashed border-violet-400/40 animate-hud-cw">
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-400 shadow-[0_0_15px_#a78bfa]" />
                    <span className="absolute bottom-5 left-7 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_14px_#c084fc]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_12px_#818cf8]" />
                  </div>

                  <div className="absolute inset-3 sm:inset-4 rounded-full border-2 border-transparent border-t-violet-400/80 border-b-purple-400/80 animate-hud-ccw" />

                  <div className="absolute inset-6 sm:inset-8 rounded-full border border-violet-300/15 animate-radar">
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
                  </div>

                  <div className="relative w-40 h-40 md:w-44 md:h-44 lg:w-52 lg:h-52 xl:w-56 xl:h-56 rounded-full p-1.5 bg-gradient-to-tr from-violet-500 via-purple-500 to-indigo-500 shadow-[0_0_55px_rgba(139,92,246,0.3)]">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141326] flex items-center justify-center">
                      {!imgError ? (
                        <img
                          src="/profile.jpg"
                          alt={PORTFOLIO_DATA.name}
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-[35%_top] group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      ) : (
                        <span className="text-3xl sm:text-4xl font-bold font-mono text-violet-300">
                          {PORTFOLIO_DATA.initials}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="animate-float-delayed absolute -bottom-3 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#131026]/95 backdrop-blur-md border border-violet-400/40 font-mono text-[10px] sm:text-xs text-violet-200 whitespace-nowrap shadow-xl">
                    {currentRole.badgeTag}
                  </div>
                </div>

                <div className="w-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 px-3.5 sm:px-5 xl:px-6 py-4 xl:py-5 space-y-3.5 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
                    <span className="font-mono text-[10px] lg:text-xs uppercase tracking-[0.16em] text-violet-300 flex items-center gap-1.5">
                      <Gauge size={14} className="text-violet-400 shrink-0" />
                      Tech Performance
                    </span>
                    <span className="font-mono text-[10px] lg:text-xs text-slate-400 whitespace-nowrap">{currentRole.label}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 lg:gap-3">
                    {currentRole.benchmarks.map((item, idx) => (
                      <div
                        key={idx}
                        className="min-w-0 flex flex-col justify-between p-2.5 lg:p-3.5 xl:p-4 rounded-xl bg-[#0b0a16]/85 border border-white/[0.07] hover:border-violet-400/45 transition min-h-[100px] lg:min-h-[116px]"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="font-mono text-sm lg:text-base xl:text-lg font-extrabold text-white leading-tight break-words">{item.metric}</div>
                          <div className="text-[10px] lg:text-xs font-semibold text-slate-200 leading-snug">{item.label}</div>
                          <div className="text-[10px] font-mono text-slate-400 leading-snug">{item.sub}</div>
                        </div>

                        <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden mt-2.5">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-400"
                            style={{ width: item.barWidth }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. EXPERIENCE, TECH STACK & EDUCATION */}
        <section id="experience" className="w-full space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400">
              02. Background &amp; Core Stack
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              Experience, Skills &amp; Education
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Production engineering experience in financial trading systems, core technical stack, and computer engineering background.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 xl:gap-7 items-stretch">
            <div className="md:col-span-5 min-w-0 p-4 lg:p-6 xl:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-xl flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-violet-400">
                      <Briefcase size={15} /> WORK EXPERIENCE
                    </span>
                    <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/20 font-mono text-[11px] text-violet-200">
                      {PORTFOLIO_DATA.experience[0].period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {PORTFOLIO_DATA.experience[0].role}{" "}
                    <span className="text-violet-400 block sm:inline">
                      @ {PORTFOLIO_DATA.experience[0].company}
                    </span>
                  </h3>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {PORTFOLIO_DATA.experience[0].bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-violet-400 mt-0.5">▹</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.07]">
                {PORTFOLIO_DATA.experience[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-200 font-mono text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 min-w-0 p-4 lg:p-6 xl:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-xl flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-violet-400">
                    <Code2 size={15} /> CORE TECH STACK
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">Systems &amp; Backend</span>
                </div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  Languages, Frameworks &amp; Tools
                </h3>

                <div className="space-y-4">
                  {[
                    { title: "C++ & Low-Latency Systems", items: ["Modern C++20", "STL", "Multithreading", "POSIX Sockets", "OpenSSL", "Linux / GDB"] },
                    { title: "Java, Python & Backend", items: ["Java", "Spring Boot", "QuickFIX/J (FIX 4.4)", "Python", "FastAPI / Flask", "REST APIs"] },
                    { title: "Databases & DevOps", items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Git / GitHub", "Streamlit / Shell"] },
                  ].map((group, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-[#070811]/85 border border-white/[0.07] space-y-2">
                      <p className="font-mono text-xs font-semibold text-violet-300">{group.title}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>Focus: C++ • Java • Python</span>
                <span className="text-violet-300">EMS / OEMS / FX</span>
              </div>
            </div>

            <div className="md:col-span-3 min-w-0 p-4 lg:p-6 xl:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-xl flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-400">
                  <GraduationCap size={16} /> EDUCATION
                </div>

                <div className="space-y-5">
                  {PORTFOLIO_DATA.education.map((edu, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#070811]/85 border border-white/[0.07] space-y-2">
                      <span className="block font-mono text-[11px] text-slate-400">{edu.period}</span>
                      <h3 className="text-base font-bold text-white leading-snug">{edu.degree}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{edu.institution}</p>
                      <div className="pt-1">
                        <span className="inline-block px-3 py-1 rounded-lg bg-violet-500/15 border border-violet-400/25 font-mono text-xs font-semibold text-violet-200">
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.07] font-mono text-[11px] text-slate-400 flex items-center justify-between">
                <span>Computer Engineering</span>
                <span className="text-emerald-400">9.52 CGPA</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03. PORTFOLIO SHOWCASE */}
        <section id="portfolio" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400">03. Portfolio Showcase</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Projects, Certifications &amp; Stack</h2>
            <p className="text-sm sm:text-base text-slate-400">
              Explore my engineering builds, verified credentials, and core technologies across each milestone.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-3 p-1.5 sm:p-2 rounded-2xl bg-[#100f1c] border border-white/10 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => setShowcaseTab("projects")}
              className={`flex flex-col items-center justify-center gap-1 sm:gap-1.5 py-2.5 sm:py-3.5 px-2 sm:px-4 rounded-xl font-medium text-xs sm:text-sm transition cursor-pointer ${
                showcaseTab === "projects"
                  ? "bg-gradient-to-r from-violet-600/85 to-indigo-600/85 text-white shadow-lg border border-violet-400/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Code2 size={18} />
              <span>Projects</span>
            </button>

            <button
              type="button"
              onClick={() => setShowcaseTab("certificates")}
              className={`flex flex-col items-center justify-center gap-1 sm:gap-1.5 py-2.5 sm:py-3.5 px-2 sm:px-4 rounded-xl font-medium text-xs sm:text-sm transition cursor-pointer ${
                showcaseTab === "certificates"
                  ? "bg-gradient-to-r from-violet-600/85 to-indigo-600/85 text-white shadow-lg border border-violet-400/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Award size={18} />
              <span>Certificates</span>
            </button>

            <button
              type="button"
              onClick={() => setShowcaseTab("stack")}
              className={`flex flex-col items-center justify-center gap-1 sm:gap-1.5 py-2.5 sm:py-3.5 px-2 sm:px-4 rounded-xl font-medium text-xs sm:text-sm transition cursor-pointer ${
                showcaseTab === "stack"
                  ? "bg-gradient-to-r from-violet-600/85 to-indigo-600/85 text-white shadow-lg border border-violet-400/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Layers size={18} />
              <span>Tech Stack</span>
            </button>
          </div>

          {showcaseTab === "projects" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 xl:gap-7">
              {filteredProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="min-w-0 flex flex-col justify-between p-4 lg:p-5 xl:p-6 rounded-2xl bg-gradient-to-b from-[#171528] to-[#0f0e1a] border border-white/10 hover:border-violet-500/40 transition shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="uppercase tracking-wider text-violet-400">Featured</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1"><Star size={13} /> {project.stars}</span>
                        <span className="inline-flex items-center gap-1"><GitFork size={13} /> {project.forks}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{project.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-5 mt-5 border-t border-white/5 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-violet-600 hover:bg-violet-500 text-white transition cursor-pointer"
                    >
                      <ArrowUpRight size={14} /> Quick view
                    </button>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition"
                    >
                      <GithubIcon size={14} /> Code
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition"
                    >
                      <ExternalLink size={14} /> Live
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showcaseTab === "certificates" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 xl:gap-7">
              {PORTFOLIO_DATA.certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="min-w-0 flex flex-col justify-between p-4 lg:p-5 xl:p-6 rounded-2xl bg-gradient-to-b from-[#171528] to-[#0f0e1a] border border-white/10 hover:border-violet-400/40 transition shadow-xl space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-300">
                        <Award size={22} />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{cert.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{cert.title}</h3>
                    <p className="text-sm text-violet-300 font-medium">{cert.issuer}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((skill) => (
                        <span key={skill} className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">{cert.credentialId}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 size={14} /> Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showcaseTab === "stack" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {PORTFOLIO_DATA.techStack.map((category, idx) => (
                <div key={idx} className="min-w-0 p-4 lg:p-5 xl:p-6 rounded-2xl bg-[#100f1c] border border-white/10 space-y-4">
                  <h3 className="font-mono text-sm font-bold text-violet-300">{category.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-xs text-slate-200 font-mono"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 04. CONTACT */}
        <section id="contact" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
            <div className="md:col-span-6 min-w-0 space-y-5 lg:space-y-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-400">04 CONTACT</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Let’s build something
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Open to C++, Java Backend, and Full-Stack Software Engineer roles. Reach out directly via email or send a quick message here.
              </p>

              <div className="flex items-center gap-2.5 text-sm font-mono text-slate-400">
                <MapPin size={16} className="text-violet-400 shrink-0" />
                {PORTFOLIO_DATA.location}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-xs sm:text-sm break-all sm:break-normal shadow-lg shadow-violet-600/30 transition"
                >
                  <Mail size={17} className="shrink-0" />
                  {PORTFOLIO_DATA.email}
                </a>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={isDownloading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-slate-200 font-medium text-xs sm:text-sm transition cursor-pointer disabled:opacity-70"
                >
                  {isDownloading ? (
                    <Loader2 size={17} className="animate-spin text-violet-300" />
                  ) : (
                    <Download size={17} className="text-violet-300" />
                  )}
                  {isDownloading ? "Downloading..." : "Download CV"}
                </button>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 rounded-full bg-white/[0.04] hover:bg-violet-500/20 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                >
                  <GithubIcon size={19} />
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-full bg-white/[0.04] hover:bg-violet-500/20 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                >
                  <LinkedinIcon size={19} />
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="w-12 h-12 rounded-full bg-white/[0.04] hover:bg-violet-500/20 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                >
                  <Code2 size={19} />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  aria-label="Email"
                  className="w-12 h-12 rounded-full bg-white/[0.04] hover:bg-violet-500/20 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                >
                  <Mail size={19} />
                </a>
              </div>
            </div>

            <div className="md:col-span-6 min-w-0">
              <div className="p-5 md:p-6 lg:p-9 xl:p-10 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl border border-white/10 shadow-2xl space-y-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-violet-300">Get in Touch</h3>
                    <p className="text-sm text-slate-400 mt-1.5">
                      Have an opportunity or project to discuss? Send a message below.
                    </p>
                  </div>
                  <Share2 size={22} className="text-violet-400/70" />
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="relative">
                    <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Your Name"
                      required
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
                    />
                  </div>

                  <div className="relative">
                    <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="Your Email"
                      required
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
                    />
                  </div>

                  <div className="relative">
                    <MessageSquare size={17} className="absolute left-4 top-4 text-slate-400" />
                    <textarea
                      name="message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Your Message"
                      required
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-violet-600/25 transition cursor-pointer"
                  >
                    <Send size={17} /> Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8 text-center font-mono text-xs text-slate-500 relative z-10">
        Designed &amp; Built by {PORTFOLIO_DATA.name} · Pune, India · © 2026
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div className="max-w-lg w-full rounded-2xl bg-[#131222] border border-white/15 p-7 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.details}</p>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-300 font-mono text-xs">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <a
                href={selectedProject.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium"
              >
                <GithubIcon size={16} /> View Source
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 max-w-sm flex items-start gap-3 px-4 py-3.5 rounded-2xl border backdrop-blur-xl shadow-2xl text-sm ${
            toast.type === "success"
              ? "bg-[#111520]/95 border-emerald-400/35 text-emerald-200"
              : "bg-[#1c1018]/95 border-rose-400/40 text-rose-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-400" />
          ) : (
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-rose-400" />
          )}
          <span className="leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
