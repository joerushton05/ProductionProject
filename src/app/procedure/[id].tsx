import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { procedures } from '@/data/procedures';

// Procedure screen: shows the warning and steps for the device that was tapped.
export default function ProcedureScreen() {
  // Read the id from the address, e.g. "mobile-phone" from /procedure/mobile-phone
  const { id } = useLocalSearchParams<{ id: string }>();

  // Find the procedure in the list whose id matches
  const procedure = procedures.find((p) => p.id === id);

  // If no procedure matches (e.g. a typo in the address), show a message instead of crashing
  if (!procedure) {
    return (
      <View style={styles.container}>
        <Text>Procedure not found.</Text>
      </View>
    );
  }

  // For now, just show the first step (Back/Next buttons come in 3d)
  const step = procedure.steps[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Sets the title in the bar at the top of the screen */}
      <Stack.Screen options={{ title: procedure.title }} />

      {/* Device warning, shown first so it can't be missed */}
      <View style={styles.warningBox}>
        <Text style={styles.warningLabel}>WARNING</Text>
        <Text style={styles.warningText}>{procedure.warning}</Text>
      </View>

      {/* The current step */}
      <Text style={styles.stepCount}>
        Step {step.id} of {procedure.steps.length}
      </Text>
      <Text style={styles.stepTitle}>{step.title}</Text>
      <Text style={styles.instruction}>{step.instruction}</Text>

      <Text style={styles.label}>Why this matters</Text>
      <Text style={styles.body}>{step.reason}</Text>

      <Text style={styles.source}>Source: {step.source}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  warningBox: {
    backgroundColor: '#FEE2E2',
    borderColor: '#B91C1C',
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  warningLabel: {
    color: '#B91C1C',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  warningText: {
    color: '#7F1D1D',
    fontSize: 16,
  },
  stepCount: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  instruction: {
    fontSize: 18,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 4,
  },
  body: {
    fontSize: 16,
    marginBottom: 20,
  },
  source: {
    fontSize: 13,
    fontStyle: 'italic',
    color: '#6B7280',
  },
});