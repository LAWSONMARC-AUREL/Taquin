import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useState } from "react";
import Tile from "./Tile";
function shuffleTiles(tilesValues) {
  let shuffledTiles = [...tilesValues];
  let emptyTile = shuffledTiles.indexOf(0);
  // liste des voisins
  const neighbors = () => {
    let neighborsList = [];
    if (emptyTile % 3 !== 0) neighborsList.push(emptyTile - 1);
    if (emptyTile % 3 !== 2) neighborsList.push(emptyTile + 1);
    if (emptyTile - 3 >= 0) neighborsList.push(emptyTile - 3);
    if (emptyTile + 3 < 9) neighborsList.push(emptyTile + 3);
    return neighborsList;
  };
  for (let i = 0; i < 100; i++) {
    const voisins = neighbors();
    const randomNeighbor = voisins[Math.floor(Math.random() * voisins.length)];
    let temp = shuffledTiles[emptyTile];
    shuffledTiles[emptyTile] = shuffledTiles[randomNeighbor];
    shuffledTiles[randomNeighbor] = temp;
    emptyTile = randomNeighbor;
  }
  return shuffledTiles;
}
export default function TileGrid({ dimension }) {
  const [tilesValues, setTilesValues] = useState(
    shuffleTiles([1, 2, 3, 4, 5, 6, 7, 8, 0]),
  );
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
