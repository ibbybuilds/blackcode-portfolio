import { Carousel } from "../Carousel/Carousel";
import styles from "./Hero.module.css";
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
import blackcodeBgVideoWebm from "/Blackcode-W.webm";
import blackcodeBgVideoMp4 from "/Blackcode-M.mp4";
import agencyBgVideoMp4 from "/Agency-M.mp4"; /* For this we're just using mp4 format */
import globalBgVideoWebm from "/Global-W.webm";
import globalBgVideoMp4 from "/Global-M.mp4";
import premiumBgVideoWebm from "/Premium-W.webm";
import premiumBgVideoMp4 from "/Premium-M.mp4";
import nextGenBgVideoWebm from "/NextGen-W.webm";
import nextGenBgVideoMp4 from "/NextGen-M.mp4";
import AnimatedWord from "../TextAnimations/AnimatedWord/AnimatedWord";
import AnimatedDescription from "../TextAnimations/AnimatedDescription/AnimatedDescription";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % 5); // 5 technologies
    }, 1000); // Adjust timing as needed

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <div className={`${styles.section} ${styles["blackcode-section"]}`}>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.backgroundVideo}
        >
          <source src={blackcodeBgVideoWebm} type="video/webm"></source>
          <source src={blackcodeBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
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
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
        >
          <source src={agencyBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <div className={styles.contentWrapper}>
          <div className={styles.leftSection}>
            {/* <video
              src={swissVideo}
              autoPlay
              muted
              loop
              playsInline
              className={styles.swissVideo}
            ></video> */}
            <h2 className={styles.title}>SWISS BOUTIQUE AGENCY</h2>
          </div>
          <div className={styles.rightSection}>
            <AnimatedDescription
            /*  paragraphs={[
                "We specialize in creating bespoke software solutions tailored to meet the unique needs of luxury brands and enterprises. Our team of expert developers and designers is dedicated to delivering excellence in every project. Our mission is to elevate businesses through innovative, high-quality software solutions that drive success and growth.",
                "b/ackcode is dedicated to pushing the boundaries of technology. Our team of talented professionals delivers customized software solutions that not only meet but exceed the expectations of our high-end clients.",
              ]} */
            />
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${styles["global-presence-section"]}`}>
        <div className={styles.wrapperGlobal}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-global"]}`}
          >
            <video autoPlay muted loop playsInline>
              <source src={globalBgVideoWebm} type="video/webm"></source>
              <source src={globalBgVideoMp4} type="video/mp4"></source>
              Your browser does not support the video tag.
            </video>
          </div>
          <svg className={styles.svgGlobal}>
            <clipPath id="text-overlay-global" className={styles.clipGlobal}>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                GLOBAL
                {/* <tspan x="50%" dy="14.375rem">CLIENTS</tspan> */}
              </text>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
                className={styles.presenceWord}
              >
                PRESENCE
              </text>
            </clipPath>
          </svg>
        </div>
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
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Neuchatel</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>22:40:12</span>
          </div>
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.wrapperPremium}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-premium"]}`}
          >
            <video autoPlay muted loop playsInline>
              <source src={premiumBgVideoWebm} type="video/webm"></source>
              <source src={premiumBgVideoMp4} type="video/mp4"></source>
              Your browser does not support the video tag.
            </video>
          </div>
          <svg className={styles.svgPremium}>
            <clipPath id="text-overlay-premium" className={styles.clipPremium}>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                PREMIUM
                {/* <tspan x="50%" dy="14.375rem">CLIENTS</tspan> */}
              </text>
              <text
                x="50%"
                y="40%"
                textAnchor="middle"
                dominantBaseline="middle"
                className={styles.clientsWord}
              >
                CLIENTS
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
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
        >
          <source src={nextGenBgVideoWebm} type="video/webm"></source>
          <source src={nextGenBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <h2 className={styles.nextGenTitle}>
          <span className={styles["nextGen-title"]}>NEXT GEN</span>
          <div className={styles["animatedWordContainer"]}>
            <AnimatedWord />
          </div>
        </h2>
        <div className={styles.technologiesContainer}>
          <div
            className={`${styles.technology} ${
              activeIndex === 0 ? styles.active : ""
            }`}
          >
            <SiThreedotjs className={styles.techIcon} />
            <span>three.js</span>
          </div>
          <div
            className={`${styles.technology} ${
              activeIndex === 1 ? styles.active : ""
            }`}
          >
            <SiUnrealengine className={styles.techIcon} />
            <span>Unreal Engine 5</span>
          </div>
          <div
            className={`${styles.technology} ${
              activeIndex === 2 ? styles.active : ""
            }`}
          >
            <SiTensorflow className={styles.techIcon} />
            <span>TensorFlow</span>
          </div>
          <div
            className={`${styles.technology} ${
              activeIndex === 3 ? styles.active : ""
            }`}
          >
            <FaReact className={styles.techIcon} />
            <span>PlayCanvas</span>
          </div>
          <div
            className={`${styles.technology} ${
              activeIndex === 4 ? styles.active : ""
            }`}
          >
            <SiUnity className={styles.techIcon} />
            <span>Unity</span>
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${styles.sticky} ${styles.last}`}>
        <div className={styles.btnContainer}>
          <motion.button className={styles["animated-button"]}>
            <span className={styles.buttonText}>Say Hi</span>
          </motion.button>
        </div>
        <div className={styles.footer}>
          <p className={styles["footer-brand-name"]}>b/ackcode_</p>
          <div className={styles.contactSection}>
            <div className={styles.socialIcons2}>
              <span className={styles.email}>inquiries@blackcode.ch</span>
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
