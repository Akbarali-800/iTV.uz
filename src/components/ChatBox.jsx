import React, { useState, useEffect, useRef } from "react";
import movies from "../data/movies";
import "./ChatBox.css";

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // 🔽 Scroll har safar xabar qo‘shilganda
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { from: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    const lower = input.toLowerCase();
    let reply = "Uzr, tushunmadim. Menga faqat qanday kino hohlayotganingizni ayting 🙂";

    if (lower.includes("top")) {
      const topMovies = movies.slice(0, 5).map((m) => m.title).join(", ");
      reply = `Top kinolar: ${topMovies}`;
    } else if (lower.includes("action")) {
      const actionMovies = movies
        .filter(
          (m) =>
            m.category.toLowerCase().includes("action") ||
            (m.kategoriya && m.kategoriya.toLowerCase().includes("боевик"))
        )
        .map((m) => m.title)
        .join(", ");
      reply = actionMovies || "Action kinolar topilmadi.";
    } else if (lower.includes("romantik")) {
      const romanticMovies = movies
        .filter(
          (m) =>
            m.category.toLowerCase().includes("romance") ||
            m.category.toLowerCase().includes("drama") ||
            (m.kategoriya &&
              (m.kategoriya.toLowerCase().includes("романтика") ||
                m.kategoriya.toLowerCase().includes("drama")))
        )
        .map((m) => m.title)
        .join(", ");
      reply = romanticMovies || "Romantik kinolar topilmadi.";
    } else if (lower.includes("sarguzasht")) {
      const adventureMovies = movies
        .filter(
          (m) =>
            m.category.toLowerCase().includes("adventure") ||
            (m.kategoriya && m.kategoriya.toLowerCase().includes("приключения"))
        )
        .map((m) => m.title)
        .join(", ");
      reply = adventureMovies || "Sarguzasht kinolar topilmadi.";
    } else if (lower.includes("komediya")) {
      const comedyMovies = movies
        .filter(
          (m) =>
            m.category.toLowerCase().includes("comedy") ||
            (m.kategoriya && m.kategoriya.toLowerCase().includes("комедия"))
        )
        .map((m) => m.title)
        .join(", ");
      reply = comedyMovies || "Komediya kinolar topilmadi.";
    } else if (
      lower.includes("horror") ||
      lower.includes("qo‘rqinchli") ||
      lower.includes("qorqinchli")
    ) {
      const horrorMovies = movies
        .filter(
          (m) =>
            m.category.toLowerCase().includes("horror") ||
            (m.kategoriya && m.kategoriya.toLowerCase().includes("ужасы"))
        )
        .map((m) => m.title)
        .join(", ");
      reply = horrorMovies || "Qo‘rqinchli kinolar topilmadi.";
    }

    // ⏳ AI javobni typing bilan chiqaradi
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "ai", text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        💬 AI Chat
      </button>

      <div className={`chat-panel ${isOpen ? "open" : ""}`}>
        <div className="chat-header">
          <h3>🎬 AI Kino Assistent</h3>
          <button onClick={() => setIsOpen(false)} className="x_btn">
            ✖
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.from}`}>
              <span className="avatar">
                {msg.from === "user" ? "👤" : "🤖"}
              </span>
              <span className="text">{msg.text}</span>
            </div>
          ))}

          {/* ⌛ Typing animatsiya */}
          {isTyping && (
            <div className="msg ai typing">
              <span className="avatar">🤖</span>
              <span className="dots">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Savolingizni yozing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </>
  );
}
