 import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { IoPlanet } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Rick & Morty - Next.js",
  description: "Explora el universo de Rick and Morty",
};

interface RickMortyLayoutProps {
  children: ReactNode;
}

export default function RickMortyLayout({ children }: RickMortyLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-cyan-950">
      <nav className="bg-black bg-opacity-50 backdrop-blur-sm sticky top-0 z-50 border-b border-green-500 border-opacity-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/rickmorty"
            className="text-green-400 text-2xl font-bold hover:text-cyan-400 transition flex items-center gap-2"
          >
            <IoPlanet size={30} className="inline-block" />
            Rick & Morty
          </Link>
          <Link
            href="/rickmorty/search"
            className="bg-green-500 hover:bg-cyan-500 text-black font-bold px-4 py-2 rounded-lg transition"
          >
            Buscar personaje
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
