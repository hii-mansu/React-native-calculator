import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Button from './Button'

export default function Calculator() {
  const [showValue, setShowValue] = useState('0');
  const [showTop, setShowTop] = useState('0');
  const [showOp, setShowOp] = useState('');
  const handleClick = (btn:string) => {
    if (btn === "CC") {
    setShowValue("0");
    setShowTop("0");
    setShowOp('')
    return;
  }
  if (btn === "C") {
    setShowValue(prev => prev.slice(0, -1) || "0");
    return;
  }
  if(btn === "="){
    setShowValue( ((eval(showTop + (showOp || "+") + showValue)).toFixed(1)).toString() );
    setShowTop('0');
    setShowOp('')
    return;
  }
     setShowValue(prev => (prev === "0" ? btn : prev + btn));
  }

  const operetorHandle = (op: string)=>{
    if(showTop === "0" || showTop === ""){
      setShowTop(showValue);
      setShowValue("0");
    }
    switch(op){
      case '+':{
        {/*setShowOp('+');
        if(showTop === "0" || showTop === ''){
          setShowTop(showValue)
        }else{
          setShowTop((Number(showTop) + Number(showValue)).toString());
        }
        setShowValue('0');*/}
        setShowOp((op).toString());
        return;
      }

      case '-':{
        setShowOp((op).toString());
        return;
      }

      case '*':{
        setShowOp((op).toString());
        return;
      }

      case '/':{
        setShowOp((op).toString());
        return;
      }

      case '%':{
        setShowOp((op).toString());
        return;
      }
    }
  }

  /*const handleTotal = ()=>{
    setShowValue( (eval(showTop + showOp + showValue)).toString() );
    setShowTop('0');
    setShowOp('')
  }*/
  return (
    <View style={Styles.container}>
      <View style={Styles.display}>
        <Text style={{ fontSize: 40, fontWeight: '300', }}>
          {showTop} {showOp}
        </Text>
        <Text style={{ fontSize: 70, fontWeight: '300', }}>
            {showValue}
        </Text>
      </View>
      <View style={Styles.keypad}>
        <Button title='CC' type='top' onPress={()=> handleClick('CC')}/>
        <Button title='C' type='top' onPress={()=> handleClick('C')}/>
        <Button title='%' type='top' onPress={()=> operetorHandle('%')}/>
        <Button title='/' type='top' onPress={()=> operetorHandle('/')}/>
        <Button title='7' type='number' onPress={()=> handleClick('7')}/>
        <Button title='8' type='number' onPress={()=> handleClick('8')}/>
        <Button title='9' type='number' onPress={()=> handleClick('9')}/>
        <Button title='X' type='top' onPress={()=> operetorHandle('*')}/>
        <Button title='6' type='number' onPress={()=> handleClick('6')}/>
        <Button title='5' type='number' onPress={()=> handleClick('5')}/>
        <Button title='4' type='number' onPress={()=> handleClick('4')}/>
        <Button title='-' type='top' onPress={()=> operetorHandle('-')}/>
        <Button title='1' type='number' onPress={()=> handleClick('1')}/>
        <Button title='2' type='number' onPress={()=> handleClick('2')}/>
        <Button title='3' type='number' onPress={()=> handleClick('3')}/>
        <Button title='+' type='top' onPress={()=> operetorHandle('+')}/>
        <Button title='0' type='number' onPress={()=> handleClick('0')}/>
        <Button title='00' type='number' onPress={()=> handleClick('00')}/>
        <Button title='.' type='number' onPress={()=> handleClick('.')}/>
        <Button title='=' type='right' onPress={()=> handleClick('=')}/>
      </View>
    </View>
  )
}

const Styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'white'
    },
    display:{
        flex:1,
        backgroundColor:'white',
        paddingVertical:28,
        paddingHorizontal: 38,
        justifyContent:'flex-end'
    },
    keypad:{
        flex:2,
        backgroundColor:'white',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 15,
        padding:30,
    }
})