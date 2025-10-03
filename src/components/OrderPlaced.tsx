import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';
import { theme } from '../theme';

export default function OrderPlaced({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.title}>¡Pedido realizado exitosamente!</Text>
          <Text style={styles.text}>
            Gracias por elegir nuestros servicios. Su pedido se ha realizado correctamente.
          </Text>
          <Pressable onPress={onClose} style={styles.btn}>
            <Text style={{ color: '#0b0f12', fontWeight: '800' }}>Ok</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: '#00000088', alignItems: 'center', justifyContent: 'center' },
  box: { backgroundColor: theme.colors.card, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.border, width: '84%', padding: 16 },
  title: { color: theme.colors.text, fontWeight: '800', fontSize: 16, marginBottom: 8 },
  text: { color: theme.colors.textDim },
  btn: { marginTop: 16, backgroundColor: theme.colors.primary, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
});
