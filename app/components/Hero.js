export default function Hero() {
    return (
        <header className="hero glass-card fade-in">
            <div className="hero-content">
                <div className="subtitle">Merhaba, Ben</div>
                <h1 className="title">Umut Uğurlu</h1>
                <h2 className="role">
                    <i className="fa-solid fa-code"></i> PC Programmer
                </h2>
                <p className="bio">
                    Teknolojiye tutkulu, yenilikçi çözümler üretmeyi seven bir
                    yazılımcıyım. Kariyerimde sürekli gelişmeyi ve yeni şeyler öğrenmeyi
                    hedefliyorum.
                </p>
                <div className="social-links">
                    <a href="mailto:umutugurlu96@gmail.com" className="btn" id="contact-btn">
                        <i className="fa-solid fa-envelope"></i> İletişime Geç
                    </a>
                    <a
                        href="/CV.pdf"
                        download="Umut_Ugurlu_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                        id="cv-download-btn"
                    >
                        <i className="fa-solid fa-download"></i> CV İndir
                    </a>
                </div>
            </div>
            <div className="hero-image">
                <div className="avatar-placeholder">
                    <h2>UU</h2>
                </div>
            </div>
        </header>
    );
}
