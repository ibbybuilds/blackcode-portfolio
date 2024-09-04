import { Carousel } from "../Carousel/Carousel";
import styles from "./Hero.module.css";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaUnity,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiPlaycanvas } from "react-icons/si";
import { SiThreedotjs, SiUnrealengine, SiTensorflow } from "react-icons/si";
import blackcodeBgVideoWebm from "/Blackcode-W.webm";
import blackcodeBgVideoMp4 from "/Blackcode-M.mp4";
import agencyBgVideoMp4 from "/Agency-M.mp4"; /* For this we're just using mp4 format */
import globalBgVideoWebm from "/Global-Bg-W.webm";
import globalBgVideoMp4 from "/Global-Bg-M.mp4";
import globalLettersBgVideoWebm from "/Global-W.webm";
import globalLettersBgVideoMp4 from "/Global-M.mp4";
import premiumBgVideoWebm from "/Premium-W.webm";
import premiumBgVideoMp4 from "/Premium-M.mp4";
import nextGenBgVideoWebm from "/NextGen-W.webm";
import nextGenBgVideoMp4 from "/NextGen-M.mp4";
import AnimatedWord from "../TextAnimations/AnimatedWord/AnimatedWord";
import AnimatedDescription from "../TextAnimations/AnimatedDescription/AnimatedDescription";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AgencyAnimation from "../TextAnimations/AgencyAnimation/AgencyAnimation";
import bojanVideo from "/Portfolio/Edited_Bojan.webm";
import norqainVideo from "/Portfolio/Edited_Norqain.webm";
import challengerVideo from "/Portfolio/Edited_Engineer M Challenger_first chronometer ma.webm";
import laMaisonVideo from "/Portfolio/Edited_Fête à la maison.webm";
import laPierretteVideo from "/Portfolio/Edited_La Pierrette 2016.webm";
import lacosteVideo from "/Portfolio/Edited_LACOSTE 12 12.webm";
import louisMoinetVideo from "/Portfolio/Edited_Louis Moinet - Memoris 200th Anniversary.webm";
import metatribesSamuraiVideo from "/Portfolio/Metatribes-Trailer-Samurai-v-1-3.webm";
import metatribesTouaregVideo from "/Portfolio/Edited_Metatribes Trailer Touareg Final nocolo 2.webm";
import swatchVideo from "/Portfolio/Edited_Swatch BBold.webm";
import metatribesVikingVideo from "/Portfolio/Edited_Metatribes Trailer Viking Final Voiceover v 2.webm";
import paulForrestVideo from "/Portfolio/Edited_Paul Forrest - Hearts Passion.webm";
import montbrillantVideo from "/Portfolio/Edited_Montbrillant.webm";
import { DateTime } from "luxon";

export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const padTime = (num) => {
    return num.toString().padStart(2, "0");
  };

  const nowSwitzerland = DateTime.now().setZone("Europe/Zurich");
  const {
    hour: hourSwitzerland,
    minute: minuteSwitzerland,
    second: secondSwitzerland,
  } = nowSwitzerland.reconfigure({
    numberingSystem: "beng",
  });

  const nowSerbia = DateTime.now().setZone("Europe/Belgrade");
  const {
    hour: hourSerbia,
    minute: minuteSerbia,
    second: secondSerbia,
  } = nowSerbia.reconfigure({
    numberingSystem: "beng",
  });

  // Format time strings with padding
  const switzerlandTime = `${padTime(hourSwitzerland)}:${padTime(
    minuteSwitzerland
  )}:${padTime(secondSwitzerland)}`;
  const serbiaTime = `${padTime(hourSerbia)}:${padTime(minuteSerbia)}:${padTime(
    secondSerbia
  )}`;

  const firstCarouselVideos = [
    bojanVideo,
    norqainVideo,
    challengerVideo,
    laMaisonVideo,
    laPierretteVideo,
    lacosteVideo,
    louisMoinetVideo,
  ];

  const secondCarouselVideos = [
    metatribesSamuraiVideo,
    metatribesTouaregVideo,
    swatchVideo,
    metatribesVikingVideo,
    paulForrestVideo,
    montbrillantVideo,
  ];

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
            href="https://www.linkedin.com/company/b-ackcode-sa/mycompany/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://x.com/blackcode____"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://instagram.com/blackcode.ch/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61564961172268"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook />
          </a>
          <a
            href="https://wa.link/v7ctrf"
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
            <AgencyAnimation />
          </div>
          <div className={styles.rightSection}>
            <AnimatedDescription />
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${styles["global-presence-section"]}`}>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.globalPresenceBgVideo}
        >
          <source src={globalBgVideoWebm} type="video/webm"></source>
          <source src={globalBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <div className={styles.wrapperGlobal}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-global"]}`}
          >
            <video autoPlay muted loop playsInline>
              <source src={globalLettersBgVideoWebm} type="video/webm"></source>
              <source src={globalLettersBgVideoMp4} type="video/mp4"></source>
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
            <span className={styles.timeDisplay}>{switzerlandTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Novi Sad</p>
            <p className={styles.countryName}>Serbia</p>
            <span className={styles.timeDisplay}>{serbiaTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Neuchatel</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>{switzerlandTime}</span>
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
        <Carousel videos={firstCarouselVideos} />
        <Carousel videos={secondCarouselVideos} />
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
            <SiPlaycanvas className={styles.techIcon} />
            <span>PlayCanvas</span>
          </div>
          <div
            className={`${styles.technology} ${
              activeIndex === 4 ? styles.active : ""
            }`}
          >
            <FaUnity className={styles.techIcon} />
            <span>Unity</span>
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${styles.sticky} ${styles.last}`}>
        <div className={styles.btnContainer}>
          <motion.button
            className={styles["animated-button"]}
            onClick={() =>
              (window.location.href = "mailto:inquiries@blackcode.ch")
            }
          >
            <span className={styles.buttonText}>Say Hi</span>
          </motion.button>
        </div>
        <div className={styles.footer}>
          <p className={styles["footer-brand-name"]}>b/ackcode_</p>
          <div className={styles.contactSection}>
            <div className={styles.socialIcons2}>
              <span className={styles.email}>inquiries@blackcode.ch</span>
              <a
                href="https://www.linkedin.com/company/b-ackcode-sa/mycompany/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://x.com/blackcode____"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter />
              </a>
              <a
                href="https://instagram.com/blackcode.ch/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61564961172268"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook />
              </a>
              <a
                href="https://wa.link/v7ctrf"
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
