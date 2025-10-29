'use client'

import { FaCloud, FaCode, FaShieldAlt, FaMobile, FaDatabase, FaChartLine, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.container}>
          <div className={styles.navContent}>
            <div className={styles.logo}>
              <span className={styles.logoText}>GM</span>India
            </div>
            <ul className={styles.navLinks}>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Transforming Businesses with <span className={styles.highlight}>Innovative IT Solutions</span>
            </h1>
            <p className={styles.heroSubtitle}>
              We deliver cutting-edge technology solutions that drive growth, efficiency, and digital transformation for businesses across India.
            </p>
            <div className={styles.heroButtons}>
              <a href="#contact" className={styles.btnPrimary}>Get Started</a>
              <a href="#services" className={styles.btnSecondary}>Our Services</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Services</h2>
            <p className={styles.sectionSubtitle}>Comprehensive IT solutions tailored to your business needs</p>
          </div>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaCloud />
              </div>
              <h3>Cloud Solutions</h3>
              <p>Scalable cloud infrastructure, migration, and management services to optimize your operations.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaCode />
              </div>
              <h3>Software Development</h3>
              <p>Custom software solutions designed to meet your unique business requirements and goals.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaShieldAlt />
              </div>
              <h3>Cybersecurity</h3>
              <p>Comprehensive security solutions to protect your business from evolving cyber threats.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaMobile />
              </div>
              <h3>Mobile Applications</h3>
              <p>Native and cross-platform mobile apps that engage users and drive business growth.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaDatabase />
              </div>
              <h3>Data Analytics</h3>
              <p>Transform your data into actionable insights with advanced analytics and BI solutions.</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <FaChartLine />
              </div>
              <h3>Digital Transformation</h3>
              <p>Strategic consulting to modernize your business processes and accelerate growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <h2 className={styles.sectionTitle}>About GMIndia</h2>
              <p>
                GMIndia is a leading IT solutions provider dedicated to helping businesses navigate the digital landscape. With years of experience and a team of expert professionals, we deliver innovative technology solutions that drive measurable results.
              </p>
              <p>
                Our mission is to empower organizations with cutting-edge technology, enabling them to compete effectively in today's fast-paced digital economy. We pride ourselves on our customer-centric approach, technical excellence, and commitment to delivering value.
              </p>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <h3>500+</h3>
                  <p>Projects Completed</p>
                </div>
                <div className={styles.stat}>
                  <h3>200+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className={styles.stat}>
                  <h3>15+</h3>
                  <p>Years Experience</p>
                </div>
                <div className={styles.stat}>
                  <h3>50+</h3>
                  <p>Team Members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Get In Touch</h2>
            <p className={styles.sectionSubtitle}>Let's discuss how we can help transform your business</p>
          </div>
          <div className={styles.contactContent}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Address</h4>
                  <p>123 Tech Park, Bangalore, Karnataka 560001, India</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <FaPhone />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 80 1234 5678</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>info@gmindia.com</p>
                </div>
              </div>
            </div>
            <form className={styles.contactForm}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="text" placeholder="Subject" required />
              <textarea rows={5} placeholder="Your Message" required></textarea>
              <button type="submit" className={styles.btnPrimary}>Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerLogo}><span className={styles.logoText}>GM</span>India</h3>
              <p>Transforming businesses with innovative IT solutions since 2009.</p>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="#" aria-label="Twitter"><FaTwitter /></a>
                <a href="#" aria-label="Facebook"><FaFacebook /></a>
              </div>
            </div>
            <div className={styles.footerSection}>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Cloud Solutions</a></li>
                <li><a href="#services">Software Development</a></li>
                <li><a href="#services">Cybersecurity</a></li>
                <li><a href="#services">Mobile Applications</a></li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h4>Contact</h4>
              <ul>
                <li>123 Tech Park, Bangalore</li>
                <li>Karnataka 560001, India</li>
                <li>+91 80 1234 5678</li>
                <li>info@gmindia.com</li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2025 GMIndia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
