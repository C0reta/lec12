import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState, useEffect } from 'react';

var text_st = {
  width: 100,
  fontSize: 30,
  backgroundColor: 'lightgray',
  padding: 10,
  margin: 20
}

export default function App() {
  const [val, setval] = useState(0);

  useEffect(function () {
    console.log("this is side effect", val);
  }, []);

  return (
    <View style={{ marginTop: 30, alignItems: 'center' }}>
      <Text style={text_st}>{val}</Text>
      <Button title="Count Up" onPress={function () {
        setval(val + 1)
      }} />
      <Button title="Count Down" onPress={function () {
        setval(val - 1)
      }} />
    </View>
  );
}
