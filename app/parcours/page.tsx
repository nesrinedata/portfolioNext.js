"use client";

export default function ParcoursPage() {
  return (
    <>
      <section className="container">
        <h2>Parcours Académique & Expériences Professionnelles</h2>
        
        <h3>Diplômes</h3>
        <ul className="list">
          <li>Ingénieur en Data Science - ESPRIT (Janvier 2025)</li>
          <li>Master en Sécurité des Systèmes d’Information - ISG Tunis (2020-2021)</li>
          <li>Licence en Informatique de Gestion - ISG Gabès (2017-2020, Mention Bien)</li>
        </ul>

        <h3>Expériences</h3>
        <ul className="list">
          <li>Stage fin d’études - SOLIXY (Mai-Oct 2024)</li>
          <li>Stage Ingénieur - STAR Assurances (Juin-Août 2023)</li>
          <li>Stage Sécurité Réseaux - ANSSI (Fév-Juin 2022)</li>
        </ul>
      </section>

      <style jsx>{`
        .container {
          max-width: 720px;
          margin: 3rem auto;
          padding: 0 1rem;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
        }
        h2 {
          text-align: center;
          margin-bottom: 2rem;
          font-weight: 700;
          color: #911616;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }
        h3 {
          margin-top: 2rem;
          color: #911616;
          border-bottom: 2px solid #911616;
          padding-bottom: 0.3rem;
          font-weight: 600;
        }
        .list {
          list-style: none;
          padding-left: 0;
          margin-top: 1rem;
        }
        .list li {
          background: #fafafa;
          margin-bottom: 1rem;
          padding: 0.8rem 1.2rem;
          border-left: 5px solid #911616;
          border-radius: 5px;
          box-shadow: 0 1px 3px rgb(0 0 0 / 0.05);
          transition: box-shadow 0.3s ease;
        }
        .list li:hover {
          box-shadow: 0 4px 10px rgb(145 22 22 / 0.25);
        }

        @media (max-width: 600px) {
          .container {
            margin: 2rem 1rem;
          }
          .list li {
            padding: 0.6rem 1rem;
          }
        }
      `}</style>
    </>
  );
}
