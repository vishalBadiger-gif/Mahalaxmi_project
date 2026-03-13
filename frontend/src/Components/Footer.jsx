import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom"; // Added for redirection
import { Phone, Mail, Facebook, Instagram, Linkedin, Youtube, MapPin } from "lucide-react";
import styles from "./Footer.module.css";

// ASSET IMPORTS
import footerBg from "../assets/Mahalaxmi Images/footer_img.jfif"; 
import logoImg from "../assets/Mahalaxmi Images/Logo2.png"; 

const Footer = () => {
  const backgroundStyle = {
    backgroundImage: `linear-gradient(rgba(18, 38, 18, 0.92), rgba(18, 38, 18, 0.92)), url(${footerBg})`
  };

  return (
    <footer className={styles.footerWrapper} style={backgroundStyle}>
      <Container>
        <Row className="gy-5">
          {/* Column 1: Brand & Description */}
          <Col lg={4} md={12} className={styles.responsiveCenter}>
            <div className={styles.brandBox}>
               <img src={logoImg} alt="Mahalaxmi Logo" className={styles.mainLogo} />
               <p className={styles.brandDesc}>
                 Rooted in agricultural expertise, we work alongside farmers to improve yields, 
                 protect soil health, and ensure sustainable growth.
               </p>
               <div className={styles.socialGroup}>
                  {/* Update these hrefs with your actual social links */}
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className={styles.socialIcon}><Facebook size={18} /></a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialIcon}><Instagram size={18} /></a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialIcon}><Linkedin size={18} /></a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className={styles.socialIcon}><Youtube size={18} /></a>
               </div>
            </div>
          </Col>

          {/* Column 2: Useful Links */}
          <Col lg={3} md={6} xs={12} className={styles.responsiveCenter}>
            <h4 className={styles.footerTitle}>Useful Links</h4>
            <ul className={styles.linksList}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/">Branches</Link></li>
              <li><Link to="/payment-tracking">Payment Tracking</Link></li>
            </ul>
          </Col>

          {/* Column 3: Contact Us */}
          <Col lg={5} md={6} xs={12}>
            <h4 className={`${styles.footerTitle} ${styles.responsiveCenterText}`}>Contact Us</h4>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={20} />
                <p><strong>Address:</strong> Women's Park, W69, KIADB Industrial Area, Gamanagatti, Hubballi, Karnataka 580025</p>
              </div>
              <div className={styles.contactItem}>
                <Phone className={styles.contactIcon} size={20} />
                <p>
                  <strong>Phone:</strong> 
                  <a href="tel:+917022362698">+91-7022362698</a>, 
                  <a href="tel:+919743246066"> +91-9743246066</a>
                </p>
              </div>
              <div className={styles.contactItem}>
                <Mail className={styles.contactIcon} size={20} />
                <p>
                  <strong>Email:</strong> 
                  <a href="mailto:hublimahalaxmi@gmail.com">hublimahalaxmi@gmail.com</a>
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <div className={styles.bottomBar}>
          <p>
            Design & Developed by{" "}
            <a 
              href="https://propracticalindia.co.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.devLink}
            >
              Pro-Practical
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;