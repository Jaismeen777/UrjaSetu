import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import NodeCard from '../components/NodeCard';
import * as Animatable from 'react-native-animatable';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../firebase'; // <- modular import

export default function DashboardScreen({ navigation }) {
  const [nodes, setNodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'nodes'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setNodes(data);
        setLoading(false);
      },
      (err) => {
        console.warn('Firestore read error:', err);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  if (loading) return <ActivityIndicator style={{flex:1}} size="large" />;

  return (
    <SafeAreaView style={{flex:1, backgroundColor:'#f4f7fa'}}>
      <Animatable.View animation="fadeInUp" style={styles.container}>
        <Text style={styles.title}>Community Microgrid</Text>
        <ScrollView contentContainerStyle={{paddingBottom: 40}}>
          {nodes.map(node => (
            <NodeCard
              key={node.id}
              node={node}
              onPress={() => navigation.navigate('NodeDetail', { node })}
            />
          ))}
        </ScrollView>
      </Animatable.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12, color: '#222' }
});
