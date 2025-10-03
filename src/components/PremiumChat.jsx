import React, { useState } from "react";
import ChatBox from "./ChatBox"; // ChatBox alohida faylda bo'lishi kerak
import "./PremiumChat.css"; // CSS alohida faylda

export default function PremiumChat() {
  const [isPremium, setIsPremium] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    age: "",
    phone: "",
    card: "",
  });

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePurchase = () => {
    const { name, surname, age, phone, card } = formData;
    if (!name || !surname || !age || !phone || !card) {
      alert("Iltimos barcha maydonlarni to'ldiring!");
      return;
    }
    alert("To'lov muvaffaqiyatli amalga oshdi! Chat ochildi.");
    setIsPremium(true);
    setShowForm(false);
  };

  if (isPremium) {
    return <ChatBox />; // premium foydalanuvchi uchun chat
  }

  return (
    <>
      {!showForm ? (
        <button className="premium-btn" onClick={() => setShowForm(true)}>
          Premium Chat AI sotib olish
        </button>
      ) : (
        <div className="premium-modal">
          <h3>Premium Chat Sotib Olish</h3>
          <input name="name" placeholder="Ism" onChange={handleInput} />
          <input name="surname" placeholder="Familiya" onChange={handleInput} />
          <input name="age" placeholder="Yosh" type="number" onChange={handleInput} />
          <input name="phone" placeholder="Telefon" onChange={handleInput} />
          <input name="card" placeholder="Karta raqami" onChange={handleInput} />
          <button onClick={handlePurchase}>Sotib olish</button>
        </div>
      )}
    </>
  );
}
