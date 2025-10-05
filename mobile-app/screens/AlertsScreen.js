import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Text, Button, Avatar } from 'react-native-paper';
import * as Animatable from 'react-native-animatable';
import { collection, query, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase'; // <- modular import

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'alerts'));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setAlerts(arr.sort((a,b)=> (b.requestedAt?.seconds||0) - (a.requestedAt?.seconds||0)));
    });

    return () => unsub();
  }, []);

  const acceptAlert = async (alertItem) => {
    try {
      await updateDoc(doc(db, 'alerts', alertItem.id), { status: 'accepted' });
      Alert.alert('Accepted', 'You have accepted the alert (demo).');
    } catch (e) {
      console.warn('Accept failed', e);
      Alert.alert('Error', 'Failed to accept alert');
    }
  };

  const renderItem = ({ item }) => {
    const color = item.level === 'critical' ? '#e53935' : item.level === 'low' ? '#f57c00' : '#43a047';
    return (
      <Animatable.View animation="fadeInUp">
        <Card style={[styles.card, {borderLeftColor: color, borderLeftWidth:6}]}>
          <Card.Title
            title={item.nodeId}
            subtitle={item.level?.toUpperCase() || 'ALERT'}
            left={(props) => <Avatar.Text {...props} label={item.nodeId?.slice(0,2).toUpperCase()} />}
            right={() => <Text style={{marginRight:12, color}}>{item.status?.toUpperCase() ?? 'OPEN'}</Text>}
          />
          <Card.Content>
            <Text>Responders: {item.responders ? item.responders.length : 0}</Text>
            {item.responders && item.responders.length > 0 && (
              <Text>Nearest: {item.responders[0].name} ({item.responders[0].distanceKm}km)</Text>
            )}
          </Card.Content>
          <Card.Actions>
            {item.status === 'open' && <Button mode="contained" onPress={() => acceptAlert(item)}>Accept</Button>}
            <Button onPress={() => Alert.alert('Details', JSON.stringify(item, null, 2))}>Details</Button>
          </Card.Actions>
        </Card>
      </Animatable.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={alerts}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={{padding:12}}
        ListEmptyComponent={<Text style={{textAlign:'center', marginTop:20}}>No alerts</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor:'#f4f7fa'},
  card: { marginBottom:12, marginHorizontal:6, borderRadius:10, elevation:2 }
});
