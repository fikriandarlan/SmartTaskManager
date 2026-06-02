import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors } from '../styles/globalStyles';

const SearchBar = ({ value, onChangeText, placeholder = 'Cari tugas...' }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.gray}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  input: { backgroundColor: colors.white, borderRadius: 25, paddingHorizontal: 20, paddingVertical: 12, fontSize: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
});

export default SearchBar;