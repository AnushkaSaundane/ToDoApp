import React, { useState, useEffect } from "react";

export default function TodoApp() {
  const { useState, useEffect } = React;

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load tasks from local storage
  useEffect(() => {
    const savedTasks = localStorage.getItem("todoTasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to local storage
  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addOrUpdateTask = () => {
    if (title.trim() === "") {
      alert("Please enter a task title");
      return;
    }

    if (editingId !== null) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingId
          ? {
              ...task,
              title: title,
              description: description,
              priority: priority,
              dueDate: dueDate,
            }
          : task
      );

      setTasks(updatedTasks);
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        dueDate: dueDate,
        completed: false,
      };

      setTasks([newTask, ...tasks]);
    }

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditingId(task.id);
  };

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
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
    if (priority === "High") return "bg-red-500";
    if (priority === "Medium") return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 to-indigo-400 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-[40px] shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}
        <div className="p-8 flex flex-col justify-center items-center text-center border-r border-gray-100">
          <img
            src="https://cdn-icons-png.flaticon.com/512/9068/9068670.png"
            alt="todo"
            className="w-64 mb-6"
          />

          <h1 className="text-4xl font-bold text-gray-800 leading-snug">
            Manage Your Everyday Task List
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Organize your daily work, track priorities, and stay productive.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 bg-gray-50">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            My Tasks
          </h2>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-md p-6 mb-6 space-y-4">
            <input
              type="text"
              placeholder="Enter Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            />

            <textarea
              placeholder="Enter Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            ></textarea>

            <div className="grid grid-cols-2 gap-4">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <button
              onClick={addOrUpdateTask}
              className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3 rounded-2xl text-lg font-semibold shadow-lg hover:scale-105 transition"
            >
              {editingId !== null ? "Update Task" : "Add Task"}
            </button>
          </div>

          {/* Task List */}
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {tasks.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center text-gray-400 shadow-sm">
                No tasks added yet.
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-3xl shadow-md p-5 flex flex-col gap-4"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3
                        className={`text-xl font-bold ${
                          task.completed
                            ? "line-through text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        {task.title}
                      </h3>

                      <p className="text-gray-500 mt-1">
                        {task.description || "No description"}
                      </p>
                    </div>

                    <div
                      className={`text-white text-sm px-3 py-1 rounded-full ${priorityColor(
                        task.priority
                      )}`}
                    >
                      {task.priority}
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-between items-center gap-4">
                    <div className="text-sm text-gray-500">
                      Due Date: {task.dueDate || "Not Set"}
                    </div>

                    <div className="flex gap-3 flex-wrap">
                      <button
                        onClick={() => toggleComplete(task.id)}
                        className={`px-4 py-2 rounded-xl text-white font-medium ${
                          task.completed
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                      >
                        {task.completed ? "Mark Active" : "Complete"}
                      </button>

                      <button
                        onClick={() => editTask(task)}
                        className="px-4 py-2 rounded-xl bg-blue-500 text-white font-medium"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTask(task.id)}
                        className="px-4 py-2 rounded-xl bg-red-500 text-white font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
