import type { Pet } from "../lib/pets";
import Image from "next/image";
import Link from "next/link";

type PetCardProps = {
    pet: Pet;
}

export default function PetCard({ pet }: PetCardProps) {
    return (
        <article className="rounded-x1 shadow-md overflow-hidden bg-white text-slate-800">
            <Image 
            src={pet.photo} alt={pet.name}
            width={400}
            height={300}
            className="w-full h-48 object-cover"
            />
            <div className="p-5">
                <h2 className="text-xl font-bold">{pet.name}</h2>
                <p>{pet.species}</p>
                <p>Edad:{pet.age} años</p>
                <Link href={`/pets/${pet.id}`} className="inline-block mt-4 bg-cyan-800 text-white px-4 py-2 rounded-1g"> Ver ficha</Link>
            </div>

        </article>
    )
}