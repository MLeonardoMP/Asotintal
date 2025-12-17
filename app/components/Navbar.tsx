"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/documentos", label: "Documentos" },
    { href: "/conoce", label: "Conoce" },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-brand-border bg-white/80 backdrop-blur-md">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-lg">
            <Image
              src="/Logo/logo-main.png"
              alt="Logo ASOTINTAL"
              width={80}
              height={80}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div>
            <Link href="/" className="text-lg font-bold text-brand-primary tracking-tight" onClick={closeMenu}>
              ASOTINTAL
            </Link>
            <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">Comercio barrial | Kennedy</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-600 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition hover:text-brand-primary ${
                pathname === link.href ? "text-brand-primary font-semibold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/apoya"
            className="rounded-full bg-brand-primary px-4 py-2 text-white shadow-md transition hover:bg-brand-secondary hover:shadow-lg"
          >
            Apoya
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-primary md:hidden focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </header>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="absolute left-0 top-full h-[calc(100vh-64px)] w-full bg-white px-4 py-6 shadow-lg md:hidden">
          <nav className="flex flex-col gap-4 text-lg font-medium text-neutral-600">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b border-neutral-100 py-3 transition hover:text-brand-primary ${
                  pathname === link.href ? "text-brand-primary font-semibold" : ""
                }`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/apoya"
              className="mt-4 flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-3 text-white shadow-md transition hover:bg-brand-secondary"
              onClick={closeMenu}
            >
              Apoya
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
