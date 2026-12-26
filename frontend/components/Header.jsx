"use client";

import { FaBars } from "react-icons/fa";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <Link href="#home" className="logo">KArt Everything</Link>
      
      {/* desktop nav */}
      <nav className="desktop-nav">
        <Link href="#home">Home</Link>
        <Link href="#about">About</Link>
        <Link href="#services">Services</Link>
        <Link href="#portraiture">Portraiture</Link>
        <Link href="#blog">Blog</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      {/* mobile curtain nav */}
      <div 
        className={`curtain-nav ${isOpen ? "open" : ""}`} 
        style={{ height: isOpen ? "100%" : "0" }}
      >
        <button className="closebtn" onClick={closeMenu}>&times;</button>
        <nav className="curtain-content">
          <Link href="#home" onClick={closeMenu}>Home</Link>
          <Link href="#about" onClick={closeMenu}>About</Link>
          <Link href="#services" onClick={closeMenu}>Services</Link>
          <Link href="#portraiture" onClick={closeMenu}>Portraiture</Link>
          <Link href="#blog" onClick={closeMenu}>Blog</Link>
          <Link href="#contact" onClick={closeMenu}>Contact</Link>
        </nav>
      </div>

      <div className="menu-icons" onClick={toggleMenu}>
        <FaBars />
      </div>
    </header>
  );
}