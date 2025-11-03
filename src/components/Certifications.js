import React from "react";
import { motion } from "framer-motion";

const Certifications = () => (
  <motion.section
    id="certifications"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <h2>Certifications & Training</h2>
    <ul>
      <li>AWS Certified Solutions Architect – Associate (In Progress)</li>
      <li>Certified Kubernetes Administrator (CKA) – Ongoing</li>
      <li>Continuous learning in DevSecOps and Cloud-native architecture</li>
    </ul>
  </motion.section>
);

export default Certifications;
