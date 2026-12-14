import ProjectCard from "./ProjectCard"
import { data } from "../data/data";
function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="my-container">
        <h2 className="section-name">Projects</h2>
        <div className="grid grid-cols-3 gap-12 max-xl:grid-cols-2 max-md:grid-cols-1">
         {data.projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
         ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
