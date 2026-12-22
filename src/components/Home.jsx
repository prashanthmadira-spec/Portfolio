function Home(){
    return (
        <section id="home" className="section hero">
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>M Prasanth</h1>
            <h2>Frontend / Full-Stack Developer</h2>
            <p className="hero-desc">
                I build clean, responsive, and user-friendly web application using modern JavaScript and React. 
            </p>
            <div className="hero-actions">
                <a href="#projects" className="btn primary">View Projects</a>
                <a href="#contact" className="btn secondary">Contact Me</a>
                <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer"
  className="github-link">GitHub</a>
                <a href="https://www.linkedin.com/in/prasanth-madira-09a728381/" target="_blank" rel="noopener noreferrer"
  className="linkedin-link">LinkedIn</a>
            </div>
        </section>
    );
}

export default Home;