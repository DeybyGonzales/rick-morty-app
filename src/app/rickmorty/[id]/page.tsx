import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { RickMortyCharacter, RickMortyResponse } from "../../../types/rickmorty";
import { IoPlanet, IoLocationSharp, IoTvSharp } from "react-icons/io5";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getCharacter(id: string): Promise<RickMortyCharacter> {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`,
    { next: { revalidate: 864000 } }
  );
  if (!res.ok) notFound();
  return res.json();
}

export async function generateStaticParams() {
  const allIds: { id: string }[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(
      `https://rickandmortyapi.com/api/character?page=${page}`,
      { cache: "force-cache" }
    );
    if (!res.ok) break;
    const data: RickMortyResponse = await res.json();
    data.results.forEach((c) =>
      allIds.push({ id: String(c.id) })
    );
    hasMore = data.info.next !== null;
    page++;
  }

  return allIds;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);
  return {
    title: `${character.name} - Rick & Morty`,
    description: `Información sobre ${character.name}`,
  };
}

const statusColor: Record<string, string> = {
  Alive: "text-green-400",
  Dead: "text-red-400",
  unknown: "text-gray-400",
};

const statusDot: Record<string, string> = {
  Alive: "bg-green-400",
  Dead: "bg-red-400",
  unknown: "bg-gray-400",
};

export default async function CharacterDetail({ params }: PageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-900 border border-green-500 border-opacity-30 rounded-2xl overflow-hidden shadow-2xl shadow-green-950">

          <div className="bg-gradient-to-r from-black to-green-950 p-8 flex flex-col md:flex-row gap-8 items-center">
            <Image
              width={250}
              height={250}
              src={character.image}
              alt={character.name}
              className="w-52 h-52 rounded-2xl border-4 border-green-400 shadow-lg shadow-green-900"
              priority
            />
            <div>
              <h1 className="text-5xl font-bold text-white mb-2">{character.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <span className={`w-3 h-3 rounded-full ${statusDot[character.status] || "bg-gray-400"}`} />
                <span className={`text-xl font-semibold ${statusColor[character.status] || "text-gray-400"}`}>
                  {character.status}
                </span>
                <span className="text-gray-400 text-xl">— {character.species}</span>
              </div>
              <span className="bg-green-500 bg-opacity-20 border border-green-500 border-opacity-40 text-green-400 px-4 py-1 rounded-full text-sm font-semibold">
                #{character.id}
              </span>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-green-500 border-opacity-20">
              <h3 className="text-green-400 font-bold text-lg mb-4 flex items-center gap-2">
                <IoPlanet /> Información General
              </h3>
              <div className="space-y-3 text-gray-300">
                <p><span className="text-cyan-400 font-semibold">Género:</span> {character.gender}</p>
                <p><span className="text-cyan-400 font-semibold">Tipo:</span> {character.type || "Desconocido"}</p>
                <p><span className="text-cyan-400 font-semibold">Especie:</span> {character.species}</p>
                <p><span className="text-cyan-400 font-semibold">Estado:</span> {character.status}</p>
                <p><span className="text-cyan-400 font-semibold">Creado:</span> {new Date(character.created).toLocaleDateString("es-ES")}</p>
              </div>
            </div>

            <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-green-500 border-opacity-20">
              <h3 className="text-green-400 font-bold text-lg mb-4 flex items-center gap-2">
                <IoLocationSharp /> Ubicación
              </h3>
              <div className="space-y-3 text-gray-300">
                <p><span className="text-cyan-400 font-semibold">Origen:</span> {character.origin.name}</p>
                <p><span className="text-cyan-400 font-semibold">Última ubicación:</span> {character.location.name}</p>
              </div>
            </div>

            <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-green-500 border-opacity-20 md:col-span-2">
              <h3 className="text-green-400 font-bold text-lg mb-4 flex items-center gap-2">
                <IoTvSharp /> Episodios ({character.episode.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {character.episode.map((ep) => {
                  const epNum = ep.split("/").pop();
                  return (
                    <span
                      key={ep}
                      className="bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30 text-green-300 px-3 py-1 rounded-full text-sm"
                    >
                      EP {epNum}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-8 pt-0">
            <Link
              href="/rickmorty"
              className="inline-block bg-green-500 hover:bg-cyan-500 text-black font-bold py-3 px-6 rounded-lg transition"
            >
              ← Volver al listado
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}