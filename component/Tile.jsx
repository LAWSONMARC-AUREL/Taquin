import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import PropTypes from "prop-types";

export default function Tile({ tileSize, value, sourcePicture }) {
  // if (value === 0) {
  //   return <View style={[styles.tile, { width: tileSize, height: tileSize }]} />;
  // }

  const col = (value === 0 ? 8 : value - 1) % 3;
  const row = Math.floor((value === 0 ? 8 : value - 1) / 3);
  const offsetX = -col * tileSize;
  const offsetY = -row * tileSize;

  return (
    <View
      style={[
        styles.tile,
        {
          width: tileSize,
          height: tileSize,
          overflow: "hidden",
        },
      ]}
    >
      <Image
        source={sourcePicture}
        style={{
          width: tileSize * 3,
          height: tileSize * 3,
          position: "absolute",
          left: offsetX,
          top: offsetY,
          opacity: value === 0 ? 0.25 : 1,
        }}
      />
      <Text style={styles.text}>{value}</Text>
    </View>
  );
}

Tile.propTypes = {
  tileSize: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
  sourcePicture: PropTypes.oneOfType([PropTypes.number, PropTypes.object]),
};

const styles = StyleSheet.create({
  tile: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  text: {
    fontSize: 14,
    color: "#333",
    fontWeight: "bold",
    margin: 4,
  },
});
