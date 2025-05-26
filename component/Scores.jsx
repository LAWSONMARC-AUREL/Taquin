import React, { useEffect, useState } from "react";
import { Button, Modal, Pressable, View, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Scores() {
  const [scores, setScores] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const SCORES_KEY = "taquin_scores";

  const loadScores = async () => {
    try {
      const json = await AsyncStorage.getItem(SCORES_KEY);
      if (json != null) {
        setScores(JSON.parse(json));
      }
    } catch (e) {
      console.error("Erreur chargement scores", e);
    }
  };

  const clearScores = async () => {
    try {
      await AsyncStorage.removeItem(SCORES_KEY);
      setScores([]);
    } catch (e) {
      console.error("Erreur suppression scores", e);
    }
  };

  const confirmClear = () => {
    setShowModal(true);
  };

  const handleConfirm = () => {
    clearScores();
    setShowModal(false);
  };

  const handleCancel = () => {
    setShowModal(false);
  };

  useEffect(() => {
    loadScores();
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      {scores.length === 0 ? (
        <Text>Aucun score enregistré.</Text>
      ) : (
        scores.map((item, index) => (
          <Text key={index}>
            Grille {item.dimension}x{item.dimension} : {item.score} coups
          </Text>
        ))
      )}
      <Pressable onPress={confirmClear} style={{ marginTop: 20 }}>
        <Text style={{ color: "red" }}>🗑️ Réinitialiser les scores</Text>
      </Pressable>
      <Modal visible={showModal} transparent={true} animationType="none">
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#00000088",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              padding: 20,
              width: 250,
              alignItems: "center",
            }}
          >
            <Text>Supprimer tous les scores ?</Text>
            <View style={{ marginTop: 20 }}>
              <Button title="Oui" onPress={handleConfirm} />
              <Button title="Annuler" onPress={handleCancel} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
