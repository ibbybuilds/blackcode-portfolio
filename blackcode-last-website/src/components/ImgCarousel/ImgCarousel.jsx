import { useRef, useState, useEffect } from "react";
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
