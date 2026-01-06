import { View, Text, Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function work() {
    
    const router = useRouter()
    const [side1, setSide1] = useState(0)
    const [side2, setSide2] = useState(0)
    const [area, setArea] = useState(0)

    function CalArea() {
        var result = 2*(side1 + side2)
        setArea(result)
    }

  return (
    <SafeAreaView style={{width:'100%', height:'100%', justifyContent: 'center',backgroundColor: 'lightblue'}}>
      <View style={{width:'100%',height:'auto',backgroundColor:'white'}}>
      <Text style={{fontSize: 22,textAlign:'center'}}>คำนวณเส้นรอบรูปทรงสี่เหลี่ยมด้านขนาน</Text>
      <Text style={{textAlign:'center'}}>[ขนานของด้าน1 : {side1} ][ ขนานของด้าน2 : {side2} ][ เส้นรอบรูปทรงสี่เหลี่ยม : {area} ]</Text>
      </View>
      <TextInput 
            style={{borderWidth: 1, margin: 15,backgroundColor:'white'}} 
            placeholder='กรอกขนานของด้าน'
            value={side1.toString()}
            onChangeText={(e) => setSide1(Number(e))}
      />
      <TextInput 
            style={{borderWidth: 1, margin: 15,backgroundColor:'white'}} 
            placeholder='กรอกขนานของด้าน'
            value={side2.toString()}
            onChangeText={(e) => setSide2(Number(e))}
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