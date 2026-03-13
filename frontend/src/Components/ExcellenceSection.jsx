import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Lightbox
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import "swiper/css";
import "swiper/css/pagination";

import { Leaf, Sprout, ShieldCheck, Maximize2 } from "lucide-react";
import styles from "./ExcellenceSection.module.css";

// Assets
import MainVideo from "../assets/Mahalaxmi Images/video4.mp4"; 
import SeedDrill from "../assets/Mahalaxmi Images/img1.png";
import Plough from "../assets/Mahalaxmi Images/img2.jpeg";
import Rotavator from "../assets/Mahalaxmi Images/img3.jpeg";
import Trailer from "../assets/Mahalaxmi Images/img4.jpeg";

const ExcellenceSection = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const products = [
    { title: "Automatic Seed Drill", img: SeedDrill, category: "Sowing" },
    { title: "Hydraulic MB Plough", img: Plough, category: "Tillage" },
    { title: "High-Speed Rotavator", img: Rotavator, category: "Soil Prep" },
    { title: "Heavy Duty Trailer", img: Trailer, category: "Logistics" },
  ];

  const slides = products.map((p) => ({ src: p.img }));

  const openLightbox = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <section className={styles.excellenceWrapper}>
      <Container>
        <Row className="align-items-center">
          {/* Left Side: Video Section */}
          <Col lg={4} className="mb-5 mb-lg-0">
            <div className={styles.mainVideoCard}>
              <video 
                src={MainVideo} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className={styles.bgVideo}
              >
                Your browser does not support the video tag.
              </video>
              <div className={styles.videoOverlay}></div>
            </div>
          </Col>

          {/* Right Side: Content and Product Carousel */}
          <Col lg={8} className={styles.contentCol}>
            <div className={styles.headerArea}>
              <div className={styles.badgeWrapper}>
                <div className={styles.badge}>
                  <Sprout size={18} /> <span>Engineering Excellence</span>
                </div>
                <div className={styles.line}></div>
              </div>
              
              <h2 className={styles.title}>Building a <strong>Greener Farming</strong></h2>
              
              <div className={styles.statsContainer}>
                <div className={styles.statBox}>
                  <div className={styles.iconCircle}><Leaf size={24}/></div>
                  <div className={styles.statText}>
                    <h3>Heavy-Duty Engineering</h3>
                    <p>Built with high-grade reinforced steel to conquer the toughest black cotton soil.</p>
                  </div>
                </div>
                <div className={styles.statBox}>
                  <div className={styles.iconCircle}><ShieldCheck size={24}/></div>
                  <div className={styles.statText}>
                    <h3>Maximum Yield Accuracy</h3>
                    <p>Precision calibration in our Seed Drills ensures uniform depth.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.carouselWrapper}>
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{ clickable: true, dynamicBullets: true }}
                breakpoints={{
                  768: { slidesPerView: 2 },
                  1200: { slidesPerView: 3 },
                }}
                className={styles.mySwiper}
              >
                {products.map((item, i) => (
                  <SwiperSlide key={i}>
                    <div className={styles.productCard} onClick={() => openLightbox(i)}>
                      <div className={styles.imgContainer}>
                        <img src={item.img} alt={item.title} className={styles.productImg} />
                        
                        <div className={styles.cardOverlay}>
                            <div className={styles.overlayContent}>
                                <Maximize2 className={styles.zoomIcon} size={32} />
                                {/* <h4>{item.title}</h4>
                                <span>{item.category}</span> */}
                            </div>
                        </div>
                      </div>
                      <div className={styles.hoverBorder}></div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Col>
        </Row>
      </Container>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
      />
    </section>
  );
};

export default ExcellenceSection;