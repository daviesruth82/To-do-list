import "./App.css";
import { useState } from "react";
import TodoItem from "./Components/TodoItem";

function App() {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [edit, setEdit] = useState(null);
  console.log(input);

 const addTodo = () => {
   if (!input.trim()) {
     return;
   }

   if (edit !== null) {
     const updatedTodo = [...todo];
     updatedTodo[edit] = input;
     setTodo(updatedTodo);
     setEdit(null);
   } else {
     setTodo([...todo, input]);
   }

   setInput("");
 };

  const deleteItem = (index) => {
    setTodo(todo.filter((item, i) => i !== index));
  };
  const editItem = (index) => {
    setInput(todo[index]);
    setEdit(index);
  };
  
  return (
    <>
      <main>
        <section>
          <h2>To-do-list</h2>

          <div className="input-holder">
            <input
              type="text"
              placeholder="add your task here"
              value={input}
              onChange={(a) => setInput(a.target.value)}
            />
            <button onClick={addTodo}>Add</button>
          </div>

          <div className="item-container">
            {todo.map((item,index) => (
              <TodoItem key={index} data={item} index={index} deleteItem={deleteItem} editItem={editItem}/>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;



