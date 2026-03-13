import React from "react";
import { Container } from "react-bootstrap";
import styles from "./GroupSection.module.css";

// --- IMAGES ---
import Logo1 from "../assets/Mahalaxmi Images/Logo2.png";
import Logo2 from "../assets/mahalaxmi images/kamadhenu_seva.png";
import Logo3 from "../assets/mahalaxmi images/Karibasveshwar-Agri-India-Logo.png";
import Logo4 from "../assets/mahalaxmi images/unnamed.png";
import Logo5 from "../assets/mahalaxmi images/press.png";

const GroupSection = () => {
  const logos = [
    { src: Logo1, label: "Mahalaxmi Group" },
    { src: Logo2, label: "Kamadhenu Seva" },
    { src: Logo3, label: "Karibasveshwar Agri" },
    { src: Logo4, label: "Industrial Solutions" },
    { src: Logo5, label: "Press & Media" },
  ];

  return (
    <section className={styles.marqueeSection}>
      <Container fluid className="px-0">
        <div className={styles.sectionHeader}>
          <h2 className={styles.mainHeading}><strong>MI</strong> Groups</h2>
          <div className={styles.centerLine}></div>
        </div>

        <div className={styles.marqueeWrapper}>
          <div className={styles.marqueeTrack}>
            {/* Set 1: Original Logos */}
            {logos.map((logo, index) => (
              <div className={styles.logoBox} key={`set1-${index}`}>
                <div className={styles.imgWrapper}>
                  <img src={logo.src} alt={logo.label} />
                </div>
                <span className={styles.imgLabel}>{logo.label}</span>
              </div>
            ))}
            
            {/* Set 2: Duplicate Logos for Seamless Loop */}
            {logos.map((logo, index) => (
              <div className={styles.logoBox} key={`set2-${index}`}>
                <div className={styles.imgWrapper}>
                  <img src={logo.src} alt={logo.label} />
                </div>
                <span className={styles.imgLabel}>{logo.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default GroupSection;