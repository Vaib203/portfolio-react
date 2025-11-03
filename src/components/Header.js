import React from "react";
import { motion } from "framer-motion";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Link,
  Tooltip,
  Button,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import PhoneIcon from "@mui/icons-material/Phone";

const Header = () => {
  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: "#0a66c2",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "10px 20px",
          }}
        >
          {/* Left Section - Name & Role */}
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#fff", lineHeight: 1.2 }}
            >
              Vaibhav Bhagesh Baset
            </Typography>
            <Typography variant="body2" sx={{ color: "#dce6f0" }}>
              AWS DevOps Engineer
            </Typography>
          </Box>

          {/* Middle Section - Navigation */}
          <Box
            sx={{
              display: "flex",
              gap: 3,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              color="inherit"
              href="#about"
              sx={{ textTransform: "none", fontWeight: "bold" }}
            >
              About
            </Button>
            <Button
              color="inherit"
              href="#education"
              sx={{ textTransform: "none", fontWeight: "bold" }}
            >
              Education
            </Button>
            <Button
              color="inherit"
              href="#projects"
              sx={{ textTransform: "none", fontWeight: "bold" }}
            >
              Projects
            </Button>
            <Button
              color="inherit"
              href="#contact"
              sx={{ textTransform: "none", fontWeight: "bold" }}
            >
              Contact
            </Button>
          </Box>

          {/* Right Section - Contact & GitHub */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              color: "#fff",
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                +91 8329088746
              </Typography>
            </Box>

            <Tooltip title="View my GitHub" arrow>
              <IconButton
                component={Link}
                href="https://github.com/Vaib203"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "#fff" }}
              >
                <GitHubIcon fontSize="medium" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
    </motion.div>
  );
};

export default Header;
