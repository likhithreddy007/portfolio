import './Projects.css';

const projects = [
  {
    id: 1,
    title: "Named-Entity-Recognition",
    description: "An NLP pipeline that extracts structured information from raw job descriptions — identifying entities like job titles, skills, organizations, and locations. Built to bridge the gap between unstructured hiring data and actionable insights.",
    github: "https://github.com/YajatKumar2/NER-on-job-decriptions",
    color: "#ff6b6b"
  },
  {
    id: 2,
    title: "Flora Fauna Mirror",
    description: "A web experience that reflects the natural world — cataloguing and showcasing plant and animal species in an interactive, visually rich interface. A blend of curiosity and code, built to make biodiversity exploration feel alive.",
    github: "https://github.com/likhithreddy007/flora-fauna-mirror",
    color: "#6bcb77"
  },
];

function Projects() {
  return (
    <main className="projects-page">
      <h2 className="section-title">My <span>Projects</span></h2>
      <p className="projects-subtitle">Things I've built and explored</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id} style={{ '--card-accent': project.color }}>
            <div className="card-top">
              <div className="card-dot" />
              <div className="card-number">0{project.id}</div>
            </div>
            <h3 className="card-title">{project.title}</h3>
            <p className="card-desc">{project.description}</p>
            <a href={project.github} target="_blank" rel="noreferrer" className="card-link">
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Projects;