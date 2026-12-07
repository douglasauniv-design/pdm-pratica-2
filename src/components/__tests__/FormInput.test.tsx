import { fireEvent, render, screen } from "@testing-library/react-native";
import FormInput from "../FormInput";

describe("FormInput", () => {
  it("mostra o rótulo e repassa o texto digitado pelo onChangeText", () => {
    const onChangeText = jest.fn();

    render(<FormInput label="Nome do pet" placeholder="Ex.: Thor" value="" onChangeText={onChangeText} />);

    expect(screen.getByText("Nome do pet")).toBeTruthy();

    fireEvent.changeText(screen.getByPlaceholderText("Ex.: Thor"), "Thor");
    expect(onChangeText).toHaveBeenCalledWith("Thor");
  });

  it("exibe a mensagem de erro somente quando recebe a prop error", () => {
    const { rerender } = render(<FormInput label="Espécie" value="" />);
    expect(screen.queryByText("Informe a espécie do pet.")).toBeNull();

    rerender(<FormInput label="Espécie" value="" error="Informe a espécie do pet." />);
    expect(screen.getByText("Informe a espécie do pet.")).toBeTruthy();
  });
});
