import React, { useState, useEffect } from 'react';
import { Carousel } from 'react-bootstrap';
import axios from 'axios';
import styles from './Hero.module.css';

const Hero = () => {
    const [slides, setSlides] = useState([]);

    useEffect(() => {
        const fetchHome = async () => {
            try {
                const res = await axios.get('http://127.0.0.1:8000/api/manage-home/');
                setSlides(res.data);
            } catch (err) {
                console.error("Error fetching home data", err);
            }
        };
        fetchHome();
    }, []);

    if (slides.length === 0) return <div className={styles.loader}>MAHALAXMI</div>;

    return (
        <section className={styles.heroSection}>
            <Carousel fade controls={false} indicators={false} interval={4000} pause={false} className={styles.mainCarousel}>
                {slides.map((slide, index) => (
                    <Carousel.Item key={index}>
                        <div className={styles.imageWrapper}>
                            <img
                                className={`d-block w-100 ${styles.heroImg}`}
                                src={`http://127.0.0.1:8000${slide.image}`}
                                alt={slide.title}
                            />
                            <div className={styles.darkGradient}></div>
                        </div>
                        
                        <div className={styles.contentOverlay}>
                            <div className={styles.textBadge} key={`badge-${index}`}>
                                Welcome to Mahalaxmi Implements
                            </div>
                            <h1 className={styles.title} key={`title-${index}`}>
                                {slide.title}
                            </h1>
                            <div className={styles.divider} key={`div-${index}`}></div>
                            <p className={styles.subtitle} key={`sub-${index}`}>
                                {slide.subtitle}
                            </p>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </section>
    );
};

export default Hero;