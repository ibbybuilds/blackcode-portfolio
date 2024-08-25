/* eslint-disable react/prop-types */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AnimatedDescription = ({ paragraphs, className }) => {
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
    <div className={className}>
      {paragraphs.map((paragraph, paragraphIndex) => (
        <motion.p
          ref={ref}
          key={paragraphIndex}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{
            staggerChildren: 0.04,
            delayChildren: paragraphIndex * 2, // Add delay between paragraphs
          }}
        >
          {paragraph.split(" ").map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              variants={defaultAnimations}
              style={{ display: "inline-block", marginRight: "0.25em" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      ))}
    </div>
  );
};

export default AnimatedDescription;
