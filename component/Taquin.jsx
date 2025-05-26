import React, { useState } from "react";
import { View, StyleSheet, Modal, Text, Pressable} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import TileGrid from "./TileGrid";
import PictureSelector from "./PictureSelector";
import Footer from "./Footer";
import Score from "./Score";

export default function Taquin() {
  const [dimension, setDimension] = useState(0);
  const [score, setScore] = useState(0);
  const [isVictory, setIsVictory] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [gameId, setGameId] = useState(false);
  const [isReset, setIsReset] = useState(false);
  const [sourcePicture, setSourcePicture] = useState({
    uri: "https://www.freedigitalphotos.net/images/img/homepage/87357.jpg"
  });

  const onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    const margin = 40;
    const minDim = Math.min(width, height) - margin;
    setDimension(minDim);
  };

  const incrementScore = () => {
    setScore(score + 1);
  };

  const handleVictory = (initialeState) => {
    setIsVictory(true);
    setModalVisible(true);
    saveScore(score);
  };

  const newGame = () => {
    setScore(0);
    setIsVictory(false);
    setGameId(!gameId);
  };
  const resetGame = () => {
    setScore(0);
    setIsVictory(false);
    setIsReset(!isReset);
  };

  const onSelect = (newImage) => {
    setSourcePicture(newImage);
    setScore(0);
    setIsVictory(false);
    setGameId(!gameId);
  };

  const saveScore = async (newScore,initialState) => {
    const key = "taquin_scores";
    try {
      const data = await AsyncStorage.getItem(key);
      let scores = data ? JSON.parse(data) : [];

      if (!scores.includes(newScore)) {
        scores.push(newScore);
        scores.sort((a, b) => a - b);
        scores = scores.slice(0, 5);
        await AsyncStorage.setItem(key, JSON.stringify(scores));
      }
    } catch (e) {
      console.error("Erreur enregistrement score", e);
    }
  };


  return (
    <View style={styles.container} onLayout={onLayout}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalContainer}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>🏆 WIN WIN 🏆</Text>
          </View>
        </Pressable>
      </Modal>
      <View>
        <Score value={score} />
        {isVictory ? (
          <Image
            source={sourcePicture}
            style={{ width: dimension, height: dimension, resizeMode: "cover" }}
          />
        ) : (
          <TileGrid
            dimension={dimension}
            onValidMove={incrementScore}
            onVictory={handleVictory}
            gameId={gameId}
            isReset={isReset}
            sourcePicture={sourcePicture}
          />
        )}
      </View>
      <PictureSelector onSelect={onSelect} />
      <Footer onNew={newGame} onReset={resetGame} />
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
