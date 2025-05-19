import { Text, View, StyleSheet } from "react-native";

export default function Title() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon taquin</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: "#888",
    width: "100%",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
  },
});
