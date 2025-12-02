"use client";
import { useRouter } from "next/navigation";
import { Navbar, Container, Nav, Dropdown } from "react-bootstrap";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Topbar({isOpen, onToggle}) {

  const router = useRouter()
  function handleLogout() {
    const confirmLougout = confirm("Souhaitez-vous vous déconnecter ?");
    if (!confirmLougout) {
      return;
    }
    signOut(auth);
    router.push('/')
    console.log("Utilisateur déconnecter");
  }
  const handleToggle = () => {
    onToggle(!isOpen)
  }
  return (
    <Navbar bg="black" expand="lg" className="shadow-sm px-4">
      <Container fluid>
         <button className="burger btn btn-primary" onClick={handleToggle}>
        <GiHamburgerMenu />
      </button>
        <Nav className="ms-auto">
          <Dropdown align="end">
            <Dropdown.Toggle variant="warning" id="dropdown-user">
              FFPMU-Mali
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#/profile">Mon Profil</Dropdown.Item>
              <Dropdown.Item href="#/settings">Paramètres</Dropdown.Item>
              <Dropdown.Divider />
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
}