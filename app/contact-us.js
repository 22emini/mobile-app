import React, { useState } from 'react'
import { Alert, Linking, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Navbar from './Navbar'

const contactus = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleEmailPress = () => {
    Linking.openURL('mailto:hello@example.com?subject=Inquiry')
  }

  const handlePhonePress = () => {
    const phone = '+1234567890'
    Linking.openURL(`tel:${phone}`)
  }

  const handleLocationPress = () => {
    const query = encodeURIComponent('1600 Amphitheatre Pkwy, Mountain View, CA')
    const url = Platform.select({
      ios: `http://maps.apple.com/?q=${query}`,
      android: `geo:0,0?q=${query}`,
      default: `https://www.google.com/maps/search/?api=1&query=${query}`,
    })
    if (url) Linking.openURL(url)
  }

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Missing info', 'Please fill in all the fields.')
      return
    }
    // You could integrate with an API here
    Alert.alert('Message sent', 'Thanks for reaching out! We will get back to you soon.')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Get in touch</Text>
          <Text style={styles.subtitle}>We would love to hear from you</Text>
        </View>

        <View style={styles.cardsRow}>
          <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={handleEmailPress}>
            <Text style={styles.cardIcon}>✉️</Text>
            <Text style={styles.cardTitle}>Email</Text>
            <Text style={styles.cardText}>2kesid@gmail.com</Text>
            <Text style={styles.cardCta}>Write to us</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={handlePhonePress}>
            <Text style={styles.cardIcon}>📞</Text>
            <Text style={styles.cardTitle}>Phone</Text>
            <Text style={styles.cardText}>+1 (234) 537-670</Text>
            <Text style={styles.cardCta}>Call now</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.card, styles.cardFull]} activeOpacity={0.85} onPress={handleLocationPress}>
          <Text style={styles.cardIcon}>📍</Text>
          <Text style={styles.cardTitle}>Location</Text>
          <Text style={styles.cardText} numberOfLines={2}>1200 oluyole ring road, Mountain Globe, IB</Text>
          <Text style={styles.cardCta}>Open in maps</Text>
        </TouchableOpacity>

        <View style={styles.form}>
          <Text style={styles.formTitle}>Send us a message</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
              placeholderTextColor="#8a8a8a"
              style={styles.input}
              autoCapitalize="words"
              returnKeyType="next"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#8a8a8a"
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType="next"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="How can we help?"
              placeholderTextColor="#8a8a8a"
              style={[styles.input, styles.textarea]}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              returnKeyType="send"
            />
          </View>
          <TouchableOpacity style={styles.submitButton} activeOpacity={0.85} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Send message</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default contactus

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111111',
    letterSpacing: 0.3,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: '#374151',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardFull: {
    marginTop: 12,
  },
  cardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    color: '#1f2937',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
  },
  cardText: {
    color: '#4b5563',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardCta: {
    marginTop: 'auto',
    color: '#2563eb',
    fontWeight: '600',
  },
  form: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  formTitle: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    color: '#374151',
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    color: '#111827',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 15,
  },
  textarea: {
    minHeight: 120,
  },
  submitButton: {
    marginTop: 4,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.3,
  },
})