import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Target, Factory, History, Users, Eye } from "lucide-react";
import styles from "./AboutUs.module.css";

// ASSET IMPORTS
import ownerImg from "../assets/Mahalaxmi Images/owner_mahalaxmi.jpeg"; 

const AboutUs = () => {
  return (
    <section className={styles.aboutPageWrapper}>
      {/* 1. HERO HEADER SECTION */}
      <div className={styles.pageHeader}>
        <Container>
          <span className={styles.subLabel}>ESTABLISHED 2014</span>
          <h1 className={styles.mainTitle}>
            Empowering Agriculture Through <span>Innovation</span>
          </h1>
          <div className={styles.headerLine}></div>
        </Container>
      </div>

      <Container className={styles.contentContainer}>
        {/* 2. OWNER & STORY SECTION */}
        <Row className="gy-5 align-items-stretch mb-5">
          <Col lg={5}>
            <div className={styles.ownerProfile}>
              <div className={styles.imgCard}>
                <img src={ownerImg} alt="Gangayya G Hiremath" />
                <div className={styles.ownerInfo}>
                  <h3>Gangayya G Hiremath</h3>
                  <p className={styles.orangeText}>Owner </p> 
                </div>
              </div>
            </div>
          </Col>
          
          <Col lg={7}>
            <div className={styles.journeyContent}>
              <div className={styles.sectionHeading}>
                
                <h2>Our Journey & Evolution</h2>
              </div>
              
              <p className={styles.introText}>
                Established in 2005, our story is one of a <strong>farmer turned businessman</strong>. Our founder’s mission was simple: solve the fundamental problems faced by farmers in land preparation, sowing, and harvesting through superior engineering.
              </p>

              <div className={styles.timeline}>
                <div className={styles.timeItem}>
                  <strong>2013 - 2015</strong>
                  <p></p>
                  <p>Launched the brand <span>Mahalaxmi Implements</span> to provide robust machinery for modern farming needs.
                  We turned to sell the agriculture implements,
                   We bring the product from different states and we sold in Dharwad district.</p>
                </div>

                <div className={styles.timeItem}>
                  <strong>2016 - 2017</strong>
                  <p>To address water scarcity, we founded <span>Karibasaveshwar Agri India Pvt Ltd</span>, focusing on high-efficiency sprinkler pipes.</p>
                </div>

                <div className={styles.timeItem}>
                  <strong>2018 - 2019</strong>
                  <p>Recognizing financial hurdles, we started the <span>Mahalaxmi Co-operative Society</span> to provide vital credit solutions.</p>
                </div>

                <div className={styles.timeItem}>
                  <strong>2020 - 2021</strong>
                  <p>Launched <span>Vinayak Industries</span> to supply high-grade raw materials at affordable rates, protecting farmers from price fluctuations.</p>
                </div>
                
                <div className={styles.timeItem}>
                  <strong>2022 - 2025</strong>
                  <p>Our search for solutions never stops. We believe the farmer is the nation's backbone, and we are dedicated to making that backbone stronger.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* 3. CORPORATE PILLARS - ALL 4 IN ONE ROW */}
        <Row className="gy-4">
          {/* VISION */}
          <Col lg={3} md={6}>
            <div className={styles.featureCard}>
              <div className={styles.cardIconHeader}><Eye size={40} /></div>
              <h4>Our Vision</h4>
              <p>
                To lead the agriculture machinery industry by creating innovative, reliable, and efficient equipment that empowers farmers worldwide through technology and sustainability.
              </p>
            </div>
          </Col>

          {/* MISSION */}
          <Col lg={3} md={6}>
            <div className={styles.featureCard}>
              <div className={styles.cardIconHeader}><Target size={40} /></div>
              <h4>Our Mission</h4>
              <p>
                To manufacture advanced agricultural implements with outstanding reliability and quality, supported by excellent services and subsidy assistance for every farmer.
              </p>
            </div>
          </Col>

          {/* CAPACITY */}
          <Col lg={3} md={6}>
            <div className={styles.featureCard}>
              <div className={styles.cardIconHeader}><Factory size={40} /></div>
              <h4>Our Capacity</h4>
              <p>
                <strong>Shop Floors:</strong> 3 units (20,000 sq.ft) in Hubli with Laser cutting & Bending tech.
                <br />
                <strong>Production:</strong> 2,500 to 3,000 units annually.
              </p>
            </div>
          </Col>

          {/* NETWORK */}
          <Col lg={3} md={6}>
            <div className={styles.featureCard}>
              <div className={styles.cardIconHeader}><Users size={40} /></div>
              <h4>Network</h4>
              <p>
                <strong>Team:</strong> Skilled shopfloor experts and R&D team.
                <br />
                <strong>Outlets:</strong> 26 sales & service centers across Dharwad, Belgaum, and North Karnataka.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUs; 