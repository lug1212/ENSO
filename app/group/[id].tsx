import Footer from '@/components/footer';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import * as LocalAuthentication from 'expo-local-authentication';
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useGroupData } from "../groups";
export default function GroupDetail() {
  const Screat = (condition: boolean) => {
    if (condition) {
      false
    }
    return true;
};




const { id } = useLocalSearchParams();  
const { groupData, addCredential } = useGroupData();
const [platform, setPlatform] = useState("");
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
const handleShowPassword = async (id: string) => {
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Authenticate to view password",
    fallbackLabel: "Use device PIN"
  });
  if (result.success) {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  } else {
    console.log("Authentication failed or cancelled");
  }
};
const [showForm, setShowForm] = useState(false);

  const group = groupData.find(g => g.id === id);

  if (!group) return <Text>Group not found</Text>;

  return (  
    <View style={styles.container}>
      <Text style={{ fontSize: 50, color: '#c337ff', maxWidth: '100%', }}>{group.title}</Text>
      <Text style={{ fontSize: 15, color: '#bcbcbcff', paddingBottom: 25, }}>{group.credentials.length} credentials saved</Text>
      <FlatList style={{ width: '80%', }}
        data={group.credentials}
        renderItem={({ item }) => { const isVisible = visiblePasswords[item.id]; 
      return (
            <View style={{ marginVertical: 10, padding: 15, backgroundColor: "#8900c4ff", borderRadius: 10 }}>
              <Text style={styles.text}>Platform: {item.platform}</Text>
              <Text style={styles.text}>User/Email: {item.username}</Text>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* Password text */}
                <Text style={styles.text}>
                  Password: {isVisible ? item.password : '●'.repeat(item.password.length)}
                </Text>

                {/* Show/Hide button */}
                <Pressable
                  onPress={() => handleShowPassword(item.id)}
                  style={{
                    marginLeft: 10,
                    backgroundColor: '#cc00ff',
                    borderRadius: 5,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                  }}
                >
                  <Text style={{ fontSize: 15, color: '#ffffff' }}>
                    {isVisible ? 'Hide' : 'Show'}
                  </Text>
              </Pressable>
      </View>
    </View>
  );
}}
        keyExtractor={(item, index) => index.toString()}
      />

        {showForm && (
      <View style={{ marginVertical: 10 }}>
        <TextInput
          placeholder="Platform"
          value={platform}
          onChangeText={setPlatform}
          style={{ backgroundColor: "#eee", marginVertical: 5, padding: 10, borderRadius: 5 }}
        />
        <TextInput
          placeholder="User/Email"
          value={username}
          onChangeText={setUsername}
          style={{ backgroundColor: "#eee", marginVertical: 5, padding: 10, borderRadius: 5 }}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ backgroundColor: "#eee", marginVertical: 5, padding: 10, borderRadius: 5 }}
        />
        <Pressable
          onPress={() => {
            if (platform && username && password) {
              addCredential(group.id, platform, username, password);
              setPlatform("");
              setUsername("");
              setPassword("");
              setShowForm(false); // hide form after adding
            }
          }}
          style={{ backgroundColor: "#c337ff", padding: 10, marginTop: 10, borderRadius: 5 }}
        >
          <Text style={{ color: "white" }}>Add Credential</Text>
        </Pressable>
    </View>
    )}



      <Pressable onPress={() => setShowForm(prev => !prev)} style={styles.add}>
        <FontAwesomeIcon icon={faPlus} size={45} color={"#c337ff"} style={styles.icon} />
      </Pressable>
      <Footer />
      </View>
  );
}
let styles = StyleSheet.create({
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
    paddingBottom: 90,
  },
  title: {
    color: '#ffffff',
    fontSize: 50,
  },
  text:{
    color: '#ffffff',
    paddingBottom: 5,
    padding: 5,
    marginBottom: 5,
  },
  footer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#7c00b1ff',
    position: 'absolute',
    bottom: 0,
    height: 75,
    width: '100%',
    alignItems: 'center',
  },
  icon: {
    color: '#ffffff',
  },
  footerIcon: {
    alignItems: 'center',
  },
  add: {
    position: 'absolute',       // make it float
    bottom: 90,                 // place it above the 75px footer
    right: 10,                  // stick to bottom-right corner
    backgroundColor: "rgba(195, 55, 255, 0.1)",
    backdropFilter: "blur(25px)",
    borderRadius: 50,
    padding: 15,
    zIndex: 100,
},
});