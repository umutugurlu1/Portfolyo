"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            type: "bot",
            text: "Merhaba! 👋 Ben Umut'un asistanıyım. Sana nasıl yardımcı olabilirim?",
        },
    ]);
    const [inputValue, setInputValue] = useState("");
    const chatBodyRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const sendMessage = (e) => {
        e.preventDefault();
        const message = inputValue.trim();
        if (!message) return;

        setMessages((prev) => [...prev, { type: "user", text: message }]);
        setInputValue("");

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                {
                    type: "bot",
                    text: "Mesajını aldım! Ancak şu an deneme sürümündeyim. Umut ile iletişime geçmek istersen iletişim formunu veya bağlantıları kullanabilirsin. 😊",
                },
            ]);
        }, 1000);
    };

    return (
        <div className="chat-widget">
            <button
                className="chat-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Sohbeti Aç"
                id="chat-toggle"
            >
                <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-message"}`}></i>
            </button>

            <div className={`chat-window ${isOpen ? "active" : ""}`}>
                <div className="chat-header">
                    <span>
                        <i className="fa-solid fa-robot"></i> Asistan
                    </span>
                    <button
                        className="close-chat"
                        onClick={() => setIsOpen(false)}
                        aria-label="Sohbeti Kapat"
                        id="close-chat"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div className="chat-body" ref={chatBodyRef} id="chat-body">
                    {messages.map((msg, index) => (
                        <div
                            className={`chat-msg ${msg.type === "bot" ? "bot-msg" : "user-msg"
                                }`}
                            key={index}
                        >
                            {msg.text}
                        </div>
                    ))}
                </div>

                <form className="chat-input-form" onSubmit={sendMessage}>
                    <input
                        type="text"
                        placeholder="Mesajınızı yazın..."
                        autoComplete="off"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        ref={inputRef}
                        id="chat-input"
                    />
                    <button type="submit" id="chat-send-btn">
                        <i className="fa-solid fa-paper-plane"></i>
                    </button>
                </form>
            </div>
        </div>
    );
}
