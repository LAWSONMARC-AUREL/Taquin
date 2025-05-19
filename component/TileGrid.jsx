import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
export default function TileGrid({ dimension }) {
  return (
    <View style={[styles.grid, { width: dimension, height: dimension }]}>
      <Text style={styles.text}>TileGrid</Text>
    </View>
  );
}
TileGrid.propTypes = {
  dimension: PropTypes.number.isRequired,
};
const styles = StyleSheet.create({
  grid: {
    borderWidth: 1,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eef5f9",
    marginVertical: 10,
  },
  text: {
    fontSize: 20,
    color: "#888",
  },
});
