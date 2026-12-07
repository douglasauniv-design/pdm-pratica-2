import { fireEvent, render, screen } from "@testing-library/react-native";
import { Pet } from "../../types/Pet";
import PetCard from "../PetCard";

// O ícone da lixeira carrega uma fonte de forma assíncrona; no teste, um componente vazio ocupa o lugar dele
jest.mock("@expo/vector-icons", () => ({ Ionicons: () => null }));

const thor: Pet = {
  id: "abc123",
  name: "Thor",
  species: "Cachorro",
  age: 3,
  vaccinated: true,
  owner: "user1",
  created: "2026-12-07 10:00:00.000Z",
  updated: "2026-12-07 10:00:00.000Z",
};

describe("PetCard", () => {
  it("mostra o nome, a espécie, a idade e a situação da vacina", () => {
    render(<PetCard pet={thor} onPress={jest.fn()} onDelete={jest.fn()} />);

    expect(screen.getByText("Thor")).toBeTruthy();
    expect(screen.getByText("Cachorro · 3 anos")).toBeTruthy();
    expect(screen.getByText("Vacinação em dia")).toBeTruthy();
  });

  it("chama onPress ao tocar no card e onDelete ao tocar na lixeira", () => {
    const onPress = jest.fn();
    const onDelete = jest.fn();

    render(<PetCard pet={thor} onPress={onPress} onDelete={onDelete} />);

    fireEvent.press(screen.getByLabelText("Editar Thor"));
    fireEvent.press(screen.getByLabelText("Excluir Thor"));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("esconde a lixeira enquanto o pet está sendo excluído", () => {
    render(<PetCard pet={{ ...thor, vaccinated: false }} onPress={jest.fn()} onDelete={jest.fn()} deleting />);

    expect(screen.queryByLabelText("Excluir Thor")).toBeNull();
    expect(screen.getByText("Vacinação pendente")).toBeTruthy();
  });
});
