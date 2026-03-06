import React from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {

  const klik = () => {
    alert("Pozdrav iz React Native aplikacije!");
  };

  return (
    <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
      <Text>Hello React Native!</Text>
      <Button title="Klikni me" onPress={klik} />
    </View>
  );
}