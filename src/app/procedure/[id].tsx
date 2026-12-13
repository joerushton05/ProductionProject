import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react'; //importing use state to keep track of the step the screen is on
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { procedures } from '@/data/procedures';

// Procedure screen: shows the warning and steps for the device that was tapped.
export default function ProcedureScreen() {
  // Read the id from the address, e.g. "mobile-phone" from /procedure/mobile-phone
  const { id } = useLocalSearchParams<{ id: string }>();

  //added this to remeber which step the screen is on using "state"
  const [stepIndex, setStepIndex] = useState(0);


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
  const step = procedure.steps[stepIndex]; //chnaged from step 0 being fixed to using the new state tracker

  //grey out Back on the first step and show Finish on the last
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === procedure.steps.length - 1;

    //move back one step (does nothing on the first step)
  function goBack() {
    if (!isFirstStep) {
      setStepIndex(stepIndex - 1);
    }
  }

    //move forward one step, or return to the home screen after the last step
  function goNext() {
    if (isLastStep) {
      router.back();
    } else {
      setStepIndex(stepIndex + 1);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Sets the title in the bar at the top of the screen */}
      <Stack.Screen options={{ title: procedure.title }} />

      {/* Device warning, it is shown first so it can't be missed */}
      <View style={styles.warningBox}>
        <Text style={styles.warningLabel}>WARNING</Text>
        <Text style={styles.warningText}>{procedure.warning}</Text>
      </View>

      {/* The current step. NEW: counts from stepIndex (+1 because lists start at 0) */}
      <Text style={styles.stepCount}>
        Step {stepIndex + 1} of {procedure.steps.length}
      </Text>
      <Text style={styles.stepTitle}>{step.title}</Text>
      <Text style={styles.instruction}>{step.instruction}</Text>

      <Text style={styles.label}>Why this matters</Text>
      <Text style={styles.body}>{step.reason}</Text>

      <Text style={styles.source}>Source: {step.source}</Text>

      {/* NEW: Back and Next/Finish buttons */}
      <View style={styles.buttonRow}>
        <Pressable
          style={[styles.navButton, styles.backButton, isFirstStep && styles.disabledButton]}
          onPress={goBack}
          disabled={isFirstStep}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>

        <Pressable style={[styles.navButton, styles.nextButton]} onPress={goNext}>
          <Text style={styles.nextButtonText}>{isLastStep ? 'Finish' : 'Next'}</Text>
        </Pressable>
      </View>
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

  //puts the two buttons side by side
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  //shared button shape. Large, so it is easy to press with gloves on
  navButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  //Back is outlined, Next is filled, so Next stands out as the main action
  backButton: {
    borderWidth: 2,
    borderColor: '#1E3A8A',
  },
  nextButton: {
    backgroundColor: '#1E3A8A',
  },
  //faded look when Back can't be pressed
  disabledButton: {
    opacity: 0.4,
  },
  backButtonText: {
    color: '#1E3A8A',
    fontSize: 18,
    fontWeight: '600',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});