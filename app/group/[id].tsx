import Footer from '@/components/footer';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import * as LocalAuthentication from 'expo-local-authentication';
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useGroupData } from "../groups";

export default function GroupDetail() {
  const { id } = useLocalSearchParams();
  const { groupData, addCredential, removeCredential, editCredential } = useGroupData();

  const group = groupData.find(g => g.id === id);
  const [platform, setPlatform] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUsername, setEditUsername] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [showForm, setShowForm] = useState(false);

  if (!group) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#252525ff' }}>
      <Text style={{ color: '#ffffff', fontSize: 20 }}>Group not found</Text>
    </View>
  );

  const handleShowPassword = async (id: string) => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Authenticate to view password",
      fallbackLabel: "Use device PIN"
    });
    if (result.success) {
      setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const startEditing = async (item: any) => {
  // Authenticate before editing
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Authenticate to edit credential",
    fallbackLabel: "Use device PIN",
  });

  if (result.success) {
    // If auth passes, allow editing
    setEditingId(item.id);
    setEditUsername(item.username);
    setEditPassword(item.password);
  } else {
    console.log("Authentication failed. Editing not allowed.");
    Alert.alert("Authentication failed", "You cannot edit this credential.");
  }
  };

  const saveEdit = (item: any) => {
    editCredential(group.id, item.id, editUsername, editPassword);
    setEditingId(null);
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 50, color: '#c337ff', maxWidth: '100%', }}>{group.title}</Text>
      <Text style={{ fontSize: 15, color: '#bcbcbcff', paddingBottom: 25, }}>{group.credentials.length} credentials saved</Text>

      <FlatList
        style={{ width: '80%' }}
        data={group.credentials}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const isVisible = visiblePasswords[item.id];
          const isEditing = editingId === item.id;

          return (
            <View style={{ marginVertical: 10, padding: 15, backgroundColor: "#8900c4ff", borderRadius: 10 }}>
              <Text style={styles.text}>Platform: {item.platform}</Text>

              {isEditing ? (
                <>
                  <TextInput
                    style={{ backgroundColor: "#eee", marginVertical: 5, padding: 5, borderRadius: 5 }}
                    value={editUsername}
                    onChangeText={setEditUsername}
                  />
                  <TextInput
                    style={{ backgroundColor: "#eee", marginVertical: 5, padding: 5, borderRadius: 5 }}
                    value={editPassword}
                    onChangeText={setEditPassword}
                  />
                  <Pressable onPress={() => saveEdit(item)} style={{ backgroundColor: "#6a00ffff", padding: 5, borderRadius: 5, marginTop: 5 }}>
                    <Text style={{ color: "white" }}>Save</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <Text style={styles.text}>User/Email: {item.username}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.text}>Password: {isVisible ? item.password : '●'.repeat(item.password.length)}</Text>
                    <Pressable
                      onPress={() => handleShowPassword(item.id)}
                      style={{
                        position: "absolute",
                        bottom: 17,
                        right: 0,
                        backgroundColor: '#cc00ff', 
                        borderRadius: 5, 
                        height: 30,
                        width: 75,
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 2,
                        }}
                    >
                      <Text style={{ fontSize: 15, color: '#ffffff', fontWeight: "bold" }}>{isVisible ? 'Hide' : 'Show'}</Text>
                    </Pressable>
                  </View>
                </>
              )}

              <View style={{ flexDirection: 'row', marginTop: 10 }}>
                {!isEditing && (
                  <Pressable onPress={() => startEditing(item)} style={{ 
                    position: "absolute",
                    backgroundColor: "#6a00ffff", 
                    bottom: -10,
                    right: 0,
                    height: 35,
                    width: 75,
                    padding: 5, 
                    borderRadius: 5 
                    }}>
                    <Text style={{ color: "white", paddingLeft: 5, paddingRight: 5,textAlign: "center", fontWeight: "bold" }}>Edit</Text>
                  </Pressable>
                )}
                {!editingId && (
                <Pressable 
                  onPress={() => removeCredential(group.id, item.id)}
                  style={{
                    position: "absolute",
                    bottom: 60,
                    right: 0,
                    backgroundColor: "#d72828ff",
                    borderRadius: 5,
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10,
                    height: 35,
                    width: 75,
                    padding: 5,
                  }}
                >
                  <Text style={{ color: "white", fontWeight: "bold" }}>Delete</Text>
                </Pressable>
              )}

              </View>
            </View>
          );
        }}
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
                setShowForm(false);
              }
            }}
            style={{ backgroundColor: "#c337ff", padding: 10, marginTop: 10, borderRadius: 5 }}
          >
            <Text style={{ color: "white" }}>Add Credential</Text>
          </Pressable>
        </View>
      )}

      <Pressable onPress={() => setShowForm(prev => !prev)} style={styles.add}>
        <FontAwesomeIcon icon={faPlus} size={45} color={"#c337ff"} style={styles.button} />
      </Pressable>

      <Footer />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#252525ff',
    paddingTop: 50,
    paddingBottom: 90,
  },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#252525ff' },
  title: { fontSize: 50, color: '#c337ff', marginBottom: 5 },
  subtitle: { fontSize: 15, color: '#bcbcbcff', marginBottom: 25 },
  text: { color: '#ffffff', marginBottom: 5 },
  input: { backgroundColor: "#eee", padding: 10, marginVertical: 5, borderRadius: 5 },
  button: { padding: 10, marginTop: 5, borderRadius: 5, alignItems: 'center' },
  showButton: { marginLeft: 10, backgroundColor: '#cc00ff', borderRadius: 5, paddingHorizontal: 8, paddingVertical: 4 },
  add: { position: 'absolute', bottom: 90, right: 10, backgroundColor: "rgba(195, 55, 255, 0.1)", borderRadius: 50, padding: 15, zIndex: 100 },
});
