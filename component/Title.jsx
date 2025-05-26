import { Text, View, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Title({ onPressLogo }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon taquin</Text>
      <Pressable onPress={onPressLogo} style={styles.icon}>
        <Ionicons name="information-circle-outline" size={24} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    padding: 10,
    backgroundColor: "#888",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    color: "#fff",
  },
  icon: {
    padding: 5,
  },
});
