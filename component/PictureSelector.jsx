import React from "react";
import { View, Button, Alert, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function PictureSelector({ onSelect }) {
  const handleImageSelection = () => {
    Alert.alert(
      "Choisir une image",
      "Quelle source souhaitez-vous utiliser ?",
      [
        {
          text: "GALERY",
          onPress: pickImage,
        },
        {
          text: "CAMERA",
          onPress: takePhoto,
        },
        {
          text: "CANCEL",
          style: "cancel",
        },
      ]
    );
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission requise",
        "Autorise l'accès à la galerie pour sélectionner une image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      onSelect({ uri: result.assets[0].uri });
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission requise",
        "Autorise l'accès à la caméra pour prendre une photo."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      onSelect({ uri: result.assets[0].uri });
    }
  };

  return (
    <View style={styles.container}>
      <Button
        title="PICTURE SELECTOR"
        onPress={handleImageSelection}
        color="#2196F3"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
});
