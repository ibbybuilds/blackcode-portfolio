/* eslint-disable react/prop-types */
/* import { motion, useInView } from "framer-motion";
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

export default AnimatedDescription; */
/* import styles from "./AnimatedDescription.module.css";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const AnimatedDescription = () => {
  const [text] = useTypewriter({
    words: [
      "We specialize in creating bespoke software solutions tailored to meet the unique needs of luxury brands and enterprises. Our team of expert developers and designers is dedicated to delivering excellence in every project. Our mission is to elevate businesses through innovative, high-quality software solutions that drive success and growth.<div style='margin-top: 10px;'><br><br></div>b/ackcode is dedicated to pushing the boundaries of technology. Our team of talented professionals delivers customized software solutions that not only meet but exceed the expectations of our high-end clients.",
    ],
    loop: {},
    typeSpeed: 10,
    deleteSpeed: 1,
    delaySpeed: 1000,
  });

  return (
    <p className={styles.description}>
      <span dangerouslySetInnerHTML={{ __html: text }} />
      <Cursor />
    </p>
  );
};

export default AnimatedDescription; */
/* import { useEffect, useRef } from "react";
import Typewriter from "typewriter-effect/dist/core";
import styles from "./AnimatedDescription.module.css";

const AnimatedDescription = () => {
  const typewriterRef = useRef(null);

  useEffect(() => {
    const typewriter = new Typewriter(typewriterRef.current, {
      delay: -1,
      cursor: "|",
    });

    typewriter
      .typeString(
        "We specialize in creating bespoke software solutions tailored to meet the unique needs of luxury brands and enterprises. Our team of expert developers and designers is dedicated to delivering excellence in every project. Our mission is to elevate businesses through innovative, high-quality software solutions that drive success and growth."
      )
      .typeString("<div style='margin-top: 10px;'><br><br></div>")
      .typeString(
        "b/ackcode is dedicated to pushing the boundaries of technology. Our team of talented professionals delivers customized software solutions that not only meet but exceed the expectations of our high-end clients."
      )
      .pauseFor(2000)
      .deleteAll(-1)
      .start();

    return () => {
      typewriter.stop();
    };
  }, []);

  return <p ref={typewriterRef} className={styles["description"]}></p>;
};

export default AnimatedDescription; */
/* import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import styles from "./AnimatedDescription.module.css";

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

const AnimatedDescription = () => {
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
        <p className={styles.description}>
          <ReactTyped
            strings={[
              "We specialize in creating bespoke software solutions tailored to meet the unique needs of luxury brands and enterprises. Our team of expert developers and designers is dedicated to delivering excellence in every project. Our mission is to elevate businesses through innovative, high-quality software solutions that drive success and growth.<div style='margin-top: 10px;'><br><br></div>b/ackcode is dedicated to pushing the boundaries of technology. Our team of talented professionals delivers customized software solutions that not only meet but exceed the expectations of our high-end clients.",
            ]}
            typeSpeed={1}
            backSpeed={1}
            backDelay={2000}
            loop
            showCursor
            cursorChar="|"
          />
        </p>
      )}
    </motion.div>
  );
};

export default AnimatedDescription;
 */
import styles from "./AnimatedDescription.module.css";

const AnimatedDescription = () => {
  return (
    <div className={styles.description}>
      {/* <p>
        We specialize in creating bespoke software solutions tailored to meet
        the unique needs of luxury brands and enterprises. Our team of expert
        developers and designers is dedicated to delivering excellence in every
        project.
      </p>
      <p>
        At b/ackcode, our mission is to elevate businesses through innovative,
        high-quality software solutions that not only meet but exceed the
        expectations of our high-end clients, blending Swiss precision with
        global vision.
      </p>
      <p>
        As a boutique agency with an international outlook, we infuse each
        project with a unique blend of mastery and forward-thinking. Merging
        cutting-edge solutions with careful execution, we elevate luxury brands
        in the digital realm.
      </p> */}
      <p>
        We specialize in creating bespoke software solutions tailored to meet
        the unique needs of luxury brands and enterprises. Our team of expert
        developers and designers is dedicated to delivering excellence in every
        project. Our mission is to elevate businesses through innovative,
        high-quality software solutions that drive success and growth.
      </p>
      <p>
        <span>b/ackcode_</span> is dedicated to pushing the boundaries of
        technology. Our team of talented professionals delivers customized
        software solutions that not only meet but exceed the expectations of our
        high-end clients.
      </p>
    </div>
  );
};

export default AnimatedDescription;
