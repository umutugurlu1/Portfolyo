export default function About() {
    const stats = [
        { number: "2+", label: "Yıl Deneyim" },
        { number: "5+", label: "Tamamlanan Proje" },
        { number: "3+", label: "Uzmanlık Alanı" },
    ];

    const interests = [
        { icon: "fa-solid fa-code", label: "Web Geliştirme" },
        { icon: "fa-solid fa-database", label: "Veritabanı Yönetimi" },
        { icon: "fa-solid fa-network-wired", label: "Ağ Teknolojileri" },
        { icon: "fa-solid fa-shield-halved", label: "Siber Güvenlik" },
        { icon: "fa-solid fa-mobile-screen", label: "Mobil Uygulama" },
        { icon: "fa-solid fa-gear", label: "Sistem Yönetimi" },
    ];

    return (
        <section className="about-section glass-card fade-in" id="hakkimda">
            <div className="section-header">
                <i className="fa-solid fa-user"></i>
                <h3>Hakkımda</h3>
            </div>

            <div className="about-content">
                <div className="about-text">
                    <p>
                        Merhaba! Ben <strong>Umut Uğurlu</strong>, Kütahya Dumlupınar
                        Üniversitesi Bilgisayar Programcılığı bölümünde öğrenciyim. Bilişim
                        Teknolojileri alanında lise eğitimimi tamamladıktan sonra, yazılım
                        dünyasında kendimi geliştirmeye devam ediyorum.
                    </p>
                    <p>
                        Pakmaya Pak Group&apos;ta I.T Departman stajyeri olarak çalıştım ve
                        bu süreçte bilgi teknolojileri alanında önemli deneyimler kazandım.
                        Teknik destek, ağ yapılandırma ve sistem bakımı konularında pratik
                        bilgi edindim.
                    </p>
                    <p>
                        Teknolojiye olan tutkum ve sürekli öğrenme isteğim ile kariyerimde
                        yenilikçi projeler üretmeyi ve sektöre katkı sağlamayı
                        hedefliyorum. Takım çalışmasına yatkınım ve problem çözme
                        konusunda yaratıcı yaklaşımlar geliştirmeyi seviyorum.
                    </p>
                </div>

                <div className="about-stats">
                    {stats.map((stat, index) => (
                        <div className="stat-card" key={index}>
                            <div className="stat-number">{stat.number}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="about-interests">
                <h4>İlgi Alanlarım</h4>
                <div className="interest-grid">
                    {interests.map((interest, index) => (
                        <div className="interest-item" key={index}>
                            <i className={interest.icon}></i>
                            <span>{interest.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
