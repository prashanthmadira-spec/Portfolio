const projects = [
  {
    title: "Event Regestrationa and Ticketing System",
    description:
      "A beginner-friendly Java Swing desktop application for small events (college fests, workshops, seminars)..",
    tech: "Java, HTML, CSS, JavaScript, and VS Code.",
    link: "https://github.com/prashanthmadira-spec/Event-Management-and-Ticketing-System",
  },
  {
    title: "Form-Filling-Agent",
    description:
      "IntelliForm opens a web form in a controlled browser, finds the fields, proposes values from your saved profile, lets you confirm anything uncertain, fills the form, checks what the page really shows, and then stops.",
    tech: "Python, Browser-Use, JSON, HTML, CSS, JavaScript, and VS Code.",
    link: "https://github.com/prashanthmadira-spec/Form-Filling-Agent",
  },
  {
    title: "Portfolio Website",
    description:
      "A modular personal portfolio built with Vite and React to showcase skills and projects.",
    tech: "React, Vite, CSS",
    link: "https://github.com/prashanthmadira-spec/portfolio",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="card project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech-tag">{project.tech}</span>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Code →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;