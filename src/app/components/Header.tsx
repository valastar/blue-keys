"use client"

import Link from 'next/link';
import { useState } from 'react';
import Container from './ui/Container';
import Image from 'next/image';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="bg-[#013799] text-white shadow-sm sticky top-0 z-50">
      <Container>
        <nav className="flex items-center justify-between py-3">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="relative w-32 h-10">
                {/* Logo with Blue Keys white version */}
                <Image 
                  src="/white_logo.png" 
                  alt="Blue Keys" 
                  width={121} 
                  height={32}
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-white hover:text-blue-200 transition-colors font-medium">Home</Link>
            <Link href="#about" className="text-white hover:text-blue-200 transition-colors font-medium">About Us</Link>
            <Link href="/#services" className="text-white hover:text-blue-200 transition-colors font-medium">Services</Link>
            <Link href="/#blog" className="text-white hover:text-blue-200 transition-colors font-medium">Blog</Link>
            <Link href="/#partners" className="text-white hover:text-blue-200 transition-colors font-medium">Portfolio</Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="text-white p-2" 
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#013799] py-4 px-4 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/#about" 
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                href="/#services" 
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/#blog" 
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link 
                href="/#partners" 
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Portfolio
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}