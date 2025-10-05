import React, { useEffect, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase"; // adjust path relative to HistoryScreen.js


export default function MapScreen() {
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    // Reference to the "nodes" collection
    const nodesRef = collection(db, "nodes");

    // Real-time listener
    const unsubscribe = onSnapshot(nodesRef, (snapshot) => {
      const nodesData = snapshot.docs.map(doc => doc.data());
      setNodes(nodesData);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: 28.6,
        longitude: 77.2,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5
      }}
    >
      {nodes.map((node, idx) => (
        <Marker
          key={idx}
          coordinate={{ latitude: node.lat, longitude: node.lng }}
          title={node.type}
        />
      ))}
    </MapView>
  );
}
