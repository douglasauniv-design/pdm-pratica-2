import { fireEvent, render, screen } from "@testing-library/react-native";
import FormButton from "../FormButton";

describe("FormButton", () => {
  it("chama o onPress quando está habilitado", () => {
    const onPress = jest.fn();

    render(<FormButton title="Cadastrar pet" onPress={onPress} />);
    fireEvent.press(screen.getByRole("button", { name: "Cadastrar pet" }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("não chama o onPress quando está desabilitado", () => {
    const onPress = jest.fn();

    render(<FormButton title="Cadastrar pet" disabled onPress={onPress} />);
    fireEvent.press(screen.getByRole("button", { name: "Cadastrar pet" }));

    expect(onPress).not.toHaveBeenCalled();
  });

  it("troca o texto pelo indicador de carregamento e bloqueia o toque", () => {
    const onPress = jest.fn();

    render(<FormButton title="Cadastrar pet" loading onPress={onPress} />);

    expect(screen.queryByText("Cadastrar pet")).toBeNull();
    fireEvent.press(screen.getByRole("button", { name: "Cadastrar pet" }));
    expect(onPress).not.toHaveBeenCalled();
  });
});
