export default function Experience() {
    const experienceData = [
        {
            date: "2023 - 2024",
            title: "I.T Departman Stajyeri",
            company: "Pakmaya Pak Group",
            badge: "Staj",
        },
        {
            date: "2021 - 2022",
            title: "Teknik Servis Çırağı",
            company: "New Holland Teknik Servis",
            badge: null,
        },
    ];

    return (
        <section className="experience glass-card fade-in fade-in-delay-2" id="experience-section">
            <div className="section-header">
                <i className="fa-solid fa-briefcase"></i>
                <h3>Deneyim</h3>
            </div>
            <div className="timeline">
                {experienceData.map((item, index) => (
                    <div className="timeline-item" key={index}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-date">{item.date}</div>
                        <div className="timeline-content">
                            <h4>{item.title}</h4>
                            <p>{item.company}</p>
                            {item.badge && <span className="skill-badge">{item.badge}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
