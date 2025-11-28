import React, { useEffect, useState } from "react";
import Taskcard from "./TaskCard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  const saveTaskToLocalStorage = (taskToSave) => {
    localStorage.setItem("tasks", JSON.stringify(taskToSave));
  };

  const addTask = () => {
    if (newTask.trim() === "") return;

    const updatedTask = [newTask, ...tasks];
    setTasks(updatedTask);
    saveTaskToLocalStorage(updatedTask);
    setNewTask("");
  };

  const deleteTask = (taskname) => {
    const filterTask = tasks.filter((t) => t !== taskname);
    setTasks(filterTask);
    saveTaskToLocalStorage(filterTask);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-[#d43808] text-4xl font-extrabold mb-4">
        To Do App
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse fuga amet modi obcaecati, 
        <span className="text-blue-600 bg-blue-200 px-1 rounded"> laboriosam </span>
        ab ad commodi dicta autem.
      </p>

     
      <div className="space-y-3 mb-8">
        {tasks.map((task, index) => (
          <Taskcard 
            key={index}
            task={task}
            tasks={tasks}
            setTasks={setTasks}
          />
        ))}
      </div>

    
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Add a task here"
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />

        <button
          onClick={addTask}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Add Task
        </button>
      </div>

    </div>
  );
}

export default App;
