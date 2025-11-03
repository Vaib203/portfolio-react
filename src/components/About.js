import React from "react";
import { motion } from "framer-motion";

const About = () => (
  <motion.section
    id="about"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <h2>Professional Summary</h2>
    <p>
      Results-driven AWS DevOps Engineer with 3.3 years of experience in designing,
      automating, and maintaining cloud-native and hybrid infrastructures.
      Proficient in AWS (EC2, EKS, S3, RDS, IAM, VPC), Kubernetes, Docker,
      and CI/CD automation using Jenkins, GitLab, and Tekton.
      Skilled in Terraform and Ansible for IaC, achieving 99.9% uptime in production systems.
    </p>
  </motion.section>
);

export default About;
