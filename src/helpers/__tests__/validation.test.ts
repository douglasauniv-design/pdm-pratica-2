import { hasErrors, validateLoginForm, validatePetForm } from "../validation";

describe("validatePetForm", () => {
  it("aceita um pet com todos os campos válidos", () => {
    const errors = validatePetForm({ name: "Thor", species: "Cachorro", age: "3", vaccinated: true });

    expect(errors).toEqual({});
    expect(hasErrors(errors)).toBe(false);
  });

  it("aponta nome curto, espécie vazia e idade fora do limite", () => {
    const errors = validatePetForm({ name: "T", species: "   ", age: "31", vaccinated: false });

    expect(errors.name).toBe("O nome precisa ter pelo menos 2 letras.");
    expect(errors.species).toBe("Informe a espécie do pet.");
    expect(errors.age).toBe("Informe uma idade entre 0 e 30 anos.");
    expect(hasErrors(errors)).toBe(true);
  });

  it("aceita idade 0 e recusa idade vazia", () => {
    const filhote = validatePetForm({ name: "Mia", species: "Gato", age: "0", vaccinated: false });
    const semIdade = validatePetForm({ name: "Mia", species: "Gato", age: "", vaccinated: false });

    expect(filhote.age).toBeUndefined();
    expect(semIdade.age).toBe("Informe uma idade entre 0 e 30 anos.");
  });
});

describe("validateLoginForm", () => {
  it("aceita e-mail e senha válidos", () => {
    const errors = validateLoginForm({ email: "tutor@exemplo.com", password: "pets1234" });

    expect(hasErrors(errors)).toBe(false);
  });

  it("recusa e-mail sem domínio e senha com menos de 8 caracteres", () => {
    const errors = validateLoginForm({ email: "tutor@", password: "123" });

    expect(errors.email).toBe("Informe um e-mail válido.");
    expect(errors.password).toBe("A senha tem pelo menos 8 caracteres.");
  });
});
