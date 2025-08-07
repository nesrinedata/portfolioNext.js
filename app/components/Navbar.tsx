"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <nav className="nav">
        <ul>
          <li><Link href="/home">Accueil</Link></li>
          <li><Link href="/projects">Projets</Link></li>
          <li><Link href="/parcours">Parcours</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>

        <style jsx>{`
          .nav {
            background-color: #911616;
            padding: 1rem;
          }
          ul {
            display: flex;
            justify-content: center;
            gap: 2rem;
            list-style: none;
            margin: 0;
            padding: 0;
          }
          li a {
            color: white;
            font-weight: bold;
            text-decoration: none;
          }
          li a:hover {
            text-decoration: underline;
          }
        `}</style>
      </nav>
    </>
  );
}
