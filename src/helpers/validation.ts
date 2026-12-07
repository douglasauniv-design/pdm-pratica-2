// Formato simples de e-mail: algo@algo.algo, sem espaços
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------- Login ----------

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }

  // O PocketBase exige senhas com pelo menos 8 caracteres
  if (values.password.length < 8) {
    errors.password = "A senha tem pelo menos 8 caracteres.";
  }

  return errors;
}

// ---------- Pet ----------

// Valores digitados no formulário: todo TextInput entrega texto, inclusive a idade
export interface PetFormValues {
  name: string;
  species: string;
  age: string;
  vaccinated: boolean;
}

export interface PetFormErrors {
  name?: string;
  species?: string;
  age?: string;
}

export function validatePetForm(values: PetFormValues): PetFormErrors {
  const errors: PetFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "O nome precisa ter pelo menos 2 letras.";
  }

  if (values.species.trim().length === 0) {
    errors.species = "Informe a espécie do pet.";
  }

  // A idade chega como texto: precisa virar um número inteiro entre 0 e 30
  const ageNumber = Number(values.age);
  if (values.age.trim() === "" || !Number.isInteger(ageNumber) || ageNumber < 0 || ageNumber > 30) {
    errors.age = "Informe uma idade entre 0 e 30 anos.";
  }

  return errors;
}

// Formulário válido = nenhum erro encontrado
export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}
