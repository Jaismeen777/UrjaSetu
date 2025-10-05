import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function NodeCard({ node, onPress }) {
  const iconMap = { house: 'home', hospital: 'hospital', college: 'school', vehicle: 'car-electric' };
  const colorMap = { surplus: '#4caf50', low: '#f44336', normal: '#2196f3' };
  const statusColor = colorMap[node.status] || '#607d8b';

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Title
        title={node.name}
        subtitle={node.type}
        left={(props) => <Icon {...props} name={iconMap[node.type] || 'home'} size={32} color={statusColor} />}
        right={() => <Text style={{marginRight:12, color: statusColor, fontWeight:'700'}}>{(node.status||'').toUpperCase()}</Text>}
      />
      <Card.Content>
        <Text>Generation: {node.generation ?? 0} W</Text>
        <Text>Consumption: {node.consumption ?? 0} W</Text>
        <Text>Storage: {node.storage ?? 0} Wh</Text>
        <ProgressBar progress={Math.min((node.storage||0) / 10000, 1)} style={{marginTop:8}} color={statusColor} />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12, borderRadius: 12, elevation: 3, backgroundColor: '#fff' }
});
