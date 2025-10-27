import React, { useState } from "react";
import { View, Text, Modal, StyleSheet, Button } from "react-native";
import * as Animatable from "react-native-animatable";

export default function DeletedPop({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Animatable.View
          animation="zoomIn"
          duration={300}
          style={styles.popup}
        >
          <Text style={styles.popupText}>🎉 Task Deleted Successfully!</Text>
          <Button title="Close" onPress={onClose} />
        </Animatable.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  popupText: {
    fontSize: 18,
    marginBottom: 10,
  },
});
