import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';

export default function App() {
  const [name, setName] = useState('world');
  const [greeting, setGreeting] = useState('');

  const askBackend = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/greet?name=${encodeURIComponent(name)}`);
      const data = await res.json();
      setGreeting(data.greeting);
    } catch (err) {
      setGreeting('请求失败：' + err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native App 示例</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="输入名字"
      />
      <Button title="请求后端" onPress={askBackend} />
      <Text style={styles.result}>{greeting}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    padding: 10,
    borderRadius: 8,
  },
  result: {
    marginTop: 16,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});
