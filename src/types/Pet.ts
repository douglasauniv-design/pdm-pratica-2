// Um pet como o PocketBase devolve: os campos são os da coleção "pets"
export type Pet = {
  id: string;
  name: string;
  species: string;
  age: number;
  vaccinated: boolean;
  owner: string; // id do usuário dono do pet
  created: string;
  updated: string;
};

// O que o app envia ao cadastrar ou editar um pet
export type PetPayload = {
  name: string;
  species: string;
  age: number;
  vaccinated: boolean;
};
