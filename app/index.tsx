import { StyleSheet, Text, View } from 'react-native';
import Footer from "../components/footer";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENSO</Text>
      <Text style={styles.text}>Welcome to ENSO an App created by  lugman for tracking password</Text>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#2b2b2bff',
    height: '100%',
    width: '100%',
    alignContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: 50,
    
  },
  title: {
    color: '#ffffff',
    fontSize: 65,
  },
  text:{
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 35,
    width: '80%',
    marginTop: 20,
    marginBottom: 20,
  },
  icon: {
    color: '#ffffff',
  },
});