import { Carousel } from "../Carousel/Carousel";
import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <div className={styles.container}>
      <div className={styles.section}>Section 1</div>
      <div className={`${styles.section} ${styles.sticky}`}>Sticky 1</div>
      <div className={styles.section}>Section 2</div>
      <div className={`${styles.section} ${styles.sticky}`}>Sticky 2</div>
      <div className={styles.section}>Section 3</div>
      <div className={`${styles.section} ${styles.sticky}`}>
        <Carousel />
      </div>
      <div className={styles.section}>Section 4</div>
      <div className={`${styles.section} ${styles.sticky}`}>Sticky 4</div>
      <div className={`${styles.section} ${styles.sticky} ${styles.last}`}>
        Sticky 5
      </div>
    </div>
  );
};
