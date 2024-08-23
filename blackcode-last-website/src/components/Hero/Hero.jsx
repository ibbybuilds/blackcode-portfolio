import { Carousel } from "../Carousel/Carousel";
import styles from "./Hero.module.css";
import lettersVideo from "/letters-video-comp.mp4";
import placeholderBgVideo from "/placeholder-bg-video-comp.mp4";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaReact } from "react-icons/fa";
import {
  SiThreedotjs,
  SiUnrealengine,
  SiTensorflow,
  SiUnity,
} from "react-icons/si";

export const Hero = () => {
  return (
    <div className={styles.container}>
      <div className={`${styles.section} ${styles["blackcode-section"]}`}>
        <video
          src={placeholderBgVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.backgroundVideo}
        ></video>
        <div className={styles.content}>
          <h1 className={styles.brandName}>b/ackcode_</h1>
        </div>
        <div className={styles.socialIcons}>
          <a
            /* href="https://linkedin.com/your-profile" */
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            /* href="https://twitter.com/your-profile" */
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter />
          </a>
          <a
            /* href="https://instagram.com/your-profile" */
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          <a
            /* href="https://facebook.com/your-profile" */
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook />
          </a>
          <a
            /* href="https://wa.me/your-whatsapp-number" */
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
      <div
        className={`${styles.section} ${styles.sticky} ${styles["blackcode-section-2"]}`}
      >
        <video
          src={placeholderBgVideo}
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
        ></video>
        <div className={styles.contentWrapper}>
          <div className={styles.leftSection}>
            <h2 className={styles.title}>SWISS BOUTIQUE AGENCY</h2>
          </div>
          <div className={styles.rightSection}>
            <p>
              We specialize in creating bespoke software solutions tailored to
              meet the unique needs of luxury brands and enterprises. Our team
              of expert developers and designers is dedicated to delivering
              excellence in every project. Our mission is to elevate businesses
              through innovative, high-quality software solutions that drive
              success and growth.
            </p>
            <p>
              b/ackcode is dedicated to pushing the boundaries of technology.
              Our team of talented professionals delivers customized software
              solutions that not only meet but exceed the expectations of our
              high-end clients.
            </p>
          </div>
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.wrapper}>
          <video
            src={lettersVideo}
            autoPlay
            muted
            loop
            playsInline
            className={styles["clipped-video-global"]}
          ></video>
          <svg className={styles.svg}>
            <clipPath id="text-overlay-global" className={styles.clip}>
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
      <div
        className={`${styles.section} ${styles.sticky} ${styles["blackcode-section-3"]}`}
      >
        <div className={styles.gridContainer}>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Renens</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>14:40:12</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Novi Sad</p>
            <p className={styles.countryName}>Serbia</p>
            <span className={styles.timeDisplay}>19:40:12</span>
          </div>
          {/* <div className={styles.gridCell}>
            <p className={styles.cityName}>Dhaka</p>
            <p className={styles.countryName}>Bangladesh</p>
            <span className={styles.timeDisplay}>03:40:12</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Jakarta</p>
            <p className={styles.countryName}>Indonesia</p>
            <span className={styles.timeDisplay}>05:40:12</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Warsaw</p>
            <p className={styles.countryName}>Poland</p>
            <span className={styles.timeDisplay}>20:40:12</span>
          </div> */}
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Neuchatel</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>22:40:12</span>
          </div>
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.wrapper}>
          <video
            src={lettersVideo}
            autoPlay
            muted
            loop
            playsInline
            className={styles["clipped-video-premium"]}
          ></video>
          <svg className={styles.svg}>
            <clipPath id="text-overlay-premium" className={styles.clip}>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                PREMIUM
                <tspan x="50%" dy="1.2em">
                  CLIENTS
                </tspan>
              </text>
            </clipPath>
          </svg>
        </div>
      </div>
      <div
        className={`${styles.section} ${styles.sticky} ${styles["brands-carousel-section"]}`}
      >
        <Carousel />
        <Carousel />
      </div>
      <div
        className={`${styles.section} ${styles.sticky} ${styles.nextGenSection}`}
      >
        <video
          src={placeholderBgVideo}
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
        ></video>
        <h2 className={styles.nextGenTitle}>
          <span className={styles["nextGen-title"]}>NEXT GEN</span>
          <span className={styles["technology-title"]}>TECHNOLOGY</span>
        </h2>
        <div className={styles.technologiesContainer}>
          <div className={styles.technology}>
            <SiThreedotjs className={styles.techIcon} />
            <span>three.js</span>
          </div>
          <div className={styles.technology}>
            <SiUnrealengine className={styles.techIcon} />
            <span>Unreal Engine 5</span>
          </div>
          <div className={styles.technology}>
            <SiTensorflow className={styles.techIcon} />
            <span>TensorFlow</span>
          </div>
          <div className={styles.technology}>
            <FaReact className={styles.techIcon} />
            <span>PlayCanvas</span>
          </div>
          <div className={styles.technology}>
            <SiUnity className={styles.techIcon} />
            <span>Unity</span>
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${styles.sticky} ${styles.last}`}>
        <div className={styles.btnContainer}>
          <button className={styles.sayHiButton}>Say Hi</button>
        </div>
        <div className={styles.footer}>
          <div className={styles["footer-left"]}>
            <p className={styles["footer-brand-name"]}>b/ackcode_</p>
          </div>
          <div className={styles["footer-right"]}>
            <span className={styles.email}>inquiries@blackcode.ch</span>
            <div className={styles.socialIcons2}>
              <a
                /* href="https://linkedin.com/your-profile" */
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                /* href="https://twitter.com/your-profile" */
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter />
              </a>
              <a
                /* href="https://instagram.com/your-profile" */
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                /* href="https://facebook.com/your-profile" */
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook />
              </a>
              <a
                /* href="https://wa.me/your-whatsapp-number" */
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
