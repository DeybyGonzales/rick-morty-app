 
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoSearch } from "react-icons/io5";
import { RickMortyCharacter, RickMortyResponse } from "../../../types/rickmorty";

const statusColor: Record<string, string> = {
  Alive: "bg-green-400",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export default function SearchPage() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");
  const [results, setResults] = useState<RickMortyCharacter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (name) params.append("name", name);
        if (status) params.append("status", status);
        if (type) params.append("type", type);
        if (gender) params.append("gender", gender);

        const res = await fetch(
          `https://rickandmortyapi.com/api/character?${params.toString()}`
        );
        if (!res.ok) {
          setResults([]);
          setError("No se encontraron personajes.");
          return;
        }
        const data: RickMortyResponse = await res.json();
        setResults(data.results);
      } catch {
        setError("Error al buscar personajes.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [name, status, type, gender]);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-green-400 mb-8 flex items-center gap-3">
          <IoSearch size={40} />
          Buscar Personajes (CSR)
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <input
            type="text"
            placeholder="Nombre..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-gray-900 border border-green-500 border-opacity-40 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-gray-900 border border-green-500 border-opacity-40 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400"
          >
            <option value="">Estado</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
          <input
            type="text"
            placeholder="Tipo..."
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="bg-gray-900 border border-green-500 border-opacity-40 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400"
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="bg-gray-900 border border-green-500 border-opacity-40 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400"
          >
            <option value="">Género</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        {loading && (
          <p className="text-cyan-400 text-center text-xl">Buscando...</p>
        )}
        {error && (
          <p className="text-red-400 text-center text-xl">{error}</p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {results.map((character) => (
            <Link
              key={character.id}
              href={`/rickmorty/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-gray-900 border border-green-500 border-opacity-30 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-lg hover:shadow-green-900">
                <Image
                  width={200}
                  height={200}
                  src={character.image}
                  alt={character.name}
                  className="w-full h-36 object-cover"
                  priority={false}
                />
                <div className="p-3">
                  <h2 className="text-white font-bold text-sm text-center truncate">
                    {character.name}
                  </h2>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <span className={`w-2 h-2 rounded-full ${statusColor[character.status] || "bg-gray-400"}`} />
                    <span className="text-gray-400 text-xs">{character.status}</span>
                  </div>
                  <p className="text-cyan-400 text-xs text-center mt-1 truncate">{character.species}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}