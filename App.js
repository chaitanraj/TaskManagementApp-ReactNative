import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image,TextInput,Button } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
import ImageCard from './ImageAndTitle';
import iconImage from "./assets/icon.png";
import { useState } from 'react';

export default function App() {
  const[goalText,setGoaltext]=useState('');
  const[goalsList,setGoalList]=useState([]);

  function handleTextInput(text){
    setGoaltext(text);

  }
  function handleButtonPress(){
    console.log("Button Pressed");
    setGoalList(current=>[...current , goalText]);
    setGoaltext(' ');
    
  }
  return (
    <>
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <TextInput style={styles.textInput} onChangeText={handleTextInput} value={goalText} placeholder='enter goals'/>
        <Button title="Add goal" onPress={handleButtonPress} />
      </View>
      <View>
        <Text>My goals:</Text>
        {goalsList.map((goal,index)=>(
          <Text key={index}>{goal}</Text>
        ))}
      </View>

    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems:'center',
    gap:50
  },
  textContainer:{
    flexDirection:'row',
    marginTop:70,
    width:'80%',
    justifyContent:'space-between'

  },
  textInput:{
    borderColor:'black',
    borderWidth:1,
    width:'70%',
  }
});