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
      institution:
        "Maharashtra State Board of Technical Education (MSBTE)",
      year: "2016 - 2019",
      details:
        "Completed coursework in core engineering subjects with emphasis on technical and analytical skills.",
    },
  ];

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        padding: "60px 40px",
        backgroundColor: "#ffffff",
        display: "flex",
        justifyContent: "flex-start", // aligns content to the left
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "700px", // keeps it compact
          marginLeft: 0, // removes unnecessary left spacing
          textAlign: "left",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: "#0a66c2",
            fontWeight: "bold",
            mb: 3,
          }}
        >
          Education
        </Typography>

        <Grid container spacing={3}>
          {education.map((edu, index) => (
            <Grid item xs={12} key={index}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <Card
                  sx={{
                    borderRadius: "16px",
                    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.1)",
                    backgroundColor: "#f9fbff",
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#0a66c2",
                        fontWeight: "bold",
                        mb: 0.5,
                      }}
                    >
                      {edu.degree}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      color="text.secondary"
                      sx={{ mb: 0.5 }}
                    >
                      {edu.institution}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {edu.year}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#333" }}>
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
