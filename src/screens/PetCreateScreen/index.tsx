import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import PetForm from "../../components/PetForm";
import { useAuth } from "../../contexts/AuthContext";
import { getErrorMessage } from "../../helpers/errorMessages";
import { showMessage } from "../../helpers/feedback";
import { goBackToList } from "../../helpers/navigation";
import { EMPTY_PET_FORM, toPetPayload } from "../../helpers/petConverter";
import { PetFormValues } from "../../helpers/validation";
import { createPet } from "../../services/petService";
import styles from "./styles";

export default function PetCreateScreen() {
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState<boolean>(false);

  // POST: envia o novo pet ao servidor, ligado ao usuário logado
  const handleCreate = async (values: PetFormValues) => {
    if (!user) {
      return;
    }

    setSubmitting(true);

    try {
      const pet = await createPet(toPetPayload(values), user.id);
      showMessage("Pet cadastrado", `${pet.name} foi adicionado à sua lista.`);
      goBackToList();
    } catch (error) {
      showMessage("Não foi possível cadastrar", getErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Novo pet" }} />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.intro}>Preencha os dados do pet. Ele fica salvo no servidor e aparece na sua lista.</Text>
        <PetForm
          initialValues={EMPTY_PET_FORM}
          submitLabel="Cadastrar pet"
          submitting={submitting}
          onSubmit={handleCreate}
        />
      </ScrollView>
    </View>
  );
}
