import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useAppStore } from '../../store/useAppStore';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Brain, Sun, Coffee, Utensils } from 'lucide-react-native';

export default function DashboardScreen() {
  const { user, medicines, takeMedicine } = useAppStore();

  // Calculate adherence from mock data if needed, or use user's mock data
  const adherenceScore = user?.adherenceScore || 92;

  // Group medicines by routine for timeline
  const timelineRoutines = [
    { label: 'WAKE ROUTINE', time: '06:30', icon: <Sun size={16} color={Colors.primary} />, meds: medicines.filter(m => m.routine === 'WAKE ROUTINE') },
    { label: 'BREAKFAST', time: '08:00', icon: <Coffee size={16} color={Colors.primary} />, meds: medicines.filter(m => m.routine === 'BREAKFAST') },
    { label: 'LUNCH', time: '13:00', icon: <Utensils size={16} color={Colors.primary} />, meds: medicines.filter(m => m.routine === 'LUNCH') },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- AI Health Score Card --- */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreHeader}>
            <Text style={styles.scoreTitle}>AI Health Score</Text>
            <Brain size={20} color={Colors.primary} />
          </View>
          
          <View style={styles.donutContainer}>
            <View style={styles.donutOuter}>
              {/* Pseudo-donut using LinearGradient for visual flair */}
              <LinearGradient 
                colors={[Colors.secondary, Colors.primary]} 
                start={{ x: 0, y: 1 }} 
                end={{ x: 1, y: 0 }} 
                style={styles.donutGradient}
              >
                <View style={styles.donutInner}>
                  <Text style={styles.donutScore}>{adherenceScore}</Text>
                  <Text style={styles.donutSubtitle}>EXCELLENT</Text>
                </View>
              </LinearGradient>
            </View>
          </View>

          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>94%</Text>
              <Text style={styles.metricLabel}>ADHERENCE</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>12d</Text>
              <Text style={styles.metricLabel}>STREAK</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>Low</Text>
              <Text style={styles.metricLabel}>RISK</Text>
            </View>
          </View>
        </View>

        {/* --- Today's Medications List --- */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Today's medications</Text>
            <Text style={styles.sectionSubtitle}>
              {medicines.length} scheduled • {medicines.filter(m => m.taken).length} of {medicines.length} taken
            </Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {medicines.map((med) => (
          <View key={med.id} style={styles.medCard}>
            <View style={[styles.medIconContainer, { backgroundColor: Colors[med.bgStyle as keyof typeof Colors] }]}>
              {med.iconType === 'pill' && <View style={[styles.iconShapePill, { backgroundColor: med.iconColor }]} />}
              {med.iconType === 'square' && <View style={[styles.iconShapeSquare, { backgroundColor: med.iconColor }]} />}
              {med.iconType === 'circle' && <View style={[styles.iconShapeCircle, { backgroundColor: med.iconColor }]} />}
            </View>
            
            <View style={styles.medInfo}>
              <Text style={styles.medName}>
                {med.name} <Text style={styles.medDosage}>• {med.dosage}</Text>
              </Text>
              <Text style={styles.medTime}>🕒 {med.time}</Text>
            </View>

            {med.taken ? (
              <View style={styles.takenBtn}>
                <Check size={14} color={Colors.success} style={{ marginRight: 4 }} />
                <Text style={styles.takenText}>Taken</Text>
              </View>
            ) : (
              <TouchableOpacity onPress={() => takeMedicine(med.id)}>
                <LinearGradient 
                  colors={[Colors.secondary, Colors.primary]} 
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={styles.verifyBtn}
                >
                  <Text style={styles.verifyText}>Verify</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {/* --- Today's Timeline --- */}
        <View style={[styles.sectionHeader, { marginTop: 32 }]}>
          <View>
            <Text style={styles.timelineSupTitle}>🔔 ADAPTIVE REMINDERS</Text>
            <Text style={styles.sectionTitle}>
              Today's <Text style={{ color: Colors.secondary }}>timeline</Text>
            </Text>
            <Text style={styles.sectionSubtitle}>7 reminders • AI-optimized to your daily rhythm</Text>
          </View>
        </View>

        <View style={styles.timelineContainer}>
          <View style={styles.timelineLine} />
          
          {timelineRoutines.map((routine, index) => (
            <View key={index} style={styles.timelineRow}>
              <View style={styles.timelineNodeContainer}>
                <View style={styles.timelineNode}>
                  {routine.icon}
                </View>
              </View>
              
              <View style={styles.timelineContent}>
                <View style={styles.routineHeader}>
                  <Text style={styles.routineTime}>{routine.time}</Text>
                  <Text style={styles.routineLabel}>{routine.label}</Text>
                </View>
                
                <View style={styles.routineMedsScroll}>
                  {routine.meds.map(med => (
                    <View key={`tl-${med.id}`} style={styles.tlMedCard}>
                      <View style={styles.tlMedCheck}>
                        <Check size={12} color={med.taken ? Colors.success : Colors.textMuted} />
                      </View>
                      <View>
                        <Text style={styles.tlMedName}>{med.name} <Text style={styles.tlMedDosage}>{med.dosage}</Text></Text>
                        <Text style={styles.tlMedInstruction}>{med.instruction}</Text>
                      </View>
                    </View>
                  ))}
                  {routine.meds.length === 0 && (
                    <View style={styles.tlMedCard}>
                      <Text style={styles.tlMedInstruction}>No medications</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>
        
        {/* Spacer for bottom tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  /* Health Score */
  scoreCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  donutContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  donutOuter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  donutInner: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutScore: {
    fontSize: 56,
    fontWeight: '800',
    color: Colors.primary,
  },
  donutSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
    color: Colors.textMuted,
    marginTop: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  metricBox: {
    flex: 1,
    backgroundColor: Colors.surfaceLight,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 1,
    marginTop: 4,
  },
  /* Medications Section */
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  medCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  medIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconShapePill: { width: 14, height: 24, borderRadius: 12, transform: [{ rotate: '45deg' }] },
  iconShapeSquare: { width: 20, height: 20, borderRadius: 4 },
  iconShapeCircle: { width: 22, height: 22, borderRadius: 11 },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  medDosage: {
    fontSize: 14,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  medTime: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  takenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successBg,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  takenText: {
    color: Colors.success,
    fontWeight: '600',
    fontSize: 14,
  },
  verifyBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  verifyText: {
    color: Colors.text,
    fontWeight: '700',
    fontSize: 14,
  },
  /* Timeline Section */
  timelineSupTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  timelineContainer: {
    position: 'relative',
    marginTop: 10,
  },
  timelineLine: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: Colors.secondary,
    opacity: 0.3,
  },
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  timelineNodeContainer: {
    width: 42,
    alignItems: 'center',
    marginRight: 16,
  },
  timelineNode: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineContent: {
    flex: 1,
    paddingTop: 8,
  },
  routineHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  routineTime: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    marginRight: 12,
  },
  routineLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  routineMedsScroll: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tlMedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    minWidth: 180,
  },
  tlMedCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tlMedName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  tlMedDosage: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '400',
  },
  tlMedInstruction: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
