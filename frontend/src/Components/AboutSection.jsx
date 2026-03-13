import React, { useEffect, useRef, useState } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import { Target, Settings, Truck, Award, Milestone, ChevronRight } from 'lucide-react';
import styles from './AboutSection.module.css';
import TractorImg from '../assets/Mahalaxmi Images/abt_img1.jfif'; 
import FarmerImg from '../assets/Mahalaxmi Images/img7.png'; 

const AboutSection = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  const revealClass = isVisible ? styles.revealShow : styles.revealHide;

  return (
    <section ref={sectionRef} className={styles.aboutWrapper} id="about">
      <Container>
        {/* Header Section */}
        <div className={`${styles.header} ${revealClass}`}>
          <div className={styles.badge}>
            <Milestone size={16} /> About Us 
          </div>
          <div className={styles.line}></div>
          <h2 className={styles.mainTitle}>
            Innovating Agriculture,<br /> 
            <span>Sustaining Our Future</span>
          </h2>
          
          <div className={styles.fullPassage}>
            <p>
              We are a leading manufacturer and traders of Agricultural farm implements. 
              Established in 2005, we bring over 13 years of expertise in 
              sustainable engineering designs and high-grade industrial materials.
            </p>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className={styles.bentoGrid}>
          {/* First Large Image Card */}
          <div className={`${styles.tallCard} ${revealClass}`} style={{ '--d': '0.2s' }}>
            <img src={TractorImg} alt="Agricultural Machinery" className={styles.zoomImg} />
            <div className={styles.revealOverlay}>
              <div className={styles.overlayContent}>
                <p className="mb-0">Superior Grade Industrial Materials.</p>
                <button
                    className={styles.aboutBtn}
                    onClick={() => handleNavigation("/product")}
                >
                    Our Products <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.rightColumn}>
            <div className={`${styles.highlightBox} ${revealClass}`} style={{ '--d': '0.4s' }}>
              <div className={styles.iconCircle}>
                <Award size={28} />
              </div>
              <h3>Quality Commitment</h3>
              <p>
                Our vision is to consistently bring out value-based quality products. 
                Checked and supervised to remain the first choice of Farmers.
              </p>
            </div>

            {/* Second Small Image Card */}
            <div className={`${styles.smallCard} ${revealClass}`} style={{ '--d': '0.6s' }}>
              <img src={FarmerImg} alt="Farmer Support" className={styles.zoomImg} />
              <div className={styles.revealOverlay}>
                <div className={styles.overlayContent}>
                  <p className="mb-0">Engineering Excellence since 2005.</p>
                  <button
                    className={styles.aboutBtn}
                    onClick={() => handleNavigation("/about")}
                  >
                    Our Journey <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pills */}
        {/* <div className={styles.bottomFeatures}>
          {[
            { icon: <Target />, title: "Precision Seeding", text: "Accuracy in every grain", delay: '0.7s' },
            { icon: <Settings />, title: "Heavy Tillage", text: "Robust soil solutions", delay: '0.8s' },
            { icon: <Truck />, title: "Smart Logistics", text: "Dharwad wide delivery", delay: '0.9s' }
          ].map((feature, idx) => (
            <div 
              key={idx} 
              className={`${styles.featurePill} ${revealClass}`} 
              style={{ '--d': feature.delay }}
            >
              <div className={styles.pillIcon}>{feature.icon}</div>
              <div className={styles.pillText}>
                <strong>{feature.title}</strong>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div> */}
      </Container>
    </section>
  );
};

export default AboutSection;