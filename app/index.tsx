import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function index() {
    
    const router = useRouter()

  return (
    <SafeAreaView style={{width:'100%', height:'100%', justifyContent: 'center',backgroundColor: 'lightblue'}}>
      <View style={{ backgroundColor:'white',width:'auto',height:'auto'}}>
      <Text style={{fontSize: 24,fontWeight: 600, textAlign: 'center',margin: 5,backgroundColor:'white',width:'auto',height:'auto'}}>เครื่องคิดพื้นที่สี่เหบี่ยมจัตุรัสเเละหน้าเส้นรอบรูปทรงสี่เเหลี่ยมด้านขนาน</Text>
      <View style={{margin:10}}>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/cal")}/>
      </View>
      <View style={{margin:10}}>
      <Button title='หน้าเส้นรอบรูปทรงสี่เหลี่ยมด้านขนาน' onPress={() => router.navigate("/work10")}/>
      </View>
      </View>
    </SafeAreaView>
  )
}