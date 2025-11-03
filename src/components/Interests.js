import React from "react";
import { motion } from "framer-motion";

const Interests = () => (
  <motion.section
    id="interests"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <h2>Professional Interests</h2>
    <ul>
      <motion.li whileHover={{ scale: 1.05, color: "#0a66c2" }}>DevSecOps automation</motion.li>
      <motion.li whileHover={{ scale: 1.05, color: "#0a66c2" }}>Serverless and event-driven architectures</motion.li>
      <motion.li whileHover={{ scale: 1.05, color: "#0a66c2" }}>Cost optimization and observability</motion.li>
      <motion.li whileHover={{ scale: 1.05, color: "#0a66c2" }}>CI/CD scalability and reliability</motion.li>
    </ul>
  </motion.section>
);

export default Interests;
