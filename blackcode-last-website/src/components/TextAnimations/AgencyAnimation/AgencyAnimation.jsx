/* import { motion, useInView } from "framer-motion";
import styles from "./AgencyAnimation.module.css";
import { useRef } from "react";

const AgencyAnimation = () => {
  const layers = 5; // You can adjust this number to add more layers
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      {isInView && (
        <div className={styles.agencyContainer}>
          <div className={styles.agency}>SWISS BOUTIQUE AGENCY</div>
          {[...Array(layers)].map((_, index) => (
            <div
              key={index}
              className={`${styles.agency} ${styles.glitchLayer}`}
            >
              SWISS BOUTIQUE AGENCY
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AgencyAnimation; */

import styles from "./AgencyAnimation.module.css";

const AgencyAnimation = () => {
  return <div className={styles.agency}>SWISS BOUTIQUE AGENCY</div>;
};

export default AgencyAnimation;
