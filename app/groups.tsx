import GroupCard from '@/components/card';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Footer from "../components/footer";

export default function Index() {
  const [groupData, setGroupData] = useState([
    { id: '1', title: 'Social Media', count: 12 },
    { id: '2', title: 'Work', count: 8 },
    { id: '3', title: 'Personal', count: 5 },
    { id: '4', title: 'Finance', count: 10 },
    { id: '5', title: 'Shopping', count: 7 },
  ]);

  // ✅ Add new group only when pressing the button
  const handleAddGroup = () => {
    setGroupData(prev => [
      ...prev,
      { id: String(prev.length + 1), title: 'Gaming', count: 0 },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ENSO</Text>

      <Pressable onPress={() => router.push('/create')} style={styles.add}>
        <FontAwesomeIcon icon={faPlus} size={60} color={"#c337ffff"} style={styles.icon} />
      </Pressable>

      <FlatList
        style={{ width: '100%', height: '70%' }}
        data={groupData}
        renderItem={({ item }) => (
          <GroupCard key={item.id} title={item.title} count={item.count} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 100 }}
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
    right: 20,                  // stick to bottom-right corner
    backgroundColor: "rgba(195, 55, 255, 0.1)",
    backdropFilter: "blur(25px)",
    borderRadius: 50,
    padding: 15,
    zIndex: 100,
},
});