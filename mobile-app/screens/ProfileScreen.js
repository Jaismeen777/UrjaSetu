import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, Alert, StyleSheet } from 'react-native';
import { auth, db } from '../firebase'; // <- modular import
import { updateEmail, updatePassword } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function ProfileScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const user = auth.currentUser;

  useEffect(() => {
    if (user) setEmail(user.email || '');
    // You can fetch more profile info from Firestore if needed
  }, []);

  const handleUpdate = async () => {
    try {
      if (email && email !== user.email) await updateEmail(user, email);
      if (password) await updatePassword(user, password);

      // Optionally update Firestore user doc
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { email });

      Alert.alert("Success", "Profile updated!");
    } catch (error) {
      Alert.alert("Update Error", error.message);
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="New Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Update Profile" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:16 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', padding:12, marginBottom:12, borderRadius:6 }
});
