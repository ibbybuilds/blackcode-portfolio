import { /* useEffect, */ useRef, useState } from "react";
import styles from "./Carousel.module.css";

export const Carousel = () => {
  const itemsRef = useRef();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  /* The following useEffect I commented out it's useful for setting the starting position of the carousel */

  /* useEffect(() => {
    if (itemsRef.current) {
      const scrollWidth = itemsRef.current.scrollWidth;
      const clientWidth = itemsRef.current.clientWidth;
      itemsRef.current.scrollLeft = (scrollWidth - clientWidth) / 2;
    }
  }, []); */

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
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
      <div className={styles["img-container"]} draggable="false"></div>
    </div>
  );
};
