import React from "react";
import { motion } from "framer-motion";
import { Typography, Card, CardContent, Grid, Box } from "@mui/material";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Engineering (B.E.)",
      institution: "Savitribai Phule Pune University",
      year: "2019 - 2022",
      details:
        "Graduated with a focus on Software Development, Networking, and Cloud Computing fundamentals.",
    },
    {
      degree: "Diploma in Engineering",
      institution: "Maharashtra State Board of Technical Education (MSBTE)",
      year: "2016 - 2019",
      details:
        "Completed coursework in core engineering subjects with emphasis on technical and analytical skills.",
    },
  ];

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      style={{
        padding: "60px 40px",
        backgroundColor: "#ffffff",
      }}
    >
      {/* Left-aligned container */}
      <Box sx={{ maxWidth: "900px", margin: "0 auto 0 60px" }}>
        <Typography
          variant="h4"
          align="left"
          gutterBottom
          style={{
            color: "#0a66c2",
            fontWeight: "bold",
            marginBottom: "30px",
          }}
        >
          Education
        </Typography>

        <Grid container spacing={3}>
          {education.map((edu, index) => (
            <Grid item xs={12} key={index}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <Card
                  sx={{
                    borderRadius: "16px",
                    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.1)",
                    padding: "10px 20px",
                    backgroundColor: "#f9fbff",
                    maxWidth: "700px",
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      style={{
                        color: "#0a66c2",
                        fontWeight: "bold",
                        marginBottom: "5px",
                      }}
                    >
                      {edu.degree}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      color="textSecondary"
                      style={{ marginBottom: "2px" }}
                    >
                      {edu.institution}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      style={{ marginBottom: "10px" }}
                    >
                      {edu.year}
                    </Typography>
                    <Typography variant="body2" style={{ color: "#333" }}>
                      {edu.details}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </motion.section>
  );
};

export default Education;
