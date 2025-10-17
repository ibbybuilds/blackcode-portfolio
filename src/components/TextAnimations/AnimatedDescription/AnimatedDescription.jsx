import styles from "./AnimatedDescription.module.css";

const AnimatedDescription = () => {
  const email = "inquiries@blackcode.ch";
  const subject = "Interested in your software solutions";
  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <div className={styles.description}>
        <p>
          We specialize in creating bespoke software solutions tailored to meet
          the unique needs of luxury brands and enterprises across the globe.
          Our mission is to elevate businesses to unprecedented heights of
          success through innovative, premium software solutions.
        </p>

        <p>
          At <span>b/ackcode_</span>, our team of expert developers and
          designers leverages cutting-edge technologies, transforming complex
          challenges into streamlined digital experiences.
        </p>
      </div>
      <a className={styles["contact-btn"]} href={mailtoLink}>
        Say Hi
      </a>
    </>
  );
};

export default AnimatedDescription;
