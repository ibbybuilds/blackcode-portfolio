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
import { delay, motion, useInView } from "framer-motion";
import AgencyAnimation from "../TextAnimations/AgencyAnimation/AgencyAnimation";
import unrealEngineVideo from "/Portfolio/Unreal-Engine.mp4";
import norqainVideo from "/Portfolio/Norqain.mp4";
import challengerVideo from "/Portfolio/Challenger.mp4";
import feteALaMaisonVideo from "/Portfolio/Fete-A-La-Maison.mp4";
import laPierretteVideo from "/Portfolio/La-Pierrette.mp4";
import lacosteVideo from "/Portfolio/Lacoste.mp4";
import louisMoinetVideo from "/Portfolio/Louis-Moinet.mp4";
import metatribesSamuraiVideo from "/Portfolio/Metatribes-Samurai.mp4";
import metatribesTouaregVideo from "/Portfolio/Metatribes-Touareg.mp4";
import swatchVideo from "/Portfolio/Swatch.mp4";
import metatribesVikingVideo from "/Portfolio/Metatribes-Viking.mp4";
import paulForrestVideo from "/Portfolio/Paul-Forrest.mp4";
import montbrillantVideo from "/Portfolio/Montbrillant.mp4";
import { DateTime } from "luxon";
import { ImgCarousel } from "../ImgCarousel/ImgCarousel";
import lacoste from "/Portfolio/Mobile/Lacoste.jpg";
import lacoste2 from "/Portfolio/Mobile/Lacoste-2.jpg";
import lacoste3 from "/Portfolio/Mobile/Lacoste-3.jpg";
import lacoste4 from "/Portfolio/Mobile/Lacoste-4.jpg";
import lacoste5 from "/Portfolio/Mobile/Lacoste-5.jpg";
import lacoste6 from "/Portfolio/Mobile/Lacoste-6.jpg";
import lacoste7 from "/Portfolio/Mobile/Lacoste-7.jpg";
import breitling from "/Portfolio/Mobile/Breitling.jpg";
import breitling2 from "/Portfolio/Mobile/Breitling-2.jpg";
import breitling3 from "/Portfolio/Mobile/Breitling-3.jpg";
import challenger from "/Portfolio/Mobile/Challenger.png";
import challenger2 from "/Portfolio/Mobile/Challenger-2.jpg";
import challenger3 from "/Portfolio/Mobile/Challenger-3.png";
import challenger4 from "/Portfolio/Mobile/Challenger-4.jpg";
import feteALaMaison from "/Portfolio/Mobile/Fete-A-La-Maison.jpg";
import feteALaMaison2 from "/Portfolio/Mobile/Fete-A-La-Maison-2.jpg";
import laPierrette from "/Portfolio/Mobile/La-Pierrette.jpg";
import laPierrette2 from "/Portfolio/Mobile/La-Pierrette-2.jpg";
import laPierrette3 from "/Portfolio/Mobile/La-Pierrette-3.jpg";
import laPierrette4 from "/Portfolio/Mobile/La-Pierrette-4.jpg";
import louisMoinet from "/Portfolio/Mobile/Louis-Moinet.png";
import louisMoinet2 from "/Portfolio/Mobile/Louis-Moinet-2.jpg";
import metatribes from "/Portfolio/Mobile/Metatribes.jpg";
import metatribesSamurai from "/Portfolio/Mobile/Metatribes-Samurai.jpg";
import metatribesSamurai2 from "/Portfolio/Mobile/Metatribes-Samurai-2.jpg";
import metatribesTouareg from "/Portfolio/Mobile/Metatribes-Touareg.jpg";
import metatribesViking from "/Portfolio/Mobile/Metatribes-Viking.jpg";
import metatribesViking2 from "/Portfolio/Mobile/Metatribes-Viking-2.jpg";
import norqain from "/Portfolio/Mobile/Norqain.jpg";
import norqain2 from "/Portfolio/Mobile/Norqain-2.jpg";
import norqain3 from "/Portfolio/Mobile/Norqain-3.jpg";
import norqain4 from "/Portfolio/Mobile/Norqain-4.jpg";
import norqain5 from "/Portfolio/Mobile/Norqain-5.jpg";
import norqain6 from "/Portfolio/Mobile/Norqain-6.jpg";
import norqain7 from "/Portfolio/Mobile/Norqain-7.jpg";
import norqain8 from "/Portfolio/Mobile/Norqain-8.jpg";
import norqain9 from "/Portfolio/Mobile/Norqain-9.jpg";
import norqain10 from "/Portfolio/Mobile/Norqain-10.jpg";
import paulForrest from "/Portfolio/Mobile/Paul-Forrest.jpg";
import paulForrest2 from "/Portfolio/Mobile/Paul-Forrest-2.jpg";
import paulForrest3 from "/Portfolio/Mobile/Paul-Forrest-3.jpg";
import paulForrest4 from "/Portfolio/Mobile/Paul-Forrest-4.jpg";
import paulForrest5 from "/Portfolio/Mobile/Paul-Forrest-5.jpg";
import swatch from "/Portfolio/Mobile/Swatch.jpg";
import swatch2 from "/Portfolio/Mobile/Swatch-2.jpg";
import swatch3 from "/Portfolio/Mobile/Swatch-3.jpg";
import swatch4 from "/Portfolio/Mobile/Swatch-4.jpg";
import swatch5 from "/Portfolio/Mobile/Swatch-5.jpg";
import unrealEngine from "/Portfolio/Mobile/Unreal-Engine.jpg";
import unrealEngine2 from "/Portfolio/Mobile/Unreal-Engine-2.jpg";
import unrealEngine3 from "/Portfolio/Mobile/Unreal-Engine-3.jpg";
import unrealEngine4 from "/Portfolio/Mobile/Unreal-Engine-4.jpg";
import unrealEngine5 from "/Portfolio/Mobile/Unreal-Engine-5.jpg";
import unrealEngine6 from "/Portfolio/Mobile/Unreal-Engine-6.jpg";
import unrealEngine7 from "/Portfolio/Mobile/Unreal-Engine-7.jpg";
import unrealEngine8 from "/Portfolio/Mobile/Unreal-Engine-8.jpg";
import unrealEngine9 from "/Portfolio/Mobile/Unreal-Engine-9.jpg";
import unrealEngine10 from "/Portfolio/Mobile/Unreal-Engine-10.jpg";

