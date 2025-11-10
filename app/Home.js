import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import Navbar from './Navbar'

const Home = () => {
  const handlePress = (label) => {
    Alert.alert(label, `This would navigate to the ${label} screen.`)
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Image
            source={require('../assets/images/what.jpg')}
            style={styles.logo}
            accessibilityLabel="App logo"
          />
          <Text style={styles.title}>Welcome to Our App</Text>
          <Text style={styles.subtitle}>
            A small, fast, and beautiful app to showcase projects, experience,
            and ways to get in touch.
          </Text>
          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => handlePress('Projects')}
              style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
              accessibilityRole="button"
              accessibilityLabel="Go to Projects"
            >
              <Text style={styles.ctaText}>View Projects</Text>
            </Pressable>
            <Pressable
              onPress={() => handlePress('Work Experience')}
              style={({ pressed }) => [styles.ctaOutline, pressed && styles.ctaPressed]}
              accessibilityRole="button"
              accessibilityLabel="Go to Work Experience"
            >
              <Text style={styles.ctaOutlineText}>Work Experience</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What you can do</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Browse projects and demos</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Read work experience and case studies</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Contact the team for collaborations</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured projects</Text>
          <View style={styles.cardGrid}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>React Native Starter</Text>
              <Text style={styles.cardText}>
                A clean starter showcasing navigation, theming, and API usage.
              </Text>
              <Pressable
                onPress={() => handlePress('Projects: React Native Starter')}
                style={({ pressed }) => [styles.cardCta, pressed && styles.ctaPressed]}
              >
                <Text style={styles.cardCtaText}>Open</Text>
              </Pressable>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Portfolio Website</Text>
              <Text style={styles.cardText}>
                Responsive portfolio with animations and CMS-powered content.
              </Text>
              <Pressable
                onPress={() => handlePress('Projects: Portfolio Website')}
                style={({ pressed }) => [styles.cardCtaOutline, pressed && styles.ctaPressed]}
              >
                <Text style={styles.cardCtaOutlineText}>Details</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badge}><Text style={styles.badgeText}>React Native</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>TypeScript</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>UI/UX</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>APIs</Text></View>
          </View>
        </View>

        <View style={styles.sectionAlt}>
          <Text style={styles.smallNote}>
            Tip: Use the navigation bar above to jump between pages. This home
            screen is a quick summary.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, paddingBottom: 40 },
  hero: { alignItems: 'center', marginBottom: 20 },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 12,
    borderRadius: 12,
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 6, color: '#111' },
  subtitle: { textAlign: 'center', color: '#555', lineHeight: 20 },
  ctaRow: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 10,
  },
  cta: {
    backgroundColor: 'red',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginHorizontal: 6,
  },
  ctaPressed: { opacity: 0.8 },
  ctaText: { color: '#fff', fontWeight: '600' },
  ctaOutline: {
    borderColor: 'red',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginHorizontal: 6,
  },
  ctaOutlineText: { color: 'red', fontWeight: '600' },
  section: { marginTop: 18 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  featureItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  featureBullet: { marginRight: 8, color: 'red', fontSize: 18 },
  featureText: { color: '#444' },
  sectionAlt: { marginTop: 18, padding: 12, backgroundColor: '#F9FAFB', borderRadius: 8 },
  smallNote: { color: '#6B7280', fontSize: 13 },
  cardGrid: { flexDirection: 'row', gap: 12 },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6, color: '#111827' },
  cardText: { color: '#4B5563', marginBottom: 10 },
  cardCta: { backgroundColor: '#111827', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignSelf: 'flex-start' },
  cardCtaText: { color: '#fff', fontWeight: '600' },
  cardCtaOutline: { borderWidth: 1, borderColor: '#111827', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignSelf: 'flex-start' },
  cardCtaOutlineText: { color: '#111827', fontWeight: '600' },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: { backgroundColor: '#EEF2FF', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 9999 },
  badgeText: { color: '#3730A3', fontWeight: '600', fontSize: 12 },
})