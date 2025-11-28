import React from "react";
import { Trash } from "lucide-react";

function Taskcard({ task, tasks, setTasks }) {
  const deleteTask = () => {
    const copyOfTask = [...tasks];
    const indexOfTask = copyOfTask.indexOf(task);
    copyOfTask.splice(indexOfTask, 1);

    setTasks(copyOfTask);
    localStorage.setItem("tasks", JSON.stringify(copyOfTask));
  };

  return (
    <div className="flex justify-between items-center bg-white px-4 py-3 rounded-lg shadow border">
      <span className="text-gray-900 text-lg">{task}</span>

      <Trash
        size={22}
        className="text-red-600 cursor-pointer hover:text-red-800"
        onClick={deleteTask}
      />
    </div>
  );
}

export default Taskcard;
