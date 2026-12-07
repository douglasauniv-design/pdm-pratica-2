import { ListResult } from "../types/ListResult";
import { Pet, PetPayload } from "../types/Pet";
import api from "./api";

const PETS_URL = "/api/collections/pets/records";

// GET: lista os pets do usuário logado, do mais recente para o mais antigo
export async function listPets(): Promise<Pet[]> {
  const response = await api.get<ListResult<Pet>>(PETS_URL, {
    params: { sort: "-created", perPage: 200 },
  });
  return response.data.items;
}

// GET: busca um pet pelo id (tela de edição)
export async function getPet(id: string): Promise<Pet> {
  const response = await api.get<Pet>(`${PETS_URL}/${id}`);
  return response.data;
}

// POST: cria um pet ligado ao usuário logado
export async function createPet(payload: PetPayload, ownerId: string): Promise<Pet> {
  const response = await api.post<Pet>(PETS_URL, { ...payload, owner: ownerId });
  return response.data;
}

// PATCH: altera só os campos enviados
export async function updatePet(id: string, payload: PetPayload): Promise<Pet> {
  const response = await api.patch<Pet>(`${PETS_URL}/${id}`, payload);
  return response.data;
}

// DELETE: remove o pet (o PocketBase responde 204, sem corpo)
export async function deletePet(id: string): Promise<void> {
  await api.delete(`${PETS_URL}/${id}`);
}
