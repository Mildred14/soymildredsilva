import React from 'react'

const ProjectBadge = ({ project, size = 40 }) =>
  project.logo ? (
    <img
      className={`project-badge${project.logoCover ? ' project-badge--cover' : ''}`}
      src={project.logo}
      alt=""
      width={size}
      height={size}
      style={{ background: project.logoBackground }}
    />
  ) : (
    <span className="project-badge project-badge--initials" aria-hidden="true" style={{ width: size, height: size }}>
      {project.initials}
    </span>
  )

export default ProjectBadge
