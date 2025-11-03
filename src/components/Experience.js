import React from "react";
import { motion } from "framer-motion";

const Experience = () => (
  <motion.section
    id="experience"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <h2>Professional Experience</h2>

    <motion.div whileHover={{ scale: 1.02 }}>
      <h3>AWS DevOps Engineer | Litmus Information System</h3>
      <p>Aug 2024 – Present | Mumbai, India</p>
      <ul>
        <li>Managed AWS EKS clusters for 10+ microservices.</li>
        <li>Implemented CI/CD pipelines reducing deployment time by 60%.</li>
        <li>Automated infra provisioning using Terraform & Ansible.</li>
        <li>Configured CloudWatch alerts for uptime monitoring.</li>
      </ul>
    </motion.div>

    <motion.div whileHover={{ scale: 1.02 }}>
      <h3>Cloud Engineer | Equidius Solution Pvt. Ltd.</h3>
      <p>Jun 2022 – Jul 2024 | Mumbai, India</p>
      <ul>
        <li>Built CI/CD pipelines using Jenkins & Nexus.</li>
        <li>Reduced environment setup time by 40% using Terraform & Ansible.</li>
        <li>Developed Bash/Groovy scripts for automation.</li>
      </ul>
    </motion.div>
  </motion.section>
);

export default Experience;
