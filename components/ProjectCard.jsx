"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "./Arrow";

export default function ProjectCard({ project, index, featured = false }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.14 });

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <a ref={cardRef} href={project.url} className={`project-card ${featured ? "project-featured" : ""} ${isVisible ? "is-visible" : ""}`} style={{ animationDelay: `${index * 55}ms` }} target="_blank" rel="noreferrer">
      <div className="project-image">
        <img src={project.image} alt={`${project.name} website preview`} loading="lazy" />
        <span className="project-open"><Arrow diagonal /></span>
        <span className="project-count">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-caption">
        <div><h3>{project.name}</h3><span>{project.note}</span></div>
        <span className="project-type">{project.layer || project.type}</span>
      </div>
    </a>
  );
}
