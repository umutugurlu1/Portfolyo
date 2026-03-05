export default function References() {
    const referencesData = [
        {
            initials: "HH",
            name: "Harun Hendekçioğlu",
            role: "Profesyonel Referans",
        },
        {
            initials: "DY",
            name: "Davut Yılmaz",
            role: "Profesyonel Referans",
        },
    ];

    return (
        <section className="references glass-card fade-in fade-in-delay-4" id="references-section">
            <div className="section-header">
                <i className="fa-solid fa-users"></i>
                <h3>Referanslar</h3>
            </div>
            <div className="reference-list">
                {referencesData.map((ref, index) => (
                    <div className="reference-item" key={index}>
                        <div className="ref-avatar">{ref.initials}</div>
                        <div className="ref-info">
                            <h4>{ref.name}</h4>
                            <p>{ref.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
