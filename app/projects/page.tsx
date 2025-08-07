"use client";

export default function ProjectsPage() {
  return (
    <>
      <section className="container">
        <h2>Projets Académiques & Professionnels</h2>
        <ul>
          <li>
            <strong>Système de Recrutement Intelligent (SOLIXY)</strong>
            <br />
            <span className="date">Mai 2024 – Octobre 2024, Gabès</span>
            <p>
              Collecte de données via web scraping, extraction de mots-clés, développement d'interface web.
            </p>
          </li>
          <li>
            <strong>Diagnostic de maladie rénale chronique</strong>
            <br />
            <span className="date">Nov. 2022 – Déc. 2022</span>
            <p>
              Modèles de classification ML pour détection précoce.
            </p>
          </li>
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
        ul {
          list-style: none;
          padding-left: 0;
        }
        li {
          background: #fafafa;
          margin-bottom: 1.8rem;
          padding: 1.2rem 1.5rem;
          border-left: 5px solid #911616;
          border-radius: 6px;
          box-shadow: 0 2px 5px rgb(0 0 0 / 0.05);
          transition: box-shadow 0.3s ease;
        }
        li:hover {
          box-shadow: 0 5px 15px rgb(145 22 22 / 0.3);
        }
        strong {
          font-size: 1.2rem;
          color: #911616;
        }
        .date {
          font-style: italic;
          font-size: 0.9rem;
          color: #666;
        }
        p {
          margin-top: 0.5rem;
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .container {
            margin: 2rem 1rem;
          }
          li {
            padding: 1rem 1rem;
          }
        }
      `}</style>
    </>
  );
}
