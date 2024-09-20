import { useRef, useState, useEffect } from "react";
import styles from "./Carousel.module.css";
import { motion, useAnimation, useMotionValue } from "framer-motion";

export const Carousel = ({
  videos,
  posters,
  className,
  direction = "right",
}) => {
  const itemsRef = useRef();
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(0);
  const controls = useAnimation();

  const scrollInterval = 50000;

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
              src={video}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className={styles.video}
              poster={posters[index]}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
