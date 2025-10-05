import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import * as Animatable from 'react-native-animatable';
import { collection, query, onSnapshot, doc, updateDoc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase'; // <- modular import

export default function TransfersScreen() {
  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'transfers'));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setTransfers(arr.sort((a,b)=> (b.acceptedAt?.seconds||0) - (a.acceptedAt?.seconds||0)));
    });
    return () => unsub();
  }, []);

  const markDone = async (t) => {
    try {
      await updateDoc(doc(db, 'transfers', t.id), { status: 'done' });

      // credit points to responder
      const userRef = doc(db, 'users', t.responderId);
      const u = await getDoc(userRef);
      const prev = u.exists() ? (u.data().points || 0) : 0;

      if (u.exists()) {
        await updateDoc(userRef, { points: prev + 10 });
      } else {
        await setDoc(userRef, { points: 10, name: t.responderId });
      }

      Alert.alert('Resolved', 'Transfer marked done and points credited (demo).');
    } catch (e) {
      console.warn('Resolve failed', e);
      Alert.alert('Error', 'Could not resolve transfer');
    }
  };

  const renderItem = ({ item }) => (
    <Animatable.View animation="fadeInUp">
      <Card style={styles.card}>
        <Card.Title title={`${item.fromNode} → ${item.toNode}`} subtitle={`Status: ${item.status}`} />
        <Card.Content>
          <Text>Responder: {item.responderId}</Text>
          <Text>Accepted: {item.acceptedAt ? new Date(item.acceptedAt.seconds * 1000).toLocaleString() : '-'}</Text>
        </Card.Content>
        <Card.Actions>
          {item.status !== 'done' && <Button mode="contained" onPress={() => markDone(item)}>Mark Done</Button>}
        </Card.Actions>
      </Card>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={transfers}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={{ textAlign:'center', marginTop:20 }}>No transfers yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#f4f7fa' },
  card: { marginBottom:12, marginHorizontal:6, borderRadius:10, elevation:2 }
});
