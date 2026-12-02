import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Github, Menu, X } from "lucide-react";
import logoImg from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-base font-medium transition-colors pb-1 ${
      isActive
        ? "text-[#632EE3] border-b-2 border-[#632EE3] font-semibold"
        : "text-[#001931] hover:text-[#632EE3]"
    }`;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logoImg} alt="HERO.IO" className="w-9 h-9 object-contain" />
          <span className="text-xl font-extrabold gradient-text tracking-tight">
            HERO.IO
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/apps" className={navLinkClass}>
            Apps
          </NavLink>
          <NavLink to="/installation" className={navLinkClass}>
            Installation
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/rijoyannahid"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-bg text-white px-4 py-2.5 rounded-md font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
          >
            <Github className="w-4 h-4" />
            <span>Contribute</span>
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-[#001931] hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/apps" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Apps
          </NavLink>
          <NavLink
            to="/installation"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            Installation
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;
