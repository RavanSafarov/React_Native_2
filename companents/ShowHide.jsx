import { useState } from 'react';
import {StyleSheet, Pressable, Text, View } from 'react-native';

export default function ShowHide(){
    const [show,setShow] = useState(true)
    return(
        <View style={styles.container}>
            <Text>{show ? "Hello my name is Ravan" : " "}</Text>
        <Pressable onPress={()=>setShow(show ?  false : true)} style={styles.button}>
            <Text>{show ? "Hide" : "Show"}</Text>
        </Pressable>
        </View>
        
    );
}
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingTop: 10,
    alignItems: 'center'
  },
  button: {
    justifyContent: 'center',
    paddingTop: 10,
    paddingBottom: 10,
    alignItems: 'center'
  },
});