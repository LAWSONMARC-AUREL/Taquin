import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Tile from "./Tile";

function getNeighbors(index) {
  const neighborsList = [];
  if (index % 3 !== 0) neighborsList.push(index - 1);
  if (index % 3 !== 2) neighborsList.push(index + 1);
  if (index - 3 >= 0) neighborsList.push(index - 3);
  if (index + 3 < 9) neighborsList.push(index + 3);
  return neighborsList;
}
function shuffleTiles(tilesValues) {
  let shuffledTiles = [...tilesValues];
  let emptyTile = shuffledTiles.indexOf(0);
  for (let i = 0; i < 1; i++) {
    const voisins = getNeighbors(emptyTile);
    const randomNeighbor = voisins[Math.floor(Math.random() * voisins.length)];
    let temp = shuffledTiles[emptyTile];
    shuffledTiles[emptyTile] = shuffledTiles[randomNeighbor];
    shuffledTiles[randomNeighbor] = temp;
    emptyTile = randomNeighbor;
  }
  return shuffledTiles;
}
export default function TileGrid({
  dimension,
  onValidMove,
  onVictory,
  gameId,
  isReset,
  sourcePicture,
}) {
  const solvedState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  const [initialStateTiles, setInitialStateTiles] = useState(
    shuffleTiles(solvedState),
  );

  const [tilesValues, setTilesValues] = useState(initialStateTiles);

  useEffect(() => {
    if (tilesValues.every((val, index) => val === solvedState[index])) {
      onVictory(initialStateTiles);
    }
  }, [tilesValues]);

  useEffect(() => {
    const newInitial = shuffleTiles(solvedState);
    setInitialStateTiles(newInitial);
    setTilesValues(newInitial);
  }, [gameId]);

  useEffect(() => {
    setTilesValues(initialStateTiles);
  }, [isReset]);

  const tileSize = dimension / 3;
  const tilePress = (tileNumber) => {
    const indexTile = tilesValues.indexOf(tileNumber);
    const indexEmpty = tilesValues.indexOf(0);

    const neighbors = getNeighbors(indexEmpty);
    if (neighbors.includes(indexTile)) {
      const newTiles = [...tilesValues];
      const temp = newTiles[indexEmpty];
      newTiles[indexEmpty] = newTiles[indexTile];
      newTiles[indexTile] = temp;
      onValidMove();
      setTilesValues(newTiles);
    }
  };

  return (
    <View
      style={[styles.grid, { width: dimension + 3, height: dimension + 3 }]}
    >
      {/*<Text style={styles.text}>TileGrid</Text>*/}
      {tilesValues.map((val, index) => (
        <TouchableOpacity
          style={{ width: tileSize, height: tileSize }}
          key={index}
          onPress={() => tilePress(val)}
        >
          <Tile sourcePicture={sourcePicture} value={val} tileSize={tileSize} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
TileGrid.propTypes = {
  dimension: PropTypes.number.isRequired,
  gameId: PropTypes.bool.isRequired,
  isReset: PropTypes.bool.isRequired,
  onValidMove: PropTypes.func.isRequired,
  onVictory: PropTypes.func.isRequired,
  sourcePicture: PropTypes.oneOfType([PropTypes.number, PropTypes.object]),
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
