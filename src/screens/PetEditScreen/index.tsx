import { Stack, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import EmptyState from "../../components/EmptyState";
import LoadingView from "../../components/LoadingView";
import PetForm from "../../components/PetForm";
import { getErrorMessage } from "../../helpers/errorMessages";
import { showMessage } from "../../helpers/feedback";
import { goBackToList } from "../../helpers/navigation";
import { toPetFormValues, toPetPayload } from "../../helpers/petConverter";
import { PetFormValues } from "../../helpers/validation";
import { getPet, updatePet } from "../../services/petService";
import { Pet } from "../../types/Pet";
import styles from "./styles";

export default function PetEditScreen() {
  // O id vem do nome do arquivo da rota: app/(app)/pets/[id].tsx
  const { id } = useLocalSearchParams<{ id: string }>();

  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // GET: busca os dados atuais do pet para preencher o formulário
  const loadPet = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setPet(await getPet(id));
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      showMessage("Não foi possível abrir o pet", message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadPet();
  }, [loadPet]);

  // PATCH: envia só os campos do formulário; o restante do registro continua igual
  const handleUpdate = async (values: PetFormValues) => {
    setSubmitting(true);

    try {
      const updated = await updatePet(id, toPetPayload(values));
      showMessage("Alterações salvas", `Os dados de ${updated.name} foram atualizados.`);
      goBackToList();
    } catch (err) {
      showMessage("Não foi possível salvar", getErrorMessage(err));
      setSubmitting(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return <LoadingView message="Carregando os dados do pet..." />;
    }

    if (!pet) {
      return (
        <EmptyState
          icon="alert-circle-outline"
          tone="error"
          title="Pet não encontrado"
          message={error ?? "Não foi possível carregar este pet."}
          actionLabel="Tentar de novo"
          onAction={loadPet}
        />
      );
    }

    return (
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.intro}>Altere o que for preciso e salve. As mudanças vão direto para o servidor.</Text>
        <PetForm
          initialValues={toPetFormValues(pet)}
          submitLabel="Salvar alterações"
          submitting={submitting}
          onSubmit={handleUpdate}
        />
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: pet ? `Editar ${pet.name}` : "Editar pet" }} />
      {renderContent()}
    </View>
  );
}
