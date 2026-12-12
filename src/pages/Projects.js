import { motion } from 'framer-motion';
import '../pages/Projects.css';

function Projects() {
  const projects = [

    {
  name: "Krish Traders",
  tech: ["React.js", "Spring Boot", "Java", "MySQL", "Razorpay", "Shiprocket"],
  desc: "A modern and fully responsive e-commerce platform built with a seamless shopping experience, secure payment integration, order management, shipping integration, and complete frontend-backend connectivity.",
  impact: [
    "Provides a modern and mobile-responsive shopping experience",
    "Integrates online payments and shipping functionality for smooth order processing",
    "Includes complete product, cart, order, user, and backend management features"
  ],
  image: `${process.env.PUBLIC_URL}/krish-traders.png`,
  demoLink: "https://krishtraderss.com/",
  codeLink: "#"
},


{
  name: "AVS Construction Services",
  tech: ["Construction Estimation", "Quantity Takeoff", "Project Management", "React.js", "Spring Boot"],
  desc: "A professional construction estimation and project services platform providing comprehensive quantity takeoff, cost estimation, and construction project support services.",
  impact: [
    "Professional digital presence for construction estimation services",
    "Showcases construction trades, estimation services, and project expertise",
    "Provides responsive access to service information and business inquiries"
  ],
  image: `${process.env.PUBLIC_URL}/avsconstruction.png`,
  demoLink: "https://avsconstructionservices.com/",
  codeLink: "#"
},
{
  name: "MathaMech",
  tech: ["Business Website", "Engineering Solutions", "Product Showcase", "Responsive Web Design"],
  desc: "A professional business website designed to showcase company services, engineering solutions, and business offerings through a modern and responsive interface.",
  impact: [
    "Established a professional online business presence",
    "Organized company information and service offerings",
    "Improved accessibility across desktop and mobile devices"
  ],
  image: `${process.env.PUBLIC_URL}/mathamech.png`,
  demoLink: "https://mathamech.com/",
  codeLink: "#"
},


{
  name: "Nomzy Landing Page",
  tech: ["Landing Page", "Modern UI", "Responsive Web Design"],
  desc: "A modern and responsive landing page designed to showcase a brand, highlight its key offerings, and deliver a clean and engaging user experience across desktop and mobile devices.",
  impact: [
    "Creates a professional online brand presence",
    "Highlights key offerings through a modern landing page",
    "Provides a responsive and user-friendly browsing experience"
  ],
  image: `${process.env.PUBLIC_URL}/nomzy.png`,
  demoLink: "https://nomzylanding.netlify.app/",
  codeLink: "#"
},

    {
      name: "Sarrika's Divine Solution",
      tech: ["Vedic Astrology", "Numerology", "Tarot Reading", "Crystal Healing", "Lo Shu Grid", "Switch Words"],
      desc: "A spiritual platform blending 5000 years of Vedic wisdom with practical spiritual tools - from Kundli Analysis and Vedic Numerology to Tarot Readings and Crystal Healing.",
      impact: [
        "Offers personalized spiritual guidance through multiple modalities",
        "Provides gemstone/mantra solutions for modern life challenges",
        "Unique Lo Shu Grid applications and Switch Words therapy"
      ],
      image: `${process.env.PUBLIC_URL}/sarrika.png`,
      demoLink: "https://www.sarrikasdivinesolution.com/",
      codeLink: "#"
    },
    {
      name: "Khush Yog",
      tech: ["Yoga", "Meditation", "Inner Healing", "Wellness", "Mindfulness"],
      desc: "A transformative platform created to share the power of yoga, meditation, and inner healing - helping individuals reconnect with themselves and live healthier, more conscious lives.",
      impact: [
        "Addresses stress, emotional overwhelm, and physical imbalance",
        "Promotes holistic inner growth and healing",
        "Makes yoga accessible to modern-day practitioners"
      ],
      image: `${process.env.PUBLIC_URL}/khushyog.png`,
      demoLink: "https://khushyog.com/",
      codeLink: "#"
    },
    {
      name: "Sonali Solanki Makeover",
      tech: ["Makeup Education", "Beauty Training", "Practical Exposure", "Personal Branding"],
      desc: "A premier makeup academy founded with a vision to provide world-class makeup education combining deep theoretical knowledge with extensive practical exposure.",
      impact: [
        "Caters to beginners and experienced artists alike",
        "Holistic development including technical skills and business knowledge",
        "Trusted name for professional makeup training in Nagpur"
      ],
      image: `${process.env.PUBLIC_URL}/sonali.png`,
      demoLink: "https://www.sonalisolankemakeover.com/",
      codeLink: "#"
    },
    {
      name: "GP Sorna lanjera - Government Project",
      tech: ["Panchayat Management", "Government Services", "Rural Development", "E-Governance"],
      desc: "A comprehensive Gram Panchayat management portal for GP Sornala, streamlining government services and rural administration.",
      impact: [
        "Digitized panchayat operations and services",
        "Improved accessibility for rural citizens",
        "Streamlined government service delivery"
      ],
      image: `${process.env.PUBLIC_URL}/gpsornala.png`,
      demoLink: "https://gpsornalanjera.in/",
      codeLink: "#"
    },
    {
      name: "GP Khapa - Government Project",
      tech: ["Panchayat Management", "Government Services", "Rural Development", "E-Governance"],
      desc: "A comprehensive Gram Panchayat management portal for GP Khapa, featuring all details of the gram panchayat operations and services.",
      impact: [
        "Complete digital presence for GP Khapa",
        "Enhanced service delivery for rural citizens",
        "Transparent and efficient panchayat management"
      ],
      image: `${process.env.PUBLIC_URL}/gpkhapa.png`,
      demoLink: "https://gpkhapa.netlify.app/",
      codeLink: "#"
    },
    {
      name: "Samarth Netralaya",
      tech: ["Eye Care", "Healthcare Services", "Patient Management", "Appointment System"],
      desc: "A professional eye care platform offering comprehensive services for vision health and treatment.",
      impact: [
        "Improved patient access to eye care services",
        "Streamlined appointment management",
        "Enhanced healthcare delivery"
      ],
      image: `${process.env.PUBLIC_URL}/samarth.png`,
      demoLink: "https://samarthnetralaya.com/",
      codeLink: "#"
    },
    {
      name: "Shree Enterprise",
      tech: ["Manufacturing", "Grease Trap Systems", "Oil Interceptors", "Industrial Solutions"],
      desc: "A specialized manufacturing company for advanced Grease Trap Systems and Oil Interceptors for industrial and commercial kitchens since 2014.",
      impact: [
        "Efficient grease management solutions",
        "Ensures compliance and sustainability",
        "Cost-efficient solutions for clients"
      ],
      image: `${process.env.PUBLIC_URL}/shreeenterprise.png`,
      demoLink: "https://shreeenterprisevyankatesh.com/",
      codeLink: "#"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My <span>Projects</span>
        </motion.h2>
        
        <motion.div 
          className="projects-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.name} />
                <div className="overlay">
                  <div className="tech-tags">
                    {project.tech.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.desc}</p>
                
                <div className="project-impact">
                  <h4>Impact:</h4>
                  <ul>
                    {project.impact.map((item, i) => (
                      <li key={i}>
                        <i className="fas fa-check-circle"></i> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-links">
                  <a href={project.demoLink} className="demo-btn" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-eye"></i> Visit Site
                  </a>
                  <a href={project.codeLink} className="code-btn" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github"></i> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;