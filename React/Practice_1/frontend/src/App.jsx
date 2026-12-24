import React, { useEffect, useState } from 'react'

const App = () => {

  const [todoText, setTodoText] = useState("");
  const [allTodos, setAllTodos] = useState([]);

  const handleAddTodo = async () => {
      if(!todoText.trim()) return ;

       try {
         const response = await fetch("http://localhost:3000/api/todo/addTodo",{
          method : "POST",
          headers : {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({todo : todoText})
         });

         if(response.ok) {
          const data = await response.json();
          console.log("Todo Add ho gaya: ",data);
          setTodoText("");
          getAllTodo();
         } else {
          console.log("Backend error aya hai.");
         }
       } catch (error) {
        console.error("Network error:", error);
       }
  }

  const getAllTodo = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/todo/");

      console.log("Response: ", response);
      

      if(!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setAllTodos(data.data);
      console.log("Todos:", data.data);
    } catch (error) {
      console.error("Network error: ",error);
    }
  }

  useEffect(() => {
    getAllTodo()
  },[])
  

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="bg-amber-200 w-full flex justify-center py-4">
        <h1 className="text-3xl font-medium">Todo List</h1>
      </div>

      <div className="border-4 border-blue-400 w-3xl flex flex-col items-center p-2">
        <div className="flex flex-col items-center gap-2">
          <div className='flex gap-3'>
            <input
              value={todoText}
              type="text"
              className="border-3 text-2xl"
              placeholder="Enter your Todo"
              onChange={(e) => {
                setTodoText(e.target.value);
              }}
            />
            <button onClick={handleAddTodo} className="bg-blue-500 py-2 px-4">
              Add
            </button>
          </div>

          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold">Todo List</h1>
            <ul>
              {allTodos.map((val) => (
                <li
                  className="flex bg-amber-200 w-xl p-2 justify-between"
                  key={val._id}
                >
                  {val.todo}{" "}
                  <div className="flex gap-3">
                    <button className="bg-blue-300 p-2">Update</button>
                    <button className="bg-red-600 p-2">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
