import { useState } from 'react'
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Navbar from './Navbar'

const faq = () => {
  const [expandedIndex, setExpandedIndex] = useState(null)

  const faqs = [
    {
      question: "What is this app about?",
      answer: "This app is designed to showcase projects, work experience, and provide easy ways to get in touch. It serves as a digital portfolio and contact platform for professionals looking to share their work and connect with others."
    },
    {
      question: "How can I view your projects?",
      answer: "You can browse all our projects by navigating to the 'Projects' page from the navigation bar. Each project includes details, technologies used, and case studies to give you insight into our work and capabilities."
    },
    {
      question: "Can I contact you for collaboration?",
      answer: "Absolutely! We welcome collaboration opportunities. Please visit the 'Contact Us' page to send us a message. We typically respond within 1-2 business days and are open to discussing new projects, partnerships, or job opportunities."
    },
    {
      question: "What technologies do you work with?",
      answer: "We work with a wide range of technologies including web development (React, Node.js), mobile development (React Native, Expo), cloud services, and various other modern tools. Check out our 'Projects' and 'Work Experience' pages for specific details about the technologies we've used."
    },
    {
      question: "Do you take on freelance projects?",
      answer: "Yes, we accept freelance projects on a case-by-case basis. Reach out to us through the contact form with details about your project, timeline, and requirements. We'll review and get back to you with availability and next steps."
    },
    {
      question: "How often is the content updated?",
      answer: "We regularly update our projects, work experience, and other content to reflect our latest work and accomplishments. Check back frequently or follow us for the latest updates on new projects and achievements."
    },
    {
      question: "Where can I learn more about your background?",
      answer: "You can explore the 'Work Experience' page to learn about our professional journey, previous roles, key accomplishments, and the expertise we bring to every project. This gives you insight into our background and capabilities."
    },
    {
      question: "Is this app open source?",
      answer: "While some of our projects may be open source and available on platforms like GitHub, this particular portfolio app is a demonstration of our work. If you're interested in similar functionality for your own projects, feel free to reach out through the contact form."
    }
  ]

  const toggleFAQ = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null)
    } else {
      setExpandedIndex(index)
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>Frequently Asked Questions</Text>
          <Text style={styles.subtitle}>
            Find answers to common questions about our work, services, and how to get in touch.
          </Text>
        </View>

        {/* FAQ Items */}
        <View style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.faqItem,
                expandedIndex === index && styles.faqItemExpanded
              ]}
              onPress={() => toggleFAQ(index)}
              activeOpacity={0.7}
            >
              <View style={styles.questionContainer}>
                <Text style={styles.question}>{faq.question}</Text>
                <Text style={styles.icon}>
                  {expandedIndex === index ? '−' : '+'}
                </Text>
              </View>
              {expandedIndex === index && (
                <Text style={styles.answer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Still have questions?</Text>
          <Text style={styles.helpText}>
            Feel free to reach out through our contact form. We're here to help!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default faq

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff'
  },
  container: {
    padding: 20,
    paddingBottom: 40
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10
  },
  faqContainer: {
    gap: 12
  },
  faqItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  faqItemExpanded: {
    backgroundColor: '#FFFFFF',
    borderColor: 'red',
    borderWidth: 2
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18
  },
  question: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    paddingRight: 10
  },
  icon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'red',
    width: 30,
    textAlign: 'center'
  },
  answer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22
  },
  helpSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center'
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 8
  },
  helpText: {
    fontSize: 14,
    color: '#1E3A8A',
    textAlign: 'center',
    lineHeight: 20
  }
})