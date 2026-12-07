import { useState } from "react";
import { Switch, Text, View } from "react-native";
import { Colors } from "../../constants/Colors";
import { hasErrors, PetFormErrors, PetFormValues, validatePetForm } from "../../helpers/validation";
import FormButton from "../FormButton";
import FormInput from "../FormInput";
import styles from "./styles";

type PetFormProps = {
  initialValues: PetFormValues;
  submitLabel: string;
  submitting: boolean;
  onSubmit: (values: PetFormValues) => void;
};

// Campos que já perderam o foco: o erro de cada um só aparece depois disso
type TouchedFields = Record<keyof PetFormErrors, boolean>;

// Formulário usado no cadastro (POST) e na edição (PATCH)
export default function PetForm({ initialValues, submitLabel, submitting, onSubmit }: PetFormProps) {
  const [values, setValues] = useState<PetFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({ name: false, species: false, age: false });

  // Os erros são derivados dos valores a cada renderização
  const errors = validatePetForm(values);
  const isValid = !hasErrors(errors);

  const updateField = <K extends keyof PetFormValues>(field: K, value: PetFormValues[K]) => {
    setValues({ ...values, [field]: value });
  };

  const markTouched = (field: keyof PetFormErrors) => {
    setTouched({ ...touched, [field]: true });
  };

  return (
    <View style={styles.container}>
      <FormInput
        label="Nome do pet"
        placeholder="Ex.: Thor"
        value={values.name}
        onChangeText={(text) => updateField("name", text)}
        onBlur={() => markTouched("name")}
        error={touched.name ? errors.name : undefined}
        maxLength={40}
      />

      <FormInput
        label="Espécie"
        placeholder="Ex.: Cachorro"
        value={values.species}
        onChangeText={(text) => updateField("species", text)}
        onBlur={() => markTouched("species")}
        error={touched.species ? errors.species : undefined}
        maxLength={30}
      />

      <FormInput
        label="Idade (anos)"
        placeholder="Ex.: 3"
        keyboardType="number-pad"
        value={values.age}
        // Só dígitos: letras e símbolos são descartados enquanto o usuário digita
        onChangeText={(text) => updateField("age", text.replace(/[^0-9]/g, ""))}
        onBlur={() => markTouched("age")}
        error={touched.age ? errors.age : undefined}
        maxLength={2}
      />

      <View style={styles.switchRow}>
        <View style={styles.switchTexts}>
          <Text style={styles.switchLabel}>Vacinação em dia</Text>
          <Text style={styles.switchHint}>{values.vaccinated ? "Sim, as vacinas estão em dia" : "Ainda não"}</Text>
        </View>
        <Switch
          accessibilityLabel="Vacinação em dia"
          value={values.vaccinated}
          onValueChange={(value) => updateField("vaccinated", value)}
          trackColor={{ false: Colors.border, true: Colors.primary }}
          thumbColor={Colors.white}
        />
      </View>

      <FormButton title={submitLabel} loading={submitting} disabled={!isValid} onPress={() => onSubmit(values)} />
    </View>
  );
}
