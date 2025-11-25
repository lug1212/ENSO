// components/Footer.tsx
import { faHouse, faUsers } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
 // Default tab, this should be set dynamically based on the current screen
export default function Footer() {
  const router = useRouter();
  let tab = usePathname();
  return (
    <View style={styles.footer}>
      <Pressable onPress={() => router.push('/')}>
        <FontAwesomeIcon icon={faHouse} size={30} color={tab === "/" ? "#440061ff" : "#fff"} />
      </Pressable>
      <Pressable onPress={() => router.push('/groups')}>
        <FontAwesomeIcon icon={faUsers} size={30} color={tab.startsWith("/groups") ? "#440061ff" : "#fff"} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#7c00b1ff',
    position: 'absolute',
    bottom: 0,
    height: 75,
    width: '100%',
    alignItems: 'center',
  },
});