import { useEffect, useRef, useState } from 'react'
import './App.css'

const navLinks = [
  { label: 'Home', href: '/#/' },
  { label: 'About', href: '/#about' }
]

const statsData = [
  { id: 'impacted', label: 'Lives Impacted', target: 200000 },
  { id: 'interns', label: 'Interns Trained', target: 30000 },
  { id: 'campaigns', label: 'Campaigns Conducted', target: 100 },
  { id: 'partners', label: 'Partner Organizations', target: 50 }
]

const timelineItems = [
  { year: '2019', title: 'Foundation Inception', description: 'NayePankh Foundation was established with the mission to empower underprivileged communities through education, health, and livelihood support.' },
  { year: '2020', title: 'COVID-19 Response', description: 'Distributed food packages to 500+ families during the pandemic, provided masks and sanitizers to vulnerable communities.' },
  { year: '2021', title: 'Education Expansion', description: 'Launched scholarship programs, benefiting 200+ students from economically backward families.' },
  { year: '2022', title: 'Internship Program Launch', description: 'Started structured internship programs, training 1000+ youth in various skill areas.' },
  { year: '2023', title: 'Community Centers', description: 'Opened community centers in 5 cities, providing skill training and career guidance.' },
  { year: '2024', title: 'Digital Transformation', description: 'Launched digital literacy programs and expanded online community engagement opportunities.' }
]

const dashboardItems = [
  { title: 'Certificates & Recognition' },
  { title: 'Gallery'},
  { title: 'Event Calendar'},
  { title: 'Stories of Change' },
  { title: 'FAQ' }
]

const internshipPositions = [
  {
    id: 'social-media',
    title: '📱 Social Media & Content',
    department: 'Marketing & Communications',
    duration: '3 months',
    skills: 'Content creation, copywriting, social media management',
    mailSubject: 'Apply%20for%20Social%20Media%20Position'
  },
  {
    id: 'event-planning',
    title: '🎯 Event Planning & Coordination',
    department: 'Operations',
    duration: '4 months',
    skills: 'Organization, communication, project management',
    mailSubject: 'Apply%20for%20Event%20Planning%20Position'
  },
  {
    id: 'data-research',
    title: '📊 Data & Research',
    department: 'Research & Impact',
    duration: '5 months',
    skills: 'Data analysis, Excel, research methodology',
    mailSubject: 'Apply%20for%20Data%20Research%20Position'
  },
  {
    id: 'education',
    title: '🎓 Education Programs',
    department: 'Education',
    duration: '3 months',
    skills: 'Teaching, mentoring, curriculum design',
    mailSubject: 'Apply%20for%20Education%20Position'
  },
  {
    id: 'tech',
    title: '💻 Web & Tech Development',
    department: 'Technology',
    duration: '6 months',
    skills: 'Web development, UI/UX, technical documentation',
    mailSubject: 'Apply%20for%20Tech%20Position'
  },
  {
    id: 'community',
    title: '👥 Community Development',
    department: 'Community Engagement',
    duration: '4 months',
    skills: 'Community engagement, outreach, coordination',
    mailSubject: 'Apply%20for%20Community%20Position'
  }
]

const internshipOverview = [
  'Develop skilled professionals committed to social change',
  'Provide real-world project experience',
  'Build a network of changemakers',
  'Create sustainable career pathways'
]

const whyJoin = [
  'Work with experienced mentors',
  'Develop portfolio-worthy projects',
  'Certificate of achievement',
  'Networking opportunities',
  'Flexible schedule options'
]

const quickFacts = [
  { label: 'Mode', value: 'Hybrid & Remote' },
  { label: 'Duration', value: '2-6 Months' },
  { label: 'Commitment', value: '15-20 hrs/week' },
  { label: 'Eligibility', value: 'Bachelor’s+ or Final Year' },
  { label: 'Open Positions', value: '15+ Across Domains' },
  { label: 'Stipend', value: 'Merit-based Options' }
]

const roleBenefits = [
  { title: 'Assigned Projects', text: 'Work on real projects that contribute to the organization’s mission.' },
  { title: 'Team Collaboration', text: 'Collaborate with experienced professionals and other interns.' },
  { title: 'Regular Meetings', text: 'Weekly check-ins and monthly performance reviews with mentors.' },
  { title: 'Task Completion', text: 'Deliver high-quality work on time within specified parameters.' }
]

const growthBenefits = [
  { title: 'Certificate', text: 'Recognized certificate of completion for your portfolio.' },
  { title: 'Mentorship', text: 'Guidance from experienced professionals in your domain.' },
  { title: 'Practical Experience', text: 'Real-world project experience that enhances your resume.' },
  { title: 'Skill Development', text: 'Learn new skills and improve existing ones through practical work.' },
  { title: 'Networking', text: 'Build connections with professionals and social impact leaders.' },
  { title: 'Reference Letter', text: 'Strong reference letter if eligible and performance is excellent.' }
]

