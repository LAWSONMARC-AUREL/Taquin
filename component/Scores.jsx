import React, { useEffect, useState } from "react";
import { Button, Modal, Pressable, View, Text, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Scores() {
  const [scores, setScores] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const loadScores = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const stores = await AsyncStorage.multiGet(keys);

      const parsedScores = stores
        .map(([key, value]) => {
          try {
            const score = JSON.parse(value);
            return { key, score };
          } catch (e) {
            console.warn(`Erreur parsing JSON pour la clé ${key}:`, e);
            return null;
          }
        })
        .filter((item) => item !== null);

      setScores(parsedScores);
    } catch (e) {
      console.error("Erreur chargement scores", e);
    }
  };

  const clearScores = async () => {
    try {
      await AsyncStorage.clear();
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

  console.log(scores);
  return (
    <View style={styles.container}>
      {scores.length === 0 ? (
        <Text style={styles.emptyText}>Aucun score enregistré.</Text>
      ) : (
        <FlatList
          data={scores}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => (
            <Text style={styles.scoreItem}>
              Configuration : {item.key} | Score : {item.score}
            </Text>
          )}
        />
      )}

      <Pressable onPress={confirmClear}>
        <Text style={{ alignSelf: "center", fontWeight: "bold", color: "red" }}>
          Réinitialiser les scores
        </Text>
      </Pressable>

      <Modal visible={showModal} transparent={true} animationType="none">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Supprimer tous les scores ?</Text>
            <View style={styles.modalButtons}>
              <Button title="Oui" onPress={handleConfirm} />
              <Button title="Annuler" onPress={handleCancel} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000088",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    width: 250,
    alignItems: "center",
    borderRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: "100%",
    gap: 10,
  },
});
