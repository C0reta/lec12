import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState, useEffect } from 'react';

var text_st = {
  fontSize: 20,
  padding: 10,

}

export default function App() {
  const [d, setd] = useState(0);

  useEffect(function () {
    setInterval(run_everysec, 1000);
  }, []);

  function run_everysec() {
    var now = new Date();
    setd(now);
  }

  return (
    <View style={{ paddingTop: 30 }}>
      <Text style={text_st}>{d.toString()}</Text>
    </View>
  );
}
