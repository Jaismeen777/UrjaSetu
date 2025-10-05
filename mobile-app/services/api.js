import firestore from '@react-native-firebase/firestore';

export const getNodes = async () => {
  const snapshot = await firestore().collection("nodes").get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
