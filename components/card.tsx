// components/GroupCard.tsx
import { StyleSheet, Text, View } from 'react-native';

export default function GroupCard({ title, count }: { title: string; count: number }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.count}>Saved Passwords: {count}</Text>
    </View>
  );
}



const styles = StyleSheet.create({
  card: {
    backgroundColor: '#3a3a3a',
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    width: '95%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
  },
  count: {
    color: '#aaa',
    fontSize: 16,
    marginTop: 5,
  },
});