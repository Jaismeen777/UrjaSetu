import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function AdminScreen() {
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "nodes"),
      (snapshot) => {
        setNodes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      },
      (err) => console.warn("Firestore read error:", err)
    );

    return () => unsub();
  }, []);

  const resetEnergy = async (id) => {
    try {
      await updateDoc(doc(db, "nodes", id), { energyLevel: 100 });
      Alert.alert("Success", "Energy level reset to 100 kWh");
    } catch (error) {
      console.warn("Reset failed", error);
      Alert.alert("Error", "Could not reset energy level");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <FlatList
        data={nodes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.nodeRow}>
            <Text style={styles.nodeText}>{item.name || item.nodeId}: {item.energyLevel} kWh</Text>
            <Button title="Reset" onPress={() => resetEnergy(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={{textAlign:'center', marginTop:20}}>No nodes found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:'#f4f7fa' },
  title: { fontSize:22, fontWeight:'bold', marginBottom:12 },
  nodeRow: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:12 },
  nodeText: { fontSize:16 }
});
