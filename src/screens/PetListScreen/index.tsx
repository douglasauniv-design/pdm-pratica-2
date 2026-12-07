import { router, Stack, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyState from "../../components/EmptyState";
import FormButton from "../../components/FormButton";
import HeaderButton from "../../components/HeaderButton";
import LoadingView from "../../components/LoadingView";
import PetCard from "../../components/PetCard";
import { Colors } from "../../constants/Colors";
import { useAuth } from "../../contexts/AuthContext";
import { getErrorMessage } from "../../helpers/errorMessages";
import { confirmAction, showMessage } from "../../helpers/feedback";
import { deletePet, listPets } from "../../services/petService";
import { Pet } from "../../types/Pet";
import styles from "./styles";

export default function PetListScreen() {
  const { user, logout } = useAuth();

  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // GET: busca os pets do usuário no servidor
  const loadPets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await listPets();
      setPets(data);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      showMessage("Não foi possível carregar os pets", message);
    } finally {
      setLoading(false);
      setLoadedOnce(true);
      setRefreshing(false);
    }
  }, []);

  // Busca ao abrir a tela e toda vez que ela volta a aparecer (depois de cadastrar ou editar)
  useFocusEffect(
    useCallback(() => {
      loadPets();
    }, [loadPets]),
  );

  // Puxar a lista para baixo também recarrega
  const handleRefresh = () => {
    setRefreshing(true);
    loadPets();
  };

  const handleEdit = (pet: Pet) => {
    router.push({ pathname: "/pets/[id]", params: { id: pet.id } });
  };

  // DELETE: pede confirmação, remove no servidor e depois tira o pet da tela
  const handleDelete = async (pet: Pet) => {
    const confirmed = await confirmAction(
      "Excluir pet",
      `Deseja mesmo excluir ${pet.name}? Essa ação não pode ser desfeita.`,
      "Excluir",
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(pet.id);

    try {
      await deletePet(pet.id);
      setPets((current) => current.filter((item) => item.id !== pet.id));
    } catch (err) {
      showMessage("Não foi possível excluir", getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const firstName = user?.name ? user.name.split(" ")[0] : user?.email;
  const countLabel = pets.length === 1 ? "1 pet cadastrado" : `${pets.length} pets cadastrados`;

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <Stack.Screen
        options={{
          title: "Meus pets",
          headerRight: () => <HeaderButton title="Sair" icon="log-out-outline" onPress={logout} />,
        }}
      />

      <View style={styles.summary}>
        <Text style={styles.greeting}>Olá, {firstName}!</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.count}>{loadedOnce ? countLabel : "Buscando seus pets..."}</Text>
          {/* Recarregando com a lista já na tela: um indicador pequeno basta */}
          {loading && loadedOnce ? <ActivityIndicator size="small" color={Colors.primary} /> : null}
        </View>
      </View>

      {!loadedOnce ? (
        <LoadingView message="Carregando seus pets..." />
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PetCard
              pet={item}
              deleting={deletingId === item.id}
              onPress={() => handleEdit(item)}
              onDelete={() => handleDelete(item)}
            />
          )}
          ListEmptyComponent={
            error ? (
              <EmptyState
                icon="cloud-offline-outline"
                tone="error"
                title="Não foi possível carregar"
                message={error}
                actionLabel="Tentar de novo"
                onAction={loadPets}
              />
            ) : (
              <EmptyState
                icon="paw-outline"
                title="Nenhum pet cadastrado"
                message="Toque em Novo pet para cadastrar o primeiro."
              />
            )
          }
          refreshing={refreshing}
          onRefresh={handleRefresh}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />
      )}

      <View style={styles.footer}>
        <View style={styles.footerContent}>
          <FormButton title="Novo pet" onPress={() => router.push("/pets/new")} />
        </View>
      </View>
    </SafeAreaView>
  );
}
