import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, ExternalLink, Mail, Phone, MapPin, Menu, X, Code, CookingPot, Car, Gamepad, Guitar, Star, Send, FacebookIcon, User, Briefcase, MessageCircle, Globe, Smartphone } from 'lucide-react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentSkill, setCurrentSkill] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [skillsInView, setSkillsInView] = useState(false);

  const titles = ['JFS','Jed Filip Sayat','Jed','Jed Filip'];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
      image: "https://static.vecteezy.com/system/resources/previews/001/504/962/non_2x/shopping-cart-icon-free-vector.jpg",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "https://static.vecteezy.com/system/resources/previews/006/693/247/non_2x/list-icon-template-black-color-editable-list-icon-symbol-flat-sign-isolated-on-white-background-simple-logo-illustration-for-graphic-and-web-design-free-vector.jpg",
      tech: ["React", "Firebase", "Socket.io", "CSS3"],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather application providing current conditions, forecasts, and weather maps using multiple APIs.",
      image: "https://cdn-icons-png.flaticon.com/512/1555/1555512.png",
      tech: ["React", "OpenWeather API", "Chart.js", "CSS3"],
      github: "#",
      live: "#",
      featured: true
    }
  ];

  const skills = [
    { name: 'Coding', level: 64, icon: <Code /> },
    { name: 'Music', level: 90, icon: <Guitar /> },
    { name: 'Cooking', level: 85, icon: <CookingPot/> },
    { name: 'Driving', level: 93, icon: <Car /> },
    { name: 'Technology', level: 82, icon: <Smartphone /> },
    { name: 'Playing Games', level: 80, icon: <Gamepad /> }
  ];

  // Typing animation effect
  useEffect(() => {
    let currentTitle = titles[currentSkill];
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= currentTitle.length) {
        setTypedText(currentTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentSkill((prev) => (prev + 1) % titles.length);
          setTypedText('');
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentSkill, titles]);

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Check if skills section is in view
      const skillsSection = document.querySelector('.skills-grid');
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setSkillsInView(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <h2>Personal Web App</h2>
          </div>
          
          {/* Desktop Navigation */}
          <div className="nav-menu">
            {[
              { id: 'about', label: 'About Me', icon: <User size={18} /> },
              { id: 'projects', label: 'Projects', icon: <Briefcase size={18} /> },
              { id: 'contact', label: 'Contact Me', icon: <MessageCircle size={18} /> }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-btn"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          {[
            { id: 'about', label: 'About Me', icon: <User size={18} /> },
            { id: 'projects', label: 'Projects', icon: <Briefcase size={18} /> },
            { id: 'contact', label: 'Contact Me', icon: <MessageCircle size={18} /> }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="mobile-nav-link"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* About Me Section */}
      <section id="about" className="about-section">
        <div className="container">
          {/* Hero Section */}
          <div className="hero">
            <div className="hero-content">
              <div className="hero-text">
                <h1 className="animate-fade-in-up">Hi, I'm Jed Filip Sayat</h1>
                <h2 className="typing-text">
                  <span>{typedText}</span>
                  <span className="cursor">|</span>
                </h2>
                <p className="animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                  I'm a third-year Computer Science student who’s always curious and up for trying new things. 
                  I like working on projects, figuring out creative solutions, and learning along the way. 
                  I’m adaptable, enjoy challenges, and try to keep things fun while getting stuff done.
                </p>
                <div className="hero-buttons animate-fade-in-up" style={{animationDelay: '0.6s'}}>
                  <button 
                    className="btn btn-primary"
                    onClick={() => scrollToSection('projects')}
                  >
                    View My Work
                  </button>
                </div>
              </div>
              <div className="hero-image animate-fade-in" style={{animationDelay: '0.9s'}}>
                <img 
                  src="/jfs.jpg" 
                  alt="Me" 
                />
                <div className="image-decoration"></div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="about-content">
            <div className="about-text">
              <h3>About Me</h3>
              <p>
                I'm a 20-year-old third-year Computer Science student who's
                interested in learning, creating, and finding innovative solutions
                to challenges. I am still learning to create tech projects, whether
                it's coding programs, designing systems, or coming up with app ideas.
                I am interested in learning and exploring technology, that's why I
                have chosen this course. 
              </p>
              <p>
                Outside of schoolworks, I am passionate about music because it plays a
                huge role in my everyday life. It helps me lift up my mood, helps me
                focus, and inspires me to use my creative mind. I also enjoy cooking, 
                I like cooking meals and experimenting with new recipes to challenge 
                my cooking skills. When I have a lot of spare time, I love watching
                movies, especially thriller movies that will make me question the 
                whole plot of the movie. These hobbies keep me balanced and make my
                life more enjoyable alongside my academic journey.
              </p>
              
              <div className="stats">
                <div className="stat-item">
                  <h4>50+</h4>
                  <p>Movies Watched</p>
                </div>
                <div className="stat-item">
                  <h4>15+</h4>
                  <p>Recipes Tried</p>
                </div>
                <div className="stat-item">
                  <h4>400+</h4>
                  <p>Songs Listened</p>
                </div>
              </div>
            </div>
            
            <div className="skills-section">
              <h3>Skills & Interests</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-icon">{skill.icon}</div>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{
                          width: skillsInView ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 0.1}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" onClick={() => scrollToSection('projects')}>
          <ChevronDown size={24} />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header">
            <h2>My Projects</h2>
            <p>Here are some of my recent projects that showcase my skills and experience</p>
          </div>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
                {project.featured && (
                  <div className="featured-badge">
                    <Star size={16} />
                    Featured
                  </div>
                )}
                
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links">
                      <a 
                        href={project.github} 
                        className="project-link"
                        onClick={(e) => e.preventDefault()}
                      >
                        <Github size={20} />
                        Code
                      </a>
                      <a 
                        href={project.live} 
                        className="project-link"
                        onClick={(e) => e.preventDefault()}
                      >
                        <ExternalLink size={20} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Me Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2>Contact Me</h2>
            <p>Let's work together to bring your ideas to life</p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <Mail size={20} />
                  <span>jedmsayat@gmail.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={20} />
                  <span>+63 908 6770028</span>
                </div>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>San Juan, Batangas, Philippines</span>
                </div>
              </div>

              <div className="social-links">
                <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                  <FacebookIcon size={24} />
                </a>
                <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                  <Github size={24} />
                </a>
                <a href="#" className="social-link" onClick={(e) => e.preventDefault()}>
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary ${isSubmitted ? 'submitted' : ''}`}
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Jed Filip Sayat. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;