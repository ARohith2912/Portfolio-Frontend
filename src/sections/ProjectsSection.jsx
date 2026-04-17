import { useEffect, useState } from "react";
import API from "../api/axios";
import ProjectCard from "../components/ProjectCard";

function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/projects/user/1")
      .then(res => setProjects(res.data))
      .catch(err => {
        console.error(err);
        setError("Failed to load projects");
      });
  }, []);

  return (
    <section id="projects" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Projects</h2>

        {error && <p className="text-danger text-center">{error}</p>}

        <div className="row g-4">
          {projects.length > 0 ? (
            projects.map(p => (
              <div className="col-md-6" key={p.id}>
                <ProjectCard project={p} />
              </div>
            ))
          ) : (
            <p className="text-center">No projects found</p>
          )}
        </div>
      </div>
    </section>
  );
}
export default ProjectsSection;