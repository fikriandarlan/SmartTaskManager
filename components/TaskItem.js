import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/globalStyles';

const getDeadlineColor = (deadlineDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineDate);
  deadline.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  if (diffDays <= 1) return colors.danger;
  if (diffDays <= 3) return colors.warning;
  return colors.success;
};

const TaskItem = ({ task, onPress, onLongPress }) => {
  const deadlineColor = getDeadlineColor(task.deadline);
  const priorityColors = {
    'Tinggi': '#FF6B6B',
    'Sedang': '#FFD93D',
    'Rendah': '#6BCB77'
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(task)}
      onLongPress={() => onLongPress(task)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{task.title}</Text>
        <View style={[styles.priorityBadge, { backgroundColor: priorityColors[task.priority] }]}>
          <Text style={styles.priorityText}>{task.priority}</Text>
        </View>
      </View>
      {task.description ? (
        <Text style={styles.description} numberOfLines={2}>{task.description}</Text>
      ) : null}
      <View style={styles.footer}>
        <Text style={[styles.deadline, { color: deadlineColor }]}>
          📅 Deadline: {task.deadline}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: 'bold', flex: 1 },
  priorityBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  priorityText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  description: { fontSize: 14, color: '#666', marginBottom: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  deadline: { fontSize: 12 },
});

export default TaskItem;