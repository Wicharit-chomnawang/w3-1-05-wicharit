import { View, Text, Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function cal() {
    
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

    function CalArea() {
        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView style={{width:'100%', height:'100%', justifyContent: 'center',backgroundColor: 'lightblue'}}>
      <View style={{width:'100%',height:'auto',backgroundColor:'white',padding: 25}}>
      <Text style={{fontSize: 25,textAlign:'center'}}>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      
      <Text style={{textAlign:'center'}}>[ขนานของด้าน : {side}]  [พื้นที่สี่เหลี่ยม : {area}] </Text>
      </View>
      <TextInput 
            style={{borderWidth: 1, margin: 15,backgroundColor:'white'}} 
            placeholder='กรอกขนานของด้าน'
            value={side.toString()}
            onChangeText={(e) => setSide(Number(e))}
      />
      <View style={{margin:5}}>
      <Button title='คำนวณ' onPress={() => CalArea()}/>
        </View>
        <View style={{margin:5}}>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
        </View>
    </SafeAreaView>
  )
}