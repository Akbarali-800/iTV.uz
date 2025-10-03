// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Auth({ setUser }) {
//   const [mode, setMode] = useState("signin");
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (mode === "signup") {
//       localStorage.setItem("user", JSON.stringify(form));
//       setUser(form);
//       navigate("/");
//     } else {
//       const saved = JSON.parse(localStorage.getItem("user"));
//       if (
//         saved &&
//         saved.email === form.email &&
//         saved.password === form.password
//       ) {
//         setUser(saved);
//         navigate("/");
//       } else {
//         alert("Xato email yoki parol!");
//       }
//     }
//   };

//   return (
//     <div className="auth">
//       <h2>{mode === "signin" ? "Kirish" : "Ro‘yxatdan o‘tish"}</h2>
//       <form onSubmit={handleSubmit}>
//         {mode === "signup" && (
//           <input
//             type="text"
//             placeholder="Ism"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             required
//           />
//         )}
//         <input
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Parol"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           required
//         />
//         <button type="submit">
//           {mode === "signin" ? "Kirish" : "Ro‘yxatdan o‘tish"}
//         </button>
//       </form>
//       <p>
//         {mode === "signin" ? "Akkauntingiz yo‘qmi?" : "Allaqachon ro‘yxatdan o‘tganmisiz?"}{" "}
//         <span onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
//           {mode === "signin" ? "Ro‘yxatdan o‘tish" : "Kirish"}
//         </span>
//       </p>
//     </div>
//   );
// }







import React, { useState } from "react";
import "./Auth.css";

export default function Auth({ isOpen, onClose, onLogin }) {
  const [activeTab, setActiveTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (activeTab === "register" && !form.name) {
      alert("Iltimos ism kiriting!");
      return;
    }

    const newUser = {
      name: form.name || "Guest",
      email: form.email,
    };

    onLogin(newUser);
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className={`auth-drawer ${isOpen ? "active" : ""}`}>
      <button className="close-btn" onClick={onClose}>
        ✖
      </button>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "login" ? "active" : ""}
          onClick={() => setActiveTab("login")}
        >
          Sign In
        </button>
        <button
          className={activeTab === "register" ? "active" : ""}
          onClick={() => setActiveTab("register")}
        >
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {activeTab === "register" && (
          <input
            type="text"
            name="name"
            placeholder="Ism"
            value={form.name}
            onChange={handleChange}
            required
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Parol"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {activeTab === "login" ? "Kirish" : "Ro‘yxatdan o‘tish"}
        </button>
      </form>
    </div>
  );
}
