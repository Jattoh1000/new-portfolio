import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  ChevronRight,
  Sparkles,
  Globe,
  Users,
  Trophy,
  Calendar,
  CheckCircle,
  ArrowRight,
  Link as LinkIcon,
} from "lucide-react";
// import image1 from "./assets/1.jpg";
import image1 from "../src/images/1.jpg";

export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation items
  const navItems = [
    { id: "about", label: "About", icon: <Code size={16} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={16} /> },
    { id: "skills", label: "Skills", icon: <Award size={16} /> },
    { id: "projects", label: "Projects", icon: <Sparkles size={16} /> },
    { id: "contact", label: "Contact", icon: <Mail size={16} /> },
  ];

  /////////////////////////

  const educationData = [
    {
      institution: "University of Benin",
      degree: "Bachelor of Science in Computer Science",
      period: "2021 - 2024",
      location: "Edo State, Nigeria",
      achievements: [
        "Graduated with First Class Honors",
        "Specialized in Software Engineering & Web Technologies",
        "Final Year Project: AI-powered Learning Management System",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Software Engineering",
        "Web Development",
        "Computer Networks",
      ],
      gpa: "4.8/5.0",
      link: "#",
    },
    {
      institution: "Meta Frontend Developer Professional Certificate",
      degree: "Professional Certification",
      period: "2024",
      location: "Coursera • Online",
      achievements: [
        "Advanced React & JavaScript Concepts",
        "State Management with Redux",
        "Modern Frontend Architecture",
      ],
      coursework: [
        "Advanced React Patterns",
        "Performance Optimization",
        "Testing & Debugging",
        "Accessibility Standards",
      ],
      gpa: "98% Completion",
      link: "#",
    },
    {
      institution: "FreeCodeCamp Full Stack Development",
      degree: "Certification Program",
      period: "2023",
      location: "Online",
      achievements: [
        "Responsive Web Design Certification",
        "JavaScript Algorithms & Data Structures",
        "Frontend Development Libraries",
      ],
      coursework: [
        "Responsive Design Principles",
        "API Integration",
        "Modern JavaScript ES6+",
        "UI/UX Fundamentals",
      ],
      gpa: "Completed 300+ hours",
      link: "#",
    },
  ];
  /////////////////////////

  return (
    <div
      className={`w-full min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50 text-gray-900"
      }`}
    >
      {/* Modern animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute top-1/4 left-1/4 w-96 h-96 ${
            isDarkMode ? "bg-blue-500/5" : "bg-blue-500/3"
          } rounded-full blur-3xl`}
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute bottom-1/4 right-1/4 w-80 h-80 ${
            isDarkMode ? "bg-purple-500/5" : "bg-purple-500/3"
          } rounded-full blur-3xl`}
        />
      </div>

      {/* MODERN NAVBAR */}
      <nav
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isDarkMode
              ? "bg-gray-900/95 backdrop-blur-xl border-b border-gray-800/50 shadow-2xl"
              : "bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Modern Logo */}
            <motion.a
              href="#about"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 group"
            >
              <div className="flex flex-col">
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Jattoh Emmanuel
                </h1>
                <p className="text-xs opacity-70 hidden xs:block">
                  Frontend Developer
                </p>
              </div>
            </motion.a>

            {/* Desktop Navigation with indicator */}
            <div className="hidden lg:flex items-center gap-1 relative">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-4 py-2.5 mx-1 text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? isDarkMode
                        ? "text-white"
                        : "text-gray-900"
                      : isDarkMode
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </span>
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className={`absolute bottom-0 left-1/2 w-3/4 h-0.5 -translate-x-1/2 ${
                        isDarkMode
                          ? "bg-gradient-to-r from-blue-500 to-purple-500"
                          : "bg-gradient-to-r from-blue-600 to-purple-600"
                      } rounded-full`}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-3">
              {/* Theme toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isDarkMode
                    ? "bg-gray-800/50 hover:bg-gray-700/50 text-yellow-300 hover:shadow-lg hover:shadow-yellow-500/10"
                    : "bg-gray-100/50 hover:bg-gray-200/50 text-gray-700 hover:shadow-lg"
                } backdrop-blur-sm`}
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Download CV - Modern button */}
              <a
                href="/JATTOH CV.pdf"
                download
                className={`px-8 py-3.5 rounded-xl font-medium flex items-center justify-center gap-3 ${
                  isDarkMode
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl hover:shadow-blue-500/20"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30"
                } text-white shadow-lg transition-all duration-300`}
              >
                <Download size={20} />
                <span>CV</span>
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden p-2.5 rounded-xl transition-colors ${
                  isDarkMode
                    ? "bg-gray-800/50 hover:bg-gray-700/50"
                    : "bg-gray-100/50 hover:bg-gray-200/50"
                } backdrop-blur-sm`}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`lg:hidden absolute top-full left-0 right-0 mx-4 mt-2 rounded-2xl shadow-2xl border backdrop-blur-xl ${
                isDarkMode
                  ? "bg-gray-900/95 border-gray-800"
                  : "bg-white/95 border-gray-200"
              }`}
            >
              <div className="p-4 space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveSection(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      activeSection === item.id
                        ? isDarkMode
                          ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400"
                          : "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600"
                        : isDarkMode
                        ? "text-gray-400 hover:text-white hover:bg-gray-800/50"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {item.icon}
                      {item.label}
                    </span>
                    <ChevronRight size={16} className="opacity-50" />
                  </a>
                ))}
                <button
                  className={`w-full flex items-center justify-center gap-2 mt-4 px-4 py-3 rounded-xl font-medium ${
                    isDarkMode
                      ? "bg-gradient-to-r from-blue-500 to-purple-600"
                      : "bg-gradient-to-r from-blue-600 to-purple-600"
                  } text-white shadow-lg`}
                >
                  <Download size={18} />
                  Download CV
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section
        id="about"
        className="pt-28 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <p className="text-xl sm:text-2xl lg:text-3xl mt-6 opacity-90 font-medium">
                Jattoh Emmanuel • Frontend Developer
              </p>

              <p className="mt-6 text-lg opacity-80 leading-relaxed max-w-2xl">
                Specializing in modern React ecosystems with TypeScript,
                Tailwind CSS, and performance optimization. Passionate about
                creating intuitive, accessible, and visually compelling web
                applications.
              </p>

              {/* Connected info line */}
              <div className="mt-10 relative">
                <div className="absolute left-0 top-1/2 w-full h-px -translate-y-1/2 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-blue-500/30"></div>
                <div className="flex flex-wrap justify-center lg:justify-start gap-6 relative">
                  {[
                    { icon: <MapPin />, text: "Edo, Nigeria" },
                    { icon: <Mail />, text: "jattohemmanuel@gmail.com" },
                    { icon: <Phone />, text: "+234 703 0945 892" },
                  ].map((info, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl backdrop-blur-sm ${
                        isDarkMode
                          ? "bg-gray-900/50 border border-gray-800"
                          : "bg-white/50 border border-gray-200"
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                        {React.cloneElement(info.icon, {
                          size: 18,
                          className: "text-blue-500",
                        })}
                      </div>
                      <span className="text-sm font-medium">{info.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-10 flex flex-col xs:flex-row gap-4 justify-center lg:justify-start">
                {/* <a href="/resume.pdf" download="JATTOH CV.pdf">
                  Resume
                </a> */}

                <a
                  href="/JATTOH CV.pdf"
                  download
                  className={`px-8 py-3.5 rounded-xl font-medium flex items-center justify-center gap-3 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl hover:shadow-blue-500/20"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30"
                  } text-white shadow-lg transition-all duration-300`}
                >
                  <Download size={20} />
                  <span>Download Resume</span>
                </a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-3.5 rounded-xl font-medium flex items-center justify-center gap-3 border backdrop-blur-sm ${
                    isDarkMode
                      ? "border-gray-700 hover:border-blue-500 hover:bg-gray-800/50"
                      : "border-gray-300 hover:border-blue-500 hover:bg-gray-100/50"
                  } transition-all duration-300`}
                >
                  <span>Let's Connect</span>
                  <ArrowUpRight size={20} />
                </motion.a>
              </div>
            </motion.div>

            {/* Right Content - Timeline stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Vertical timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 transform -translate-x-1/2 hidden lg:block"></div>

              {[
                // {
                //   number: "20+",
                //   label: "Projects",
                //   icon: <Trophy />,
                //   color: "from-yellow-500/20 to-yellow-600/20",
                //   iconColor: "text-yellow-400",
                //   position: "left",
                // },
                {
                  number: "3",
                  label: "Years Experience",
                  icon: <Calendar />,
                  color: "from-blue-500/20 to-blue-600/20",
                  iconColor: "text-blue-400",
                  position: "right",
                },
                // {
                //   number: "15+",
                //   label: "Happy Clients",
                //   icon: <Users />,
                //   color: "from-purple-500/20 to-purple-600/20",
                //   iconColor: "text-purple-400",
                //   position: "left",
                // },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{
                    opacity: 0,
                    x: stat.position === "left" ? -20 : 20,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className={`relative mb-8 last:mb-0 ${
                    stat.position === "left"
                      ? "lg:pr-1/2 lg:pl-0 lg:text-right"
                      : "lg:pl-1/2 lg:pr-0"
                  }`}
                >
                  <div
                    className={`p-6 rounded-2xl backdrop-blur-sm border ${
                      isDarkMode
                        ? `bg-gradient-to-br ${stat.color} border-gray-800`
                        : `bg-gradient-to-br ${stat.color.replace(
                            /\/20/g,
                            "/10"
                          )} border-gray-200`
                    }`}
                  >
                    <div
                      className={`flex items-center gap-4 ${
                        stat.position === "left" ? "lg:flex-row-reverse" : ""
                      }`}
                    >
                      <div
                        className={`p-3 rounded-xl ${
                          isDarkMode ? "bg-gray-900/50" : "bg-white/50"
                        }`}
                      >
                        <div className={stat.iconColor}>{stat.icon}</div>
                      </div>
                      <div
                        className={
                          stat.position === "left" ? "lg:text-right" : ""
                        }
                      >
                        <div className="text-3xl sm:text-4xl font-bold">
                          {stat.number}
                        </div>
                        <div className="text-sm opacity-80 mt-1">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Education
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/30 via-purple-500/30 to-blue-500/30 transform lg:-translate-x-1/2"></div>

            {[
              {
                year: "2020 - 2024",
                title: "University Of Benin",
                company: "BSc Computer Science",
                period: "June 2025 – Present",
                description:
                  "Graduated with a strong computer science background and developed advanced frontend skills through independent learning and practical projects. Gained expertise in React, JavaScript, HTML/CSS, and building responsive, user-focused web applications.",
                side: "left",
              },
            ].map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative mb-12 last:mb-0 ${
                  exp.side === "left"
                    ? "lg:pr-1/2 lg:pl-0"
                    : "lg:pl-1/2 lg:pr-0 lg:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-6 w-4 h-4 rounded-full border-4 ${
                    isDarkMode
                      ? "bg-gray-900 border-blue-500"
                      : "bg-white border-blue-500"
                  } transform lg:left-1/2 lg:-translate-x-1/2 ${
                    exp.side === "left"
                      ? "right-0 lg:right-auto"
                      : "left-0 lg:left-auto"
                  }`}
                />

                <div
                  className={`ml-6 lg:ml-0 p-6 rounded-2xl backdrop-blur-sm border transition-all hover:scale-[1.02] ${
                    isDarkMode
                      ? "bg-gray-900/50 border-gray-800 hover:border-blue-500/50"
                      : "bg-white/50 border-gray-200 hover:border-blue-500/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`flex items-center gap-2 ${
                        exp.side === "right" ? "lg:justify-end" : ""
                      }`}
                    >
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isDarkMode
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {exp.year}
                      </div>
                      <span className="text-sm opacity-70">{exp.period}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                  <div
                    className={`flex items-center gap-2 mb-3 ${
                      exp.side === "right" ? "lg:justify-end" : ""
                    }`}
                  >
                    <span className="font-medium">{exp.company}</span>
                  </div>
                  <p className="opacity-80">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Professional Journey
            </h2>
            <p className="text-lg opacity-80">
              My path through technology and development
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/30 via-purple-500/30 to-blue-500/30 transform lg:-translate-x-1/2"></div>

            {[
              {
                year: "2024",
                title: "Frontend Developer",
                company: "Gheli Tech Solutions",
                period: "June 2025 – Present",
                description:
                  "Convert design mockups into production-ready interfaces with modern React patterns.",
                side: "left",
              },
              {
                year: "2024",
                title: "Frontend Developer",
                company: "Foovanate Global",
                period: "Nov 2024 – May 2025",
                description:
                  "Led frontend development for major client projects using TypeScript and modern tooling.",
                side: "right",
              },
              {
                year: "2024",
                title: "Frontend Developer",
                company: "EDESAH",
                period: "Sep 2024 – Oct 2024",
                description:
                  "Implemented responsive UI components with focus on accessibility and performance.",
                side: "left",
              },
              {
                year: "2024",
                title: "Web Developer",
                company: "ICT-CPRU UNIBEN",
                period: "Jan 2024 – Apr 2024",
                description:
                  "Developed responsive websites and collaborated on performance optimization.",
                side: "right",
              },
            ].map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative mb-12 last:mb-0 ${
                  exp.side === "left"
                    ? "lg:pr-1/2 lg:pl-0"
                    : "lg:pl-1/2 lg:pr-0 lg:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-6 w-4 h-4 rounded-full border-4 ${
                    isDarkMode
                      ? "bg-gray-900 border-blue-500"
                      : "bg-white border-blue-500"
                  } transform lg:left-1/2 lg:-translate-x-1/2 ${
                    exp.side === "left"
                      ? "right-0 lg:right-auto"
                      : "left-0 lg:left-auto"
                  }`}
                />

                <div
                  className={`ml-6 lg:ml-0 p-6 rounded-2xl backdrop-blur-sm border transition-all hover:scale-[1.02] ${
                    isDarkMode
                      ? "bg-gray-900/50 border-gray-800 hover:border-blue-500/50"
                      : "bg-white/50 border-gray-200 hover:border-blue-500/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`flex items-center gap-2 ${
                        exp.side === "right" ? "lg:justify-end" : ""
                      }`}
                    >
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isDarkMode
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {exp.year}
                      </div>
                      <span className="text-sm opacity-70">{exp.period}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                  <div
                    className={`flex items-center gap-2 mb-3 ${
                      exp.side === "right" ? "lg:justify-end" : ""
                    }`}
                  >
                    <Briefcase size={16} className="opacity-50" />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                  <p className="opacity-80">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS - Connected Flow */}
      <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Technical Stack
            </h2>
            <p className="text-lg opacity-80">Technologies I work with daily</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                name: "HTML/CSS",
                level: 95,
                color: "from-cyan-500 to-blue-500",
              },
              { name: "React", level: 95, color: "from-cyan-500 to-blue-500" },
              {
                name: "TypeScript",
                level: 90,
                color: "from-blue-500 to-blue-600",
              },
              {
                name: "JavaScript",
                level: 95,
                color: "from-yellow-500 to-yellow-600",
              },
              {
                name: "Tailwind CSS",
                level: 90,
                color: "from-teal-500 to-cyan-500",
              },
              {
                name: "Ionic React",
                level: 85,
                color: "from-gray-700 to-gray-900",
              },
              {
                name: "Framer Motion",
                level: 80,
                color: "from-purple-500 to-pink-500",
              },
              {
                name: "Responsive Design",
                level: 75,
                color: "from-green-500 to-green-600",
              },
              {
                name: "GitHub",
                level: 70,
                color: "from-pink-500 to-purple-600",
              },
              {
                name: "Material UI",
                level: 70,
                color: "from-pink-500 to-purple-600",
              },
              {
                name: "Git",
                level: 70,
                color: "from-pink-500 to-purple-600",
              },
            ].map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`p-5 rounded-2xl backdrop-blur-sm border ${
                  isDarkMode
                    ? "bg-gray-900/30 border-gray-800 hover:border-blue-500/50"
                    : "bg-white/30 border-gray-200 hover:border-blue-500/50"
                } transition-all`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">{skill.name}</h3>
                  <span className="text-sm opacity-70">{skill.level}%</span>
                </div>
                <div
                  className={`h-2 rounded-full ${
                    isDarkMode ? "bg-gray-800" : "bg-gray-200"
                  }`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS - Connected Grid */}
      <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Featured Projects
            </h2>
            <p className="text-lg opacity-80">Showcase of my recent work</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Edesah",
                desc: "Edesah is a mobile application designed to help students save money for study abroad application support. It serves as a piggy-savings platform, allowing users to set aside funds specifically for their educational goals",
                tags: ["React", "TypeScript", "Tailwind CSS"],
                link: "https://edesah.com/",
                image: image1,
              },
              {
                title: "Job Booking Dashboard",
                desc: "Admin dashboard with analytics and booking management",
                tags: ["React", "Recharts", "Tailwind"],
                link: "#",
                image: image1,
              },
              {
                title: "E-Commerce Platform",
                desc: "Full-featured online store with payment integration",
                tags: ["Next.js", "Stripe", "Redis"],
                link: "#",
                image: image1,
              },
            ].map((project, idx) => (
              <motion.a
                key={idx}
                href={project.link}
                target="_blank"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`group block rounded-2xl overflow-hidden backdrop-blur-sm border transition-all ${
                  isDarkMode
                    ? "bg-gray-900/30 border-gray-800 hover:border-blue-500/50"
                    : "bg-white/30 border-gray-200 hover:border-blue-500/50"
                }`}
              >
                <div>
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={20}
                      className="opacity-50 group-hover:opacity-100 group-hover:text-blue-500 transition-all"
                    />
                  </div>
                  <p className="opacity-80 mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-xs ${
                          isDarkMode
                            ? "bg-gray-800 text-gray-300"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT - Connected Form */}
      <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Let's Connect
            </h2>
            <p className="text-lg opacity-80">
              Interested in working together? Get in touch.
            </p>
          </div>

          <div
            className={`rounded-3xl p-8 backdrop-blur-sm border ${
              isDarkMode
                ? "bg-gray-900/30 border-gray-800"
                : "bg-white/30 border-gray-200"
            }`}
          >
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact info */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: <Mail />,
                      title: "Email",
                      value: "jattohemmanuel@gmail.com",
                      action: "mailto:",
                    },
                    {
                      icon: <Phone />,
                      title: "Phone",
                      value: "+234 703 0945 892",
                      action: "tel:",
                    },
                    {
                      icon: <MapPin />,
                      title: "Location",
                      value: "Edo State, Nigeria",
                      action: "#",
                    },
                  ].map((item, idx) => (
                    <a
                      key={idx}
                      href={`${item.action}${item.value}`}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-[1.02] ${
                        isDarkMode
                          ? "hover:bg-gray-800/50"
                          : "hover:bg-gray-100/50"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-lg ${
                          isDarkMode ? "bg-blue-500/20" : "bg-blue-500/10"
                        }`}
                      >
                        {React.cloneElement(item.icon, {
                          className: "text-blue-500",
                          size: 20,
                        })}
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm opacity-80">{item.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact form */}
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className={`w-full px-4 py-3 rounded-xl border ${
                      isDarkMode
                        ? "bg-gray-900/50 border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        : "bg-white/50 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                    } focus:outline-none transition-all`}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className={`w-full px-4 py-3 rounded-xl border ${
                      isDarkMode
                        ? "bg-gray-900/50 border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        : "bg-white/50 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                    } focus:outline-none transition-all`}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      isDarkMode
                        ? "bg-gray-900/50 border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        : "bg-white/50 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                    } focus:outline-none transition-all resize-none`}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded-xl font-medium ${
                    isDarkMode
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl hover:shadow-blue-500/20"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30"
                  } text-white transition-all duration-300 hover:scale-[1.02]`}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl ${
                  isDarkMode
                    ? "bg-gradient-to-br from-blue-500 to-purple-600"
                    : "bg-gradient-to-br from-blue-600 to-purple-600"
                } flex items-center justify-center`}
              >
                <span className="text-white font-bold">J</span>
              </div>
              <div>
                <h3 className="font-bold">Jattoh Emmanuel</h3>
                <p className="text-sm opacity-70">Frontend Developer</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {[Mail, Phone, MapPin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className={`p-2 rounded-lg ${
                    isDarkMode
                      ? "bg-gray-800/50 hover:bg-gray-700/50"
                      : "bg-gray-100/50 hover:bg-gray-200/50"
                  } transition-colors`}
                >
                  <Icon size={20} className="opacity-70" />
                </a>
              ))}
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm opacity-70">
                © {new Date().getFullYear()} Jattoh Emmanuel
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
