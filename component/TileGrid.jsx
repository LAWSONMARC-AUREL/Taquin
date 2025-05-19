import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useState } from "react";
import Tile from "./Tile";
export default function TileGrid({ dimension }) {
  const [tilesValues, setTilesValues] = useState([1, 2, 3, 4, 5, 6, 7, 8, 0]);
  const tileSize = dimension / 3;
  return (
    <View
      style={[styles.grid, { width: dimension + 3, height: dimension + 3 }]}
    >
      {/*<Text style={styles.text}>TileGrid</Text>*/}
      {tilesValues.map((val, index) => (
        <Tile key={index} value={val} tileSize={tileSize} />
      ))}
    </View>
  );
}
TileGrid.propTypes = {
  dimension: PropTypes.number.isRequired,
};
const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    borderWidth: 1,
    borderColor: "#000",
    backgroundColor: "#eef5f9",
  },
  text: {
    fontSize: 20,
    color: "#888",
  },
});
