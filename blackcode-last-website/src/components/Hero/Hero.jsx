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
import blackcodeBgImg from "../../assets/1st_Section_Background.jpg";
import blackcodeBgVideoMp4 from "/Background/Blackcode.mp4";
import agencyBgVideoMp4 from "/Background/Agency.mp4";
import globalBgVideoMp4 from "/Background/Global.mp4";
import globalLettersBgVideoMp4 from "/Background/GlobalLetters.mp4";
import premiumBgVideoMp4 from "/Background/PremiumLetters.mp4";
import nextGenBgVideoMp4 from "/Background/NextGen.mp4";
import AnimatedWord from "../TextAnimations/AnimatedWord/AnimatedWord";
import AnimatedDescription from "../TextAnimations/AnimatedDescription/AnimatedDescription";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import AgencyAnimation from "../TextAnimations/AgencyAnimation/AgencyAnimation";
import unrealEngineVideo from "/Portfolio/Desktop/Unreal-Engine.mp4";
import norqainVideo from "/Portfolio/Desktop/Norqain.mp4";
import challengerVideo from "/Portfolio/Desktop/Challenger.mp4";
import feteALaMaisonVideo from "/Portfolio/Desktop/Fete-A-La-Maison.mp4";
import laPierretteVideo from "/Portfolio/Desktop/La-Pierrette.mp4";
import lacosteVideo from "/Portfolio/Desktop/Lacoste.mp4";
import louisMoinetVideo from "/Portfolio/Desktop/Louis-Moinet.mp4";
import metatribesSamuraiVideo from "/Portfolio/Desktop/Metatribes-Samurai.mp4";
import metatribesTouaregVideo from "/Portfolio/Desktop/Metatribes-Touareg.mp4";
import swatchVideo from "/Portfolio/Desktop/Swatch.mp4";
import metatribesVikingVideo from "/Portfolio/Desktop/Metatribes-Viking.mp4";
import paulForrestVideo from "/Portfolio/Desktop/Paul-Forrest.mp4";
import montbrillantVideo from "/Portfolio/Desktop/Montbrillant.mp4";
import unrealEngineThumbnail from "/Portfolio/Desktop/Thumbnails/Unreal-Engine.jpg";
import swatchThumbnail from "/Portfolio/Desktop/Thumbnails/Swatch.jpg";
import paulForrestThumbnail from "/Portfolio/Desktop/Thumbnails/Paul-Forrest.jpg";
import louisMoinetThumbnail from "/Portfolio/Desktop/Thumbnails/Louis-Moinet.jpg";
import challengerThumbnail from "/Portfolio/Desktop/Thumbnails/Challenger.jpg";
import norqainThumbnail from "/Portfolio/Desktop/Thumbnails/Norqain.jpg";
import breitlingThumbnail from "/Portfolio/Desktop/Thumbnails/Breitling.jpg";
import metatribesVikingThumbnail from "/Portfolio/Desktop/Thumbnails/Metatribes-Viking.jpg";
import metatribesTouaregThumbnail from "/Portfolio/Desktop/Thumbnails/Metatribes-Touareg.jpg";
import metatribesSamuraiThumbnail from "/Portfolio/Desktop/Thumbnails/Metatribes-Samurai.jpg";
import laPierretteThumbnail from "/Portfolio/Desktop/Thumbnails/La-Pierrette.jpg";
import lacosteThumbnail from "/Portfolio/Desktop/Thumbnails/Lacoste.jpg";
import feteALaMaisonThumbnail from "/Portfolio/Desktop/Thumbnails/Fete-A-La-Maison.jpg";
import { DateTime } from "luxon";
import { ImgCarousel } from "../ImgCarousel/ImgCarousel";
import lacoste from "/Portfolio/Mobile/Lacoste.jpg";
import lacoste2 from "/Portfolio/Mobile/Lacoste-2.jpg";
import lacoste5 from "/Portfolio/Mobile/Lacoste-5.jpg";
import breitling from "/Portfolio/Mobile/Breitling.jpg";
import challenger2 from "/Portfolio/Mobile/Challenger-2.jpg";
import feteALaMaison from "/Portfolio/Mobile/Fete-A-La-Maison.jpg";
import laPierrette from "/Portfolio/Mobile/La-Pierrette.jpg";
import laPierrette2 from "/Portfolio/Mobile/La-Pierrette-2.jpg";
import louisMoinet from "/Portfolio/Mobile/Louis-Moinet.png";
import metatribesTouareg from "/Portfolio/Mobile/Metatribes-Touareg.jpg";
import norqain from "/Portfolio/Mobile/Norqain.jpg";
import norqain2 from "/Portfolio/Mobile/Norqain-2.jpg";
import norqain4 from "/Portfolio/Mobile/Norqain-4.jpg";
import paulForrest2 from "/Portfolio/Mobile/Paul-Forrest-2.jpg";
import paulForrest4 from "/Portfolio/Mobile/Paul-Forrest-4.jpg";
import swatch from "/Portfolio/Mobile/Swatch.jpg";
import unrealEngine from "/Portfolio/Mobile/Unreal-Engine.jpg";
import unrealEngine2 from "/Portfolio/Mobile/Unreal-Engine-2.jpg";

