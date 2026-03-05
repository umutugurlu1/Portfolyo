"use client";

import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className="contact glass-card mt-4 fade-in fade-in-delay-5" id="contact-section">
            <div className="section-header">
                <i className="fa-solid fa-envelope-open-text"></i>
                <h3>İletişim Formu</h3>
            </div>
            <div className="contact-content">
                <p className="contact-text">
                    Benimle doğrudan iletişime geçmek için aşağıdaki formu
                    doldurabilirsiniz.
                </p>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="contact-name">Adınız Soyadınız</label>
                        <input
                            type="text"
                            id="contact-name"
                            name="name"
                            placeholder="Örn: Ahmet Yılmaz"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-email">E-posta Adresiniz</label>
                        <input
                            type="email"
                            id="contact-email"
                            name="email"
                            placeholder="Örn: merhaba@ornek.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">Mesajınız</label>
                        <textarea
                            id="contact-message"
                            name="message"
                            rows="5"
                            placeholder="Mesajınızı buraya yazın..."
                            required
                            value={formData.message}
                            onChange={handleChange}
                        ></textarea>
                    </div>
                    <button type="submit" className="btn submit-btn" id="submit-btn">
                        <i className="fa-solid fa-paper-plane"></i>{" "}
                        {submitted ? "Gönderildi! ✓" : "Gönder"}
                    </button>
                </form>
            </div>
        </section>
    );
}
