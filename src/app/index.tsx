import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { procedures } from '@/data/procedures';

// Home screen: shows one button for each device procedure.
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What device have you found?</Text>

      {/* Make one button for every procedure in the list */}
      {procedures.map((procedure) => (
        <Link
          key={procedure.id}
          // Go to the procedure screen, filling in [id] with this device's id
          href={{ pathname: '/procedure/[id]', params: { id: procedure.id } }}
          asChild
        >
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>{procedure.title}</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  // Large buttons so they are easy to press with gloves on
  button: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});