import { Pet, PetPayload } from "../types/Pet";
import { PetFormValues } from "./validation";

// Formulário em branco, usado na tela de cadastro
export const EMPTY_PET_FORM: PetFormValues = {
  name: "",
  species: "",
  age: "",
  vaccinated: false,
};

// Formulário → API: tira os espaços das pontas e converte a idade de texto para número
export function toPetPayload(values: PetFormValues): PetPayload {
  return {
    name: values.name.trim(),
    species: values.species.trim(),
    age: parseInt(values.age, 10),
    vaccinated: values.vaccinated,
  };
}

// API → formulário: a idade volta a ser texto, para preencher o TextInput na edição
export function toPetFormValues(pet: Pet): PetFormValues {
  return {
    name: pet.name,
    species: pet.species,
    age: String(pet.age),
    vaccinated: pet.vaccinated,
  };
}

// Idade por extenso para a lista: 0 → "menos de 1 ano", 1 → "1 ano", 3 → "3 anos"
export function formatAge(age: number): string {
  if (age < 1) {
    return "menos de 1 ano";
  }

  if (age === 1) {
    return "1 ano";
  }

  return `${age} anos`;
}
