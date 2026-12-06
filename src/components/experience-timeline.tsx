"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

function ImpactText({ text }: { text: string }) {
  return text
    .split(
      /(55M\+ daily calculations|52% higher task throughput|\$800K annual infrastructure savings)/g,
    )
    .map((part, index) =>
      /^(55M\+|52%|\$800K)/.test(part) ? (
        <strong key={index}>{part}</strong>
      ) : (
        part
      ),
    );
}

const journeyFilters = ["All", "Experience", "Education"] as const;

function entryCategory(id: string) {
  return id === "george-mason" ? "Education" : "Experience";
}

export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<(typeof journeyFilters)[number]>("All");
  const entries = experience.filter(
    (entry) => filter === "All" || entryCategory(entry.id) === filter,
  );

  return (
    <>
      <div className="journey-filters" role="group" aria-label="Filter journey">
        {journeyFilters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            aria-controls="journey-timeline"
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="experience-timeline" id="journey-timeline">
        {entries.map((entry) => (
          <article
            className={`experience-card panel ${entry.id === "bank-of-america-senior" ? "featured-experience" : ""}`}
            data-relevance={entry.relevance.join(" ")}
            data-category={entryCategory(entry.id)}
            id={entry.id}
            key={entry.id}
            aria-labelledby={`${entry.id}-title`}
          >
            <div className="timeline-marker" aria-hidden="true">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logos/${entry.logo}.svg`}
                alt=""
                width={64}
                height={30}
                unoptimized
              />
            </div>
            <div className="role-top">
              <span className="experience-company">{entry.company}</span>
              <div className="role-badges">
                <span className="role-category">{entryCategory(entry.id)}</span>
                <span className="role-date">{entry.date}</span>
              </div>
            </div>
            <h3 id={`${entry.id}-title`}>{entry.role}</h3>
            <p className="experience-team">{entry.team}</p>
            <div className="role-location">
              <MapPin size={12} />
              {entry.location}
            </div>
            <p className="role-summary">{entry.summary}</p>
            <ul>
              {entry.bullets.map((bullet) => (
                <li key={bullet} data-relevance={entry.relevance.join(" ")}>
                  <ArrowUpRight size={12} />
                  <span>
                    <ImpactText text={bullet} />
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
