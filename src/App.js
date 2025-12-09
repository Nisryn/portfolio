import React, { useState, useEffect } from "react";
import "./index.css";

import myPhoto from './images/nisrine.png';
import portoflio from './images/portoflio.jpeg';
import fleet from './images/fleet.jpg';
import java from './images/java.png';
import facture from './images/facture.jpg';
import figma from './images/figma.png';
import voygr from './images/voygr.png';
import library from './images/bibliojpg.jpg';

import ProjectCard from "./components/ProjectCard";
import { FiMoon, FiSun } from "react-icons/fi";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en"); // 'en' = English, 'fr' = French

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [darkMode]);

  const texts = {
    en: {
      navbar: ["Home", "About", "Skills", "Projects", "Contact"],
      heroTitle: "ETTALEBY Nisrine",
      heroSubtitle: "Full Stack Web Developer",
      heroDesc: "Transforming ideas into functional, responsive, and maintainable web applications",
      aboutTitle: "About Me",
      aboutText1: "I am ETTALEBY Nisrine, a Full Stack Web Developer passionate about building responsive, efficient, and scalable web applications.",
      aboutText2: "I work with modern technologies such as React, Angular, Node.js, NestJS, and MySQL, always focusing on clean, maintainable code and user-friendly interfaces.",
      aboutText3: "My mission is to transform ideas into intuitive digital experiences.",
      keyHighlightsTitle: "Key Highlights",
      keyHighlights: [
        "Full Stack Web Development",
        "Responsive and Scalable Applications",
        "Clean and Maintainable Code",
        "Performance Optimization",
        "Expert in Modern Frameworks & Tools"
      ],
      skillsTitle: "Skills",
      projectsTitle: "Projects",
      contactTitle: "Contact",
      getInTouch: "Get in Touch",
      contactDesc: "Feel free to reach out for collaborations, opportunities, or any questions.",
      sendMessage: "Send a Message",
      phoneLabel: "Phone",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      downloadCV: "Download CV",
      nameLabel: "Your Name",
      emailInputLabel: "Your Email",
      messageLabel: "Message"
    },
    fr: {
      navbar: ["Accueil", "À propos", "Compétences", "Projets", "Contact"],
      heroTitle: "ETTALEBY Nisrine",
      heroSubtitle: "Développeuse Web Full Stack",
      heroDesc: "Transformer les idées en applications web fonctionnelles, réactives et maintenables",
      aboutTitle: "À propos de moi",
      aboutText1: "Je suis ETTALEBY Nisrine, Développeuse Web Full Stack passionnée par la création d'applications web réactives, efficaces et évolutives.",
      aboutText2: "Je travaille avec des technologies modernes telles que React, Angular, Node.js, NestJS et MySQL, en mettant toujours l'accent sur un code propre et une interface conviviale.",
      aboutText3: "Ma mission est de transformer les idées en expériences digitales intuitives.",
      keyHighlightsTitle: "Points forts",
      keyHighlights: [
        "Développement Web Full Stack",
        "Applications réactives et évolutives",
        "Code propre et maintenable",
        "Optimisation des performances",
        "Expertise en frameworks et outils modernes"
      ],
      skillsTitle: "Compétences",
      projectsTitle: "Projets",
      contactTitle: "Contact",
      getInTouch: "Entrer en contact",
      contactDesc: "N'hésitez pas à me contacter pour des collaborations, opportunités ou questions.",
      sendMessage: "Envoyer un message",
      phoneLabel: "Téléphone",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      downloadCV: "Télécharger le CV",
      nameLabel: "Votre nom",
      emailInputLabel: "Votre email",
      messageLabel: "Message"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-beige to-purple-100 dark:from-[#000729] dark:to-[#1a1f4b] transition-colors duration-500">

      {/* Navbar */}
      <nav className="fixed w-full z-50 backdrop-blur bg-white/30 dark:bg-gray-900/30 shadow-md duration-500 font-poppins">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black-700 dark:text-white transition-colors duration-300">
            Portfolio
          </h1>

          <div className="flex items-center space-x-4">
            <ul className="flex space-x-6 font-semibold">
              {texts[language].navbar.map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-800 dark:text-white hover:text-gray-600 dark:hover:text-white-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-gray-600 dark:border-white text-black dark:text-white hover:bg-gray-600 dark:hover:bg-white dark:hover:text-black transition-colors duration-300"
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              className="p-2 rounded-full border border-gray-600 dark:border-white text-black dark:text-white hover:bg-gray-600 dark:hover:bg-white dark:hover:text-black transition-colors duration-300"
            >
              {language === "en" ? "FR" : "EN"}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto py-24 px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-extrabold drop-shadow-lg text-gray-900 dark:text-white">
            {texts[language].heroTitle}
          </h1>
          <h3 className="text-4xl font-bold drop-shadow-lg text-gray-900 dark:text-white mt-2">
            {texts[language].heroSubtitle}
          </h3>
          <p className="text-2xl mt-4 drop-shadow-md text-gray-800 dark:text-gray-200">
            {texts[language].heroDesc}
          </p>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <img 
            src={myPhoto}
            alt="Nisrine Ettaleby"
            className="rounded-full shadow-lg w-85 md:w-90 lg:w-100 transform transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto py-24 px-6">
        <div className="flex flex-col md:flex-row items-center bg-white dark:text-black from-midnight to-gray-900 rounded-3xl shadow-xl p-8 md:p-12 gap-8">
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-black mb-6">
              {texts[language].aboutTitle}
            </h2>
            <p className="text-lg text-gray-700 dark:text-black-300 leading-relaxed mb-4">
              {texts[language].aboutText1}
            </p>
            <p className="text-lg text-gray-700 dark:text-black-300 leading-relaxed mb-4">
              {texts[language].aboutText2}
            </p>
            <p className="text-lg text-gray-700 dark:text-black-300 leading-relaxed">
              {texts[language].aboutText3}
            </p>
          </div>

          <div className="flex-1 bg-beige dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-gray-900 dark:text-white">
            <h3 className="text-2xl font-bold mb-4">{texts[language].keyHighlightsTitle}</h3>
            <ul className="list-disc list-inside space-y-2">
              {texts[language].keyHighlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 bg-beige dark:bg-gray-900">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          {texts[language].skillsTitle}
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            "HTML","CSS","JavaScript","TypeScript","Angular","React","Laravel",
            "Java","Node.js","NestJS","MySQL","MongoDB","Git","REST APIs",
            "PHP","Python","Responsive Design","UI/UX Principles"
          ].map(skill => (
            <div
              key={skill}
              className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-6 py-3 rounded-full shadow-md hover:scale-105 hover:shadow-xl transition-transform duration-300 font-semibold"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-beige dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {texts[language].projectsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard title={language==="en"?"Personal Portfolio":"Portfolio Personnel"} img={portoflio} description={language==="en"?"A modern portfolio featuring dark mode, a minimalistic design, and smooth navigation.":"Portfolio moderne avec mode sombre, design minimaliste et navigation fluide."} features={["Light/Dark mode","Responsive interface","Modern design"]} tech={["React.js","TailwindCSS","JavaScript"]} />
            <ProjectCard title="Fleet Management Web Application" img={fleet} description={language==="en"?"A complete web application for managing a vehicle fleet.":"Application web complète pour gérer une flotte automobile."} features={["Car CRUD","Automatic alerts","Maintenance tracking","User notes"]} tech={["NestJS","TypeScript","Angular","MySQL"]} />
            <ProjectCard title="Student Management Desktop App" img={java} description={language==="en"?"A desktop application built with Java Swing to manage students.":"Application desktop en Java Swing pour gérer les étudiants."} features={["Student CRUD","Interactive forms","Intuitive interface"]} tech={["Java","Swing","OOP"]} />
            <ProjectCard title="Stock & Billing Web App" img={facture} description={language==="en"?"A web application for stock management, billing, role management, and admin dashboard.":"Application de gestion de stock, facturation, rôles et dashboard admin."} features={["Stock management","Admin dashboard","Role management"]} tech={["Laravel","MySQL"]} />
            <ProjectCard title="UI/UX Design with Figma" img={figma} description={language==="en"?"UI/UX design of hotel management interfaces in Figma.":"Conception UI/UX d'interfaces de gestion d’hôtels."} features={["Figma prototypes","UI/UX design","Intuitive navigation"]} tech={["Figma"]} />
            <ProjectCard title="Traveler Management Web App" img={voygr} description={language==="en"?"A web application for managing travels, hotels, and tourist guides.":"Application web de gestion des voyages, hôtels et guides touristiques."} features={["Travel management","Hotels & flights","Responsive interface"]} tech={["Laravel","HTML","CSS"]} />
            <ProjectCard title="Digital Library Management" img={library} description={language==="en"?"A web application for managing a digital library.":"Application web pour gérer une bibliothèque numérique."} features={["Book management","Bootstrap interface","Fast search"]} tech={["Laravel","Bootstrap","HTML","CSS"]} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-beige dark:bg-gray-900">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          {texts[language].contactTitle}
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-6">

          {/* Contact Info */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              {texts[language].getInTouch}
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {texts[language].contactDesc}
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">📞 {texts[language].phoneLabel}</h4>
                <p className="text-gray-700 dark:text-gray-300">+212 6 45 36 13 39</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">📧 {texts[language].emailLabel}</h4>
                <p className="text-gray-700 dark:text-gray-300">nisserineettaleby@gmail.com</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">🔗 {texts[language].linkedinLabel}</h4>
                <a href="https://www.linkedin.com/in/nisserine-ettaleby-4558142a0/" target="_blank" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Visit my LinkedIn Profile
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">📄 {texts[language].downloadCV}</h4>
                <a href="/NISRINE ETTALEBY.pdf" download className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition">
                  {texts[language].downloadCV}
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            action="https://formspree.io/f/mvgeworv"
            method="POST"
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-6 max-w-md mx-auto w-full"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {texts[language].sendMessage}
            </h3>

            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-1">
                {texts[language].nameLabel}
              </label>
              <input type="text" name="name" required className="w-full p-3 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white border"/>
            </div>

            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-1">
                {texts[language].emailInputLabel}
              </label>
              <input type="email" name="email" required className="w-full p-3 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white border"/>
            </div>

            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-1">
                {texts[language].messageLabel}
              </label>
              <textarea name="message" rows="4" required className="w-full p-3 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white border"/>
            </div>

            <button type="submit" className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-3 rounded-xl hover:opacity-90 transition">
              {texts[language].sendMessage}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-beige dark:bg-gray-900 text-gray-900 dark:text-white text-center py-6">
        © 2025 — Nisrine Ettaleby | Full Stack Developer
      </footer>

    </div>
  );
}

export default App;
