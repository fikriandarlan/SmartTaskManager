import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { loadTasks, saveTasks } from '../utils/storage';
import { globalStyles, colors } from '../styles/globalStyles';

const AddTaskScreen = ({ navigation, route }) => {
  const { task, isEdit } = route.params || { task: null, isEdit: false };
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [deadline, setDeadline] = useState(task?.deadline ? new Date(task.deadline) : new Date());
  const [priority, setPriority] = useState(task?.priority || 'Sedang');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const priorities = ['Tinggi', 'Sedang', 'Rendah'];

  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setDeadline(selectedDate);
  };

  const saveTask = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Judul tugas wajib diisi');
      return;
    }
    const currentTasks = await loadTasks();
    let updatedTasks;
    if (isEdit && task) {
      updatedTasks = currentTasks.map(t =>
        t.id === task.id
          ? { ...t, title: title.trim(), description: description.trim(), deadline: formatDate(deadline), priority }
          : t
      );
    } else {
      const newTask = { id: Date.now(), title: title.trim(), description: description.trim(), deadline: formatDate(deadline), priority, createdAt: new Date().toISOString() };
      updatedTasks = [...currentTasks, newTask];
    }
    await saveTasks(updatedTasks);
    navigation.goBack();
  };

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={[globalStyles.title, { marginBottom: 16 }]}>{isEdit ? 'Edit Tugas' : 'Tambah Tugas'}</Text>
      <Text style={{ marginBottom: 4, fontWeight: 'bold' }}>Judul *</Text>
      <TextInput style={globalStyles.input} placeholder="Judul tugas" value={title} onChangeText={setTitle} />
      <Text style={{ marginBottom: 4, fontWeight: 'bold' }}>Deskripsi (Opsional)</Text>
      <TextInput style={[globalStyles.input, { minHeight: 80, textAlignVertical: 'top' }]} placeholder="Deskripsi" multiline numberOfLines={3} value={description} onChangeText={setDescription} />
      <Text style={{ marginBottom: 4, fontWeight: 'bold' }}>Deadline</Text>
      <TouchableOpacity style={globalStyles.input} onPress={() => setShowDatePicker(true)}>
        <Text>{formatDate(deadline)}</Text>
      </TouchableOpacity>
      {showDatePicker && <DateTimePicker value={deadline} mode="date" display="default" onChange={handleDateChange} />}
      <Text style={{ marginBottom: 4, fontWeight: 'bold' }}>Prioritas</Text>
      <View style={{ flexDirection: 'row', marginBottom: 24 }}>
        {priorities.map(p => (
          <TouchableOpacity key={p} style={[styles.priorityButton, priority === p && { backgroundColor: colors.primary }]} onPress={() => setPriority(p)}>
            <Text style={[styles.priorityButtonText, priority === p && { color: '#FFF' }]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={globalStyles.button} onPress={saveTask}>
        <Text style={globalStyles.buttonText}>{isEdit ? 'Update' : 'Simpan'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = {
  priorityButton: { flex: 1, paddingVertical: 10, marginHorizontal: 4, borderRadius: 8, borderWidth: 1, borderColor: colors.primary, alignItems: 'center' },
  priorityButtonText: { color: colors.primary, fontWeight: 'bold' },
};

export default AddTaskScreen;