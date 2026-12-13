
import React from "react";
import heroImage from "../../assets/hero/heroImage.png";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Hi, I'm Nilamathi
        </h1>

        <p className={styles.description}>
          I'm a Computer Science Engineering graduate and
          Full Stack Developer passionate about building
          responsive web applications using React, Node.js,
          Express.js and MongoDB. I also have an interest in
          Python, Machine Learning and UI/UX Design.
          I'm eager to learn, build innovative solutions and
          grow as a developer.
        </p>

        <a
          href="mailto:your-email@gmail.com"
          className={styles.contactBtn}
        >
          Contact Me
        </a>
      </div>

      <img
        src={heroImage}
        alt="Nilamathi - Full Stack Developer"
        className={styles.heroImg}
      />

      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
