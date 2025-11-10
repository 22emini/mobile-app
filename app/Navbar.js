import { Link } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Navbar = () => {
  return (
    <View style={styles.navbar}>
      <Link href="/Home" asChild>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Home</Text></TouchableOpacity>
      </Link>
      <Link href="/faq" asChild>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Faq</Text></TouchableOpacity>
      </Link>
      <Link href="/projects" asChild>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Projects</Text></TouchableOpacity>
      </Link>
      <Link href="/work-experience" asChild>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Work Experience</Text></TouchableOpacity>
      </Link>
      <Link href="/contact-us" asChild>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Contact Us</Text></TouchableOpacity>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'red',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#1565C0',
    elevation: 4,
  },
  navItem: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  navText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default Navbar;
