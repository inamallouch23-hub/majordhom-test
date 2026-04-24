"use client";

import { useState } from "react";

export default function Home() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!nom || !email || !message) {
      alert("Veuillez remplir les champs obligatoires");
      return;
    }

    const data = { nom, prenom, email, telephone, message };

    await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    alert("Message envoyé !");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/photo_test_imbl.jpg')" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative w-full max-w-xl p-6">
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl text-white">

          <h1 className="text-3xl font-bold mb-6 text-center">
            🏡 Contactez-nous
          </h1>

          <input
            placeholder="Nom"
            className="w-full mb-3 p-3 rounded-xl bg-white/80 text-black"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />

          <input
            placeholder="Prénom"
            className="w-full mb-3 p-3 rounded-xl bg-white/80 text-black"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />

          <input
            placeholder="Email"
            className="w-full mb-3 p-3 rounded-xl bg-white/80 text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Téléphone"
            className="w-full mb-3 p-3 rounded-xl bg-white/80 text-black"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />

          <textarea
            placeholder="Votre message"
            className="w-full mb-4 p-3 rounded-xl bg-white/80 text-black h-32"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-xl bg-gray-600 hover:bg-gray-700 text-white font-semibold transition"
          >
            ✉️ Envoyer le message
          </button>

        </div>
      </div>
    </div>
  );
}