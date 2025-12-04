import { GestureResponderEvent, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Button({title, type, onPress}:{title: string; type:"top"|"right"|"number"; onPress: (event: GestureResponderEvent) => void;}) {
  return (
    <TouchableOpacity style={[styles.button, type=="top"? {backgroundColor:'#7F67F0'} : type=="right" ? {backgroundColor:'orange'} : {backgroundColor:'#F2EEED'}]} onPress={onPress}>
        <Text style={{fontSize: 25, color: 'black'}}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    button:{
        height:60,
        width:60,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    }
});