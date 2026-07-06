"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Products", href: "#" },
  { name: "Services", href: "#" },
  { name: "Impact", href: "/impact" },
  { name: "Blog", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Header() {
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled = scrollY > 20;
  const blurAmount = Math.min(28, 8 + scrollY * 0.06);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-[border-color,box-shadow] duration-500 ${
        isScrolled
          ? "border-b border-white/25 shadow-[0_2px_24px_rgba(0,0,0,0.07)]"
          : "border-b border-black/5"
      }`}
      style={{
        backgroundColor: isScrolled ? "rgba(255,255,255,0.78)" : "rgba(248,249,250,0.92)",
        backdropFilter: `blur(${blurAmount}px) saturate(1.4)`,
        WebkitBackdropFilter: `blur(${blurAmount}px) saturate(1.4)`,
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center justify-between"
          animate={{ height: isScrolled ? "64px" : "88px" }}
          transition={{ duration: 0.3 }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-md">
            <Image src="/logo.png" alt="Alpha MD" width={160} height={32} className="h-8 w-auto" priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[var(--foreground)]/80 hover:text-[var(--primary)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-md px-2 py-1"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:marketing@alphamd.com?subject=Partnership%20Enquiry"
              className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[var(--accent)] hover:bg-[var(--accent-dark)] transition-colors rounded-xl shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] active:scale-95 animate-pulse-ring"
            >
              Partner with us
            </a>
            <button
              className="md:hidden p-3 text-[var(--foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-md"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden border-b border-black/5 px-4 pt-2 pb-6 space-y-1 shadow-lg"
            style={{ backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-[var(--foreground)] hover:bg-black/5 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 px-3">
              <a
                href="mailto:marketing@alphamd.com?subject=Partnership%20Enquiry"
                className="flex w-full items-center justify-center px-6 py-3 text-base font-semibold text-white bg-[var(--accent)] rounded-xl active:scale-95 transition-transform"
              >
                Partner with us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
