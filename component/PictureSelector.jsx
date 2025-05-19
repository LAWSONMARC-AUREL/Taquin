import { Button, StyleSheet, View } from "react-native";

export default function PictureSelector() {
  return (
    <View style={styles.container}>
      <Button title="PICTURE SELECTOR" onPress={() => {}} color="#2196F3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
});
