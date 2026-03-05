export default function Footer() {
    const socialLinks = [
        {
            href: "https://github.com/umutugurlu1",
            icon: "fa-brands fa-github",
            label: "GitHub",
        },
        {
            href: "https://www.linkedin.com/in/umut-u%C4%9Furlu-7b060636b/",
            icon: "fa-brands fa-linkedin-in",
            label: "LinkedIn",
        },
        {
            href: "https://x.com/umutugurlu96",
            icon: "fa-brands fa-twitter",
            label: "X (Twitter)",
        },
        {
            href: "https://www.instagram.com/umutidk/",
            icon: "fa-brands fa-instagram",
            label: "Instagram",
        },
    ];

    return (
        <footer className="site-footer">
            <div className="footer-socials">
                {socialLinks.map((link, index) => (
                    <a
                        href={link.href}
                        className="social-icon"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        key={index}
                        id={`social-${link.label.toLowerCase().replace(/[^a-z]/g, "")}`}
                    >
                        <i className={link.icon}></i>
                    </a>
                ))}
            </div>
            <p>&copy; 2025 Umut Uğurlu. Tüm hakları saklıdır. İletişim: umutugurlu96@gmail.com</p>
        </footer>
    );
}
