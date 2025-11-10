import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import Navbar from './Navbar'

const about = () => {
  return (
    <View>
      <Navbar />
  <Text style={styles.container}>About Page</Text>
  <Text style={{marginTop:10, color:'#555'}}>This is the About page. Learn more about the app creator and the purpose of this application.</Text>
  <Link href={"/"} style={styles.button}>  Back to Home </Link>
    </View>
  )
}

export default about

const styles = StyleSheet.create({
     container:{
 flex:1,
 justifyContent:'center',
 alignItems:'center',
},
title:{
fontSize:20,
fontWeight:'bold',
color:'blue',
},
})