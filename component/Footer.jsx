import { View, Button, StyleSheet } from "react-native";
import PropTypes from "prop-types";

export default function Footer({ onNew, onReset }) {
  return (
    <View style={styles.container}>
      <Button title="NEW" onPress={onNew} color="#2196F3" />
      <Button title="RESET" onPress={onReset} color="#2196F3" />
    </View>
  );
}
Footer.propTypes = {
  onNew: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "80%",
    marginTop: 20,
  },
});
