import AsyncStorage from "@react-native-async-storage/async-storage";

// Helper da aula de Async Storage: converte os valores para texto ao salvar e de volta ao ler

const setString = async (key: string, value: string) => {
  await AsyncStorage.setItem(key, value);
};

const getString = async (key: string, defaultValue?: string) => {
  const val = await AsyncStorage.getItem(key);
  return val || defaultValue || null;
};

const setObject = async <T>(key: string, value: T) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

const getObject = async <T>(key: string, defaultValue?: T): Promise<T | null> => {
  const val = await AsyncStorage.getItem(key);

  if (val != null) {
    return JSON.parse(val);
  }

  if (defaultValue) {
    return defaultValue;
  }

  return null;
};

// Acrescentado para o logout: apaga uma chave salva
const remove = async (key: string) => {
  await AsyncStorage.removeItem(key);
};

const AsyncStorageHelper = {
  setString,
  getString,
  setObject,
  getObject,
  remove,
};

export default AsyncStorageHelper;
