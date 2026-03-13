import React from "react";
import styles from "./ProcessCircle.module.css";
import CenterImg from "../assets/Mahalaxmi Images/image11.jpeg"; // your image

const ProcessCircle = () => {
  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <h2 className={styles.mainTitle}>Agricultural <strong>Equipment</strong> Solutions</h2>

          <p className={styles.description}>
            We provide advanced farming machinery designed to improve
            productivity, efficiency and soil performance for modern
            agriculture operations.
          </p>

          <div className={styles.listWrapper}>
            <ul className={styles.featureList}>
              <li><span className={styles.check}>✔</span> High Performance Machinery</li>
              <li><span className={styles.check}>✔</span> Durable Heavy Duty Design</li>
              <li><span className={styles.check}>✔</span> Efficient Field Operations</li>
              <li><span className={styles.check}>✔</span> Modern Farming Technology</li>
            </ul>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className={styles.imageWrapper}>
          <img src={CenterImg} alt="Agriculture Equipment" className={styles.mainImg} />
        </div>

      </div>
    </section>
  );
};

export default ProcessCircle;