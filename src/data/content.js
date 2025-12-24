// src/data/content.js

export const navLinks = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "expertise", label: "Stack" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Code" },
    { id: "contact", label: "Contact" },
  ];
  
  export const heroContent = {
    headline: "Building Scalable Digital Solutions with React & Django",
    name: "Samuel Muigai",
    title: "Samuel Muigai | Full-Stack Software Engineer",
    email: "kabochakiongo@gmail.com"
  };
  
  export const aboutContent = `I am a Full-Stack Software Engineer dedicated to building robust, user-centric web applications. With specialized expertise in the React ecosystem and Django framework, I bridge the gap between complex backend logic and intuitive frontend design. My approach combines clean architecture, test-driven development (TDD), and agile methodologies to deliver software that is not only functional but scalable and secure.`;
  
  export const services = [
    {
      title: "Full-Stack Development",
      icon: "💻",
      desc: "End-to-end web application development using React for dynamic frontends and Django for secure, scalable backends.",
    },
    {
      title: "API Architecture",
      icon: "🔗",
      desc: "Designing and implementing RESTful APIs that ensure seamless communication between your services and third-party integrations.",
    },
    {
      title: "Database Design",
      icon: "🗄️",
      desc: "Architecting efficient database schemas with PostgreSQL and SQLite, focusing on data integrity, speed, and security.",
    },
    {
      title: "Performance Optimization",
      icon: "⚡",
      desc: "Auditing and refining codebases to improve load times, responsiveness, and overall user experience across all devices.",
    },
  ];
  
  export const skills = {
    "Frontend Engineering": "React.js, Redux, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Material UI",
    "Backend Architecture": "Django, Django REST Framework, Python, Authentication (JWT/OAuth)",
    "Database & DevOps": "PostgreSQL, SQLite, Docker, CI/CD Concepts, Git, GitHub",
    "Tools & Workflow": "VS Code, Postman, Agile/Scrum, Unit Testing (PyTest/Jest), Linux",
  };
  
  export const experience = [
    {
      role: "Software Developer",
      company: "Lawyers for Animal Protection in Africa",
      date: "05/2025 - Present",
      description: "Spearheading the development of dynamic user interfaces using React and Tailwind CSS. optimizing application performance and ensuring cross-browser compatibility. Collaborating directly with stakeholders to translate complex requirements into deployable technical solutions.",
    },
    {
      role: "Freelance Software Engineer",
      company: "Self-Employed",
      date: "10/2024 - Present",
      description: "Delivering custom web solutions for diverse clients with a 95% satisfaction rate. Managing the full SDLC from requirement gathering to deployment and post-launch support, ensuring all deliverables meet strict quality and timeline standards.",
    },
  ];
  
  // FEATURED GITHUB REPOS
  export const projects = [
    {
      title: "emergency-response-system",
      desc: "A robust platform built with Django to manage real-time emergency alerts and improve community safety through secure data handling.",
      language: "Python",
      color: "blue", // Options: blue, yellow, purple, orange
      stars: 12,
      forks: 4,
      link: "https://github.com/Muigai-Kiongo/emergency-response-system" // Hypothetical link
    },
    {
      title: "portfolio",
      desc: "My personal portfolio website built with React, Vite, and Tailwind CSS v4. Features a matte dark theme and custom animations.",
      language: "React",
      color: "cyan",
      stars: 8,
      forks: 2,
      link: "https://github.com/Muigai-Kiongo/portfolio"
    },
    {
      title: "django-rest-api-template",
      desc: "A scalable boilerplate for building RESTful APIs with Django REST Framework, including JWT authentication and Docker support.",
      language: "Python",
      color: "yellow",
      stars: 24,
      forks: 10,
      link: "https://github.com/Muigai-Kiongo"
    },
    {
      title: "animal-protection-frontend",
      desc: "Dynamic user interface for the Lawyers for Animal Protection initiative, focusing on accessibility and responsive design.",
      language: "JavaScript",
      color: "yellow",
      stars: 5,
      forks: 1,
      link: "https://github.com/Muigai-Kiongo"
    }
  ];
  
  export const contactInfo = {
    email: "kabochakiongo@gmail.com",
    linkedin: "https://www.linkedin.com/in/muigai-kiongo",
    github: "https://github.com/Muigai-Kiongo",
    phone: "0748266247",
  };