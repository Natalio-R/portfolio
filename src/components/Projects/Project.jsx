import React from "react";
import { ArrowUpRight, GitHub, Lock } from "react-feather";

const Project = (props) => {
  const { name, description, stack = [], role, link, repo } = props;

  return (
    <article className="project__container">
      <div className="project__date-link">
        <span className="project__role">{role}</span>
        <div className="project__links">
          {repo ? (
            <a href={repo} target="_blank" rel="noreferrer" aria-label="Repositorio" className="project__link">
              <GitHub size={12} />
            </a>
          ) : (
            <span className="project__link project__link--private" aria-label="Repositorio privado">
              <Lock size={12} />
            </span>
          )}
          {link && (
            <a href={link} target="_blank" rel="noreferrer" aria-label="Ver proyecto" className="project__link">
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
      <h2 className="project__name">{name}</h2>
      <p className="project__description">{description}</p>
      <ul className="project__stack">
        {stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <div className="bg-style"></div>
    </article>
  );
};

export default Project;
