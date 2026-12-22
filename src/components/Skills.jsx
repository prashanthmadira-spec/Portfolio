const skillList = [
    "HTML", 
    "CSS",
    "JavaScript",
    "React",
    "DSA",
    "C Language",
    "JAVA",
    "Python",
] ;

function Skills() {
    return (
        <section id="skills" className="section">
            <h2 className="section-title">Skills</h2>
            <div className="skill-grid">
                {skillList.map((skill) => (
                    <div key={skill} className="skill-pill">
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;