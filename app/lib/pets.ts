import data from "../data/pets.json";

export type Pet = {
    id: RegExpStringIterator;
    name: string;
    species: string;
    age: number;
    photo: string;
};

const pets: Pet[] = data;

export async function getPets(): Promise<Pet[]> {
    return pets;
}