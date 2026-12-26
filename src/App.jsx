import { useEffect, useMemo, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  ChevronRight,
  GraduationCap,
  Menu,
  Mail,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import gsap from 'gsap'
import Cubes from './components/Cubes'
import DotField from './components/DotField'
import { usePortfolioStore } from './store'

function Github(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A11 11 0 0 1 12 6.1c.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.25c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  )
}

function Linkedin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.34 7.86A2.34 2.34 0 1 0 5.34 3.18a2.34 2.34 0 0 0 0 4.68ZM3.32 9.62h4.05V21H3.32V9.62Zm6.5 0h3.88v1.56h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.2V21h-4.04v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21H9.82V9.62Z" />
    </svg>
  )
}

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

const navItems = sections.filter((section) => section.id !== 'home')

const projects = [
  {
    title: 'Creative Arts Connect',
    category: 'Full stack',
    index: '01',
    description:
      'A therapist-matching platform for creative arts therapies — art, music, play, dance and drama — connecting people with vetted therapists online and in person. Built at Virtusoft.',
    outcome:
      'Worked across the stack: designed UI for the public site, admin panel and therapist panel; built APIs, integrated Stripe APIs, added WebSockets and database tables; then wired those APIs into the frontend.',
    tags: ['APIs', 'Stripe', 'WebSockets', 'React', 'Admin panel'],
    href: 'https://creativeartsconnect.com/',
    accent: 'fuchsia',
  },
  {
    title: 'traviN Admin Panel',
    category: 'Frontend',
    index: '02',
    description:
      'Frontend internship project at Virtusoft. Operations console for traviN covering bookings, customers, analytics, payments and support — owned end to end.',
    outcome:
      'As a Virtusoft intern I designed the UI, integrated production APIs and shipped a responsive admin surface with dashboards, data tables and role-aware navigation.',
    tags: ['React', 'TypeScript', 'Zustand', 'Zod'],
    accent: 'violet',
  },
  {
    title: 'traviN',
    category: 'Frontend',
    index: '03',
    description:
      'Frontend internship project at Virtusoft. Customer-facing travel product for flights, hotels and trip planning.',
    outcome:
      'As a Virtusoft intern, working under the lead engineer, I contributed UI, motion and API integration, keeping layouts responsive across search, booking and trip-planning flows.',
    tags: ['Next.js', 'React', 'Framer Motion', 'Zustand', 'REST APIs'],
    accent: 'indigo',
  },
  {
    title: 'n8n AI Scheduling Agent',
    category: 'AI',
    index: '04',
    description:
      'A no-code AI agent that takes a chat request and books it on Google Calendar — built during the Developer Hub for AI internship on Nextwork’s Building an AI Workflow track.',
    outcome:
      'Wired a chat trigger to an n8n AI agent with OpenAI and a Calendar tool, then fixed looping bookings by reading agent logs and mapping calendar start and end times from the model’s output.',
    tags: ['n8n', 'OpenAI', 'Google Calendar', 'AI agents'],
    accent: 'lime',
    links: [
      { label: 'Report', href: '/projects/n8n-report.docx' },
      { label: 'Roadmap', href: '/projects/n8n-roadmap.docx' },
    ],
  },
  {
    title: 'CinemaDB',
    category: 'Full stack',
    index: '05',
    description:
      'An intelligent movie streaming database that turns watch history, ratings, mood and movie metadata into recommendations worth acting on.',
    outcome:
      'Built a hybrid engine blending TF-IDF and cosine similarity with mood-to-genre weighting and collaborative signals, rebuilt live from MySQL.',
    tags: ['Python', 'Flask', 'MySQL', 'scikit-learn'],
    accent: 'violet',
  },
  {
    title: 'Role-based Auth Platform',
    category: 'Full stack',
    index: '06',
    description:
      'A full-stack authentication flow with separate admin and user journeys, protected routes and account management.',
    outcome:
      'Wired a React client to Express and MongoDB with bcrypt hashing and JWT sessions, keeping admin and user access strictly separated.',
    tags: ['React', 'Express', 'MongoDB', 'JWT'],
    accent: 'teal',
  },
  {
    title: 'Huffman Compression Suite',
    category: 'Systems',
    index: '07',
    description:
      'A lossless file and folder compression toolkit with automatic format detection, archive support and integrity validation.',
    outcome:
      'Implemented Huffman trees, bit-level readers and writers, recursive archives and a typed error hierarchy with progress reporting.',
    tags: ['Python', 'Algorithms', 'Binary I/O', 'Tkinter'],
    accent: 'cyan',
  },
  {
    title: 'Online Car Rental System',
    category: 'Systems',
    index: '08',
    description:
      'A desktop rental workflow covering inventory, secure sign-in, booking periods, invoicing and payment options.',
    outcome:
      'Applied abstract base classes and OOP boundaries, SHA-256 credential hashing and file persistence across admin and customer panels.',
    tags: ['Python', 'Tkinter', 'OOP', 'File handling'],
    accent: 'amber',
  },
  {
    title: 'School Management System',
    category: 'Systems',
    index: '09',
    description:
      'A records system for Sindh school census data, keeping schools, teachers and facility details behind a single sign-in instead of scattered spreadsheets.',
    outcome:
      'Split the program into auth, school and teacher modules with full create, read, update and delete over CSV storage keyed by school code and teacher ID.',
    tags: ['Python', 'CSV', 'CRUD', 'Modular design'],
    accent: 'sky',
  },
  {
    title: 'Shortest Path Visualizer',
    category: 'Algorithms',
    index: '10',
    description:
      'A terminal maze explorer that animates how breadth-first search fans out and locks onto the exit.',
    outcome:
      'Used queues, visited sets and path reconstruction to guarantee the shortest unweighted route, drawn frame by frame.',
    tags: ['Python', 'BFS', 'Curses', 'Data structures'],
    accent: 'rose',
  },
  {
    title: 'Slot Machine Simulator',
    category: 'Algorithms',
    index: '11',
    description:
      'A command-line game with deposits, configurable paylines, weighted symbols and a full balance loop.',
    outcome:
      'Modelled symbol probability, validated every input and kept payout maths isolated from the game loop.',
    tags: ['Python', 'Probability', 'CLI'],
    accent: 'emerald',
  },
]

