import React from "react";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

const TodoList = () => {
  const [tasks, setTasks] = useState("");
  const [allTasks, setAllTasks] = useState([]); // to store multiple tasks
  const [editTask, setEditTask] = useState(null);

  let handleTask = (e) => {
    console.log(tasks); // Debugging for task input

    let obj = {
      title: tasks,
      isStatus: true,
      id: Date.now(),
    };

    //allTasks.filter() .....return multiple values or tasks
    //allTasks.find().....return single task

    let checkTodo = allTasks.find(
      (items, index) => items.title.toLowerCase() === tasks.trim().toLowerCase()
    );
    console.log(checkTodo); // Debugging for existing task check

    if (editTask !== null) {
      // Replace the existing todo at editTask
      let updatedTasks = [...allTasks];
      console.log(updatedTasks);
      updatedTasks[editTask] = {
        ...updatedTasks[editTask],
        title: tasks,
      };
      setAllTasks(updatedTasks);
      setEditTask(null); // Exit edit mode
      toast.success("Task updated successfully");
    } else {
      if (checkTodo) {
        toast.error("Task already exists");
        // return;
      } else {
        setAllTasks([...allTasks, obj]);
        toast.success("Task added successfully");
      }
    }
    setTasks("");
    e.preventDefault();
  };

  let handleDelete = (id) => {
    setAllTasks(allTasks.filter((items) => items.id !== id));
  };
  let handleStatus = (index) => {
    let oldData = [...allTasks];
    // console.log(oldData)
    oldData[index].isStatus = !oldData[index].isStatus;
    setAllTasks(oldData);
  };

  let handleEdit = (index) => {
    setTasks(allTasks[index].title);
    setEditTask(index);
  };

  useEffect(() => {
    console.log(allTasks);
  }, [allTasks]);
  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Todo App</h2>
      <ToastContainer />
      <form onSubmit={handleTask} className="flex mb-6">
        <input
          type="text"
          onChange={(e) => setTasks(e.target.value)}
          value={tasks}
          placeholder="Add a new task..."
          required // Makes the field mandatory
          minLength={3} // At least 3 characters
          maxLength={50} // Prevents overly long input
          pattern=".*\S.*" // No only spaces allowed
          className="flex-1 px-3 py-2 border rounded-l focus:outline-none"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600">
          Add
        </button>
      </form>
      <ul className="space-y-3">
        {allTasks.length > 0 ? (
          allTasks.map((task, index) => (
            <li
              key={task.id}
              className={`flex items-center justify-between bg-gray-100  hover:bg-gray-800  hover:text-white px-4 py-2 rounded ${
                task.isStatus ? "" : "line-through"
              }`}
            >
              <span onClick={() => handleStatus(index)}>{task.title}</span>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="text-yellow-500 hover:text-yellow-700 px-2 hover:border-1"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-red-500 hover:text-red-700 m-2  px-2 hover:border-1"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <h1>No Todo Added</h1>
        )}
      </ul>
    </div>
  );
};

export default TodoList;
