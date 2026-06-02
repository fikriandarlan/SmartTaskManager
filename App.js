import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import TaskDetailScreen from './screens/TaskDetailScreen';
import { colors } from './styles/globalStyles';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#FFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Smart Task Manager' }} />
        <Stack.Screen name="AddTask" component={AddTaskScreen} options={({ route }) => ({ title: route.params?.isEdit ? 'Edit Tugas' : 'Tambah Tugas' })} />
        <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detail Tugas' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}