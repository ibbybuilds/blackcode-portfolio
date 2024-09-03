import { motion } from "framer-motion";
import styles from "./AgencyAnimation.module.css";

const AgencyAnimation = () => {
  const layers = 5; // You can adjust this number to add more layers

  return (
    <div className={styles.agencyContainer}>
      <motion.div className={styles.agency}>SWISS BOUTIQUE AGENCY</motion.div>
      {[...Array(layers)].map((_, index) => (
        <motion.div
          key={index}
          className={`${styles.agency} ${styles.glitchLayer}`}
        >
          SWISS BOUTIQUE AGENCY
        </motion.div>
      ))}
    </div>
  );
};

export default AgencyAnimation;
