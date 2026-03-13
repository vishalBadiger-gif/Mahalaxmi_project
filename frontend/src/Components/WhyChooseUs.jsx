import React, { useEffect, useRef, useState } from 'react';
import { Shield, Cpu, Leaf, Workflow, Award } from 'lucide-react';
import styles from './WhyChooseUs.module.css';
import CircularProducts from '../assets/Mahalaxmi Images/choose_1.png';

const WhyChooseUs = () => {
  const [active, setActive] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const points = [
    { icon: <Shield />, title: "Industrial Armor", desc: "Heavy-duty steel for lifetime durability." },
    { icon: <Cpu />, title: "Precision Flow", desc: "Automated seeding & tillage depth control." },
    { icon: <Leaf />, title: "Soil Integrity", desc: "Minimal compaction engineering." },
    { icon: <Workflow />, title: "Smart Support", desc: "24/7 technical field assistance." }
  ];

  return (
    <section ref={sectionRef} className={`${styles.section} ${active ? styles.active : ''}`}>
      <div className={styles.mainContent}>
        
        {/* Header Group */}
        <div className={styles.headerGroup}>
          <div className={styles.label}>
            <Award size={18} /> <span>Why Choose Us</span>
          </div>
          <div className={styles.line}></div>
          <h2 className={styles.mainTitle}>
            Engineering <strong>The Future</strong> Of Farming.
          </h2>
        </div>

        <div className={styles.gridContainer}>
          {/* Left Side: Points Grid */}
          <div className={styles.textBlock}>
            <div className={styles.pointsGrid}>
              {points.map((p, i) => (
                <div key={i} className={styles.pointItem} style={{ '--i': i }}>
                  <div className={styles.iconWrap}>{p.icon}</div>
                  <div className={styles.pointText}>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Circular Products Image (Enlarged) */}
          <div className={styles.imageBlock}>
            <div className={styles.glowEffect}></div>
            <img 
              src={CircularProducts} 
              alt="Agricultural Products" 
              className={styles.circularImg} 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;