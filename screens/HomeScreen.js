import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import TaskItem from '../components/TaskItem';
import SearchBar from '../components/SearchBar';
import { loadTasks, saveTasks } from '../utils/storage';
import { globalStyles, colors } from '../styles/globalStyles';

const HomeScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const sortTasks = (tasksList) => {
    const priorityValue = { 'Tinggi': 3, 'Sedang': 2, 'Rendah': 1 };
    return [...tasksList].sort((a, b) => {
      const dateA = new Date(a.deadline);
      const dateB = new Date(b.deadline);
      if (dateA.getTime() !== dateB.getTime()) return dateA - dateB;
      return priorityValue[b.priority] - priorityValue[a.priority];
    });
  };

  const filterTasks = (tasksList, query) => {
    if (query.trim() === '') {
      setFilteredTasks(tasksList);
    } else {
      const filtered = tasksList.filter(task =>
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(query.toLowerCase()))
      );
      setFilteredTasks(filtered);
    }
  };

  const loadTasksFromStorage = async () => {
    const loadedTasks = await loadTasks();
    const sorted = sortTasks(loadedTasks);
    setTasks(sorted);
    filterTasks(sorted, searchQuery);
  };

  useEffect(() => {
    loadTasksFromStorage();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasksFromStorage();
    }, [])
  );

  const handleSearch = (text) => {
    setSearchQuery(text);
    filterTasks(tasks, text);
  };

  const deleteTask = (taskId) => {
    Alert.alert('Hapus Tugas', 'Yakin ingin menghapus?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          const newTasks = tasks.filter(t => t.id !== taskId);
          const sorted = sortTasks(newTasks);
          setTasks(sorted);
          filterTasks(sorted, searchQuery);
          await saveTasks(sorted);
        },
      },
    ]);
  };

  const handleLongPress = (task) => {
    Alert.alert('Pilih Aksi', `"${task.title}"`, [
      { text: 'Batal', style: 'cancel' },
      { text: 'Edit', onPress: () => navigation.navigate('AddTask', { task, isEdit: true }) },
      { text: 'Hapus', style: 'destructive', onPress: () => deleteTask(task.id) },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTasksFromStorage();
    setRefreshing(false);
  };

  return (
    <View style={globalStyles.container}>
      <SearchBar value={searchQuery} onChangeText={handleSearch} />
      {filteredTasks.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, color: colors.gray }}>
            {searchQuery ? 'Tidak ada tugas' : 'Belum ada tugas. + Tambah'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TaskItem task={item} onPress={(t) => navigation.navigate('TaskDetail', { task: t })} onLongPress={handleLongPress} />
          )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddTask', { isEdit: false })}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: colors.primary, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 3 },
  fabText: { fontSize: 24, color: '#FFF', fontWeight: 'bold' },
};

export default HomeScreen;