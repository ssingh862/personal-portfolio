"use client";

import { useState } from "react";
import Arrow from "./Arrow";
import ProjectCard from "./ProjectCard";
import { projects, projectFilters } from "../data/projects";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const visibleProjects = activeFilter === "All work"
    ? projects
    : projects.filter((project) => project.type === activeFilter);

  return (
    <section className="work-section section-wrap" id="work">
      <div className="section-top">
        <div><div className="section-kicker"><span>02</span> SELECTED WORK</div><h2>A few things<br />I’ve helped <em>make.</em></h2></div>
        <p>A mix of web products, commerce builds, and AI experiences. Each one started with a real problem to solve.</p>
      </div>
      <div className="work-filters" role="group" aria-label="Filter projects">
        {projectFilters.map((filter) => (
          <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>
            {filter}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} featured={activeFilter === "All work" && index === 0} />
        ))}
      </div>
      <div className="work-foot"><span>MORE PROJECTS, MORE PROBLEMS SOLVED.</span><a href="https://github.com/ssingh862" target="_blank" rel="noreferrer">See GitHub <Arrow diagonal /></a></div>
    </section>
  );
}
