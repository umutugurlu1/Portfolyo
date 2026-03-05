"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [darkMode, setDarkMode] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("anasayfa");

    const navLinks = [
        { id: "anasayfa", label: "Ana Sayfa" },
        { id: "hakkimda", label: "Hakkımda" },
        { id: "deneyim", label: "Deneyim" },
        { id: "yetenekler", label: "Yetenekler" },
        { id: "iletisim", label: "İletişim" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Active section detection
            const sections = navLinks.map((link) => document.getElementById(link.id));
            const scrollPos = window.scrollY + 120;

            for (let i = sections.length - 1; i >= 0; i--) {
                if (sections[i] && sections[i].offsetTop <= scrollPos) {
                    setActiveSection(navLinks[i].id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute(
            "data-theme",
            darkMode ? "dark" : "light"
        );
    }, [darkMode]);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const top = element.offsetTop - offset;
            window.scrollTo({ top, behavior: "smooth" });
        }
        setMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} id="main-navbar">
            <div className="navbar-container">
                {/* LOGO */}
                <div className="navbar-left">
                    <button
                        className="logo"
                        onClick={() => scrollToSection("anasayfa")}
                        id="logo-btn"
                    >
                        <div className="logo-icon">
                            <span className="logo-letter">U</span>
                            <div className="logo-dot"></div>
                        </div>
                        <span className="logo-text">
                            Umut
                        </span>
                    </button>

                    {/* DARK/LIGHT MODE TOGGLE */}
                    <button
                        className="theme-toggle"
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label={darkMode ? "Gündüz moduna geç" : "Gece moduna geç"}
                        id="theme-toggle-btn"
                    >
                        <div className={`toggle-track ${darkMode ? "dark" : "light"}`}>
                            <div className="toggle-thumb">
                                <i
                                    className={`fa-solid ${darkMode ? "fa-moon" : "fa-sun"}`}
                                ></i>
                            </div>
                        </div>
                    </button>
                </div>

                {/* NAV LINKS */}
                <div className={`navbar-links ${mobileMenuOpen ? "open" : ""}`}>
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            className={`nav-link ${activeSection === link.id ? "active" : ""}`}
                            onClick={() => scrollToSection(link.id)}
                            id={`nav-${link.id}`}
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* MOBILE MENU TOGGLE */}
                <button
                    className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Menüyü aç"
                    id="hamburger-btn"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
