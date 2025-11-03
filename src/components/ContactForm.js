import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { TextField, Button, Typography, Box, Snackbar, Alert } from "@mui/material";

const ContactForm = () => {
  const form = useRef();
  const [open, setOpen] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ln7fbyl", // 🔹 Replace with your EmailJS Service ID
        "template_p5q2jfo", // 🔹 Replace with your EmailJS Template ID
        form.current,
        "yt2CaJ_0IETRiAmsh" // 🔹 Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setOpen(true);
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        padding: "60px 40px",
        backgroundColor: "#f4f8fc",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        style={{ color: "#0a66c2", fontWeight: "bold", marginBottom: "40px" }}
      >
        Get in Touch
      </Typography>

      <Box
        component="form"
        ref={form}
        onSubmit={sendEmail}
        sx={{
          maxWidth: "600px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          background: "#fff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <TextField label="Name" name="user_name" required />
        <TextField label="Mobile" name="user_mobile" required />
        <TextField label="Email" name="user_email" type="email" required />
        <TextField
          label="Message"
          name="message"
          multiline
          rows={4}
          required
        />
        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: "#0a66c2",
            color: "white",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#004080" },
          }}
        >
          Submit
        </Button>
      </Box>

      <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="success" sx={{ width: "100%" }}>
          Message sent successfully!
        </Alert>
      </Snackbar>
    </motion.section>
  );
};

export default ContactForm;
