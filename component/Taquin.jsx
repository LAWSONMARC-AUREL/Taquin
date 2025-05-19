import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Title from "./Title";
import TileGrid from "./TileGrid";
import PictureSelector from "./PictureSelector";
import Footer from "./Footer";
import Score from "./Score";

export default function Taquin() {
  const [dimension, setDimension] = useState(0);

  const onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    const margin = 40;
    const minDim = Math.min(width, height) - margin;
    setDimension(minDim);
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <Title />
      <View>
        <Score value={42} />
        <TileGrid dimension={dimension} />
      </View>
      <PictureSelector />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#f5fcff",
    alignItems: "center",
  },
});
