import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Footer from "../components/footer";
import { useGroupData } from "./groups";



export default function Index() {
  const { groupData } = useGroupData();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENSO</Text>
      <Text style={{ color: "#ffffff", fontSize: 30, marginTop:15, textAlign: 'center', padding: 10 }}>
        Welcome to ENSO — your personal password vault
      </Text>
      <View style={{ marginTop: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: '#333333ff', padding: 20, borderRadius: 10 }}>
        <Text style={{ color: "#ffffff", fontSize: 20, marginTop:10, textAlign: 'center', padding: 10 }}>
          Current Vault Status:
        </Text>
        <Text style={{ color: "#bbb", fontSize: 18, textAlign: 'center', padding: 10 }}>
          Number of Groups: {groupData.length} 
        </Text>
        <Text style={{ color: "#bbb", fontSize: 18, textAlign: 'center', padding: 10 }}>
          Credentials Saved: {groupData.reduce((acc, g) => acc + g.credentials.length, 0)}
        </Text>
      </View>
    <Footer />
      <Pressable
        onPress={() => router.push("/groups")}
        style={{
          backgroundColor: "#7c00b1",
          paddingVertical: 15,
          paddingHorizontal: 30,
          borderRadius: 10,
          marginTop: 60,
        }}
      >
        <Text style={{ color: "white", fontSize: 20 }}>Manage Groups</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#252525ff',
    height: '100%',
    width: '100%',
    alignContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: 50,
  },
  title: {
    color: '#c337ff',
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