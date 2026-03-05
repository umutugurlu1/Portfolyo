export default function Education() {
    const educationData = [
        {
            date: "2025 - Devam Ediyor",
            title: "Bilgisayar Programcılığı",
            description: "Kütahya Dumlupınar Üniversitesi\nMeslek Yüksek Okulu",
        },
        {
            date: "2020 - 2024",
            title: "Bilişim Teknolojileri Lise Eğitimi",
            description: "Sabancı Mesleki ve Teknik Anadolu Lisesi",
        },
    ];

    return (
        <section className="education glass-card fade-in fade-in-delay-1" id="education-section">
            <div className="section-header">
                <i className="fa-solid fa-graduation-cap"></i>
                <h3>Eğitim</h3>
            </div>
            <div className="timeline">
                {educationData.map((item, index) => (
                    <div className="timeline-item" key={index}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-date">{item.date}</div>
                        <div className="timeline-content">
                            <h4>{item.title}</h4>
                            <p>
                                {item.description.split("\n").map((line, i) => (
                                    <span key={i}>
                                        {line}
                                        {i < item.description.split("\n").length - 1 && <br />}
                                    </span>
                                ))}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
