import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import DefaultButton from '../componets/DefaultButton'   
import React from 'react'

export default function LoginPage({ navigation }) {
  return (
    <SafeAreaView style={styles.mainContainer}>
        <View style={styles.mainView}>
        
             <Text style={styles.title}>StockGo
                <Image 
                source={require('../assets/images/growth.png')}
                 style={styles.logoStyle} />
                 </Text>
             
            
                <DefaultButton 
                title="Login"
                onPress={() => navigation.navigate('SignUp')}
                />
        </View>
       
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
    title : { 
        paddingBottom: 50,
        fontSize: 60,
    
        fontWeight: 'bold',
    },
    mainContainer: {
        flex: 1,
        
        alignItems: 'center',
    }, 
    mainView: {
        marginTop: 100,
       
        alignItems: 'center',
    },
    logoStyle: {
        width: 50,
        height: 50,
    },
})