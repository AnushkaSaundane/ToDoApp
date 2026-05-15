import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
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
    if (title.trim() === "") {
      alert("Enter task title");
      return;
    }

    if (editingId !== null) {
      const updated = tasks.map((task) =>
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

      setTasks(updated);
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
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditingId(task.id);
  };

  const toggleComplete = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updated);
  };

  const getPriorityColor = (priority) => {
    if (priority === "High") return "#ff4d4d";
    if (priority === "Medium") return "#ffaa00";
    return "#28c76f";
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>Todo App</Text>
          <Text style={styles.subHeading}>
            Manage your everyday tasks
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            placeholder="Task Title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <TextInput
            placeholder="Description"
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
              {editingId ? "Update Task" : "Add Task"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Task List */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>
              
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.taskTitle,
                      item.completed && {
                        textDecorationLine: "line-through",
                        color: "#999",
                      },
                    ]}
                  >
                    {item.title}
                  </Text>

                  <Text style={styles.taskDesc}>
                    {item.description || "No description"}
                  </Text>
                </View>

                <View
                  style={[
                    styles.priorityBadge,
                    {
                      backgroundColor: getPriorityColor(item.priority),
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
                        ? "#ffaa00"
                        : "#28c76f",
                    },
                  ]}
                  onPress={() => toggleComplete(item.id)}
                >
                  <Text style={styles.actionText}>
                    {item.completed ? "Active" : "Complete"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { backgroundColor: "#3b82f6" },
                  ]}
                  onPress={() => editTask(item)}
                >
                  <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { backgroundColor: "#ef4444" },
                  ]}
                  onPress={() => deleteTask(item.id)}
                >
                  <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6d5dfc",
  },

  header: {
    padding: 25,
    alignItems: "center",
  },

  heading: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
  },

  subHeading: {
    color: "#ddd",
    marginTop: 8,
    fontSize: 16,
  },

  form: {
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 25,
    padding: 20,
  },

  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  addButton: {
    backgroundColor: "#ff6b6b",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  taskCard: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 25,
    padding: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  taskTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111",
  },

  taskDesc: {
    color: "#666",
    marginTop: 6,
  },

  priorityBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  priorityText: {
    color: "#fff",
    fontWeight: "bold",
  },

  dateText: {
    marginTop: 12,
    color: "#555",
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 18,
    justifyContent: "space-between",
  },

  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    padding: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontWeight: "bold",
  },
});