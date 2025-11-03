import React from "react";
import { motion } from "framer-motion";
import { Grid, Card, CardContent, Typography, Divider } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const Projects = () => {
  const projectData = [
    {
      title: "Microservices Platform Deployment",
      description: `
        Containerized 12+ independent application components using Docker.
        Deployed containers on AWS Elastic Kubernetes Service (EKS) to enable
        automatic scaling, fault tolerance, and service isolation. Implemented a
        Jenkins-based CI/CD pipeline integrated with GitLab for version control.
        Integrated SonarQube for continuous code quality checks and Nexus for
        artifact management. Configured Helm charts for versioned and repeatable
        Kubernetes deployments. Established monitoring and alerting via AWS
        CloudWatch and Grafana dashboards. Utilized Terraform and Ansible to
        automate infrastructure provisioning and environment setup.`,
      highlights: [
        "Reduced deployment time by 60% with end-to-end CI/CD automation",
        "Achieved 99.9% uptime through auto-scaling and self-healing pods",
        "Improved release frequency by 2x and enhanced developer productivity",
        "Ensured consistent infrastructure across multiple environments (dev, staging, prod)",
      ],
    },
    {
      title: "Legacy Application Cloud Migration",
      description: `
        Conducted a detailed infrastructure and dependency analysis of the legacy stack.
        Designed a secure AWS VPC architecture with public/private subnets, NAT gateways,
        and IAM roles. Containerized the legacy application using Docker, decoupling
        monolithic components into independent services. Automated infrastructure setup
        using Terraform and Ansible, deployed workloads on AWS EKS, and implemented CloudWatch
        dashboards and alerting for proactive monitoring.`,
      highlights: [
        "Reduced infrastructure costs by 30% via optimized resource utilization",
        "Improved system reliability and uptime by 40%",
        "Reduced provisioning time from 2 hours → 15 minutes through automation",
        "Enabled easier scaling and faster deployment through containerized architecture",
      ],
    },
    {
      title: "End-to-End AWS EKS Infrastructure Automation",
      description: `
        Architected a modular Terraform framework to provision AWS infrastructure
        automatically. Integrated Jenkins and GitLab CI to implement multi-stage pipelines
        (Build → Test → Scan → Deploy). Configured SonarQube and Trivy for quality and
        security scans, and integrated Prometheus + Grafana for monitoring. Implemented
        blue-green deployments for zero-downtime upgrades.`,
      highlights: [
        "Reduced manual configuration effort by 80% through Infrastructure as Code",
        "Decreased deployment errors by 90% with automated CI/CD pipelines",
        "Improved release velocity by 2x with continuous testing and scanning integration",
        "Enhanced observability and reduced downtime by 30% with proactive monitoring",
      ],
    },
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        padding: "60px 40px",
        background: "#f4f8fc",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        style={{ color: "#0a66c2", fontWeight: "bold", marginBottom: "40px" }}
      >
        Key Projects
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {projectData.map((project, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  borderRadius: "16px",
                  boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.1)",
                  backgroundColor: "#ffffff",
                  padding: "10px",
                }}
              >
                <CardContent style={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    style={{ color: "#0a66c2", fontWeight: "bold" }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    style={{
                      textAlign: "justify",
                      color: "#333",
                      marginBottom: "15px",
                    }}
                  >
                    {project.description}
                  </Typography>
                  <Divider style={{ marginBottom: "10px" }} />

                  {project.highlights.map((highlight, idx) => (
                    <Typography
                      key={idx}
                      variant="body2"
                      style={{
                        color: "#0a66c2",
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "6px",
                        fontWeight: 500,
                      }}
                    >
                      <CheckCircleIcon
                        style={{
                          color: "green",
                          fontSize: "18px",
                          marginRight: "8px",
                        }}
                      />
                      {highlight}
                    </Typography>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </motion.section>
  );
};

export default Projects;
