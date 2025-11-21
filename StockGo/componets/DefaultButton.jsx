import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const DefaultButton = ({ onPress, title }) => {
  return (
    <TouchableOpacity style={styles.bottomcontainer} onPress={onPress}>
      
        <Text>{title}</Text>
     
    </TouchableOpacity>
  )
}

export default DefaultButton

const styles = StyleSheet.create({
  bottomcontainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 30,
    width: 200,
    backgroundColor: '#3e88a0ff',
  },
}) 