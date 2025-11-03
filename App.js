import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState, useEffect } from 'react';

var text_st = {
  fontSize: 60,
  padding: 10,

}

export default function App() {
  const [hh, sethh] = useState("");
  const [mm, setmm] = useState("");
  const [ss, setss] = useState("");
  const [ap, setap] = useState("");

  useEffect(function () {
    setInterval(run_everysec, 1000);
  }, []);

  function run_everysec() {
    var d = new Date();
    sethh(d.getHours());
    setmm(d.getMinutes());
    setss(d.getSeconds());

    if (d.getHours() < 12) setap("am");
    else setap("pm");
  }

  return (
    <View style={{ paddingTop: 30, flexDirection: 'row'}}>
      <Text style={text_st}><Text style={{fontWeight: 'bold'}}>{hh}:{mm}</Text>:{ss} {ap}</Text>
    </View>
  );
}
