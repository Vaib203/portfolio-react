import React from "react";
import { motion } from "framer-motion";

const skillList = [
  "AWS (EC2, EKS, S3, RDS, IAM, VPC, CloudWatch, DynamoDB, EFS)",
  "Kubernetes, Docker, Helm, ArgoCD",
  "Terraform, Ansible, Jenkins, GitLab CI/CD",
  "Grafana, CloudWatch, Prometheus, SonarQube",
  "Python, Bash, Groovy",
];

const Skills = () => (
  <motion.section
    id="skills"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
  >
    <h2>Core Skills</h2>
    <ul>
      {skillList.map((skill, i) => (
        <motion.li key={i} whileHover={{ scale: 1.05, color: "#0a66c2" }}>
          {skill}
        </motion.li>
      ))}
    </ul>
  </motion.section>
);

export default Skills;
