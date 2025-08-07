"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous pouvez ajouter l'envoi des données à une API ou un service email
    setSubmitted(true);
  };

  return (
    <>
      <section className="container">
        <h2>Contactez-moi</h2>

        <div className="info">
          <p><strong>Téléphone :</strong> (+216) 24091060</p>
          <p>
            <strong>Email :</strong>{" "}
            <a href="mailto:nesrine.jawadi@esprit.tn">
              nesrine.jawadi@esprit.tn
            </a>
          </p>
          <p><strong>Localisation :</strong> Gabès, Tunisie</p>
        </div>

        <h3>Envoyez-moi un message</h3>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="contactForm" noValidate>
            <label htmlFor="name">Nom complet</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Votre nom"
            />

            <label htmlFor="email">Adresse email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Votre email"
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Votre message"
              rows={5}
            />

            <button type="submit">Envoyer</button>
          </form>
        ) : (
          <p className="thankYou">Merci pour votre message, je vous répondrai bientôt !</p>
        )}
      </section>

      <style jsx>{`
        .container {
          max-width: 720px;
          margin: 3rem auto;
          padding: 0 1rem;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          text-align: center;
        }
        h2 {
          color: #911616;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 700;
          margin-bottom: 2rem;
        }
        h3 {
          margin-top: 3rem;
          color: #911616;
          font-weight: 600;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 1.2px;
        }
        .info p {
          background: #fafafa;
          margin-bottom: 1rem;
          padding: 1rem 1.5rem;
          border-left: 5px solid #911616;
          border-radius: 6px;
          box-shadow: 0 1px 3px rgb(0 0 0 / 0.05);
          font-size: 1.1rem;
          transition: box-shadow 0.3s ease;
        }
        .info p:hover {
          box-shadow: 0 5px 15px rgb(145 22 22 / 0.25);
        }
        a {
          color: #911616;
          text-decoration: none;
          font-weight: 600;
        }
        a:hover {
          text-decoration: underline;
        }
        form.contactForm {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          margin-top: 1rem;
          text-align: left;
        }
        label {
          font-weight: 600;
          margin-bottom: 0.3rem;
          color: #911616;
        }
        input,
        textarea {
          padding: 0.6rem 0.8rem;
          margin-bottom: 1.2rem;
          border: 1.5px solid #ccc;
          border-radius: 6px;
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.3s ease;
        }
        input:focus,
        textarea:focus {
          border-color: #911616;
          outline: none;
        }
        button {
          align-self: center;
          background-color: #911616;
          color: white;
          font-weight: 700;
          border: none;
          border-radius: 6px;
          padding: 0.8rem 2rem;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        button:hover {
          background-color: #6f0f0f;
        }
        .thankYou {
          margin-top: 2rem;
          font-size: 1.2rem;
          color: #2d6a2d;
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .container {
            margin: 2rem 1rem;
          }
          input,
          textarea {
            font-size: 0.9rem;
          }
          button {
            padding: 0.7rem 1.5rem;
            font-size: 1rem;
          }
        }
      `}</style>
    </>
  );
}
