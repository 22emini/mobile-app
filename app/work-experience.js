import { ScrollView, StyleSheet, Text, View } from 'react-native'
import Navbar from './Navbar'

const roles = [
  {
    id: 'r1',
    company: 'Acme Corp',
    title: 'Senior Mobile Engineer',
    period: '2022 — Present',
    bullets: [
      'Lead development of cross-platform mobile features using Expo and React Native.',
      'Mentored 4 engineers and introduced component-driven development.',
      'Improved app startup time by 30% through bundling optimizations.',
    ],
  },
  {
    id: 'r2',
    company: 'Starlight Labs',
    title: 'Frontend Developer',
    period: '2019 — 2022',
    bullets: [
      'Built responsive UI components and internal design system.',
      'Worked closely with designers to ship accessible interfaces.',
    ],
  },
  {
    id: 'r3',
    company: 'Internship Co.',
    title: 'Software Engineering Intern',
    period: '2018 — 2019',
    bullets: ['Implemented end-to-end tests and CI automation.'],
  },
]

const WorkExperience = () => {
  return (
    <View style={styles.screen}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Work Experience</Text>
        <Text style={styles.subheader}>A concise timeline of past roles, responsibilities and achievements.</Text>

        <View style={styles.timeline}>
          {roles.map((r, idx) => (
            <View key={r.id} style={styles.entry}>
              <View style={styles.markerContainer}>
                <View style={styles.marker} />
                {idx !== roles.length - 1 && <View style={styles.line} />}
              </View>

              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.roleTitle}>{r.title}</Text>
                  <Text style={styles.rolePeriod}>{r.period}</Text>
                </View>
                <Text style={styles.company}>{r.company}</Text>
                <View style={styles.bullets}>
                  {r.bullets.map((b, i) => (
                    <Text key={i} style={styles.bullet}>• {b}</Text>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={{height: 60}} />
      </ScrollView>
    </View>
  )
}

export default WorkExperience

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f8fb' },
  container: { padding: 16, paddingTop: 18 },
  header: { fontSize: 26, fontWeight: '700', color: '#0b2545', marginBottom: 4 },
  subheader: { color: '#556680', marginBottom: 12, fontSize: 14 },
  timeline: { marginTop: 8 },
  entry: { flexDirection: 'row', marginBottom: 16, alignItems: 'flex-start' },
  markerContainer: { width: 40, alignItems: 'center' },
  marker: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#0b63ff', marginTop: 6 },
  line: { width: 2, flex: 1, backgroundColor: '#d7e6ff', marginTop: 6 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  roleTitle: { fontSize: 16, fontWeight: '600', color: '#102a43' },
  rolePeriod: { fontSize: 12, color: '#8aa0c4' },
  company: { color: '#557', marginBottom: 8 },
  bullets: { marginTop: 4 },
  bullet: { color: '#456', fontSize: 13, marginBottom: 6 },
})