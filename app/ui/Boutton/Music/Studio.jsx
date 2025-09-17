"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import { GiMicrophone } from "react-icons/gi";
import Image from "next/image";
import Card from "../Card/Card";
import Collaboration from "@/app/Page/Home/Collabortion";
import Footer from "../../Footer/Footer";
import { FaPhoneAlt } from "react-icons/fa";
import { Slide } from "react-awesome-reveal";

export default function Studio() {
  return (
    <div className="bg-black text-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black px-4 fixed-top shadow">
        <a className="navbar-brand fw-bold text-red" href="#">
         Design_<span className="text-red">Beatz</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="#rooms">Salles</a></li>
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="#pricing">Tarifs</a></li>
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="#booking">Réservation</a></li>
            <li className="nav-item"><a className="nav-link text-light fw-bold" href="tel:#"><span className="text-red"><FaPhoneAlt /> </span> {" "}93939393</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <header
        className="text-center vh-100 w-100"
        style={{
          backgroundImage: "url('/hero-bg-2.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="w-100 h-100 d-flex flex-column justify-content-center align-items-center"
          style={{ backdropFilter: "blur(1.2px)" }}>
          <h1 className="display-2  fw-bold">Design_<span className="text-red">On_Da</span>_Track</h1>
          <p className="lead mb-4 text-light">Quand modernité et traditionel se retrouvent dans la musique</p>
          <a href="#booking" className="btn btn-warning btn-lg fw-bold rounded-pill">
           <GiMicrophone /> Réservez maintenant
          </a>
        </div>
      </header>

      {/* About */}
      <section id="about" className="container py-5">
        <h2 className="text-center fw-bold mb-4">À Pr<span className="text-red">op</span>os</h2>
        <div className="row align-items-center">
          <div className="col-md-6">
        <div className="image-wrapper mx-auto">
              <Image
                src="/about-2.jpg"
                alt="Studio"
                width={600}
                height={400}
                className="img-fluid rounded"
              />
            </div>
            
          </div>
          <div className="col-md-6">
            <h3 className="text-light fw-bold">Un studio moderne et créatif</h3>
            <p className="text-secondary">
              <span className="text-red">Design_on_Da_Track</span> est un label de production discographique malien situé à Lafiabougou.
              Notre studio est équipé des dernières technologies pour offrir aux artistes
              une expérience unique. Que ce soit pour l’enregistrement, le mixage ou le mastering,
              nous mettons tout en œuvre pour sublimer votre son.
            </p>
            {/* Items slide in one after another */}
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-5"
        style={{
          backgroundImage: "url('/hero-bg-1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Nos Serv<span className="text-red">ic</span>es</h2>
          <div className="row g-4 mt-lg-4">
            <div className="col-md-4 text-center d-flex justify-content-center align-items-center">
              <Card title={"🎤 Enregistrement"} text={"Capturez vos voix et instruments."} />
            </div>
            <div className="col-md-4 text-center d-flex justify-content-center align-items-center">
              <Card title={"🎚️ Mixage"} text={"Un son équilibré, puissant et clair pour vos projets."} />
            </div>
            <div className="col-md-4 text-center d-flex justify-content-center align-items-center">
              <Card title={"🎧 Mastering"} text={"Optimisation finale pour un rendu professionnel."} />
            </div>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="bg-black py-5">
        <div className="container d-flex flex-column">
          <h2 className="text-center fw-bold mb-4">Nos S<span className="text-red">all</span>es</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card bg-dark text-light">
                <Image
                  src="/studio-room.jpg"
                  alt="Salle d’enregistrement"
                  width={600}
                  height={400}
                  className="card-img-top object-fit-cover"
                />
                <div className="card-body">
                  <h5 className="card-title text-red">Salle d’Enregistrement</h5>
                  <p className="card-text">Acoustique parfaite et matériel haut de gamme.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card bg-dark text-light">
                <Image
                  src="/mixing-room.jpg"
                  alt="Salle de mixage"
                  width={600}
                  height={400}
                  className="card-img-top object-fit-cover"
                />
                <div className="card-body">
                  <h5 className="card-title text-red">Salle de Mixage</h5>
                  <p className="card-text">Un espace conçu pour un mixage précis et créatif.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing */}
      <section id="pricing" className="container-fluid d-flex flex-column py-5" style={{
        backgroundImage: "url('/hero-bg-1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}>
        <h2 className="text-center fw-bold mb-4">Nos T<span className="text-red">ari</span>fs</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card bg-black text-light border-warning shadow">
              <div className="card-body text-center">
                <h5 className="card-title text-red">Pack Découverte</h5>
                <p className="display-6 fw-bold">50.000F</p>
                <p>1h d’enregistrement + mix rapide</p>
                <a href="#booking" className="btn btn-warning fw-bold">Choisir</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-black text-light border-warning shadow">
              <div className="card-body text-center">
                <h5 className="card-title text-red">Pack Standard</h5>
                <p className="display-6 fw-bold">100.000F</p>
                <p>3h studio + mixage professionnel</p>
                <a href="#booking" className="btn btn-warning fw-bold">Choisir</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-black text-light border-warning shadow">
              <div className="card-body text-center">
                <h5 className="card-title text-red">Pack Premium</h5>
                <p className="display-6 fw-bold">150.000F</p>
                <p>6h studio + mixage & mastering</p>
                <a href="#booking" className="btn btn-warning fw-bold">Choisir</a>
              </div>
            </div>
          </div>
        </div>
      </section>
 {/* Collaboration */}
      <Collaboration />
      {/* Footer */}
     <Footer/>
    </div>
  );
}
