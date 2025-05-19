import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";

export default function Tile({ tileSize, value }) {
  if (value === 0) {
    return (
      <View style={[styles.tile, { width: tileSize, height: tileSize }]} />
    );
  }

  return (
    <View style={[styles.tile, { width: tileSize, height: tileSize }]}>
      <Text style={styles.text}>{value}</Text>
    </View>
  );
}

Tile.propTypes = {
  tileSize: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
  tile: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#cce5ff",
  },
  text: {
    fontSize: 24,
    color: "#333",
    fontWeight: "bold",
  },
});
