"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Why Us", href: "/why-us" },
    { name: "Marketplace", href: "/marketplace", highlight: true },
    { name: "For Producers", href: "/for-producers" },
    { name: "For Suppliers", href: "/for-suppliers" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
              F
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary leading-tight">FertiB2B</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">B2B Marketplace</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    link.highlight 
                      ? "bg-secondary px-4 py-2 rounded-lg flex items-center gap-1 text-primary" 
                      : "text-muted-foreground"
                  }`}
                >
                  {link.highlight && <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>}
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4 border-l pl-8 border-border">
              <Link
                href="/login"
                className="text-sm font-semibold text-primary hover:opacity-80 transition-opacity px-6 py-2.5 rounded-lg border border-border"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm font-semibold bg-primary text-white hover:bg-accent transition-all px-6 py-2.5 rounded-lg shadow-sm hover:shadow-md"
              >
                Sign up
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white border-b border-border transition-all duration-300 overflow-hidden ${
          isOpen ? "max-height-[500px] opacity-100 py-6" : "max-height-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-muted-foreground hover:text-primary py-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
            <Link
              href="/login"
              className="w-full text-center py-3 rounded-lg border border-border font-semibold text-primary"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="w-full text-center py-3 rounded-lg bg-primary text-white font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
