import React from "react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-4">
      <div className="container text-center">
      
        {/* Liens de navigation (même que navbar) */}
        <ul className="list-inline mb-3">
          <li className="list-inline-item mx-2">
            <a href="#home" className="text-white text-decoration-none">
              Accueil
            </a>
          </li>
          <li className="list-inline-item mx-2">
            <a href="#about" className="text-white text-decoration-none">
              À propos
            </a>
          </li>
          <li className="list-inline-item mx-2">
            <a href="#services" className="text-white text-decoration-none">
              Services
            </a>
          </li>
          <li className="list-inline-item mx-2">
            <a href="#contact" className="text-white text-decoration-none">
              Contact
            </a>
          </li>
        </ul>

        {/* Icônes réseaux sociaux */}
        <div className="mb-3">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2"
          >
            <FaFacebook size={28} color="#1877F2" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2"
          >
            <FaInstagram size={28} color="#E4405F" />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2"
          >
            <FaTiktok size={28} color="#010101" />
          </a>
        </div>

        {/* Copyright */}
        <p className="mb-0">
          © {new Date().getFullYear()} <span className="fw-bold">Design_On_Da_Track</span> - Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
