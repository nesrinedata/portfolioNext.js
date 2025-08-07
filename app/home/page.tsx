"use client";

import Image from 'next/image'

export default function HomePage() {
  return (
    <>
      <section className="container">
        <h1>Bienvenue sur mon portfolio</h1>
        <div className="imageWrapper">
          <Image
            src="/images/profile.jpg"
            alt="Photo de profil"
            width={200}
            height={200}
          />
        </div>
         <p>
          Je suis Nesrine Jaouadi, Ingénieur en Data Science et Intelligence Artificielle basée à Gabès, Tunisie.
        </p>
        <p>
          Passionnée par l'IA et le développement de solutions innovantes, découvrez mes projets, parcours et contactez-moi !
        </p>
      </section>

      <style jsx>{`
        .container {
          max-width: 700px;
          margin: 2rem auto;
          text-align: center;
          font-family: Arial, sans-serif;
        }
        .imageWrapper {
          display: flex;
          justify-content: center; /* centre horizontalement */
          margin: 1rem 0;
        }
      `}</style>
    </>
  )
}
