 
import Link from "next/link";
import Image from "next/image";
import { RickMortyResponse, SimpleCharacter } from "../../types/rickmorty";
import { IoPlanet } from "react-icons/io5";

async function getCharacters(): Promise<SimpleCharacter[]> {
  const allCharacters: SimpleCharacter[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(
      `https://rickandmortyapi.com/api/character?page=${page}`,
      { cache: "force-cache" }
    );
    if (!res.ok) throw new Error("Error al cargar personajes");
    const data: RickMortyResponse = await res.json();
    data.results.forEach((c) =>
      allCharacters.push({ id: c.id, name: c.name, image: c.image, status: c.status })
    );
    hasMore = data.info.next !== null;
    page++;
  }
  return allCharacters;
}

const statusColor: Record<string, string> = {
  Alive: "bg-green-400",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export default async function RickMortyPage() {
  const characters = await getCharacters();

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-green-400 mb-2 flex items-center gap-3">
          <IoPlanet size={40} />
          Personajes (SSG)
        </h1>
        <p className="text-cyan-300 mb-10 text-lg">
          {characters.length} personajes encontrados
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/rickmorty/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-gray-900 border border-green-500 border-opacity-30 rounded-xl overflow-hidden hover:border-green-400 hover:shadow-lg hover:shadow-green-900 cursor-pointer">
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
                    <span
                      className={`w-2 h-2 rounded-full ${statusColor[character.status] || "bg-gray-400"}`}
                    />
                    <span className="text-gray-400 text-xs">{character.status}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}