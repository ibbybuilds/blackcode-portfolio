/* import { useEffect, useRef, useState } from "react";
import styles from "./Carousel.module.css";
import bojanVideo from "/Portfolio/Edited_Bojan.webm";
import norqainVideo from "/Portfolio/Edited_Norqain.webm";
import challengerVideo from "/Portfolio/Edited_Engineer M Challenger_first chronometer ma.webm";
import laMaisonVideo from "/Portfolio/Edited_Fête à la maison.webm";
import laPierretteVideo from "/Portfolio/Edited_La Pierrette 2016.webm";
import lacosteVideo from "/Portfolio/Edited_LACOSTE 12 12.webm";
import louisMoinetVideo from "/Portfolio/Edited_Louis Moinet - Memoris 200th Anniversary.webm";
import Video from "/Portfolio/";
import Video from "/Portfolio/";
import Video from "/Portfolio/";
import Video from "/Portfolio/";
import Video from "/Portfolio/";
import Video from "/Portfolio/";
import Video from "/Portfolio/";

export const Carousel = () => {
  const itemsRef = useRef();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  The following useEffect I commented out it's useful for setting the starting position of the carousel

  useEffect(() => {
    if (itemsRef.current) {
      const scrollWidth = itemsRef.current.scrollWidth;
      const clientWidth = itemsRef.current.clientWidth;
      itemsRef.current.scrollLeft = (scrollWidth - clientWidth) / 2;
    }
  }, []); 

  const handleOnMouseDown = (e) => {
    setIsMouseDown(true);
    setStartX(e.pageX - -itemsRef.current.offsetLeft);
    setScrollLeft(itemsRef.current.scrollLeft);
  };

  const handleOnMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleOnMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleOnMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const x = e.pageX - itemsRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    itemsRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      className={styles.carousel}
      ref={itemsRef}
      onMouseDown={handleOnMouseDown}
      onMouseLeave={handleOnMouseLeave}
      onMouseUp={handleOnMouseUp}
      onMouseMove={handleOnMouseMove}
    >
      <div className={styles["img-container"]} draggable="false">
        <video
          src={bojanVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={norqainVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={challengerVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={laMaisonVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={laPierretteVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={lacosteVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
      <div className={styles["img-container"]} draggable="false">
        <video
          src={louisMoinetVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={styles.video}
        ></video>
      </div>
    </div>
  );
}; */

/* import { useRef, useState } from "react";
import styles from "./Carousel.module.css";

export const Carousel = ({ videos }) => {
  const itemsRef = useRef();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleOnMouseDown = (e) => {
    setIsMouseDown(true);
    setStartX(e.pageX - -itemsRef.current.offsetLeft);
    setScrollLeft(itemsRef.current.scrollLeft);
  };

  const handleOnMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleOnMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleOnMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const x = e.pageX - itemsRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    itemsRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      className={styles.carousel}
      ref={itemsRef}
      onMouseDown={handleOnMouseDown}
      onMouseLeave={handleOnMouseLeave}
      onMouseUp={handleOnMouseUp}
      onMouseMove={handleOnMouseMove}
    >
      {videos.map((video, index) => (
        <div key={index} className={styles["img-container"]} draggable="false">
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={styles.video}
          ></video>
        </div>
      ))}
    </div>
  );
}; */

// Carousel.jsx

import { useRef, useState, useEffect } from "react";
import styles from "./Carousel.module.css";

export const Carousel = ({
  videos,
  className,
  startInMiddle = false,
  startOffset = 0,
  direction = "right",
  carouselIsInView = false,
}) => {
  const itemsRef = useRef();
  const videoRefs = useRef({});
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState([]);

  const scrollStep = direction === "right" ? 1 : -1;
  const normalScrollInterval = 50;
  const slowScrollInterval = 150;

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
    if (direction === "left" && carousel) {
      carousel.scrollLeft = carousel.scrollWidth - carousel.clientWidth;
    }
  }, [direction]);

  useEffect(() => {
    const carousel = itemsRef.current;
    let intervalId;

    const scroll = () => {
      if (!carousel) return;

      if (direction === "right") {
        if (carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth) {
          carousel.scrollLeft += scrollStep;
        }
      } else {
        if (carousel.scrollLeft > 0) {
          carousel.scrollLeft += scrollStep;
        }
      }
    };

    if (carouselIsInView && !isPaused) {
      intervalId = setInterval(
        scroll,
        isHovered ? slowScrollInterval : normalScrollInterval
      );
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [
    isPaused,
    scrollStep,
    normalScrollInterval,
    carouselIsInView,
    isHovered,
    direction,
  ]);

  const handleOnMouseDown = (e) => {
    setIsMouseDown(true);
    setStartX(e.pageX - itemsRef.current.offsetLeft);
    setScrollLeft(itemsRef.current.scrollLeft);
    setIsPaused(true);
  };

  const handleOnMouseLeave = () => {
    setIsMouseDown(false);
    setIsPaused(false);
    setIsHovered(false);
  };

  const handleOnMouseUp = () => {
    setIsMouseDown(false);
    setIsPaused(false);
  };

  const handleOnMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const x = e.pageX - itemsRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    itemsRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleOnMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      className={`${styles.carousel} ${className}`}
      ref={itemsRef}
      onMouseDown={handleOnMouseDown}
      onMouseLeave={handleOnMouseLeave}
      onMouseUp={handleOnMouseUp}
      onMouseMove={handleOnMouseMove}
      onMouseEnter={handleOnMouseEnter}
    >
      {videos.map((video, index) => (
        <div key={index} className={styles["img-container"]} draggable="false">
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
    </div>
  );
};
