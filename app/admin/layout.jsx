"use client"
import { Container } from "react-bootstrap";
import { useState } from "react";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import Footer from "../components/Footer";

export default function AdminLayout({children}) {
  const [ isOpen, setIsOpen ] = useState(false)

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar isOpen={isOpen} onToggle={setIsOpen}/>

      {/* Contenu principal */}
      <div className={`content ${isOpen && "open"}`}>
        <Topbar isOpen={isOpen} onToggle={setIsOpen}/>
        <Container fluid className="p-1 min-vh-100">
          {children}
        </Container>
        <Footer/>
      </div>
    </div>
  );
}