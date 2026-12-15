
import './App.css'

const skills = [
  { name: 'HTML5', category: 'STRUCTURE', description: 'Building clean web structures' },
  { name: 'CSS3', category: 'STYLING', description: 'Modern layouts and animations' },
  { name: 'JavaScript', category: 'PROGRAMMING', description: 'Interactive web experiences' },
  { name: 'React.js', category: 'FRONTEND', description: 'Dynamic component-based UI' },
  { name: 'Node.js', category: 'BACKEND', description: 'Server-side JavaScript' },
  { name: 'Responsive Design', category: 'UI / UX', description: 'Mobile-friendly interfaces' },
  { name: 'Git', category: 'DEVELOPMENT', description: 'Version control' },
  { name: 'GitHub', category: 'COLLABORATION', description: 'Code and project management' }
]

const projects = [
  {
    number: '01',
    category: 'WEB DEVELOPMENT',
    title: 'Project One',
    description: 'A website focused on clean design, intuitive navigation and a smooth user experience.',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    number: '02',
    category: 'REACT DEVELOPMENT',
    title: 'Project Two',
    description: 'An interactive web application built using reusable components and modern frontend techniques.',
    tech: ['React', 'JavaScript', 'CSS']
  },
  {
    number: '03',
    category: 'FULL STACK DEVELOPMENT',
    title: 'Project Three',
    description: 'A web application exploring frontend experiences and backend functionality.',
    tech: ['React', 'Node.js', 'JavaScript']
  }
]

function App() {
  return (
    <div className="site-wrapper">
      <div className="ambient-bg">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>
        <div className="glow glow-four"></div>
        <div className="starfield"></div>
        <div className="grid-overlay"></div>
      </div>

      <nav className="navbar">
        <a href="#home" className="brand">MS<span>.</span></a>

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
              ASPIRING WEB DEVELOPER
            </div>

            <p className="hero-pretitle">HELLO, I'M</p>

            {/* This is the ONLY place the full name appears */}
            <h1>
              Mohammed
              <br />
              <span>Safwan.</span>
            </h1>

            <div className="hero-role">
              <span className="role-line"></span>
              WEB DEVELOPER
              <span className="role-divider">/</span>
              CREATIVE BUILDER
            </div>

            <p className="hero-description">
              I enjoy turning ideas into beautiful digital experiences.
              Exploring modern web technologies, building interactive
              interfaces and creating websites that look great and
              work beautifully.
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
              <span>⌖</span>
              WEB DEVELOPMENT
              <span className="location-divider">|</span>
              DESIGN · CODE · CREATE
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-outer"></div>
            <div className="orbit orbit-middle"></div>
            <div className="orbit orbit-inner"></div>

            <div className="orbit-core">
              <div className="core-glow"></div>
              <span>&lt;/&gt;</span>
            </div>

            <div className="orbit-label label-top">CREATIVITY</div>
            <div className="orbit-label label-bottom">DEVELOPMENT</div>

            <div className="orbit-dot dot-one"></div>
            <div className="orbit-dot dot-two"></div>
            <div className="orbit-dot dot-three"></div>
          </div>

          <div className="scroll-indicator">
            <span></span>
            SCROLL TO EXPLORE
          </div>

          <div className="hero-index">01 — 04</div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT ME</span>
            <h2>
              Building for the web.
              <br />
              <span>Driven by curiosity.</span>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              I'm <strong>Mohammed Safwan</strong>, an aspiring Web Developer
              passionate about creating modern, responsive and
              user-friendly digital experiences.
            </p>

            <p>
              I enjoy bringing design and technology together.
              From writing clean code to building interactive
              interfaces, I love exploring every part of web development.
            </p>

            <p>
              I'm continuously improving my skills, experimenting
              with new technologies and building projects that
              turn creative ideas into reality.
            </p>

            <div className="about-tags">
              <span>CREATIVE THINKING</span>
              <span>CONTINUOUS LEARNING</span>
              <span>PROBLEM SOLVING</span>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-number">02 / MY TOOLKIT</span>
            <h2>
              My technical
              <br />
              <span>universe.</span>
            </h2>
            <p className="section-subtitle">
              Technologies and tools I use to bring web experiences to life.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-card-top">
                  <span className="skill-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="skill-category">{skill.category}</span>
                </div>

                <h3>{skill.name}</h3>
                <p>{skill.description}</p>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-number">03 / SELECTED WORK</span>
            <h2>
              Ideas into
              <br />
              <span>reality.</span>
            </h2>
            <p className="section-subtitle">
              A showcase of projects, experiments and my development journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">FEATURED PROJECT</span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span>PROJECT SHOWCASE</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="section-number">04 / GET IN TOUCH</span>
          <p className="contact-eyebrow">HAVE AN IDEA?</p>

          <h2>
            Let's build
            <br />
            <span>something great.</span>
          </h2>

          <p>
            Interested in collaborating, discussing ideas or building
            something interesting? I'd love to connect.
          </p>

          <a href="mailto:YOUR_EMAIL@example.com" className="button-primary">
            Get in touch ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">MS<span>.</span></a>
        <p>DESIGNED & BUILT BY MOHAMMED SAFWAN</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App
