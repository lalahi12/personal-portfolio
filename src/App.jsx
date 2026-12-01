import { useState, useEffect } from 'react'
import './App.css'

const projects = [
  {
    name: 'Website Marga Silahisabungan',
    description: 'A website presenting historical information, cultural heritage, and family lineage of Marga Silahisabungan.',
    category: 'Web Development',
    language: 'HTML · CSS · JavaScript',
    images: [
     '/public/project silahisabungan.jpeg',
     '/public/Project silahisabungan 2.jpeg',
     '/public/Project silahisabungan 3.jpeg',
],
    status: 'On progres',
  },
  {
    name: 'Deltech Enterprise Network',
    category: 'Network Engineering',
    description: 'Designed and configured an enterprise network using Cisco Packet Tracer, implementing VLANs, inter-VLAN routing, DHCP, DNS, internal web services, ACL-based security, and SSH remote management.',
    language: 'Cisco Packet Tracer.',
    images: [
     '/public/DelTech Enterprise Network Infrastructure.png',
     '/public/DelTech Enterprise Network Infrastructure 2.png',
],
    status: 'Completed',
  },
  {
    name: 'Discover Duri: A City Profile Website',
    category: 'Web Development',
    description: 'A city profile website introducing Duri, Riau, through its local history, oil industry, geographical information, and regional attractions.',
    language: 'HTML · CSS',
     images: [
     '/public/Duri Your City.jpeg',
     '/public/Duri Your City 2 .jpeg',
     '/public/Duri Your City 3.jpeg',
],
    status: 'Completed',
  },
  {
    name: 'Secure IoT Infrastructure Monitoring & Cybersecurity Platform',
    category: 'IoT & Cybersecurity',
    description: 'Developed a web-based monitoring platform integrating IoT sensor monitoring, network status visualization, security event tracking, and centralized system logs using React, Flask, and SQLite.',
    language: 'React · Vite · Python · Flask · SQLite · Chart.js',
     images: [
     '/public/secure iot.jpeg',
     '/public/secure iot 2.jpeg',
     '/public/secure iot 3.jpeg',
],
    status: 'Completed',
  },
  {
    name: 'Automated Hand Wash & Hand Dryer System',
    category: 'Internet of Things (IoT) & Embedded Systems',
    description: 'Developed a microcontroller-based automatic hand washing and hand drying system using touchless sensors. The system detects hand movements and automatically controls soap and water pumps, as well as the hand dryer, through an Arduino Mega 2560 and relay module.',
    language: 'C, C++, Arduino IDE',
     images: [
     '/public/hand wash 2.jpeg',
     '/public/hand wash 3.jpeg',
     '/public/hand wash.jpeg',
],
    status: 'Completed',
  },
{
    name: 'Website Informasi HKBP Tiberias',
    category: 'Web Development',
    description: 'Mengembangkan website informasi HKBP Tiberias yang responsif untuk menyajikan informasi gereja menggunakan HTML, CSS, JavaScript, PHP, Bootstrap, dan MySQL.',
    language: 'HTML, CSS, JavaScript, PHP, Bootstrap, dan MySQL',
     images: [
     '/public/hkbp.jpeg',
     '/public/hkbp 2.jpeg',
     '/public/hkbp 4.jpeg',
     '/public/hkbp 3.jpeg',
],
    status: 'Completed',
  },
]

function ProjectSlideshow({ images, alt }) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="project-cover project-image-cover">
      <img
        src={images[activeImage]}
        alt={`${alt} - gambar ${activeImage + 1}`}
      />

      <div className="slideshow-indicators">
        {images.map((image, index) => (
          <span
            key={image}
            className={activeImage === index ? 'active' : ''}
          />
        ))}
      </div>
    </div>
  )
}

