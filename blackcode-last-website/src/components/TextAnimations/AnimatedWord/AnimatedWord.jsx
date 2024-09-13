/* eslint-disable react/prop-types */
/* import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./AnimatedWord.module.css";

const AnimatedWord = ({ text }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  const defaultAnimations = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
    },
  };

  return (
    <motion.p
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        staggerChildren: 0.04,
      }}
      className={styles.word}
    >
      {text.split("").map((char, index) => (
        <motion.span key={index} variants={defaultAnimations}>
          {char}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default AnimatedWord; */
/* import styles from "./AnimatedWord.module.css";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const AnimatedWord = () => {
  const [word] = useTypewriter({
    words: ["TECHNOLOGY", "SOLUTIONS", "SYSTEM", "INNOVATION"],
    loop: {},
  });

  return (
    <div className={styles.wordContainer}>
      <span className={styles.word}>
        {word}
        <Cursor />
      </span>
    </div>
  );
};

export default AnimatedWord; */
/* import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import styles from "./AnimatedWord.module.css";

const useOnScreen = (ref) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      {
        threshold: 0.5, // Trigger when 50% of the element is in view
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref]);

  return isIntersecting;
};

const AnimatedWord = () => {
  const ref = useRef();
  const isVisible = useOnScreen(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      {isVisible && (
        <span className={styles.word}>
          <ReactTyped
            strings={["TECHNOLOGY", "SOLUTIONS", "SYSTEM", "INNOVATION"]}
            typeSpeed={50}
            backSpeed={50}
            backDelay={2000}
            loop
            showCursor
            cursorChar="|"
          />
        </span>
      )}
    </motion.div>
  );
};

export default AnimatedWord; */
import { useRef } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import styles from "./AnimatedWord.module.css";

const AnimatedWord = () => {
  const ref = useRef();

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <span className={styles.word}>
        <ReactTyped
          strings={["TECHNOLOGY", "SOLUTIONS", "SYSTEM", "INNOVATION"]}
          typeSpeed={50}
          backSpeed={50}
          backDelay={3400}
          loop
          showCursor
          cursorChar="|"
        />
      </span>
    </motion.div>
  );
};

export default AnimatedWord;
