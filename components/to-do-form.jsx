import { Button } from '@react-navigation/elements';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

function ToDoForm({addTask}) {
  const [taskText, setTaskText] = useState('');

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        onChangeText={(text) => setTaskText(text)}
        value={taskText}/>
      
      <Button title="Add Task" onPress={() => addTask(taskText)} />
    </View>
  );
}

export default ToDoForm

const styles = StyleSheet.create({})

// continue from part 2 in assignment