const applicationSteps = [
  { number: 1, title: 'Apply', description: 'Fill out the application form with your resume, cover letter, and position preference.' },
  { number: 2, title: 'Screening', description: 'Our team reviews applications and shortlists candidates based on requirements.' },
  { number: 3, title: 'Interview', description: 'Selected candidates participate in a technical and behavioral interview.' },
  { number: 4, title: 'Selection', description: 'Final selection and offer letter sent to selected interns.' },
  { number: 5, title: 'Onboarding', description: 'Complete onboarding process and begin your internship journey!' }
]

function App() {
  const [route, setRoute] = useState('home')
  const [theme, setTheme] = useState('light')
  const [dashboardOpen, setDashboardOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [openModal, setOpenModal] = useState(null)
  const [activeAccordion, setActiveAccordion] = useState(null)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
  }, [])

  useEffect(() => {
  if (theme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }

  localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/'

      if (hash.startsWith('#/')) {
        const page = hash.slice(2) || ''
        setRoute(page === '' ? 'home' : page)
        if (page === '' || page === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      } else if (hash && hash !== '#') {
        setRoute('home')
        const id = hash.slice(1)
        setTimeout(() => {
          const section = document.getElementById(id)
          section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      } else {
        setRoute('home')
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
    }, [])

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('click', handleDocumentClick)
    return () => document.removeEventListener('click', handleDocumentClick)
  }, [])

  const handleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index)
  }

  const activeModal = internshipPositions.find((position) => position.id === openModal)

  return (
    <div className="app">
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="/#/">
            <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/YKbL494Mv8Ip3qgy/logo-AVLW2LLWZkI8v845.png" alt="NayePankh Foundation logo" />
            <span>NayePankh Foundation</span>
          </a>

          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className={link.href === '/#/' && route === 'home' ? 'active' : ''}>
                {link.label}
              </a>
            ))}
            <div className="dropdown" ref={dropdownRef}>
              <button type="button" className="dropdown-toggle" onClick={() => setDropdownOpen(!dropdownOpen)}>
                Get Involved ▼
              </button>
              <div className={`dropdown-menu ${dropdownOpen ? 'open' : ''}`}>
                <a href="/#/internship">Internship</a>
                <a href="/#/">Volunteer</a>
              </div>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="dashboard-toggle" onClick={() => setDashboardOpen(!dashboardOpen)}>
              ☰
            </button>
            <div className="theme-selector">
              <button type="button" className="theme-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                {theme === 'light' ? ' Dark Mode' : ' Light Mode'}
              </button>
            </div>
            <a className="btn btn-accent" href="/#donate">
              Donate
            </a>
          </div>
        </nav>

        <div className="tagline-banner">Give Wings to Change</div>

        <section className={`dashboard-panel container ${dashboardOpen ? 'open' : ''}`} aria-label="Dashboard dropdown panel">
          <div className="accordion-list">
            {dashboardItems.map((item, index) => (
              <article key={item.title} className={`accordion-item ${activeAccordion === index ? 'open' : ''}`}>
                <button type="button" className="accordion-trigger" onClick={() => handleAccordion(index)}>
                  {item.title}
                </button>
              </article>
            ))}
          </div>
        </section>
      </header>

      <main className="page">
        {route === 'internship' ? (
          <section className="internship-page container">
            <div className="hero split-card">
              <div className="hero-copy">
                <p className="eyebrow">Join Our Internship Program</p>
                <h1>Launch Your Career With Purpose</h1>
                <p className="lede">Gain real-world experience while making social impact. Our internship program combines skill development with meaningful community work.</p>
                <div className="hero-actions">
                  <a className="btn btn-accent" href="#apply">
                    Apply Now
                  </a>
                </div>
              </div>
              <div className="hero-card internship-hero">
                <img src="" alt="Interns collaborating picture" />
              </div>
            </div>

            <section className="section-card program-overview">
              <h2>Program Overview</h2>
              <div className="grid-2">
                <div>
                  <h3>About the Program</h3>
                  <p className="section-text">Our internship program is designed to provide hands-on experience in various domains of social impact work. We believe in learning by doing.</p>
                  <h4>Mission & Objectives</h4>
                  <ul className="bullet-list">
                    {internshipOverview.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <h4>Why Join Us?</h4>
                  <ul className="bullet-list">
                    {whyJoin.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="quick-info-grid">
                  {quickFacts.map((fact) => (
                    <div key={fact.label} className="benefit-item">
                      <strong>{fact.label}</strong>
                      <p>{fact.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="opportunities" className="section-card">
              <h2>Available Internship Positions</h2>
              <div className="card-grid">
                {internshipPositions.map((position) => (
                  <article key={position.id} className="card position-card">
                    <h3>{position.title}</h3>
                    <p><strong>Department:</strong> {position.department}</p>
                    <p><strong>Duration:</strong> {position.duration}</p>
                    <p><strong>Required Skills:</strong> {position.skills}</p>
                    <button className="btn btn-accent" >
                      View Details
                    </button>
                    <a className="btn btn-secondary" href={`mailto:internships@nayepankh.com?subject=${position.mailSubject}`}>
                      Apply
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <section className="section-card grid-2">
              <div>
                <h2>Your Role & Benefits</h2>
                <div className="benefits-grid single-column">
                  {roleBenefits.map((item) => (
                    <div key={item.title} className="benefit-item">
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2>What You’ll Gain</h2>
                <div className="benefits-grid single-column">
                  {growthBenefits.map((item) => (
                    <div key={item.title} className="benefit-item">
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="apply" className="section-card">
              <h2>Application Process</h2>
              <div className="timeline-container">
                {applicationSteps.map((step) => (
                  <article key={step.number} className="timeline-item">
                    <div className="timeline-year">{step.number}</div>
                    <div className="timeline-content">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section-card centered-card">
              <h2>Ready to Start Your Journey?</h2>
              <p className="section-text">Apply now for the internship program that combines skill development with meaningful social impact. Don’t miss this opportunity to make a difference!</p>
              <div className="hero-actions">
                <a className="btn btn-accent" href="mailto:internships@nayepankh.com?subject=Internship%20Application">
                  Apply Now
                </a>
                <a className="btn btn-secondary" href="tel:+918318500748">
                  Contact Us
                </a>
              </div>
            </section>
          </section>
        ) : (
          <section className="home-page">
            <div className="hero split-card container">
              <div className="hero-copy">
                <p className="eyebrow">UP Government Registered NGO • 80G & 12A Certified</p>
                <h1>It’s that easy to bring a Smile on Their Faces</h1>
                <p className="lede">We don’t ask for much, just help us with what you can — be it money, skill or your time.</p>
                <div className="hero-actions">
                  <a className="btn btn-accent" href="/#donate">
                    Donate Now
                  </a>
                  <a className="btn btn-secondary" href="/#about">
                    Learn More
                  </a>
                </div>
                <p className="hero-badge">UP GOVERNMENT, 80G & 12A Registered NGO</p>
              </div>
              <div className="hero-card">
                <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/YKbL494Mv8Ip3qgy/whatsapp-image-2023-01-31-at-9.40.45-pm-dWxpDb2pNbCaxERZ.jpeg" alt="NayePankh Foundation community program" />
              </div>
            </div>

            <section className="section-card stats-section container">
              <h2>Impact in Numbers</h2>
              <div className="stats-grid">
                {statsData.map((stat) => (
                  <article key={stat.id} className="stat-card animate-fade-up">
                    <strong>{stat.target.toLocaleString('en-IN')}+</strong>
                    <span>{stat.label}</span>
                  </article>
                ))}
              </div>
            </section>

            <section className="section-card timeline-section container animate-fade-up">
              <h2>Impact Timeline</h2>
              <div className="timeline-container">
                {timelineItems.map((item) => (
                  <article key={item.year} className="timeline-item">
                    <div className="timeline-year">{item.year}</div>
                    <div className="timeline-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="about" className="section-card about-section container">
              <div className="about-copy">
                <h2>About NayePankh Foundation</h2>
                <p>NayePankh Foundation is a youth-led, non-profit organization registered with the UP Government. We are committed to bringing about sustainable social change through education, skill development, and community empowerment.</p>
                <p>Our core belief is that every individual, regardless of their socio-economic background, deserves opportunities to grow and contribute to society. We work with communities to identify their needs and create tailored solutions.</p>
                <p>With a team of passionate community members and interns, we have successfully impacted over 200,000 lives across multiple districts in Uttar Pradesh.</p>
              </div>
              <div className="about-image">
                <img src="" alt="NayePankh team" />
              </div>
            </section>

            <section className="section-card cta-banner container">
              <div>
                <h2>Join Our Movement</h2>
                <p>Be part of a growing community making real impact. Whether you want to intern or donate, there’s a place for you at NayePankh Foundation.</p>
                <div className="hero-actions">
                  <a className="btn btn-accent" href="/#/internship">
                    Apply for Internship
                  </a>
                </div>
              </div>
              <div className="cta-image">
                <img src="" alt="Internship and community opportunities picture" />
              </div>
            </section>

            <section id="donate" className="section-card donate-section container">
              <h2>Your Generosity Makes a Difference</h2>
              <p className="section-text">Every donation, no matter how small, helps us continue our work. We are 80G & 12A certified, so your donations are tax-deductible.</p>
              <div className="hero-actions donate-actions">
                <a className="btn btn-accent" href="">
                  Donate Now
                </a>
              </div>
            </section>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <p> 2024 NayePankh Foundation. All rights reserved.</p>
        <p>UP Government Registered NGO • 80G & 12A Certified</p>
        <div className="footer-links">
          <a href="mailto:contact@nayepankh.com">Email</a>
          <span> | </span>
          <a href="tel:+918318500748">Call</a>
          <span> | </span>
          <a href="https://instagram.com/nayepankh" target="_blank" rel="noreferrer">Instagram</a>
          <span> | </span>
          <a href="https://facebook.com/nayepankh" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </footer>
    </div>
  )
}

export default App
