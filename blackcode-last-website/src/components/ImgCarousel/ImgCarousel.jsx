/* import { useRef, useState, useEffect } from "react";
import styles from "./Carousel.module.css";
import { motion, useAnimation, useMotionValue } from "framer-motion";

export const Carousel = ({ videos, className, direction = "right" }) => {
  const itemsRef = useRef();
  const videoRefs = useRef({});
  const [loadedVideos, setLoadedVideos] = useState([]);
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(0);
  const controls = useAnimation();

  const scrollInterval = 50000; // 50 seconds for one complete scroll

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const video = entry.target;
            const src = video.getAttribute("data-src");
            if (src) {
              video.src = src;
              video.removeAttribute("data-src");
              setLoadedVideos((prev) => [...prev, video.id]);
            }
            observer.unobserve(video);
          }
        });
      },
      { rootMargin: "100px" }
    );

    videos.forEach((_, index) => {
      const video = videoRefs.current[index];
      if (video) {
        observer.observe(video);
      }
    });

    return () => {
      videos.forEach((_, index) => {
        const video = videoRefs.current[index];
        if (video) {
          observer.unobserve(video);
        }
      });
    };
  }, [videos]);

  useEffect(() => {
    const carousel = itemsRef.current;
    if (!carousel || !isVisible) return;

    const scrollWidth = carousel.scrollWidth;
    const clientWidth = carousel.clientWidth;

    const animate = async () => {
      if (direction === "right") {
        await controls.start({
          x: [0, -(scrollWidth - clientWidth)],
          transition: {
            duration: scrollInterval / 1000,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          },
        });
      } else {
        await controls.start({
          x: [-(scrollWidth - clientWidth), 0],
          transition: {
            duration: scrollInterval / 1000,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          },
        });
      }
    };

    animate();

    return () => controls.stop();
  }, [direction, controls, isVisible]);

  useEffect(() => {
    const updateDimensions = () => {
      if (itemsRef.current) {
        setContainerWidth(itemsRef.current.offsetWidth);
        setContentWidth(itemsRef.current.scrollWidth);
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 10% of the carousel is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (itemsRef.current) {
      observer.observe(itemsRef.current);
    }

    return () => {
      if (itemsRef.current) {
        observer.unobserve(itemsRef.current);
      }
    };
  }, []);

  const handleDragEnd = (_, info) => {
    const currentX = x.get();
    const newX = currentX + info.offset.x;
    x.set(Math.max(Math.min(newX, 0), -(contentWidth - containerWidth)));
  };

  return (
    <div
      className={`${styles.carousel} ${className}`}
      ref={itemsRef}
      style={{ overflow: "hidden" }}
    >
      <motion.div
        style={{ display: "flex", whiteSpace: "nowrap", x }}
        animate={controls}
        drag="x"
        dragConstraints={{ left: -(contentWidth - containerWidth), right: 0 }}
        dragElastic={0}
        onDragEnd={handleDragEnd}
      >
        {videos.map((video, index) => (
          <div
            key={index}
            className={styles["img-container"]}
            draggable="false"
          >
            <video
              id={`video-${index}`}
              ref={(el) => (videoRefs.current[index] = el)}
              data-src={video}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className={styles.video}
            >
              {!loadedVideos.includes(`video-${index}`) && (
                <div className={styles.videoPlaceholder}>Loading...</div>
              )}
            </video>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
 */

/* import { useRef, useState, useEffect } from "react";
import styles from "./ImgCarousel.module.css";
import { motion, useAnimation, useMotionValue } from "framer-motion";

export const ImgCarousel = ({ images, className, direction = "right" }) => {
  const itemsRef = useRef();
  const imageRefs = useRef({});

  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(0);
  const controls = useAnimation();

  const scrollInterval = 50000; // 50 seconds for one complete scroll

  useEffect(() => {
    const carousel = itemsRef.current;
    if (!carousel || !isVisible) return;

    const scrollWidth = carousel.scrollWidth;
    const clientWidth = carousel.clientWidth;

    const animate = async () => {
      if (direction === "right") {
        await controls.start({
          x: [0, -(scrollWidth - clientWidth)],
          transition: {
            duration: scrollInterval / 1000,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          },
        });
      } else {
        await controls.start({
          x: [-(scrollWidth - clientWidth), 0],
          transition: {
            duration: scrollInterval / 1000,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          },
        });
      }
    };

    animate();

    return () => controls.stop();
  }, [direction, controls, isVisible]);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1, // Trigger when 10% of the carousel is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (itemsRef.current) {
      observer.observe(itemsRef.current);
    }

    return () => {
      if (itemsRef.current) {
        observer.unobserve(itemsRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`${styles.carousel} ${className}`}
      ref={itemsRef}
      style={{ overflow: "hidden" }}
    >
      <motion.div
        style={{ display: "flex", whiteSpace: "nowrap", x }}
        animate={controls}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className={styles["img-container"]}
            draggable="false"
          >
            <img
              id={`image-${index}`}
              ref={(el) => (imageRefs.current[index] = el)}
              src={image}
              alt={`Carousel item ${index + 1}`}
              className={styles.image}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}; */

import React, { useRef, useState, useEffect } from "react";
import styles from "./ImgCarousel.module.css";

export const ImgCarousel = ({
  images,
  className,
  direction = "right",
  speed = 50,
}) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationDuration, setAnimationDuration] = useState(0);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const calculateDuration = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const totalWidth = containerWidth * images.length;
        const duration = totalWidth / speed;
        setAnimationDuration(duration);
      }
    };

    calculateDuration();
    window.addEventListener("resize", calculateDuration);

    return () => window.removeEventListener("resize", calculateDuration);
  }, [images.length, speed]);

  const carouselStyle = {
    animationDirection: direction === "right" ? "normal" : "reverse",
    animationDuration: `${animationDuration}s`,
  };

  return (
    <div
      className={`${styles.carousel} ${className} ${
        isVisible ? styles.animate : ""
      }`}
      ref={containerRef}
    >
      <div className={styles.innerCarousel} style={carouselStyle}>
        {images.concat(images).map((image, index) => (
          <div key={index} className={styles["img-container"]}>
            <img
              src={image}
              alt={`Carousel item ${(index % images.length) + 1}`}
              className={styles.image}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
