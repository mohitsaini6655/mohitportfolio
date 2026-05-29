import {
  Bot,
  BrainCircuit,
  Cpu,
  Gauge,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Mountain,
  Radio,
  Sparkles,
  Zap
} from "lucide-react";

export const navItems = ["About", "DairyWalla", "Skills", "Projects", "Experience", "Achievements", "Contact"];

export const roles = [
  "Startup Founder",
  "Product Strategist",
  "Business Problem Solver",
  "Technology Innovator",
  "Robotics & AI Enthusiast",
  "Entrepreneurial Builder"
];

export const stats = [
  { label: "Projects", value: "5+" },
  { label: "Startup", value: "1" },
  { label: "Certifications", value: "6+" },
  { label: "Hackathon Ranks", value: "3" }
];

export const skills = [
  { name: "ROS2", level: 88 },
  { name: "Python", level: 92 },
  { name: "C / C++", level: 82 },
  { name: "Computer Vision", level: 86 },
  { name: "Embedded Systems", level: 82 },
  { name: "AI/ML", level: 84 },
  { name: "3D Mechanical Design", level: 76 },
  { name: "IoT", level: 80 },
  { name: "Geospatial Intelligence", level: 74 }
];

export const projects = [
  {
    title: "Quadruped Robot Dog",
    tag: "Locomotion",
    icon: Bot,
    description:
      "A robot dog concept focused on gait planning, terrain response, sensor feedback, and embedded motion control.",
    stack: ["ROS2", "Python", "Control", "CAD"],
    github: "https://github.com/mohitsaini6655",
    live: "#"
  },
  {
    title: "Gesture Controlled Robotic Arm",
    tag: "Human Robot Interface",
    icon: Radio,
    description:
      "Vision and sensor driven robotic arm interface for intuitive gesture-based pick, place, and manipulation tasks.",
    stack: ["OpenCV", "Arduino", "Servos", "ML"],
    github: "https://github.com/mohitsaini6655",
    live: "#"
  },
  {
    title: "CalmNest AI Assistant",
    tag: "AI Product",
    icon: BrainCircuit,
    description:
      "Emotion-aware chatbot concept using facial expression recognition, PHQ-9, and GAD-7 based wellness scoring.",
    stack: ["LLMs", "Next.js", "UX", "NLP"],
    github: "https://github.com/mohitsaini6655",
    live: "#"
  },
  {
    title: "Smart Energy Meter",
    tag: "IoT",
    icon: Gauge,
    description:
      "Real-time energy monitoring system with consumption analytics, device-level telemetry, and dashboard-ready data.",
    stack: ["IoT", "Sensors", "Cloud", "Charts"],
    github: "https://github.com/mohitsaini6655",
    live: "#"
  },
  {
    title: "Landslide Detection AI",
    tag: "Space AI",
    icon: Mountain,
    description:
      "OpenCV terrain analysis workflow for lunar landslide and boulder detection using Chandrayaan satellite imagery.",
    stack: ["CV", "Satellite Data", "Python", "AI"],
    github: "https://github.com/mohitsaini6655",
    live: "#"
  }
];

export const timeline = [
  {
    year: "Jan 2026 - Feb 2026",
    title: "Machine Learning Intern - Edunet Foundation",
    description: "Completed AICTE and IBM SkillsBuild internship focused on AI/ML, problem solving, and real-world AI workflows."
  },
  {
    year: "Jun 2025 - Aug 2025",
    title: "Robotics Specialist - MyEquation Robo AI Program",
    description: "Completed industrial training in Robotics, Automation, AI, ROS2 simulation, teleoperation, and navigation systems."
  },
  {
    year: "2023 - 2027",
    title: "B.Tech ECE - Arya College of Engineering and IT",
    description: "Pursuing Electronics and Communication Engineering with focus on robotics, embedded systems, AI, and computer vision."
  }
];

export const achievements = [
  { icon: Cpu, title: "2nd Position", detail: "Projectathon 2.0 at Arya College." },
  { icon: Zap, title: "Hackathon Finalist", detail: "7th in HACKSTORM, 15th in ACE Hack 5.0, plus space and geospatial hackathons." },
  { icon: Sparkles, title: "Certified Builder", detail: "IBM SkillsBuild, MyEquation Robo-AI, Gemini, GenAI, OpenCV, Python, and VLSI certificates." }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/mohitsaini6655", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohit-saini-298066335", icon: Linkedin },
  { label: "Email", href: "mailto:sk.mohit.saini123@gmail.com", icon: Mail },
  { label: "India", href: "#contact", icon: MapPin }
];
