"use client";

import Link from "next/link";
import { personalInfo } from "@/lib/data";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 backdrop-blur-md bg-white/5 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold text-white tracking-tight hover:text-gray-300 transition-colors">
          {personalInfo.name.split(' ')[0]}<span className="text-gray-400">.dev</span>
        </Link>
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Inicio
          </Link>
          <Link href="/projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Proyectos
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Sobre Mí
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Contacto
          </Link>
        </nav>
        <div className="flex md:hidden space-x-4">
          <Link href="/projects" className="text-sm font-medium text-gray-300 hover:text-white">
            Menú
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-300 hover:text-white">
            Contacto
          </Link>
        </div>
      </div>
    </header>
  );
}
