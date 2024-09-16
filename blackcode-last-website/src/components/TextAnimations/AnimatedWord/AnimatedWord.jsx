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