const skills = [
  { label: 'Languages', items: ['JavaScript', 'Python', 'SQL'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Three.js', 'Zustand', 'Zod', 'Responsive UI'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'Flask', 'REST APIs', 'Camunda'] },
  { label: 'Data', items: ['MongoDB', 'MySQL', 'DBMS indexing', 'Pandas'] },
  { label: 'Concepts', items: ['JWT auth', 'OOP', 'DSA', 'ML recommendations', 'n8n workflows', 'Cybersecurity basics'] },
]

const certificates = [
  {
    title: 'Front-end Web Development',
    issuer: 'NS Training',
    detail: '3-month diploma · HTML & CSS, JavaScript, Bootstrap, React',
    date: 'Jul 2025',
    image: '/credentials/frontend-certificate.png',
  },
  {
    title: 'Full Stack Graphic Designing',
    issuer: 'NS Training',
    detail: '3-month diploma · Illustrator, Photoshop, UI/UX',
    date: 'May 2025',
    image: '/credentials/graphic-design-certificate.png',
  },
  {
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    detail: 'With OpenEDG Python Institute · OOP, modules, file handling',
    date: 'Jul 2025',
    image: '/credentials/python-statement.png',
  },
  {
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy',
    detail: 'With JS Institute · language fundamentals and interactivity',
    date: 'Jul 2025',
    image: '/credentials/javascript-certificate.png',
  },
  {
    title: 'Python',
    issuer: 'Kaggle',
    detail: 'Certificate of completion · Kaggle Learn',
    date: 'Dec 2026',
    image: '/credentials/kaggle-python.jpg',
  },
  {
    title: 'Pandas',
    issuer: 'Kaggle',
    detail: 'Certificate of completion · Kaggle Learn',
    date: 'Dec 2026',
    image: '/credentials/kaggle-pandas.jpg',
  },
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    detail: 'Certificate of completion · Kaggle Learn',
    date: 'Dec 2026',
    image: '/credentials/kaggle-intro-ml.jpg',
  },
  {
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    detail: 'Certificate of completion · Kaggle Learn',
    date: 'Dec 2026',
    image: '/credentials/kaggle-intermediate-ml.png',
  },
  {
    title: 'Cybersecurity Job Simulation',
    issuer: 'Mastercard · Forage',
    detail: 'Phishing email design and simulation result analysis',
    date: 'Jan 2026',
    image: '/credentials/cyber-security.png',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    detail: 'Agentic coding workflows with Claude Code',
    date: 'Aug 2026',
    image: '/credentials/claude-code-101.png',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic Education',
    detail: 'Framework for working fluently with AI systems and foundations',
    date: 'Aug 2026',
    image: '/credentials/ai-fluency.png',
    href: 'https://verify.skilljar.com/c/84oxvme62e9i',
  },
  {
    title: 'Solutions Architecture Job Simulation',
    issuer: 'Forage',
    detail: 'Client needs assessment, solution design, and presenting a recommendation',
    date: 'Aug 2026',
    image: '/credentials/solutions-architecture.png',
  },
]

const recommendations = [
  {
    title: 'Letter of Recommendation — Fullstack trainee',
    issuer: 'Virtusoft',
    detail: 'Trainee Fullstack Developer, May–Nov 2026, in the Software Development department',
    image: '/credentials/virtusoft-fullstack-lor.png',
  },
  {
    title: 'Letter of Recommendation — Frontend internship',
    issuer: 'Virtusoft',
    detail: 'Frontend Developer internship, Feb–May 2026, building with React.js alongside the development team',
    image: '/credentials/virtusoft-internship-lor.png',
  },
  {
    title: 'Letter of Recommendation — Front-end',
    issuer: 'NS Training',
    detail: 'Noted for clean, well-structured code and modern web standards',
    image: '/credentials/frontend-lor.png',
  },
  {
    title: 'Letter of Recommendation — Design',
    issuer: 'NS Training',
    detail: 'Recognised for visual problem-solving and UI/UX work',
    image: '/credentials/graphic-design-lor.png',
  },
]

const courses = [
  {
    title: 'Front-end Web Development',
    provider: 'NS Training',
    meta: '3 months · 2025',
    focus: 'HTML & CSS, JavaScript, Bootstrap, React, responsive layouts',
  },
  {
    title: 'Full Stack Graphic Designing',
    provider: 'NS Training',
    meta: '3 months · 2025',
    focus: 'Adobe Illustrator, Photoshop, UI/UX mockups, print and digital',
  },
  {
    title: 'Python Essentials 2',
    provider: 'Cisco · OpenEDG Python Institute',
    meta: 'Certified 2025',
    focus: 'Multi-module programs, OOP modelling, file handling, PCAP prep',
  },
  {
    title: 'JavaScript Essentials 1',
    provider: 'Cisco · JS Institute',
    meta: 'Certified 2025',
    focus: 'Syntax, functions, data structures, browser interactivity',
  },
  {
    title: 'Python',
    provider: 'Kaggle',
    meta: 'Completed Dec 2026',
    focus: 'Python fundamentals for data work',
  },
  {
    title: 'Pandas',
    provider: 'Kaggle',
    meta: 'Completed Dec 2026',
    focus: 'DataFrames, cleaning, and tabular analysis',
  },
  {
    title: 'Intro to Machine Learning',
    provider: 'Kaggle',
    meta: 'Completed Dec 2026',
    focus: 'Model building, validation, and underfitting and overfitting',
  },
  {
    title: 'Intermediate Machine Learning',
    provider: 'Kaggle',
    meta: 'Completed Dec 2026',
    focus: 'Missing values, categorical variables, pipelines, and model tuning',
  },
  {
    title: 'Cybersecurity Job Simulation',
    provider: 'Mastercard · Forage',
    meta: 'Completed Jan 2026',
    focus: 'Phishing simulation design, result interpretation, security awareness',
  },
  {
    title: 'Claude Code 101',
    provider: 'Anthropic',
    meta: 'Completed 2026',
    focus: 'Agentic coding workflows, prompting patterns, working effectively with AI tooling',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    provider: 'Anthropic Education',
    meta: 'Completed Aug 2026',
    focus: 'AI fluency framework, foundations for effective human–AI collaboration',
  },
  {
    title: 'Solutions Architecture Job Simulation',
    provider: 'Forage',
    meta: 'Completed Aug 2026',
    focus: 'Assessing client needs, designing a solution, evaluating and presenting a recommendation',
  },
]

const facts = [
  { label: 'Studying', value: 'B.E. CIS · NED University' },
  { label: 'Semester', value: '6th · Class of 2028' },
  { label: 'Worked at', value: 'Virtusoft · Fullstack' },
  { label: 'Based in', value: 'Karachi, Pakistan' },
]

function SectionHeading({ index, title, copy }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">
        <i />
        {index}
      </span>
      <div>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </div>
  )
}

