import { View, Button, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Button title="NEW" onPress={() => {}} color="#2196F3" />
      <Button title="RESET" onPress={() => {}} color="#2196F3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "80%",
    marginTop: 20,
  },
});
