import PetCard from "../components/PetCard";
import { getPets } from "../lib/pets";

export default async function PetsPage() {
   const pets = await getPets();

    return (
        <section>
            <h1>Mascotas disponibles</h1>

            {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
            ))}
        </section>
    )
}