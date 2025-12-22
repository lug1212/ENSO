import GroupCard from '@/components/card';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import * as LocalAuthentication from 'expo-local-authentication';
import { router } from 'expo-router'; // ✅ use expo-router import
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Footer from "../components/footer";

export function useGroupData() {
  type Credential = {
    id: string;
    platform: string;
    username: string;
    password: string;
  };

  type Group = {
    id: string;
    title: string;
    credentials: Credential[];
  };

  const [groupData, setGroupData] = useState<Group[]>([]);

  // Load groups from SecureStore on startup
  useEffect(() => {
    (async () => {
      const stored = await SecureStore.getItemAsync("groups");
      if (stored) {
        setGroupData(JSON.parse(stored));
      } else {
        // optional: preload defaults if nothing saved yet
        setGroupData([
          { id: "1", title: "Social Media", credentials: [
            { id: "1", platform: "Facebook", username: "john_doe", password: "securepassword"}
          ] },
          { id: "2", title: "Work", credentials: [] },
        ]);
      }
    })();
  }, []);

  // Helper to persist changes
  const saveGroups = async (groups: Group[]) => {
    setGroupData(groups);
    await SecureStore.setItemAsync("groups", JSON.stringify(groups));
  };

  const addGroup = (title: string) => {
    const newGroup: Group = {
      id: Date.now().toString(),
      title,
      credentials: []
    };
    saveGroups([newGroup, ...groupData]);
  };

  const removeGroup = (id: string) => {
    const updated = groupData.filter(g => g.id !== id);
    saveGroups(updated);
  };

  const addCredential = (groupId: string, platform: string, username: string, password: string) => {
    const updated = groupData.map(g =>
      g.id === groupId
        ? {
            ...g,
            credentials: [
              ...g.credentials,
              { id: Date.now().toString(), platform, username, password }
            ]
          }
        : g
    );
    saveGroups(updated);
  };
    const removeCredential = async (groupId: string, credentialId: string) => {
    // ask for biometrics or PIN
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Authenticate to remove credential",
      fallbackLabel: "Use device PIN"
    });

    if (result.success) {
      const updated = groupData.map(g =>
        g.id === groupId
          ? {
              ...g,
              credentials: g.credentials.filter(c => c.id !== credentialId)
            }
          : g
      );
      saveGroups(updated);
    } else {
      console.log("Authentication failed. Credential not removed.");
      Alert.alert("Authentication failed", "Credential was not removed.");
    }
  };
  const editCredential = (groupId: string, credentialId: string, username: string, password: string) => {
    const updated = groupData.map(g =>
      g.id === groupId
        ? {
            ...g,
            credentials: g.credentials.map(c =>
              c.id === credentialId ? { ...c, username, password } : c
            )
          }
        : g
    );
    saveGroups(updated);
  };

  return { groupData, addGroup, removeGroup, addCredential, removeCredential, editCredential };
}



export default function groupdata() {
  const { groupData, addGroup, removeGroup } = useGroupData();

  const handleAddGroup = () => {
    if (!newGroupTitle.trim()) return; // prevent empty names
    addGroup(newGroupTitle);
    setNewGroupTitle("");
    setShowGroupForm(false); // hide form after adding
  };
  const [newGroupTitle, setNewGroupTitle] = useState("");
  const [showGroupForm, setShowGroupForm] = useState(false);
  
  return (
    <View style={styles.container}>
      <Text style={{fontSize: 35, color: '#c337ff', textAlign: 'center',paddingBottom: 25, paddingTop: 25}}>Group Management</Text>

      <Pressable onPress={() => setShowGroupForm(prev => !prev)} style={styles.add}>
        <FontAwesomeIcon icon={faPlus} size={60} color={"#c337ff"} style={styles.icon} />
      </Pressable>
      {showGroupForm && (
      <View style={{ width: '80%', marginBottom: 20 }}>
        <TextInput
          placeholder="Enter group name"
          value={newGroupTitle}
          onChangeText={setNewGroupTitle}
          style={{ backgroundColor: "#e0e0e0ff", padding: 10, marginVertical: 5 , borderRadius: 5}}
        />
        <Pressable
          onPress={handleAddGroup}
          style={{ backgroundColor: "#c337ff", padding: 10, marginTop: 5, borderRadius: 5, }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Create Group</Text>
        </Pressable>
      </View>
    )}
      <FlatList
        style={{ width: '80%' }}
        data={groupData}
        renderItem={({ item }) => (
          <View style={{ position: "relative", marginVertical: 10 }}>
            {/* Delete button (X) */}
            <Pressable 
              onPress={() =>
                Alert.alert( 
                  "Delete Group",
                  `Are you sure you want to delete "${item.title}"?`,
                  [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => removeGroup(item.id) }
                  ]
                )
              }
              style={{
                position: "absolute",
                top: 15,
                left: 5,
                backgroundColor: "#d72828ff",
                borderRadius: 15,
                width: 30,
                height: 30,
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>X</Text>
            </Pressable>

            {/* Group card itself */}
            <Pressable onPress={() => router.push(`./group/${item.id}`)}>
              <GroupCard title={item.title} count={item.credentials.length} />
            </Pressable>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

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
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 35,
    width: '80%',
    marginTop: 20,
    marginBottom: 20,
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
    right: 5,                  // stick to bottom-right corner
    backgroundColor: "rgba(195, 55, 255, 0.1)",
    backdropFilter: "blur(25px)",
    borderRadius: 50,
    padding: 15,
    zIndex: 100,
},
});