export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const brandRef = useRef(null);
  const isBrandInView = useInView(brandRef, { once: true, amount: 0.7 });
  const nextGenRef = useRef(null);
  const isNextGenInView = useInView(nextGenRef, { once: true, amount: 0.8 });
  const carouselSectionRef = useRef(null);
  const carouselIsInView = useInView(carouselSectionRef, {
    once: false,
    amount: 0.1,
  });

  const email = "inquiries@blackcode.ch";
  const subject = "Interested in your software solutions";
  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  const fadeInUpVariants2 = {
    hidden: { y: 20 },
    visible: {
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const [times, setTimes] = useState({
    switzerlandTime: "",
    serbiaTime: "",
    bangladeshTime: "",
    indonesiaTime: "",
  });

  const padTime = (num) => num.toString().padStart(2, "0");

  const updateTimes = () => {
    const nowSwitzerland = DateTime.now().setZone("Europe/Zurich");
    const nowSerbia = DateTime.now().setZone("Europe/Belgrade");
    const nowBangladesh = DateTime.now().setZone("Asia/Dhaka");
    const nowIndonesia = DateTime.now().setZone("Asia/Jakarta");

    setTimes({
      switzerlandTime: `${padTime(nowSwitzerland.hour)}:${padTime(
        nowSwitzerland.minute
      )}:${padTime(nowSwitzerland.second)}`,
      serbiaTime: `${padTime(nowSerbia.hour)}:${padTime(
        nowSerbia.minute
      )}:${padTime(nowSerbia.second)}`,
      bangladeshTime: `${padTime(nowBangladesh.hour)}:${padTime(
        nowBangladesh.minute
      )}:${padTime(nowBangladesh.second)}`,
      indonesiaTime: `${padTime(nowIndonesia.hour)}:${padTime(
        nowIndonesia.minute
      )}:${padTime(nowIndonesia.second)}`,
    });
  };

  useEffect(() => {
    updateTimes();
    const intervalId = setInterval(updateTimes, 1000);

    return () => clearInterval(intervalId);
  });

  const firstCarouselVideos = [
    metatribesSamuraiVideo,
    norqainVideo,
    unrealEngineVideo,
    montbrillantVideo,
    feteALaMaisonVideo,
    louisMoinetVideo,
    metatribesVikingVideo,
  ];

  const secondCarouselVideos = [
    /* metatribesVikingVideo, */
    challengerVideo,
    metatribesTouaregVideo,
    laPierretteVideo,
    lacosteVideo,
    swatchVideo,
    paulForrestVideo,
  ];

  const firstCarouselPosters = [
    metatribesSamuraiThumbnail,
    norqainThumbnail,
    unrealEngineThumbnail,
    breitlingThumbnail,
    feteALaMaisonThumbnail,
    louisMoinetThumbnail,
    metatribesVikingThumbnail,
  ];

  const secondCarouselPosters = [
    challengerThumbnail,
    metatribesTouaregThumbnail,
    laPierretteThumbnail,
    lacosteThumbnail,
    swatchThumbnail,
    paulForrestThumbnail,
  ];

  const imagesCarousel = [
    challenger2,
    lacoste2,
    unrealEngine,
    laPierrette,
    paulForrest2,
    louisMoinet,
  ];

  const imagesCarousel2 = [
    lacoste5,
    breitling,
    norqain2,
    metatribesTouareg,
    unrealEngine2,
    norqain,
  ];

  const imagesCarousel3 = [
    paulForrest4,
    laPierrette2,
    swatch,
    lacoste,
    feteALaMaison,
    norqain4,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % 5);
    }, 2200);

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
          poster={blackcodeBgImg}
        >
          <source src={blackcodeBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <motion.div
          ref={brandRef}
          variants={fadeInUpVariants}
          initial="hidden"
          animate={isBrandInView ? "visible" : "hidden"}
        >
          <div className={styles.content}>
            <h1 className={styles.brandName}>b/ackcode_</h1>
          </div>
        </motion.div>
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
        className={`${styles.section} ${styles.sticky} ${styles["blackcode-section"]}`}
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
        <motion.div
          ref={ref}
          className={styles.contentWrapper}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className={styles.leftSection}>
            <AgencyAnimation />
          </div>
          <div className={styles.rightSection}>
            <AnimatedDescription />
          </div>
        </motion.div>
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
          <source src={globalBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <div className={styles.wrapperGlobal}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-global"]}`}
          >
            <video autoPlay muted loop playsInline>
              <source src={globalLettersBgVideoMp4} type="video/mp4"></source>
              Your browser does not support the video tag.
            </video>
          </div>
          <svg className={styles.svgGlobal}>
            <clipPath id="text-overlay-global" className={styles.clipGlobal}>
              <text
                x="50%"
                y="30%"
                textAnchor="middle"
                dominantBaseline="middle"
                className={styles.globalWord}
              >
                GLOBAL
              </text>
              <text
                x="50%"
                y="30%"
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
            <span className={styles.timeDisplay}>{times.switzerlandTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Dhaka</p>
            <p className={styles.countryName}>Bangladesh</p>
            <span className={styles.timeDisplay}>{times.bangladeshTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Novi Sad</p>
            <p className={styles.countryName}>Serbia</p>
            <span className={styles.timeDisplay}>{times.serbiaTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Jakarta</p>
            <p className={styles.countryName}>Indonesia</p>
            <span className={styles.timeDisplay}>{times.indonesiaTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Neuchatel</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>{times.switzerlandTime}</span>
          </div>
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.wrapperPremium}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-premium"]}`}
          >
            <video autoPlay muted loop playsInline>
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
                className={styles.premiumWord}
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
        <ImgCarousel
          images={imagesCarousel}
          className={styles.firstImgCarousel}
          carouselIsInView={carouselIsInView}
        />
        <ImgCarousel
          images={imagesCarousel2}
          className={styles.secondImgCarousel}
          carouselIsInView={carouselIsInView}
          direction="left"
        />
        <ImgCarousel
          images={imagesCarousel3}
          className={styles.thirdImgCarousel}
          carouselIsInView={carouselIsInView}
        />
      </div>
      <div
        ref={carouselSectionRef}
        className={`${styles.section} ${styles.sticky} ${styles["brands-carousel-section"]}`}
      >
        <Carousel
          videos={firstCarouselVideos}
          posters={firstCarouselPosters}
          className={styles.firstCarousel}
          carouselIsInView={carouselIsInView}
        />
        <Carousel
          videos={secondCarouselVideos}
          posters={secondCarouselPosters}
          className={styles.secondCarousel}
          startInMiddle={true}
          startOffset={100}
          direction="left"
          carouselIsInView={carouselIsInView}
        />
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
          <source src={nextGenBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        <motion.h2
          ref={nextGenRef}
          className={styles.nextGenTitle}
          variants={fadeInUpVariants2}
          initial="hidden"
          animate={isNextGenInView ? "visible" : "hidden"}
          style={{
            opacity: isNextGenInView ? 1 : 0,
            transition: "opacity 0.6s ease-out",
          }}
        >
          <span className={styles["nextGen-title"]}>NEXT GEN</span>
          <div className={styles["animatedWordContainer"]}>
            <AnimatedWord />
          </div>
        </motion.h2>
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
          <a href={mailtoLink} className={styles["animated-button"]}>
            <span className={styles.buttonText}>Say Hi</span>
          </a>
        </div>
        <div className={styles.footer}>
          <p className={styles["footer-brand-name"]}>b/ackcode_</p>
          <div className={styles.contactSection}>
            <div className={styles.socialIcons2}>
              <a className={styles.email} href={mailtoLink}>
                inquiries@blackcode.ch
              </a>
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
