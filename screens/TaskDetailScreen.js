import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const TaskDetailScreen = ({ navigation, route }) => {
  const { task } = route.params;
  const deadlineColor = (deadlineDate) => {
    const today = new Date(); today.setHours(0,0,0,0);
    const deadline = new Date(deadlineDate); deadline.setHours(0,0,0,0);
    const diffDays = Math.ceil((deadline - today) / (1000*60*60*24));
    if (diffDays <= 1) return colors.danger;
    if (diffDays <= 3) return colors.warning;
    return colors.success;
  };
  const priorityColors = { 'Tinggi': '#FF6B6B', 'Sedang': '#FFD93D', 'Rendah': '#6BCB77' };
  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.card}>
        <Text style={[globalStyles.title, { marginBottom: 8 }]}>{task.title}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <View style={[styles.priorityBadge, { backgroundColor: priorityColors[task.priority] }]}>
            <Text style={styles.priorityText}>Prioritas: {task.priority}</Text>
          </View>
        </View>
        {task.description ? <><Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Deskripsi:</Text><Text style={{ marginBottom: 16, color: '#666' }}>{task.description}</Text></> : null}
        <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Deadline:</Text>
        <Text style={{ color: deadlineColor(task.deadline), marginBottom: 8 }}>📅 {task.deadline}</Text>
        <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Status:</Text>
        <Text>{(() => {
          const today = new Date(); today.setHours(0,0,0,0);
          const deadline = new Date(task.deadline); deadline.setHours(0,0,0,0);
          const diffDays = Math.ceil((deadline - today) / (1000*60*60*24));
          if (diffDays < 0) return '⚠️ Lewat deadline';
          if (diffDays === 0) return '⏰ Hari ini!';
          if (diffDays === 1) return '⏰ Besok!';
          return `📆 ${diffDays} hari lagi`;
        })()}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <TouchableOpacity style={[globalStyles.button, { flex: 1, backgroundColor: colors.primary }]} onPress={() => navigation.navigate('AddTask', { task, isEdit: true })}>
          <Text style={globalStyles.buttonText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[globalStyles.button, { flex: 1, backgroundColor: colors.danger }]} onPress={() => navigation.goBack()}>
          <Text style={globalStyles.buttonText}>← Kembali</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = {
  priorityBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  priorityText: { color: '#FFF', fontWeight: 'bold' },
};

export default TaskDetailScreen;