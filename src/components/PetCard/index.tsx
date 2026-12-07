import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Colors } from "../../constants/Colors";
import { formatAge } from "../../helpers/petConverter";
import { Pet } from "../../types/Pet";
import styles from "./styles";

type PetCardProps = {
  pet: Pet;
  onPress: () => void;
  onDelete: () => void;
  deleting?: boolean;
};

export default function PetCard({ pet, onPress, onDelete, deleting = false }: PetCardProps) {
  return (
    <View style={styles.card}>
      {/* Área principal: um toque abre a edição */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Editar ${pet.name}`}
        onPress={onPress}
        style={({ pressed }) => [styles.main, pressed && styles.mainPressed]}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{pet.name.charAt(0).toUpperCase()}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {pet.name}
          </Text>
          <Text style={styles.details} numberOfLines={1}>
            {pet.species} · {formatAge(pet.age)}
          </Text>

          <View style={[styles.badge, pet.vaccinated ? styles.badgeOk : styles.badgePending]}>
            <Text style={[styles.badgeText, pet.vaccinated ? styles.badgeTextOk : styles.badgeTextPending]}>
              {pet.vaccinated ? "Vacinação em dia" : "Vacinação pendente"}
            </Text>
          </View>
        </View>
      </Pressable>

      {/* Lixeira: vira um indicador de carregamento enquanto o DELETE não termina */}
      <View style={styles.side}>
        {deleting ? (
          <ActivityIndicator color={Colors.danger} accessibilityLabel={`Excluindo ${pet.name}`} />
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Excluir ${pet.name}`}
            onPress={onDelete}
            hitSlop={8}
            style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}
          >
            <Ionicons name="trash-outline" size={20} color={Colors.danger} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
