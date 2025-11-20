

import { useState } from "react";
import { Text, View } from "react-native";
import ToDoForm from "../components/to-do-form";

export default function Index() {

  const [tasks, setTasks] = useState<string[]>([
    "Do Laundry",
    "Go to gym",
    "Walk dog",
  ]);

  const addTask = (task: string) => {
    // Use the state setter so React re-renders when tasks change
    setTasks((prev) => [...prev, task]);
  }

  function ToDoList({ tasks }: { tasks: string[] }) {
    return (
      <View>
        {tasks.map((task, index) => (
          <Text key={index}>{task}</Text>
        ))}
      </View>
    );
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ToDoList tasks={tasks}/>
      <ToDoForm addTask={addTask}/>

    </View>
  );
}
