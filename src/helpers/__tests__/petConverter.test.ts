import { Pet } from "../../types/Pet";
import { formatAge, toPetFormValues, toPetPayload } from "../petConverter";

describe("toPetPayload", () => {
  it("converte a idade de texto para número e tira os espaços das pontas", () => {
    const payload = toPetPayload({ name: "  Thor ", species: " Cachorro", age: "3", vaccinated: true });

    expect(payload).toEqual({ name: "Thor", species: "Cachorro", age: 3, vaccinated: true });
    expect(typeof payload.age).toBe("number");
  });
});

describe("toPetFormValues", () => {
  it("devolve a idade como texto para preencher o formulário de edição", () => {
    const pet: Pet = {
      id: "abc123",
      name: "Mia",
      species: "Gato",
      age: 2,
      vaccinated: false,
      owner: "user1",
      created: "2026-12-07 10:00:00.000Z",
      updated: "2026-12-07 10:00:00.000Z",
    };

    expect(toPetFormValues(pet)).toEqual({ name: "Mia", species: "Gato", age: "2", vaccinated: false });
  });
});

describe("formatAge", () => {
  it("escreve a idade por extenso, no singular e no plural", () => {
    expect(formatAge(0)).toBe("menos de 1 ano");
    expect(formatAge(1)).toBe("1 ano");
    expect(formatAge(7)).toBe("7 anos");
  });
});
