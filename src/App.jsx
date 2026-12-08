
import './App.css'

const skills = [
  'Python', 'C++', 'JavaScript', 'React', 'Node.js',
  'Machine Learning', 'Deep Learning', 'LLMs',
  'Git & GitHub', 'HTML & CSS'
]

const projects = [
  {
    number: '01',
    category: 'SOFTWARE ENGINEERING',
    title: 'Crop Insurance Claim Engine',
    description: 'A modular system designed to handle farmer enrolment, premium calculations, government subsidies and weather-triggered insurance claims.',
    tech: ['Python', 'Data Processing', 'Software Engineering'],
    status: 'IN DEVELOPMENT'
  },
  {
    number: '02',
    category: 'COMPUTER VISION',
    title: 'Visual Cube Assistant',
    description: 'A collaborative hackathon project exploring computer vision and intelligent visual assistance.',
    tech: ['AI', 'Computer Vision', 'Problem Solving'],
    status: 'TEAM PROJECT'
  },
  {
    number: '03',
    category: 'WEB DEVELOPMENT',
    title: 'Personal Portfolio',
    description: 'A personal digital space built to showcase my journey, technical interests and projects.',
    tech: ['React', 'Vite', 'CSS'],
    status: 'LIVE PROJECT'
  }
]

function App() {
  return (
    <div className="site-wrapper">
      <div className="ambient-bg">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>
        <div className="starfield"></div>
        <div className="grid-overlay"></div>
      </div>

      <nav className="navbar">
        <a href="#home" className="brand">AA<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">Let's Talk ↗</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              BUILDING · LEARNING · INNOVATING
            </div>

            <p className="hero-pretitle">HELLO, I'M</p>
            <h1>Ayaan<br /><span>Asif.</span></h1>

            <div className="hero-role">
              <span className="role-line"></span>
              AI ENGINEER <span className="role-divider">/</span>
              TECHNOLOGY ENTHUSIAST
            </div>

            <p className="hero-description">
              Exploring the intersection of artificial intelligence,
              software engineering and creativity.
              Building ideas into meaningful technology.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button-primary">
                Explore my work <span>↗</span>
              </a>
              <a href="#about" className="button-secondary">
                Discover my story
              </a>
            </div>

            <div className="hero-location">
              <span>⌖</span> BENGALURU, INDIA
              <span className="location-divider">|</span>
              COMPUTER SCIENCE & DATA SCIENCE
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-outer"></div>
            <div className="orbit orbit-middle"></div>
            <div className="orbit orbit-inner"></div>
            <div className="orbit-core">
              <div className="core-glow"></div>
              <span>AI</span>
            </div>
            <div className="orbit-label label-top">INTELLIGENCE</div>
            <div className="orbit-label label-bottom">INNOVATION</div>
            <div className="orbit-dot dot-one"></div>
            <div className="orbit-dot dot-two"></div>
            <div className="orbit-dot dot-three"></div>
          </div>

          <div className="scroll-indicator">
            <span></span> SCROLL TO EXPLORE
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT</span>
            <h2>Curiosity drives.<br /><span>Technology empowers.</span></h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              I'm <strong>Ayaan Asif</strong>, a Computer Science and
              Data Science student at Atria Institute of Technology,
              Bengaluru, with a growing passion for artificial intelligence.
            </p>
            <p>
              I'm interested in understanding how intelligent systems work,
              developing software and turning complex problems into practical
              solutions. I'm continuously learning and experimenting with
              emerging technologies.
            </p>
            <p>
              My ambition is to become an AI Engineer who builds useful,
              reliable and impactful technology.
            </p>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-number">02 / TECHNOLOGIES</span>
            <h2>My technical <span>universe.</span></h2>
            <p className="section-subtitle">
              Tools and technologies I'm learning and exploring.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{skill}</span>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-number">03 / SELECTED WORK</span>
            <h2>Ideas into <span>reality.</span></h2>
            <p className="section-subtitle">
              A selection of projects and experiments from my journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-bottom">
                  <span>PROJECT DETAILS</span>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="section-number">04 / GET IN TOUCH</span>
          <p className="contact-eyebrow">HAVE AN IDEA?</p>
          <h2>Let's build something<br /><span>extraordinary.</span></h2>
          <p>
            Interested in technology, AI or collaborating on an interesting
            project? I'd love to connect.
          </p>
          <a href="mailto:YOUR_EMAIL@example.com" className="button-primary">
            Get in touch ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">AA<span>.</span></a>
        <p>DESIGNED & BUILT BY AYAAN ASIF</p>
        <span>© 2026</span>
      </footer>
    </div>
  )
}

export default App
