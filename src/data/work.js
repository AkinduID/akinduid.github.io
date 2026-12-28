import wso2Logo from "../assets/logos/institutes/WSO2_Software_Logo.png"
import thakshanaLogo from "../assets/logos/institutes/thakshana.jpg"
import uomCseLogo from "../assets/logos/institutes/uomcse-448x212.png"

export const experienceItems = [
  {
    logo: thakshanaLogo,
    role: "Software Engineer",
    company: "Thakshana Technologies (Pvt) Ltd",
    team: "",
    date: "Jul 2026 - Present",
    tasks: [
      "Built a UDP-based testing layer for a satellite communication system using C++ and Linux network namespaces, enabling upper-layer testing without hardware.",
      "Implemented messaging tables for the data link layer and a multithreaded state machine for satellite node synchronization and control-message exchange..",
      "Created Bash scripts to automate test runs and benchmarked throughput, jitter and packet loss across different waveform and bandwidth configurations.",
    ],
    tags: ["C++17","Linux Networking","Cmake","UDP","Distributed Systems","Multi-threading"],
  },
  {
    logo: uomCseLogo,
    role: "Teaching Assistant",
    company: "Department of Computer Science and Engineering, University of Moratuwa",
    team: "Robotics and Automation",
    date: "Jan 2026 - Jun 2026",
    tasks: [
      "Co-created ROS2 course materials, quizzes, and a structured lab series covering foundational concepts.",
      "Mentored student teams developing ROS2 robotics projects, providing technical guidance throughout development.",
    ],
    tags: ["ROS", "Gazebo", "Nav2", "GitHub", "GitHub Actions", "GitHub Classroom", "Ubuntu"],
  },
  {
    logo: wso2Logo,
    role: "Intern Software Engineer",
    company: "WSO2",
    team: "Digital Transformation Team",
    date: "Jan 2025 - Jun 2025",
    tasks: [
      "Developed a full-stack infrastructure automation application with Ballerina, React, and MySQL to replace manual GitHub repository provisioning across the company.",
      "Upgraded internal middleware to integrate with new GitHub API endpoints using GraphQL.",
      "Secured the application with Asgardeo authentication and deployed it as a containerized service on Choreo for internal use.",
    ],
    tags: ["Ballerina", "React", "MySQL", "GraphQL", "Docker", "Asgardeo", "Choreo"],
  },
]