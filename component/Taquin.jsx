import React, { useState } from "react";
import { View, StyleSheet, Modal, Text } from "react-native";
import Title from "./Title";
import TileGrid from "./TileGrid";
import PictureSelector from "./PictureSelector";
import Footer from "./Footer";
import Score from "./Score";

export default function Taquin() {
  const [dimension, setDimension] = useState(0);
  const [score, setScore] = useState(0);
  const [isVictory, setIsVictory] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    const margin = 40;
    const minDim = Math.min(width, height) - margin;
    setDimension(minDim);
  };

  const incrementScore = () => {
    setScore(score + 1);
  };

  const handleVictory = () => {
    setIsVictory(true);
    setModalVisible(true);
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>🏆 WIN WIN 🏆</Text>
          </View>
        </View>
      </Modal>
      <Title />
      <View>
        <Score value={score} />
        <TileGrid
          dimension={dimension}
          onValidMove={incrementScore}
          onVictory={handleVictory}
        />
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
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // fond semi-transparent
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },
  modalText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
});
