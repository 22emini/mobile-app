import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Navbar from './Navbar'

const sampleProjects = [
  {
    id: '1',
    title: 'Portfolio Website',
    description: 'A responsive portfolio built with React Native Web and Expo. Shows projects, blog posts, and contact form.',
    tags: ['React Native', 'Expo', 'Web'],
    image: null,
  },
  {
    id: '2',
    title: 'Task Manager App',
    description: 'A small productivity app with local persistence, reminders, and drag-and-drop reordering.',
    tags: ['TypeScript', 'AsyncStorage'],
    image: null,
  },
  {
    id: '3',
    title: 'Open Source Library',
    description: 'Utility library for handling dates and time ranges with a small, well-tested API.',
    tags: ['Library', 'Testing'],
    image: null,
  },
]

const Projects = () => {
  return (
    <View style={styles.screen}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Projects</Text>
        <Text style={styles.subheader}>A selection of recent work and experiments.</Text>

        {sampleProjects.map((p) => (
          <View key={p.id} style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{p.title}</Text>
                <Text style={styles.cardDesc}>{p.description}</Text>

                <View style={styles.tagRow}>
                  {p.tags.map((t) => (
                    <View key={t} style={styles.tag}>
                      <Text style={styles.tagText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <TouchableOpacity style={styles.cta} activeOpacity={0.7} onPress={() => {}}>
                <Text style={styles.ctaText}>View</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={{height: 60}} />
      </ScrollView>
    </View>
  )
}

export default Projects

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  container: {
    padding: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
    color: '#0b2545',
  },
  subheader: {
    color: '#556680',
    marginBottom: 14,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#102a43',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: '#526077',
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#eef6ff',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 6,
  },
  tagText: {
    color: '#0b5fff',
    fontSize: 12,
  },
  cta: {
    backgroundColor: 'red',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
  },
})