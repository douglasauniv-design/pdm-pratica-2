import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormButton from "../../components/FormButton";
import FormInput from "../../components/FormInput";
import { useAuth } from "../../contexts/AuthContext";
import { getLoginErrorMessage } from "../../helpers/errorMessages";
import { showMessage } from "../../helpers/feedback";
import { hasErrors, LoginFormValues, validateLoginForm } from "../../helpers/validation";
import styles from "./styles";

export default function LoginScreen() {
  const { login } = useAuth();

  const [values, setValues] = useState<LoginFormValues>({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitting, setSubmitting] = useState<boolean>(false);

  const errors = validateLoginForm(values);
  const isValid = !hasErrors(errors);

  const handleLogin = async () => {
    setSubmitting(true);

    try {
      await login(values.email, values.password);
      // Não há router.push aqui: com o token no contexto, o Expo Router troca de fluxo sozinho
    } catch (error) {
      showMessage("Não foi possível entrar", getLoginErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Image
              source={require("../../../assets/images/pet-logo.png")}
              style={styles.logo}
              accessibilityLabel="Logo do Cadastro de Pets"
            />
            <Text style={styles.title}>Cadastro de Pets</Text>
            <Text style={styles.subtitle}>Entre para cuidar da lista dos seus pets</Text>
          </View>

          <View style={styles.card}>
            <FormInput
              label="E-mail"
              placeholder="tutor@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              value={values.email}
              onChangeText={(text) => setValues({ ...values, email: text })}
              onBlur={() => setTouched({ ...touched, email: true })}
              error={touched.email ? errors.email : undefined}
            />

            <FormInput
              label="Senha"
              placeholder="Sua senha"
              secureTextEntry
              autoCapitalize="none"
              textContentType="password"
              value={values.password}
              onChangeText={(text) => setValues({ ...values, password: text })}
              onBlur={() => setTouched({ ...touched, password: true })}
              onSubmitEditing={isValid ? handleLogin : undefined}
              error={touched.password ? errors.password : undefined}
            />

            <FormButton title="Entrar" loading={submitting} disabled={!isValid} onPress={handleLogin} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