function App() {
  const mainRef = useRef(null)
  const {
    mobileMenuOpen,
    activeProjectFilter,
    activeSection,
    setMobileMenuOpen,
    setActiveProjectFilter,
    setActiveSection,
  } = usePortfolioStore()

  const filters = ['All', ...new Set(projects.map((project) => project.category))]
  const filteredProjects = useMemo(
    () =>
      activeProjectFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeProjectFilter),
    [activeProjectFilter],
  )

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-enter', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      })

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(entry.target, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
              revealObserver.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.12 },
      )

      mainRef.current.querySelectorAll('.reveal').forEach((element) => {
        gsap.set(element, { y: 26, opacity: 0 })
        revealObserver.observe(element)
      })

      return () => revealObserver.disconnect()
    }, mainRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActiveSection(entry.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [setActiveSection])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <>
      <div className="page-backdrop">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
        />
        </div>

      <main ref={mainRef}>
        <header className="site-header">
          <button className="brand" onClick={() => scrollTo('home')}>
            Usman Shahzad<span>.</span>
          </button>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
          {mobileMenuOpen && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => scrollTo(item.id)}>
                  {item.label} <ChevronRight size={18} />
                </button>
              ))}
            </nav>
          )}
        </header>

        <nav className="section-rail" aria-label="Section navigation">
          {sections.map((section) => (
            <button
              key={section.id}
              className={activeSection === section.id ? 'active' : ''}
              onClick={() => scrollTo(section.id)}
              aria-label={section.label}
              aria-current={activeSection === section.id}
            >
              <span />
              <em>{section.label}</em>
            </button>
          ))}
        </nav>

        <section className="hero" id="home">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <p className="hero-name hero-enter">
                <i />
                Muhammad Usman Shahzad
              </p>
              <h1 className="hero-enter">I build things that actually work.</h1>
              <p className="hero-summary hero-enter">
                Sixth-semester B.E. in Computer Information/Systems Engineering (CIS) student at
                NED University. I have finished my fullstack trainee time at Virtusoft. I like
                turning coursework into things that actually run.
              </p>
              <div className="hero-actions hero-enter">
                <button className="button button-primary" onClick={() => scrollTo('projects')}>
                  View my work <ArrowDown size={17} />
                </button>
                <a
                  className="button button-ghost"
                  href="https://github.com/usmxnshahzad"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github width={17} height={17} /> GitHub
                </a>
                <a
                  className="button button-ghost"
                  href="https://www.linkedin.com/in/usman-shahzad-71b8b8278"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin width={17} height={17} /> LinkedIn
                </a>
              </div>
              <dl className="hero-facts hero-enter">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="hero-visual hero-enter">
              <Cubes faceColor="#150f1f" rippleColor="#a855f7" />
            </div>
        </div>
          <button className="scroll-hint" onClick={() => scrollTo('about')}>
            <span>Scroll</span>
            <ArrowDown size={15} />
        </button>
      </section>

        <section className="section" id="about">
          <div className="shell">
            <SectionHeading index="01 — About me" title="Always curious, always figuring things out." />
            <div className="about-grid">
              <aside className="about-card reveal">
                <div className="about-portrait">
                  <img src="/usman.jpg" alt="Muhammad Usman Shahzad" />
                </div>
                <p className="about-status">
                  <span />
                  Open to internships &amp; collaboration
                </p>
                <a className="about-contact" href="tel:03282719582">
                  <Phone size={15} /> 03282719582
                </a>
                <a className="about-contact" href="mailto:usmxnshahzad@gmail.com">
                  <Mail size={15} /> usmxnshahzad@gmail.com
                </a>
              </aside>
              <div className="about-copy reveal">
                <p>
                  I&apos;m a B.E. in Computer Information Systems Engineering (CIS) student at NED
                  University, with an A-Levels pre-engineering background from{' '}
                  <a href="https://ibnseenaschool.net/" target="_blank" rel="noreferrer">
                    Ibn Seena English High School
                  </a>
                  . I worked at
                  Virtusoft, where I started as a Frontend Engineer Intern and moved into a
                  Fullstack Trainee role, and I previously interned at Developer Hub for AI.
                </p>
                <p>
                  I like building things that go beyond tutorials — a movie recommendation engine
                  using TF-IDF and cosine similarity, full-stack authentication with JWT and
                  role-based access, a lossless compression suite built from Huffman trees up.
                  I&apos;m most interested in backend engineering, databases and applied ML.
                </p>
                <p>
                  I also serve as Treasurer on the executive board of the IEEE Student Branch,
                  managing budgets and event operations. Away from the keyboard, I play football
                  and swim.
                </p>
                <p className="about-now">
                  <span>Now</span>
                  Exploring backend systems and looking to contribute to open source.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="shell">
            <SectionHeading
              index="02 — Experience"
              title="Learning in production."
              copy="Where fundamentals turned into work shipped alongside a team."
            />
            <div className="timeline">
              <article className="timeline-item reveal">
                <div className="timeline-date">Feb 2026 — Nov 2026</div>
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>
                <div className="timeline-content">
                  <span>Virtusoft</span>
                  <h3>Frontend Engineer Intern → Fullstack Trainee</h3>
                  <p>
                    Started as an intern and was retained as a fullstack trainee. On traviN I
                    contributed UI, motion and API integration under the lead engineer and owned
                    the admin panel. On Creative Arts Connect I built APIs, integrated Stripe
                    APIs, added WebSockets and database tables, and handled frontend integration,
                    UI, and the admin and therapist panels.
                  </p>
                  <div className="tag-list">
                    <span>React</span>
                    <span>APIs</span>
                    <span>Stripe</span>
                    <span>WebSockets</span>
                    <span>Admin panels</span>
                  </div>
                </div>
              </article>
              <article className="timeline-item reveal">
                <div className="timeline-date">Internship</div>
                <div className="timeline-marker">
                  <Sparkles size={17} />
                </div>
                <div className="timeline-content">
                  <span>Developer Hub for AI</span>
                  <h3>AI Intern</h3>
                  <p>
                    Built no-code AI agent workflows in n8n — connecting chat triggers, language
                    models and tools such as Google Calendar, then tracing agent logs and JSON
                    expressions until the flow ran reliably.
                  </p>
                  <div className="tag-list">
                    <span>n8n</span>
                    <span>AI agents</span>
                    <span>Workflow design</span>
                  </div>
                </div>
              </article>
              <article className="timeline-item reveal">
                <div className="timeline-date">Executive board</div>
                <div className="timeline-marker">
                  <Award size={17} />
                </div>
                <div className="timeline-content">
                  <span>IEEE Student Branch</span>
                  <h3>Treasurer</h3>
                  <p>
                    Manage society budgets and help coordinate the operational side of student
                    events as part of the executive board.
                  </p>
                  <div className="tag-list">
                    <span>Leadership</span>
                    <span>Budgeting</span>
                    <span>Operations</span>
                  </div>
                </div>
              </article>
            </div>
        </div>
        </section>

        <section className="section" id="projects">
          <div className="shell">
            <SectionHeading
              index="03 — Selected work"
              title="Projects with a reason to exist."
              copy="What each one solves, and what building it taught me."
            />
            <div className="filter-row reveal" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={activeProjectFilter === filter ? 'active' : ''}
                  onClick={() => setActiveProjectFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <article
                  className={`project-card project-${project.accent} reveal`}
                  key={project.title}
                >
                  <div className="project-topline">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-outcome">
                    <strong>Built &amp; learned</strong>
                    {project.outcome}
                  </div>
                  <div className="project-footer">
                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.links?.map((link) => (
                        <a
                          key={link.label}
                          className="project-doc-link"
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label} <ArrowUpRight size={13} />
                        </a>
                      ))}
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.title}`}
                        >
                          {project.href.includes('github.com') ? (
                            <Github width={18} height={18} />
                          ) : null}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="shell">
            <SectionHeading index="04 — Toolkit" title="Technologies I reach for." />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-group reveal" key={group.label}>
                  <span>0{index + 1}</span>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="education-block">
              <h3 className="minor-heading reveal">Education</h3>
              <div className="education-grid">
                <article className="education-card reveal">
                  <GraduationCap size={22} />
                  <div>
                    <span>2024 — 2028 (expected)</span>
                    <h4>
                      <a href="https://www.neduet.edu.pk/" target="_blank" rel="noreferrer">
                        NED University of Engineering &amp; Technology
                      </a>
                    </h4>
                    <p>B.E. in Computer Information/Systems Engineering (CIS) · 6th semester</p>
                  </div>
                </article>
                <article className="education-card reveal">
                  <GraduationCap size={22} />
                  <div>
                    <span>Pre-university</span>
                    <h4>
                      <a href="https://ibnseenaschool.net/" target="_blank" rel="noreferrer">
                        Ibn Seena English High School
                      </a>
                    </h4>
                    <p>A-Levels · Pre-engineering</p>
                    <div className="tag-list">
                      <span>Mathematics</span>
                      <span>Physics</span>
                      <span>Chemistry</span>
                    </div>
                  </div>
                </article>
                <article className="education-card reveal">
                  <GraduationCap size={22} />
                  <div>
                    <span>Secondary school</span>
                    <h4>
                      <a href="https://ibnseenaschool.net/" target="_blank" rel="noreferrer">
                        Ibn Seena English High School
                      </a>
                    </h4>
                    <p>O-Levels</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="credentials">
          <div className="shell">
            <SectionHeading
              index="05 — Credentials"
              title="Proof of the learning."
              copy="Certified training across development and design — open any card to view the document."
            />
            <div className="credentials-grid">
              {certificates.map((credential) => (
                <a
                  className="credential-card reveal"
                  href={credential.href || credential.image}
                  target="_blank"
                  rel="noreferrer"
                  key={credential.title}
                >
                  <div className="credential-image">
                    <img src={credential.image} alt={credential.title} loading="lazy" />
                  </div>
                  <div>
                    <span>
                      {credential.issuer}
                      {credential.date && ` · ${credential.date}`}
                    </span>
                    <h3>{credential.title}</h3>
                    <p>{credential.detail}</p>
                  </div>
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>

            <div className="credentials-block">
              <h3 className="minor-heading reveal">Letters of recommendation</h3>
              <div className="credentials-grid">
                {recommendations.map((credential) => (
                  <a
                    className="credential-card reveal"
                    href={credential.image}
                    target="_blank"
                    rel="noreferrer"
                    key={credential.title}
                  >
                    <div className="credential-image">
                      <img src={credential.image} alt={credential.title} loading="lazy" />
                    </div>
                    <div>
                      <span>{credential.issuer}</span>
                      <h3>{credential.title}</h3>
                      <p>{credential.detail}</p>
                    </div>
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            </div>

            <div className="credentials-block">
              <h3 className="minor-heading reveal">Courses completed</h3>
              <ul className="course-list">
                {courses.map((course) => (
                  <li className="course-row reveal" key={course.title}>
                    <div className="course-title">
                      <h4>{course.title}</h4>
                      <span>{course.provider}</span>
                    </div>
                    <p className="course-meta">{course.meta}</p>
                    <p className="course-focus">{course.focus}</p>
            </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="shell">
            <div className="contact-copy reveal">
              <span className="eyebrow">
                <i />
                06 — Contact
              </span>
              <p>
                I&apos;m open to internships, junior frontend roles and collaborations where I can
                learn quickly and contribute thoughtfully.
              </p>
              <div className="contact-links">
                <a href="mailto:usmxnshahzad@gmail.com">
                  <Mail size={17} />
                  <span>
                    Email me<strong>usmxnshahzad@gmail.com</strong>
                  </span>
                </a>
                <a href="tel:03282719582">
                  <Phone size={17} />
                  <span>
                    Call me<strong>03282719582</strong>
                  </span>
                </a>
                <a
                  href="https://www.linkedin.com/in/usman-shahzad-71b8b8278"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin width={17} height={17} />
                  <span>
                    Connect<strong>LinkedIn</strong>
                  </span>
                </a>
                <a href="https://github.com/usmxnshahzad" target="_blank" rel="noreferrer">
                  <Github width={17} height={17} />
                  <span>
                    See the code<strong>GitHub</strong>
                  </span>
                </a>
              </div>
            </div>
        </div>
      </section>

        <footer>
          <div className="shell footer-grid">
            <div>
              <button className="brand" onClick={() => scrollTo('home')}>
                Usman Shahzad<span>.</span>
              </button>
              <p>Designed &amp; built by Muhammad Usman Shahzad.</p>
            </div>
            <nav aria-label="Footer navigation">
              <button onClick={() => scrollTo('about')}>About me</button>
              <button onClick={() => scrollTo('projects')}>Projects</button>
              <button onClick={() => scrollTo('contact')}>Contact me</button>
            </nav>
            <p>Karachi, Pakistan · © 2026</p>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
