export default function Skills() {
    const expertiseAreas = [
        { icon: "fa-solid fa-microchip", label: "PC Programming" },
        { icon: "fa-solid fa-laptop-code", label: "Software Development" },
        { icon: "fa-solid fa-headset", label: "I.T Support" },
    ];

    return (
        <section className="skills glass-card fade-in fade-in-delay-3" id="skills-section">
            <div className="section-header">
                <i className="fa-solid fa-language"></i>
                <h3>Dil ve Yetenekler</h3>
            </div>

            <div className="skills-content">
                <div className="skill-group">
                    <h4>Yabancı Dil Seviyesi</h4>
                    <div className="skill-item">
                        <span className="skill-name">İngilizce</span>
                        <div className="progress-bar-container">
                            <div className="progress-bar" style={{ width: "75%" }}></div>
                        </div>
                    </div>
                </div>

                <div className="skill-group mt-4">
                    <h4>Uzmanlık Alanları</h4>
                    <div className="tags">
                        {expertiseAreas.map((area, index) => (
                            <span className="tag" key={index}>
                                <i className={area.icon}></i> {area.label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
