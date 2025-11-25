import { StyleSheet, Text, TextInput, View } from 'react-native';
import Footer from "../components/footer";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENSO</Text>
      <Text style={styles.text}>New group</Text>
      <TextInput style={styles.textInput} placeholder="New group name" placeholderTextColor="#aaaaaa">
      </TextInput>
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
  textInput: {
    backgroundColor: '#3a3a3a',
    color: '#ffffff',
    fontSize: 20,
    padding: 15,
    borderRadius: 10,
  }
});