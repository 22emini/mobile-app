import { Link } from 'expo-router'
import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
const Home = () => {
  return (
    <View  style={styles.container}>
  <Image source={require('../assets/images/app.jpg')} style={styles.logo} />
      <Text style={styles.title}> welcome</Text>
      <Text style={styles.title}>  babcock University</Text>
      <Link href={"/Home"} style={styles.button}>  Button </Link>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 16,
    marginTop: 24,
  },
  title:{
    fontSize:20,
    fontWeight:'bold',
    color:'blue',
  },
  button:{
    fontSize:20,
    fontWeight:'bold',
    color:'white',
    backgroundColor:"#4CAF50",
    padding: 20,
    borderRadius:5,
    marginTop:10
  }
})