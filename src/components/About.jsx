function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container reveal">
        <p className="section-label">// about</p>
        <h2 id="about-title" className="section-title">
          About me
        </h2>
        <p className="about-text">
          Application Support Engineer with 5+ years at Capgemini, currently
          providing L2.5 production support for TAMM, Abu Dhabi's government
          services platform. I resolve incidents end to end: root cause analysis
          with Kibana and Dynatrace, data fixes with SQL/PL-SQL, and
          coordination with development, API integration and network teams
          through change requests. I also build tools that remove manual work.
          Now growing into DevOps/SRE: CI/CD, containers, monitoring and cloud.
        </p>
      </div>
    </section>
  );
}

export default About;
