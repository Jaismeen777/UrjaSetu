import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import * as Animatable from 'react-native-animatable';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase'; // <- modular import

export default function NodeDetailScreen({ route, navigation }) {
  const { node } = route.params;

  const sendAlert = async (level='low') => {
    try {
      await addDoc(collection(db, 'alerts'), {
        nodeId: node.id || node.name,
        level,
        status: 'open',
        locationShared: true,
        requestedAt: serverTimestamp()
      });
      Alert.alert('Alert sent', 'Nearby responders will be notified (demo).');
      navigation.goBack();
    } catch (e) {
      console.warn('Failed to send alert', e);
      Alert.alert('Error', 'Could not send alert');
    }
  };

  return (
    <Animatable.View style={styles.container} animation="fadeInRight">
      <Card style={styles.card}>
        <Card.Title title={node.name} subtitle={node.type.toUpperCase()} />
        <Card.Content>
          <Text style={styles.stat}>Status: {node.status}</Text>
          <Text style={styles.stat}>Generation: {node.generation ?? 0} W</Text>
          <Text style={styles.stat}>Consumption: {node.consumption ?? 0} W</Text>
          <Text style={styles.stat}>Storage: {node.storage ?? 0} Wh</Text>
        </Card.Content>
      </Card>

      {node.type === 'hospital' && (
        <Button mode="contained" style={styles.alertBtn} onPress={() => sendAlert('critical')}>
          Send Emergency Alert
        </Button>
      )}

      {node.type !== 'hospital' && (
        <Button mode="outlined" style={{marginTop:12}} onPress={() => navigation.goBack()}>
          Back
        </Button>
      )}
    </Animatable.View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 16, backgroundColor: '#f4f7fa' },
  card: { borderRadius: 12, padding: 8 },
  stat: { marginVertical: 6, fontSize: 16 },
  alertBtn: { marginTop: 20, backgroundColor: '#e53935' }
});
