import React from "react";
import CardRail from "../Global/CardRail";

const projects = [
  {
    name: "Sharded Fault-Tolerant Key-Value Service",
    tagline: "Linearizable sharded store over Paxos replica groups",
    period: "Dec 2026",
    stack: ["Go", "RPC", "Paxos"],
    bullets: [
      "Built a linearizable sharded key-value store in Go over RPC: Paxos replica groups serve shards, and a Paxos-replicated shard directory assigns them via numbered configurations (Join, Leave, Move, Query).",
      "Implemented reconfiguration so at most one replica group serves any shard at a time: serialized shard handoffs are Paxos-logged at both groups and finish before the directory replies, carrying duplicate-request state.",
      "Confined state to single-owner goroutines over unbuffered channels with no locks, tolerating minority replica failures and partitions while freeing duplicate-detection state as soon as it is safe.",
    ],
  },
  {
    name: "Ledgerline",
    tagline: "AI accounts-payable invoice processing",
    period: "Nov 2026",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Ollama"],
    stat: { value: "156", label: "backend tests, plus an end-to-end run over 13 sample invoices" },
    bullets: [
      "Built a local, privacy-preserving pipeline that reads invoices (PDF text or Tesseract OCR), extracts fields with a local LLM, and grounds amounts, quantities, and IDs in the source text.",
      "Implemented purchase-order matching with 20 severity-banded discrepancy codes (duplicates, price variance, bank-detail changes) and a regex fallback, drafting balanced journal entries for human approval.",
      "Passed 156 backend tests plus an end-to-end run over 13 sample invoices checked against expected results.",
    ],
  },
  {
    name: "Fault-Tolerant View Service",
    tagline: "Primary/backup coordination for a replicated key-value store",
    period: "Oct 2026",
    stack: ["Go", "RPC", "Concurrency"],
    stat: { value: "225", label: "runs, zero failures under Go's race detector" },
    bullets: [
      "Built the cluster-coordination service for a replicated primary/backup key-value store, managing membership and view changes over RPC so at most one primary is active, preventing split-brain during partitions.",
      "Implemented heartbeat-based failure detection (100 ms pings, 500 ms timeout), automatic failover that promotes the backup and recruits an idle server in a single view change, and crash-restart detection gated on primary acknowledgment.",
      "Serialized all state through a single goroutine via function shipping over unbuffered channels with no locks or atomics; passed all 9 failure scenarios across 225 runs.",
    ],
  },
  {
    name: "Furnishion",
    tagline: "AI virtual staging platform",
    period: "Jul 2026 – Present",
    stack: ["Next.js", "TypeScript", "Gemini", "Supabase", "PostgreSQL"],
    stat: { value: "6-state", label: "durable job lifecycle across 5 Inngest workflows" },
    bullets: [
      "Designed and shipped a full-stack AI application that turns room photos into consistent staged interior designs.",
      "Built fault-tolerant event-driven processing with 5 Inngest workflows and a durable 6-state job lifecycle, coordinating concurrent jobs and recovering from transient failures without losing progress.",
      "Implemented and tested 7 REST APIs, 8 PostgreSQL tables, and 18 access-control policies with input validation, audit logging, and bounded retries.",
    ],
  },
  {
    name: "Vacha",
    tagline: "Tax optimization tooling",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    bullets: [
      "Built a CPA-vetted tax-planning platform for high-income earners, modeling depreciation schedules, 1031 exchanges, and capital gains under IRS and MACRS guidelines.",
      "Implemented calculation pipelines for depreciation recapture, exchange timelines, and tax-bracket phase-outs; collaborated with CPAs to validate formulas and deliver scenario-based projections.",
    ],
    websiteLink: "https://tryvacha.com",
  },
  {
    name: "ThunderQuote",
    tagline: "Geospatial storm risk explorer",
    stack: ["Python", "PyTorch", "D3.js"],
    stat: { value: "3,129", label: "U.S. counties modeled" },
    bullets: [
      "Cleaned and integrated 70MB+ of storm and insurance-claim records across all 50 states, resolving inconsistent geography and producing deterministic data for 3,129 U.S. counties.",
      "Evaluated Random Forest, Gradient Boosting, and neural-network regressors, reducing average prediction error from approximately $1,841 to $1,237 and achieving approximately 8% testing error.",
      "Deployed a responsive D3-Geo research explorer to Vercel with GeoPandas artifacts, methodology documentation, accessibility checks, and 21 automated unit and browser tests.",
    ],
    websiteLink: "https://thunderquote-research-explorer-dhruvjwcs-projects.vercel.app",
  },
  {
    name: "VesselVision",
    tagline: "Ophthalmology deep learning",
    stack: ["U-Net", "Python", "NumPy", "OpenCV", "3D Slicer"],
    stat: { value: "~85%", label: "vein/artery classification accuracy" },
    bullets: [
      "Trained a U-Net model for retinal vessel segmentation using RAVIR, reaching ~85% accuracy on vein/artery classification.",
      "Augmented dataset via manual segmentation in 3D Slicer and geometric transformations to improve generalization.",
      "Unified manual and automated segmentation workflows to support retinal disease screening at scale.",
    ],
  },
  {
    name: "Text-to-NFT",
    tagline: "Generative AI meets blockchain",
    stack: ["Stable Diffusion", "React", "Flask", "Google Cloud", "Solidity"],
    bullets: [
      "Led development of a platform converting natural language prompts into NFTs via Stable Diffusion and blockchain minting.",
      "Built backend image generation pipeline on Google Cloud with Flask APIs, enabling real-time NFT creation and wallet transfer.",
      "Integrated React frontend with MetaMask for secure wallet connection, successfully minting NFTs during live demo.",
    ],
  },
];

const ProjectCard = ({ proj, index }) => (
  <article className="lux-card w-full p-7 md:p-10">
    <div className="relative flex items-start justify-between gap-4">
      <span className="font-mono text-xs tracking-widest text-gilt">{String(index + 1).padStart(2, "0")}</span>
      {proj.period && (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{proj.period}</span>
      )}
    </div>

    <div className="relative mt-8">
      <h3 className="font-display text-4xl leading-[1.02] tracking-[-0.01em] md:text-5xl">{proj.name}</h3>
      <p className="mt-2 font-display text-xl italic text-dim">{proj.tagline}</p>
    </div>

    {proj.stat && (
      <div className="hairline relative mt-7 flex items-baseline gap-4 border-y py-5">
        <span className="font-display text-4xl text-gilt">{proj.stat.value}</span>
        <span className="text-sm text-dim">{proj.stat.label}</span>
      </div>
    )}

    <ul className="relative mt-6 space-y-3.5 text-[15px] font-light leading-relaxed text-dim">
      {proj.bullets.map((item, i) => (
        <li key={i} className="flex gap-4">
          <span className="mt-[0.7em] h-px w-3 flex-none bg-current opacity-50" />
          <span>{item}</span>
        </li>
      ))}
    </ul>

    <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
      <div className="flex flex-wrap gap-2">
        {proj.stack.map((tech) => (
          <span key={tech} className="chip">{tech}</span>
        ))}
      </div>
      {proj.websiteLink && (
        <a className="btn-pill" href={proj.websiteLink} target="_blank" rel="noopener noreferrer">
          Visit
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
    </div>
  </article>
);

const Projects = () => (
  <CardRail
    label="projects"
    items={projects}
    renderCard={(proj, i) => <ProjectCard proj={proj} index={i} />}
  />
);

export default Projects;
