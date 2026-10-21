import React from "react";
import CardRail from "../Global/CardRail";

const cardData = [
  {
    company: "Aider",
    context: "Open source · 49.5K GitHub stars",
    period: "Oct 2026",
    role: "Open-Source Contributor, Agentic Engineering",
    location: "Ann Arbor, MI",
    status: "PR under review",
    tags: ["Python", "LLM Agents", "Context Engineering"],
    duties: [
      "Augmented a legacy AI coding-agent harness in Python with request-scoped project skills, emulating the Agent Skills architecture of frontier harnesses (Claude Code, Codex) so LLM agents load only relevant context per request.",
      "Engineered a skill-selection lifecycle across code, ask, and architect agent modes, preserving context through retries and multi-agent handoffs while tracking token usage and handling LLM provider failures.",
      "Authored 36 unit test methods covering skill discovery, prompt injection, retry logic, token accounting, and agent handoffs; validated the integration with 80 tests and 62 subtests passing in 7.93s.",
    ],
  },
  {
    company: "Effluent",
    context: "The Wastewater Intelligence Company",
    period: "Jun – Jul 2026",
    role: "Software Engineer & Go-To-Market Lead",
    location: "San Francisco, CA",
    tags: ["Automation", "Claude", "MTGNN", "Time Series"],
    duties: [
      "Built an automated LIMS-to-CIWQS compliance-reporting workflow that cut up to 40 hours of monthly manual work to about 10 minutes, owning the full lifecycle from 17 facility tours and user sessions through design and delivery.",
      "Built an AI-assisted knowledge system integrating Claude, Obsidian, and GitHub with product, engineering, and go-to-market teams, giving technical and nontechnical users a shared source of truth.",
      "Trained and evaluated an MTGNN graph neural network on multivariate industrial time-series data, converting plant historian data into anomaly-detection signals for operator review.",
    ],
  },
  {
    company: "George Mason University",
    context: "Aspiring Scientists Summer Internship Program",
    period: "Jun – Aug 2024",
    role: "Data Analyst",
    tags: ["BigQuery", "SQL", "GCP"],
    duties: [
      "Built a BigQuery (GCP) SQL analytics pipeline on GH Archive to extract GitHub interaction telemetry for 660 blockchain OSS organizations (2013–2024), producing a longitudinal dataset for ecosystem-scale evaluation.",
      "Defined a normalized success KPI (Activity Valuation) by filtering bot activity and averaging non-bot interactions per active year; segmented results by project type, funding model, and governance mode to identify the most consistently high-performing organizational profiles.",
    ],
  },
  {
    company: "Dartmouth Hitchcock Medical Center",
    context: "Emerging Diagnostic and Investigative Technologies",
    period: "Jun – Aug 2023",
    role: "Machine Learning Engineer",
    location: "Hanover, NH",
    tags: ["PyTorch", "CNN–GNN", "BERT", "Retrieval"],
    duties: [
      "Built a cluster-backed data ingestion pipeline that batched 780K+ tissue patches across 78 tar shards into a PyTorch training workflow, enabling efficient model training on a large unlabeled dataset.",
      "Developed a multimodal case-retrieval system combining CNN-GNN image embeddings, BERT report encodings, and nearest-neighbor search, letting pathologists query comparable cases validated by domain experts.",
    ],
  },
];

const ExperienceCard = ({ card, index }) => (
  <article className="lux-card w-full p-7 md:p-10">
    <div className="relative flex items-start justify-between gap-4">
      <span className="font-mono text-xs tracking-widest text-gilt">{String(index + 1).padStart(2, "0")}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{card.period}</span>
    </div>

    <div className="relative mt-8">
      <h3 className="font-display text-4xl leading-[1.02] tracking-[-0.01em] md:text-5xl">{card.company}</h3>
      <p className="mt-2 text-sm text-dim">{card.context}</p>
    </div>

    <div className="hairline relative mt-7 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t pt-5">
      <p className="text-[15px] font-medium">{card.role}</p>
      {card.location && <p className="text-sm text-dim">{card.location}</p>}
    </div>

    <ul className="relative mt-6 space-y-3.5 text-[15px] font-light leading-relaxed text-dim">
      {card.duties.map((duty, i) => (
        <li key={i} className="flex gap-4">
          <span className="mt-[0.7em] h-px w-3 flex-none bg-current opacity-50" />
          <span>{duty}</span>
        </li>
      ))}
    </ul>

    <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
      {card.status && <span className="chip chip--gilt">{card.status}</span>}
      {card.tags.map((tag) => (
        <span key={tag} className="chip">{tag}</span>
      ))}
    </div>
  </article>
);

const Experiences = () => (
  <CardRail
    label="experience"
    items={cardData}
    renderCard={(card, i) => <ExperienceCard card={card} index={i} />}
  />
);

export default Experiences;
