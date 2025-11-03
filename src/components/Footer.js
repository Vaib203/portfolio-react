import React from "react";
import { motion } from "framer-motion";

const Footer = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5 }}
    style={{
      textAlign: "center",
      backgroundColor: "#0a66c2",
      color: "white",
      padding: "25px 15px",
      marginTop: "60px",
    }}
  >
    {/* Animated quote */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        fontSize: "15px",
        fontStyle: "italic",
        opacity: 0.9,
        marginBottom: "10px",
      }}
    >
      “Empowering digital transformation through cloud innovation.”
    </motion.p>

    {/* Copyright line */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      style={{
        fontSize: "14px",
        margin: 0,
      }}
    >
      © {new Date().getFullYear()} Vaibhav Bhagesh Baset | AWS DevOps Engineer
    </motion.p>
  </motion.footer>
);

export default Footer;
