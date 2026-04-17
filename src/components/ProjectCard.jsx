function ProjectCard({ project }) {
  return (
    <div className="card-custom h-100">

      <h4 className="mb-3">{project.title}</h4>

      <p>{project.description}</p>

      <div className="mb-3">
        {project.techStack?.split(",").map((tech, i) => (
          <span key={i} className="badge bg-primary me-2">
            {tech}
          </span>
        ))}
      </div>

      <div>
        <a href={project.liveUrl} className="btn btn-gradient me-2">
          Live Demo
        </a>

        <a href={project.githubUrl} className="btn btn-outline-light">
          GitHub
        </a>
      </div>

    </div>
  );
}
export default ProjectCard;