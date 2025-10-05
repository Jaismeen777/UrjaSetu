import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from "react-native-chart-kit";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from '../firebase'; // <- modular import

export default function AnalyticsScreen() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "nodes"),
      (snapshot) => {
        const energyData = snapshot.docs.map(doc => doc.data().energyLevel || 0);
        setData(energyData);
      },
      (err) => {
        console.warn("Firestore read error:", err);
      }
    );

    return () => unsub();
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>
        Energy Analytics
      </Text>
      <LineChart
        data={{
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
          datasets: [{ data }]
        }}
        width={Dimensions.get("window").width - 32} 
        height={220}
        yAxisSuffix=" kWh"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(34, 139, 34, ${opacity})`,
          labelColor: () => "#555",
        }}
        style={{ borderRadius: 8 }}
      />
    </View>
  );
}