function App() {
  const [dark, setDark] = useState(true)

  return (
    <div className={`app ${dark ? 'dark' : 'light'}`}>
      <div className="container">
        <nav className="navbar" aria-label="Main navigation">
          <div className="nav-menu">
            <a className="active" href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="social-menu">
            <a href="https://github.com/lalahi12" target="_blank" rel="noreferrer">GitHub</a>
            <button className="theme-button" type="button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
              {dark ? '\u2600' : '\u263E'}
            </button>
          </div>
        </nav>

        <main>
          <section className="profile" id="home">
            <div className="profile-photo"><img src="/WhatsApp%20Image%202026-11-16%20at%2011.56.15.jpeg" alt="Sri Indah Permata Silalahi" /></div>
            <div className="profile-info">
              <p className="profile-eyebrow">HELLO, I'M</p>
              <h1>Sri Indah Permata Silalahi</h1>
              <p className="role">Final-Year Computer Technology Student</p>
              <div className="profile-actions">
                <a className="profile-button primary" href="#projects">View Projects &#8599;</a>
                <a className="profile-button secondary" href="mailto:permatasri811@gmail.com">Get in Touch &#8599;</a>
              </div>
              <div className="profile-details">
                <a className="detail-pill" href="mailto:permatasri811@gmail.com">&#9993; permatasri811@gmail.com</a>
                <span className="detail-pill">&#8982; Indonesia</span>
                <a href="tel:+6281234567890" className="detail-pill">
                 <span>☎</span>
                  +62 812-6638-5885
                </a>
              </div>
              <div className="profile-socials">
                <a href="https://github.com/lalahi12" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
                <a href="https://www.linkedin.com/in/sri-indah-permata-silalahi-78148b387/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              </div>
            </div>
          </section>

          <div className="about-skills-grid">
          <section className="section about-section" id="about">
            <div className="section-heading"><h2>About Me</h2></div>
            <div className="about-content">
              <p>
                I am a final-year DIII Computer Technology student at the Del Institute of Technology, with a strong career interest in Network Engineering, DevOps Engineering, and Software Engineering. I have hands-on experience developing IoT systems, backend services, web applications, and cloud-integrated solutions. My academic background covers computer networking, cloud computing, virtualization, web development, mobile development with Flutter, embedded systems, and UI design, strengthening my ability to work across software and hardware environments. Beyond academics, I actively contribute to student organizations, serving as the Head of the Publication Division in the Computer Technology Student Association (Himpunan Mahasiswa Teknologi Komputer) and participating in PKM PTM (Paduan Tari Mahasiswa). These experiences have strengthened my communication, teamwork, creativity, collaboration, and leadership skills. I am continuously developing my technical abilities and seeking opportunities to contribute to real-world projects in networking, cloud infrastructure, DevOps, and software development.
              </p>
            </div>
          </section>

          <section className="section skills-tools-section" id="skills">
            <div className="skills-tools-panel">
              <h2>Skills</h2>
              <div className="skills-tools-grid">
                <article className="expertise-card"><span aria-hidden="true">&lt;/&gt;</span><h3>Web Development</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#9638;</span><h3>Full Stack Development</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#8734;</span><h3>Network Engineering</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#9729;</span><h3>Cloud Computing</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#9707;</span><h3>Database Management</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#9881;</span><h3>IoT Development</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#8644;</span><h3>DevOps Engineering</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#10003;</span><h3>Cybersecurity</h3></article>
                <article className="expertise-card"><span aria-hidden="true">&#9646;</span><h3>Data Visualization</h3></article>
              </div>
            </div>
          </section>
          </div>

          <section className="section education-section" id="education">
            <div className="section-heading"><h2>Education</h2></div>
            <div className="education-list">
              <article className="education-card">
                <h3>Diploma in Computer Engineering</h3>
                <p>Institut Teknologi Del &#8211; Sitoluama, Laguboti, Toba Samosir</p>
                <p className="education-date">Aug 2024 &#8211; Sep 2027 (Expected)</p>
                <p><strong>GPA: 3.22 / 4.00</strong></p>
              </article>
              <article className="education-card">
                <h3>Senior High School (Science Stream)</h3>
                <p>SMAN 3 Mandau &#8211; Mandau</p>
                <p className="education-date">2020 &#8211; 2023</p>
              </article>
            </div>
          </section>

          <section className="section" id="projects">
            <div className="projects-intro">
              <p className="projects-eyebrow">A SELECTION OF MY WORK</p>
              <h2>Projects <span>&amp; Experiments</span></h2>
              <p>A few things I've built while learning and exploring technology.</p>
            </div>
            <div className="projects-toolbar">
              <span><i /> Featured projects</span>
              <a href="https://github.com/lalahi12" target="_blank" rel="noreferrer">View GitHub &#8599;</a>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-card" key={project.name}>
 {project.images ? (
  <ProjectSlideshow
    images={project.images}
    alt={project.name}
  />
) : (
  <a
    className={`project-cover cover-${project.visual}`}
    href={project.url}
    target="_blank"
    rel="noreferrer"
    aria-label={`View ${project.name} project`}
  >
    {project.visual === 'iot' && (
      <div className="mock-dashboard">
        <div className="mock-top">
          <b>SMART FARM</b>
          <span>SYSTEM ONLINE</span>
        </div>
        <div className="mock-metrics">
          <span><b>24°</b>TEMPERATURE</span>
          <span><b>68%</b>HUMIDITY</span>
          <span><b>OK</b>SOIL</span>
        </div>
        <div className="mock-chart">
          {Array.from({ length: 8 }, (_, i) => <i key={i} />)}
        </div>
        <span className="mock-caption">LIVE SENSOR DATA</span>
      </div>
    )}

    {project.visual === 'village' && (
      <div className="village-art">
        <span className="village-sun" />
        <span className="village-hill hill-back" />
        <span className="village-hill hill-front" />
        <span className="village-home">&#8962;<br /><b>VILLAGE</b></span>
        <span className="village-caption">COMMUNITY · CULTURE · HOME</span>
      </div>
    )}

    {project.visual === 'network' && (
      <div className="network-art">
        <span className="network-label">NETWORK TOPOLOGY</span>
        <div className="network-lines">
          {Array.from({ length: 7 }, (_, i) => <i key={i} />)}
        </div>
        <div className="network-nodes">
          <b>CORE</b><i>SW</i><i>SW</i><i>RTR</i><i>PC</i><i>PC</i><i>PC</i>
        </div>
        <span className="network-caption">CISCO PACKET TRACER</span>
      </div>
    )}
  </a>
)}
                  <div className="project-info">
                    <div className="project-heading"><span className="project-category">{project.category}</span><span className="project-number">0{index + 1}</span></div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-footer"><span className="project-language">{project.language}</span><a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>&#8599;</a></div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="contact">
            <h2>Let's Connect</h2>
            <p className="section-description">Feel free to connect with me.</p>
            <div className="contact-links">
              <a href="https://github.com/lalahi12" target="_blank" rel="noreferrer">GitHub &#8599;</a>
              <a href="https://www.linkedin.com/in/sri-indah-permata-silalahi-78148b387/" target="_blank" rel="noreferrer">LinkedIn &#8599;</a>
              <a href="mailto:permatasri811@gmail.com">Email &#8599;</a>
            </div>
          </section>
        </main>

        <footer>&#169; 2026 Sri Indah Permata Silalahi</footer>
      </div>
    </div>
  )
}

export default App
