import React from "react";
import { ExternalLink, Github } from "lucide-react";

const pad2 = (n) => String(n).padStart(2, "0");

const Card = ({ project, index, isActive, logicalIndex }) => {
  return (
    <article
      data-card
      className={`snap-start shrink-0 w-[90vw] xs:w-[85vw] sm:w-[70vw] md:w-[520px] lg:w-[480px] xl:w-[520px] transition-transform duration-300 ${
        isActive ? "scale-105" : "scale-100"
      }`}
    >
      {/* Media container - ready for video */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 transition-colors duration-300">
        {/* Label */}
        <span className="absolute -top-3 xs:-top-4 sm:-top-5 left-0 font-mono text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
          {project.label || `PROJECT_${pad2(logicalIndex + 1)}`}
        </span>

        {/* Tech stack badges - responsive positioning */}
        {project.tech && (
          <div className="absolute top-2 right-2 xs:top-3 xs:right-3 flex flex-wrap gap-1 max-w-[120px] xs:max-w-[150px] justify-end z-10">
            {project.tech.map((tech, idx) => (
              <span
                key={idx}
                className="px-1.5 py-0.5 xs:px-2 xs:py-1 bg-white/90 dark:bg-black/60 backdrop-blur text-gray-700 dark:text-gray-300 font-mono text-[8px] xs:text-[9px] rounded-md border border-gray-200 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Image/Video placeholder */}
        {project.video ? (
          <video
            src={project.video}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={project.image}
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}

        {/* Action buttons - always visible on mobile, on hover for desktop */}
        <div className="absolute bottom-2 left-2 xs:bottom-3 xs:left-3 flex gap-2">
          {/* GitHub button */}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 xs:gap-2 rounded-lg bg-white/90 dark:bg-black/80 backdrop-blur-md px-2 py-1.5 xs:px-3 xs:py-2 text-[10px] xs:text-xs font-medium uppercase tracking-wider text-gray-900 dark:text-gray-100 md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
              aria-label="View GitHub repository"
            >
              <Github className="h-3 w-3 xs:h-3.5 xs:w-3.5" />
              <span className="hidden xs:inline">GitHub</span>
            </a>
          )}

          {/* Live demo button */}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 xs:gap-2 rounded-lg bg-white/90 dark:bg-black/80 backdrop-blur-md px-2 py-1.5 xs:px-3 xs:py-2 text-[10px] xs:text-xs font-medium uppercase tracking-wider text-gray-900 dark:text-gray-100 md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
              aria-label="View live demo"
            >
              <ExternalLink className="h-3 w-3 xs:h-3.5 xs:w-3.5" />
              <span className="hidden xs:inline">Live Demo</span>
            </a>
          )}
        </div>

        {/* Active indicator */}
        {isActive && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 xs:w-10 sm:w-12 h-0.5 bg-gray-900 dark:bg-gray-100 rounded-full" />
        )}
      </div>

      {/* Title - responsive text size */}
      <h3
        className={`mt-3 xs:mt-4 text-lg xs:text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${
          isActive
            ? "text-gray-900 dark:text-gray-100"
            : "text-gray-700 dark:text-gray-300"
        }`}
      >
        {project.title}
      </h3>

      {/* Project description if available */}
      {project.description && (
        <p className="mt-1.5 xs:mt-2 text-xs xs:text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {project.description}
        </p>
      )}

      {/* Status indicator - responsive spacing */}
      <div className="mt-1.5 xs:mt-2 flex items-center gap-1.5 xs:gap-2">
        <span
          className={`inline-block w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full transition-colors duration-300 ${
            isActive
              ? "bg-gray-900 dark:bg-gray-100"
              : "bg-gray-400 dark:bg-gray-600"
          }`}
        />
        <span className="font-mono text-[9px] xs:text-[10px] text-gray-500 dark:text-gray-400 uppercase">
          {isActive ? "Current" : "Available"}
        </span>
      </div>
    </article>
  );
};

export default Card;