export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  /*   const globalRef = useRef(null);
  const isGlobalInView = useInView(globalRef, { once: true, amount: 0.5 });
  const premiumRef = useRef(null);
  const isPremiumInView = useInView(premiumRef, { once: true, amount: 0.6 }); */
  const brandRef = useRef(null);
  const isBrandInView = useInView(brandRef, { once: true, amount: 0.7 });
  const nextGenRef = useRef(null);
  const isNextGenInView = useInView(nextGenRef, { once: true, amount: 0.8 });
  const carouselSectionRef = useRef(null);
  const carouselIsInView = useInView(carouselSectionRef, {
    once: false,
    amount: 0.1, // Trigger when 10% of the element is visible
  });

  /* const countries = [
    "Renens, Switzerland",
    "Dhaka, Bangladesh",
    "Novi Sad, Serbia",
    "Jakarta, Indonesia",
    "Neuchatel, Switzerland",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % countries.length);
        setIsAnimating(false);
      }, 500); // Half of the transition duration
    }, 3000);

    return () => clearInterval(interval);
  }, []); */

  /* const handleSayHi = () => {
    const to = "inquiries@blackcode.ch";
    const subject = "Interested in your software solutions";

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(
      to
    )}&su=${encodeURIComponent(subject)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  }; */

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

  /* const premiumContainerVariants = {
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

  const globalContainerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }; */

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

  const itemVariants = {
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

  // Dhaka, Bangladesh
  const nowBangladesh = DateTime.now().setZone("Asia/Dhaka");
  const {
    hour: hourBangladesh,
    minute: minuteBangladesh,
    second: secondBangladesh,
  } = nowBangladesh.reconfigure({
    numberingSystem: "beng",
  });

  // Jakarta, Indonesia
  const nowIndonesia = DateTime.now().setZone("Asia/Jakarta");
  const {
    hour: hourIndonesia,
    minute: minuteIndonesia,
    second: secondIndonesia,
  } = nowIndonesia.reconfigure({
    numberingSystem: "beng",
  });

  // Format time strings with padding
  const switzerlandTime = `${padTime(hourSwitzerland)}:${padTime(
    minuteSwitzerland
  )}:${padTime(secondSwitzerland)}`;
  const serbiaTime = `${padTime(hourSerbia)}:${padTime(minuteSerbia)}:${padTime(
    secondSerbia
  )}`;
  const bangladeshTime = `${padTime(hourBangladesh)}:${padTime(
    minuteBangladesh
  )}:${padTime(secondBangladesh)}`;
  const indonesiaTime = `${padTime(hourIndonesia)}:${padTime(
    minuteIndonesia
  )}:${padTime(secondIndonesia)}`;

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
    metatribesVikingVideo,
    challengerVideo,
    metatribesTouaregVideo,
    laPierretteVideo,
    lacosteVideo,
    swatchVideo,
    paulForrestVideo,
  ];

  const imagesCarousel = [
    challenger2 /* good */,
    norqain /* good */,
    unrealEngine /* good */,
    laPierrette /* good */,
    paulForrest2 /* good */,
    lacoste3,
    metatribesTouareg,
  ];

  const imagesCarousel2 = [
    metatribesViking,
    challenger2,
    breitling /* good */,
    norqain2 /* good */,
    unrealEngine2 /* good */,
    lacoste2 /* good */,
    metatribesTouareg /* good */,
  ];

  const imagesCarousel3 = [
    paulForrest4 /* good */,
    laPierrette2 /* good */,
    swatch /* good */,
    lacoste /* good */,
    feteALaMaison /* good */,
    challenger,
    metatribesSamurai,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % 5); // 5 technologies
    }, 2200); // Adjust timing as needed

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
            <p className={styles.comingSoon}>COMING SOON</p>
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
          <motion.div className={styles.leftSection} variants={itemVariants}>
            <AgencyAnimation />
          </motion.div>
          <motion.div className={styles.rightSection} variants={itemVariants}>
            <AnimatedDescription />
            {/* <button className={styles.learnMoreButton}>Learn More</button> */}
          </motion.div>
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
          {/* <source src={globalBgVideoWebm} type="video/webm"></source> */}
          <source src={globalBgVideoMp4} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
        {/* <motion.div
          ref={globalRef}
          variants={globalContainerVariants}
          initial="hidden"
          animate={isGlobalInView ? "visible" : "hidden"}
        > */}
        <div className={styles.wrapperGlobal}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-global"]}`}
          >
            <video autoPlay muted loop playsInline>
              {/* <source src={globalLettersBgVideoWebm} type="video/webm"></source> */}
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
        {/* </motion.div> */}

        <div className={styles.gridContainer}>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Renens</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>{switzerlandTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Dhaka</p>
            <p className={styles.countryName}>Bangladesh</p>
            <span className={styles.timeDisplay}>{bangladeshTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Novi Sad</p>
            <p className={styles.countryName}>Serbia</p>
            <span className={styles.timeDisplay}>{serbiaTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Jakarta</p>
            <p className={styles.countryName}>Indonesia</p>
            <span className={styles.timeDisplay}>{indonesiaTime}</span>
          </div>
          <div className={styles.gridCell}>
            <p className={styles.cityName}>Neuchatel</p>
            <p className={styles.countryName}>Switzerland</p>
            <span className={styles.timeDisplay}>{switzerlandTime}</span>
          </div>
        </div>
        {/* <div
          className={`${styles.animatedCountry} ${
            isAnimating ? styles.animating : ""
          }`}
        >
          {countries[currentIndex]}
        </div> */}
      </div>
      <div className={styles.section}>
        {/* <motion.div
          ref={premiumRef}
          variants={premiumContainerVariants}
          initial="hidden"
          animate={isPremiumInView ? "visible" : "hidden"}
        > */}
        <div className={styles.wrapperPremium}>
          <div
            className={`${styles.videoContainer} ${styles["clipped-video-premium"]}`}
          >
            <video autoPlay muted loop playsInline>
              <source src={premiumBgVideoMp4} type="video/mp4"></source>
              Your browser does not support the video tag.
            </video>
            {/* <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/hJ4Bz44nAjI?si=NGY7lEVenBTQrxQq&amp;controls=0&loop=1&autoplay=1&mute=1&playlist=hJ4Bz44nAjI"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe> */}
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
        {/* </motion.div> */}
        {/* <Carousel
          videos={firstCarouselVideos}
          className={styles.firstCarousel}
          carouselIsInView={carouselIsInView}
        />
        <Carousel
          videos={secondCarouselVideos}
          className={styles.secondCarousel}
          startInMiddle={true}
          startOffset={100}
          direction="left" 
          carouselIsInView={carouselIsInView}
        />
        <Carousel
          videos={mobileThirdCarouselVideos}
          className={styles.thirdCarousel}
          carouselIsInView={carouselIsInView}
        /> */}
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
          className={styles.firstCarousel}
          carouselIsInView={carouselIsInView}
        />
        <Carousel
          videos={secondCarouselVideos}
          className={styles.secondCarousel}
          startInMiddle={true}
          startOffset={100}
          direction="left" // Add this line to make it move left to right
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
          {/* <source src={nextGenBgVideoWebm} type="video/webm"></source> */}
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
