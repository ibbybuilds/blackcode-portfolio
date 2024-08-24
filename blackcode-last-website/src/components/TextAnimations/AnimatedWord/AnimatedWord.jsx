/* eslint-disable react/prop-types */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./AnimatedWord.module.css"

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

export default AnimatedWord;
