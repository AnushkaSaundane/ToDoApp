import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  const addOrUpdateTask = () => {
    if (title.trim() === "") return;

    if (editingId !== null) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingId
          ? {
              ...task,
              title,
              description,
              priority,
              dueDate,
            }
          : task
      );

      setTasks(updatedTasks);
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now().toString(),
        title,
        description,
        priority,
        dueDate,
        completed: false,
      };

      setTasks([newTask, ...tasks]);
    }

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditingId(task.id);
  };

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  const priorityColor = (priority) => {
    if (priority === "High") return "#ff4d4d";
    if (priority === "Medium") return "#ffb84d";
    return "#4CAF50";
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.heading}>
          Manage Your Everyday Task List
        </Text>

        <Text style={styles.subHeading}>
          Organize your daily work and stay productive.
        </Text>

        <View style={styles.form}>

          <TextInput
            placeholder="Task Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <TextInput
            placeholder="Task Description"
            value={description}
            onChangeText={setDescription}
            style={[styles.input, { height: 90 }]}
            multiline
          />

          <TextInput
            placeholder="Priority (High / Medium / Low)"
            value={priority}
            onChangeText={setPriority}
            style={styles.input}
          />

          <TextInput
            placeholder="Due Date"
            value={dueDate}
            onChangeText={setDueDate}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={addOrUpdateTask}
          >
            <Text style={styles.buttonText}>
              {editingId !== null ? "Update Task" : "Add Task"}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>

              <View style={styles.taskTop}>

                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.taskTitle,
                      item.completed && styles.completedText,
                    ]}
                  >
                    {item.title}
                  </Text>

                  <Text style={styles.taskDescription}>
                    {item.description || "No Description"}
                  </Text>
                </View>

                <View
                  style={[
                    styles.priorityBadge,
                    {
                      backgroundColor: priorityColor(item.priority),
                    },
                  ]}
                >
                  <Text style={styles.priorityText}>
                    {item.priority}
                  </Text>
                </View>

              </View>

              <Text style={styles.dateText}>
                Due Date: {item.dueDate || "Not Set"}
              </Text>

              <View style={styles.buttonRow}>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    {
                      backgroundColor: item.completed
                        ? "#ffb84d"
                        : "#4CAF50",
                    },
                  ]}
                  onPress={() => toggleComplete(item.id)}
                >
                  <Text style={styles.buttonText}>
                    {item.completed ? "Active" : "Complete"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { backgroundColor: "#4d79ff" },
                  ]}
                  onPress={() => editTask(item)}
                >
                  <Text style={styles.buttonText}>
                    Edit
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { backgroundColor: "#ff4d4d" },
                  ]}
                  onPress={() => deleteTask(item.id)}
                >
                  <Text style={styles.buttonText}>
                    Delete
                  </Text>
                </TouchableOpacity>

              </View>

            </View>
          )}
        />

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7B61FF",
  },

  card: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 30,
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },

  subHeading: {
    textAlign: "center",
    color: "#777",
    marginTop: 10,
    marginBottom: 25,
  },

  form: {
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#f2f2f2",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
  },

  addButton: {
    backgroundColor: "#ff5f6d",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 4,
  },

  taskTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  taskTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#999",
  },

  taskDescription: {
    marginTop: 5,
    color: "#666",
  },

  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  priorityText: {
    color: "#fff",
    fontWeight: "bold",
  },

  dateText: {
    marginTop: 10,
    color: "#555",
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-between",
  },

  actionButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
});