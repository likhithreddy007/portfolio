import './Home.css';

function Home() {
  return (
    <main className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-greeting">Hey there, I'm</p>
          <h1 className="hero-name">Likhith Reddy</h1>
          <p className="hero-tagline">Developer · Researcher · Creator</p>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2 className="section-title">About <span>Me</span></h2>
        <p className="about-text">
          I am currently pursuing a Bachelor's degree in Artificial Intelligence at Mahindra University. For me, AI is not just a field of study, but a space that can reshape understanding and solve real-world problems. I enjoy taking ownership of projects and seeing them through to completion. In the long term, I aim to build a strong foundation as an engineer and eventually use that experience to create my own company.
        </p>
        <div className="details-grid">
          <div className="detail-card">
            <span className="detail-label">📛 Name</span>
            <span className="detail-value">Likhith Reddy</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">📞 Phone</span>
            <span className="detail-value">+91 8686251413</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">📧 Personal Email</span>
            <span className="detail-value">likhithreddyj10@gmail.com</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">🎓 College Email</span>
            <span className="detail-value">se23uari056@mahindrauniversity.edu.in</span>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className="interests">
        <h2 className="section-title">Research <span>Interests</span></h2>
        <div className="tags">
          <span className="tag">Machine Learning</span>
          <span className="tag">Web Development</span>
          <span className="tag">Data Science</span>
        </div>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2 className="section-title">My <span>Skills</span></h2>
        <div className="tags">
          <span className="tag skill">React</span>
          <span className="tag skill">JavaScript</span>
          <span className="tag skill">Python</span>
          <span className="tag skill">CSS</span>
          <span className="tag skill">Git</span>
        </div>
      </section>

    </main>
  );
}

export default Home;