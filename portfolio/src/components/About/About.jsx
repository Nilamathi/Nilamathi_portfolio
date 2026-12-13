import React from "react";
import aboutImage from "../../assets/about/aboutImage.png";
import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>

      <div className={styles.content}>
        <img
          src={aboutImage}
          alt="Me working"
          className={styles.aboutImage}
        />

        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
                Passionate about building responsive and interactive
                web interfaces using React, HTML, CSS and JavaScript.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>Web Developer</h3>
              <p>
                Interested in developing user-friendly websites
                with modern web technologies.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>UI/UX Designer</h3>
              <p>
                Enjoy designing clean, attractive and user-friendly
                interfaces using Figma.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};