import { Carousel } from "../Carousel/Carousel";
import styles from "./Hero.module.css";
import lettersVideo from "/back-video-letters.mp4";

export const Hero = () => {
  return (
    <div className={styles.container}>
      <div className={styles.section}>Section 1</div>
      <div className={`${styles.section} ${styles.sticky}`}>Sticky 1</div>
      <div className={styles.section}>
        <div className={styles.wrapper}>
          <video
            src={lettersVideo}
            autoPlay
            muted
            loop
            className={styles["clipped-video"]}
          ></video>
          <svg className={styles.svg}>
            <clipPath id="text-overlay" className={styles.clip}>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                GLOBAL
                <tspan x="50%" dy="1.2em">
                  PRESENCE
                </tspan>
              </text>
            </clipPath>
          </svg>
        </div>
      </div>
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
