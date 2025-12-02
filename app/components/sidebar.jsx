"use client";
import Link from "next/link";
import { Nav } from "react-bootstrap";
import { usePathname } from "next/navigation";
import {
  FaTachometerAlt,
  FaChartBar,
} from "react-icons/fa";
import { MdOutlineInventory2 } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdSettings } from "react-icons/io";
import { TbTruckDelivery } from "react-icons/tb";


export default function Sidebar({isOpen, onToggle}) {
  const pathname = usePathname();
  const navItems = [
    { href: "/admin", label: "Dashboard", icon: <FaTachometerAlt /> },
    { href: "/admin/inventaire", label: "Inventaire", icon: <MdOutlineInventory2 /> },
    { href: "/admin/commandes", label: "Commande", icon: <TbTruckDelivery /> },
    { href: "/admin/statistiques", label: "Statistiques", icon: <FaChartBar /> },
    { href: "/admin/paramètre", label: "Paramètre", icon: <IoMdSettings /> },
  ];
const handleToggle = () => {
    onToggle(!isOpen)
  }
  return (
    <div
      className={`sidebar bg-light text-black vh-100 p-3 position-fixed d-flex flex-column ${ isOpen && 'open'}`}
    >
      <button className="burger btn btn-primary" onClick={handleToggle}>
        <GiHamburgerMenu />
      </button>
      <div className="mb-4">
        <h4 className="mb-0"></h4>
        <p className="text-secondary small mb-0">

        </p>
      </div>

      <Nav className="flex-column gap-2">
        {navItems.map(({ href, label, icon }) => {
          const isActive = pathname === href;
          return (
            <Nav.Item key={href}>
              <Link
                href={href}
                className={`nav-link d-flex align-items-center gap-2 sidebar-link ${
                  isActive ? "active" : "text-dark"
                }`}
              >
                <span className="icon fw-bold">{icon}</span>
                {label}
              </Link>
            </Nav.Item>
          );
        })}
      </Nav>

    </div>
  );
}