import React, { useEffect, useState } from "react";

const App = () => {
  const [todoText, setTodoText] = useState("");
  const [allTodos, setAllTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  const getAllTodo = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/todo/");

      if (!response.ok) {
        throw new Error("Todos fetch nahi hue");
      }

      const data = await response.json();
      setAllTodos(data.data);
    } catch (error) {
      console.error("Get todos error:", error);
    }
  };

  const handleAddTodo = async () => {
    if (!todoText.trim()) return;

    try {
      const response = await fetch("http://localhost:3000/api/todo/addTodo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          todo: todoText,
        }),
      });

      if (!response.ok) {
        throw new Error("Todo add nahi hua");
      }

      const data = await response.json();

      console.log("Todo add ho gaya:", data);

      setTodoText("");
      getAllTodo();
    } catch (error) {
      console.error("Add todo error:", error);
    }
  };

  const handleEditTodo = (todo) => {
    setTodoText(todo.todo);
    setEditingTodo(todo);
  };

  const handleUpdateTodo = async () => {
    if (!todoText.trim() || !editingTodo) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/todo/updatetodo/${editingTodo._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            todo: todoText,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Todo update nahi hua");
      }

      const data = await response.json();

      console.log("Todo update ho gaya:", data);

      setTodoText("");
      setEditingTodo(null);
      getAllTodo();
    } catch (error) {
      console.error("Update todo error:", error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/todo/deletetodo/${id}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error("Todo delete nahi hua");
      }

      const data = await response.json();

      console.log("Todo delete ho gaya:", data);

      setAllTodos((previousTodos) =>
        previousTodos.filter((todo) => todo._id !== id),
      );

      if (editingTodo?._id === id) {
        setEditingTodo(null);
        setTodoText("");
      }
    } catch (error) {
      console.error("Delete todo error:", error);
    }
  };

  const handleCancelUpdate = () => {
    setTodoText("");
    setEditingTodo(null);
  };

  useEffect(() => {
    getAllTodo();
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="bg-amber-200 w-full flex justify-center py-4">
        <h1 className="text-3xl font-medium">Todo List</h1>
      </div>

      <div className="border-4 border-blue-400 w-3xl flex flex-col items-center p-2">
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-3">
            <input
              value={todoText}
              type="text"
              className="border-3 text-2xl"
              placeholder="Enter your Todo"
              onChange={(event) => {
                setTodoText(event.target.value);
              }}
            />

            {editingTodo ? (
              <>
                <button
                  onClick={handleUpdateTodo}
                  className="bg-green-500 py-2 px-4"
                >
                  Update Todo
                </button>

                <button
                  onClick={handleCancelUpdate}
                  className="bg-gray-400 py-2 px-4"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={handleAddTodo} className="bg-blue-500 py-2 px-4">
                Add Todo
              </button>
            )}
          </div>

          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold">Todo List</h1>

            <ul>
              {allTodos.map((todo) => (
                <li
                  key={todo._id}
                  className="flex bg-amber-200 w-xl p-2 justify-between"
                >
                  <span>{todo.todo}</span>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEditTodo(todo)}
                      className="bg-blue-300 p-2 cursor-pointer"
                    >
                      Update
                    </button>

                    <button
                      onClick={() => handleDeleteTodo(todo._id)}
                      className="bg-red-600 p-2 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
